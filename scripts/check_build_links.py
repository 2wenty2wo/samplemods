"""Check prerendered pages against the build inventory without network requests."""
import os
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote, urljoin, urlsplit


class Page(HTMLParser):
    def __init__(self):
        super().__init__()
        self.ids = set()
        self.links = set()

    def handle_starttag(self, tag, attrs):
        for key, value in attrs:
            if key == 'id' or (tag == 'a' and key == 'name'):
                self.ids.add(value)
            elif key in ('href', 'src', 'poster', 'action') and value:
                self.links.add(value)
            elif key == 'srcset' and value and 'data:' not in value:
                self.links.update(part.split()[0] for part in value.split(',') if part.strip())


def broken_links(root, base=''):
    files = {p.relative_to(root).as_posix() for p in root.rglob('*') if p.is_file()}
    if 'index.html' not in files:
        raise ValueError('Missing build/index.html')
    prefix = base.rstrip('/') + '/'
    pages = {}
    for path in sorted(files):
        if path.endswith('.html'):
            page = Page()
            page.feed((root / path).read_text(encoding='utf-8'))
            page.close()
            pages[path] = page

    errors = []
    for path, page in pages.items():
        for link in sorted(page.links):
            url = urlsplit(urljoin(prefix + path, link))
            if url.scheme or url.netloc:
                continue
            target = unquote(url.path)
            if not target.startswith(prefix):
                errors.append(f'{path}: {link}')
                continue
            target = target[len(prefix):]
            if target not in files:
                target = target.rstrip('/') + ('/' if target else '') + 'index.html'
            fragment = unquote(url.fragment)
            if target not in files or (fragment and target in pages and fragment not in pages[target].ids):
                errors.append(f'{path}: {link}')
    return errors


if __name__ == '__main__':
    missing = broken_links(Path('build'), os.environ.get('BASE_PATH', ''))
    if missing:
        raise SystemExit(f'{len(missing)} broken local references:\n' + '\n'.join(missing[:20]))
    print('Local links, fragments and media passed.')
