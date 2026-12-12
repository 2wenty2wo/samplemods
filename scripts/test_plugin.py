import io
import json
import pathlib
import subprocess
import sys
import unittest
import zipfile


def archive(manifest, name='Demo/plugin.json'):
    out = io.BytesIO()
    with zipfile.ZipFile(out, 'w', zipfile.ZIP_DEFLATED) as z:
        z.writestr(name, json.dumps(manifest))
        z.writestr('Demo/VST/demo.so', b'not executed')
    return out.getvalue()


def inspect(data):
    return subprocess.run([sys.executable, '-I', pathlib.Path(__file__).with_name('inspect-plugin.py')],
                          input=data, capture_output=True)


class Inspector(unittest.TestCase):
    def test_controls(self):
        data = dict(name='Demo', version='1.0', file32='VST/demo.so', file64='not-present.so',
                    knobs=[dict(label='Tone', parameter=0), None, dict(label='Meter', readOnly=True)], shiftKnobs=[])
        result = inspect(archive(data))
        self.assertEqual(result.returncode, 0, result.stderr)
        self.assertEqual(json.loads(result.stdout), dict(name='Demo', version='1.0', architectures=['ARM32'],
                         knobs=['Tone', None, 'Meter (read-only)'], shiftKnobs=[]))

    def test_bad_packages(self):
        for data in (b'not a zip', archive({}), archive([]), archive(dict(knobs=[dict(label='Tone')])),
                     archive({}, 'mpc-plugin.json'), archive('x' * 65537)):
            self.assertEqual(inspect(data).returncode, 65)


if __name__ == '__main__':
    unittest.main()
