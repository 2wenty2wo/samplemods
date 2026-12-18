import io
import json
import pathlib
import struct
import subprocess
import sys
import unittest
import zipfile


def effect(name):
    return dict(name=name, version='1', file64='VST/demo.so', knobs=[dict(label='Tone')])


def archive(manifest, name='Demo/plugin.json'):
    return bundle([(name, json.dumps(manifest))])


def bundle(entries):
    out = io.BytesIO()
    with zipfile.ZipFile(out, 'w', zipfile.ZIP_DEFLATED) as z:
        for path, data in entries:
            z.writestr(path, data)
        z.writestr('Demo/VST/demo.so', b'not executed')
    return out.getvalue()


def inspect(data, *args):
    return subprocess.run([sys.executable, '-I', pathlib.Path(__file__).with_name('inspect-plugin.py'), *args],
                          input=data, capture_output=True)


ARM64 = struct.pack('<16sHHI28xH10x', b'\x7fELF\x02\x01\x01', 3, 183, 1, 64)


class Inspector(unittest.TestCase):
    def test_repair_rejects_unsafe_members(self):
        for base, name, link in [('Demo/', '../evil.so', False), ('../Demo/', 'a.so', False),
                                 ('', '/a.so', False), ('', 'C:/a.so', False),
                                 ('', '..\\a.so', False), ('Demo/', 'a.so', True)]:
            with self.subTest(base=base, name=name, link=link):
                binary = zipfile.ZipInfo(base + name)
                if link:
                    binary.external_attr = 0o120777 << 16
                manifest = dict(effect('Demo'), file64=name)
                data = bundle([(base + 'plugin.json', json.dumps(manifest)), (binary, ARM64)])
                self.assertEqual(inspect(data, '--repair').returncode, 65)
                self.assertEqual(inspect(data).returncode, 0)

    def test_repair_requires_arm64_shared_object(self):
        header = ARM64
        manifest = dict(effect('Demo'), file64='VST/arm64.so', file32='VST/demo.so')

        def check(binary):
            return inspect(bundle([('Demo/plugin.json', json.dumps(manifest)),
                                   ('Demo/VST/arm64.so', binary)]), '--repair')

        for bad in (b'not ELF', header[:-1], bytes(64)):
            self.assertEqual(check(bad).returncode, 65)
        for offset, value in [(0, 0), (4, 1), (5, 2), (6, 0), (16, 2), (18, 62), (20, 0), (52, 0)]:
            with self.subTest(offset=offset):
                bad = bytearray(header)
                bad[offset] = value
                self.assertEqual(check(bad).returncode, 65)
        self.assertEqual(json.loads(check(header + bytes(100000)).stdout)['architectures'], ['ARM64'])
        for name in ('plugin.json', 'missing.so', 'VST/demo.so'):
            data = archive(dict(manifest, file64=name))
            self.assertEqual(inspect(data, '--repair').returncode, 65)

    def test_controls(self):
        data = dict(name='Demo', version='1.0', file32='VST/demo.so', file64='not-present.so',
                    knobs=[dict(label='Tone', parameter=0), None, dict(label='Meter', readOnly=True)], shiftKnobs=[])
        result = inspect(archive(data))
        self.assertEqual(result.returncode, 0, result.stderr)
        self.assertEqual(json.loads(result.stdout), dict(name='Demo', version='1.0', architectures=['ARM32'],
                         knobs=['Tone', None, 'Meter (read-only)'], shiftKnobs=[]))

    def test_archive_order_and_local_builds(self):
        result = inspect(bundle([('Z/plugin.json', json.dumps(effect('Zulu'))),
                                 ('Demo/plugin.json', json.dumps(effect('Alpha')))]))
        self.assertEqual(result.returncode, 0, result.stderr)
        self.assertEqual([(m['name'], m['architectures']) for m in json.loads(result.stdout)],
                         [('Zulu', []), ('Alpha', ['ARM64'])])

    def assert_invalid(self, data):
        result = inspect(data)
        self.assertEqual(result.returncode, 65, result.stderr)
        self.assertEqual(result.stdout, b'')

    def test_library_limits(self):
        manifest = dict(effect('Demo'), file64='arm.so')
        entries = [('plugin.json', json.dumps(manifest)), ('arm.so', ARM64)]
        entries.extend((str(i), b'') for i in range(4096 - 3))  # bundle adds one binary
        data = bundle(entries)
        self.assertEqual(inspect(data).returncode, 0)
        self.assertEqual(inspect(data, '--repair').returncode, 65)
        self.assert_invalid(bundle(entries + [('extra', b'')]))

    def test_input_budget_rejects_trailing_byte(self):
        data = bundle([('plugin.json', json.dumps(dict(effect('Demo'), file64='arm.so'))), ('arm.so', ARM64)])
        for mib, args in [(8, ['--repair']), (24, [])]:
            padded = data.rjust(mib * 1024 * 1024, b'\0')
            self.assertEqual(inspect(padded, *args).returncode, 0)
            self.assertEqual(inspect(padded + b'x', *args).returncode, 65)

    def test_effect_count(self):
        entries = [(f'{i}/plugin.json', json.dumps(effect(str(i)))) for i in range(33)]
        self.assertEqual(len(json.loads(inspect(bundle(entries[:32])).stdout)), 32)
        self.assert_invalid(bundle(entries))

    def test_duplicate_paths(self):
        with self.assertWarns(UserWarning):
            data = bundle([('plugin.json', json.dumps(effect(name))) for name in ('A', 'B')])
        self.assert_invalid(data)

    def test_duplicate_effect_names(self):
        self.assert_invalid(bundle([('A/plugin.json', json.dumps(effect('Straße'))),
                                    ('B/plugin.json', json.dumps(effect(' STRASSE ')))]))

    def test_manifest_budget(self):
        entries = [(f'{i}/plugin.json', json.dumps(effect(str(i))).ljust(16384)) for i in range(32)]
        self.assertEqual(inspect(bundle(entries)).returncode, 0)
        path, data = entries[-1]
        entries[-1] = (path, data + ' ')
        self.assert_invalid(bundle(entries))

    def test_output_budget(self):
        controls = [dict(label='界' * 100)] * 16
        entries = [(f'{i}/plugin.json', json.dumps(dict(effect(str(i)), knobs=controls,
                    shiftKnobs=controls), ensure_ascii=False)) for i in range(32)]
        self.assert_invalid(bundle(entries))

    def test_invalid_member_rejects_whole_bundle(self):
        for bad in ('{', '{}', b'\xff', '[' * 30000 + ']' * 30000):
            self.assert_invalid(bundle([('A/plugin.json', json.dumps(effect('A'))),
                                        ('B/plugin.json', bad)]))

    def test_non_json_number(self):
        self.assert_invalid(archive(dict(effect('Demo'), extra=float('nan'))))

    def test_bad_packages(self):
        for data in (b'not a zip', archive({}), archive([]), archive(dict(knobs=[dict(label='Tone')])),
                     archive({}, 'mpc-plugin.json'), archive('x' * 65537)):
            self.assert_invalid(data)


if __name__ == '__main__':
    unittest.main()
