import tempfile
import unittest
from pathlib import Path

from check_build_links import broken_links


class BuildLinks(unittest.TestCase):
    def test_subpath_and_responsive_media(self):
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            with self.assertRaises(ValueError):
                broken_links(root)
            (root / 'icon.png').touch()
            (root / 'index.html').write_text('<img srcset="/base/icon.png 1x, /base/missing.png 2x">'
                                             '<video poster="/icon.png"></video>')
            self.assertEqual(set(broken_links(root, '/base')), {
                'index.html: /base/missing.png', 'index.html: /icon.png'})

    def test_local_routes_anchors_and_media(self):
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            (root / 'entry').mkdir()
            (root / 'entry/index.html').write_text('<h1 id="info">Info</h1><img src="../a%20b.webp">')
            (root / 'a b.webp').touch()
            home = root / 'index.html'
            home.write_text('<a href="/entry/?x=1#info">OK</a><a href="https://example.org/">External</a>')
            self.assertEqual(broken_links(root), [])
            home.write_text('<a href="/entry/#gone">Bad</a><a href="/missing/">Lost</a>'
                            '<img src="/x.webp"><script src="/missing.js"></script>')
            self.assertEqual(set(broken_links(root)), {
                'index.html: /entry/#gone', 'index.html: /missing/',
                'index.html: /x.webp', 'index.html: /missing.js'})
