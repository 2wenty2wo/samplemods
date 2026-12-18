"""Read bounded manifests and, for repairs only, ELF headers. Never extract or execute."""
import io
import json
import stat
import struct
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


def inspect(z, repair=False):
    entries = z.infolist()
    manifests = [i for i in entries if i.filename.split('/')[-1] == 'plugin.json']
    if len(entries) > (2048 if repair else 4096) or not 1 <= len(manifests) <= 32:
        raise ValueError('invalid archive')
    if len({i.filename for i in entries}) != len(entries):
        raise ValueError('duplicate path')
    if repair:
        for entry in entries:
            path = entry.orig_filename
            kind = stat.S_IFMT(entry.external_attr >> 16)
            if (kind not in (0, stat.S_IFDIR if entry.is_dir() else stat.S_IFREG)
                    or path != entry.filename or '\\' in path or ':' in path
                    or any(part in ('', '.', '..') for part in path.removesuffix('/').split('/'))):
                raise ValueError('unsafe archive member')
    if sum(i.file_size for i in manifests) > 512 * 1024:
        raise ValueError('manifest budget exceeded')
    files = {i.filename for i in entries if i.file_size > 0 and not i.is_dir()}
    effects = [read_effect(z, entry, files, repair) for entry in manifests]
    if len({effect['name'].casefold() for effect in effects}) != len(effects):
        raise ValueError('duplicate effect name')
    return effects[0] if len(effects) == 1 else effects


def invalid_constant(value):
    raise ValueError('invalid JSON number')


def verify_arm64(z, entry):
    if entry.flag_bits & 1 or entry.compress_type not in (zipfile.ZIP_STORED, zipfile.ZIP_DEFLATED):
        raise ValueError('unsupported binary')
    with z.open(entry) as stream:
        header = stream.read(64)
    # ELF64, little endian, current version; ET_DYN, EM_AARCH64, EV_CURRENT, e_ehsize.
    if (len(header) != 64 or not header.startswith(b'\x7fELF\x02\x01\x01')
            or struct.unpack_from('<HHI28xH', header, 16) != (3, 183, 1, 64)):
        raise ValueError('invalid ARM64 shared object')


def read_effect(z, entry, files, repair):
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
    if repair:
        name = text(m.get('file64'))
        path = base + name
        if name != m['file64'] or path not in files:
            raise ValueError('missing ARM64 build')
        verify_arm64(z, z.getinfo(path))
        builds = ['ARM64']
    else:
        builds = ['ARM' + bits for bits in ('32', '64') if m.get('file' + bits)
                  and base + text(m['file' + bits]) in files]
    return dict(name=text(m['name']), version=text(m['version']), architectures=builds,
                knobs=normal, shiftKnobs=shift)


if __name__ == '__main__':
    try:
        # zipfile builds the whole directory before we can check its entry count.
        if sys.platform == 'linux':
            import resource
            soft, hard = resource.getrlimit(resource.RLIMIT_AS)
            ceiling = 192 * 1024 * 1024
            if soft == resource.RLIM_INFINITY or soft > ceiling:
                resource.setrlimit(resource.RLIMIT_AS, (ceiling, hard))
        repair = '--repair' in sys.argv
        limit = (8 if repair else 24) * 1024 * 1024
        data = sys.stdin.buffer.read(limit + 1)
        if len(data) > limit:
            raise ValueError('input budget exceeded')
        with zipfile.ZipFile(io.BytesIO(data)) as package:
            output = (json.dumps(inspect(package, repair)) + '\n').encode('ascii')
            if len(output) > 256 * 1024:
                raise ValueError('output budget exceeded')
            sys.stdout.buffer.write(output)
    except (zipfile.BadZipFile, zlib.error, ValueError, RuntimeError, OSError, EOFError, MemoryError):
        sys.exit(65)
