"""Read only bounded plugin.json manifests. Never extract the archive or load its binaries."""
import io
import json
import sys
import zipfile
import zlib


def text(value):
    if not isinstance(value, str) or not value.strip() or len(value) > 100 or not value.isprintable():
        raise ValueError('invalid manifest text')
    return value.strip()


def controls(items):
    if not isinstance(items, list) or len(items) > 16:
        raise ValueError('invalid controls')
    labels = []
    for item in items:
        if item is None or item == {}:
            labels.append(None)
            continue
        if not isinstance(item, dict):
            raise ValueError('invalid control')
        label = item.get('label')
        if item.get('readOnly') or item.get('meter'):
            labels.append(text(label or 'Meter') + ' (read-only)')
        else:
            labels.append(text(label) if label else None)
    return labels


def inspect(z):
    entries = z.infolist()
    manifests = [i for i in entries if i.filename.split('/')[-1] == 'plugin.json']
    if len(entries) > 2048 or not 1 <= len(manifests) <= 32:
        raise ValueError('invalid archive')
    if len({i.filename for i in entries}) != len(entries):
        raise ValueError('duplicate path')
    if sum(i.file_size for i in manifests) > 512 * 1024:
        raise ValueError('manifest budget exceeded')
    files = {i.filename for i in entries if i.file_size > 0 and not i.is_dir()}
    effects = [read_effect(z, entry, files) for entry in manifests]
    if len({effect['name'].casefold() for effect in effects}) != len(effects):
        raise ValueError('duplicate effect name')
    return effects[0] if len(effects) == 1 else effects


def invalid_constant(value):
    raise ValueError('invalid JSON number')


def read_effect(z, entry, files):
    if entry.flag_bits & 1 or entry.file_size > 65536 or entry.compress_type not in (zipfile.ZIP_STORED, zipfile.ZIP_DEFLATED):
        raise ValueError('unsupported manifest')
    with z.open(entry) as stream:
        m = json.loads(stream.read(65537).decode('utf-8-sig'), parse_constant=invalid_constant)
    if not isinstance(m, dict) or 'name' not in m or 'version' not in m:
        raise ValueError('invalid manifest')
    normal = controls(m.get('knobs', []))
    shift = controls(m.get('shiftKnobs', []))
    if not any(normal + shift):
        raise ValueError('no labelled controls')
    base = entry.filename[:-len('plugin.json')]
    builds = ['ARM' + bits for bits in ('32', '64') if m.get('file' + bits)
              and base + text(m['file' + bits]) in files]
    return dict(name=text(m['name']), version=text(m['version']), architectures=builds,
                knobs=normal, shiftKnobs=shift)


if __name__ == '__main__':
    try:
        with zipfile.ZipFile(io.BytesIO(sys.stdin.buffer.read(8 * 1024 * 1024))) as package:
            output = (json.dumps(inspect(package)) + '\n').encode('ascii')
            if len(output) > 256 * 1024:
                raise ValueError('output budget exceeded')
            sys.stdout.buffer.write(output)
    except (zipfile.BadZipFile, zlib.error, ValueError, RuntimeError, OSError, EOFError):
        sys.exit(65)
