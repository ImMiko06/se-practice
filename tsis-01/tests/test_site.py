from pathlib import Path
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from threading import Thread
from urllib.error import HTTPError
from urllib.request import urlopen
import re
import unittest

ROOT = Path(__file__).resolve().parents[1] / "site"
HTML = (ROOT / "index.html").read_text(encoding="utf-8")
CSS = (ROOT / "assets/css/style.css").read_text(encoding="utf-8")
APP = (ROOT / "assets/js/app.js").read_text(encoding="utf-8")
LOCALES = (ROOT / "assets/js/locales.js").read_text(encoding="utf-8")

class QuietHandler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(ROOT), **kwargs)
    def log_message(self, *args):
        pass

class PortfolioChecks(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.server = ThreadingHTTPServer(("127.0.0.1", 0), QuietHandler)
        cls.thread = Thread(target=cls.server.serve_forever, daemon=True)
        cls.thread.start()
        cls.base = f"http://127.0.0.1:{cls.server.server_port}"
    @classmethod
    def tearDownClass(cls):
        cls.server.shutdown()
        cls.server.server_close()
        cls.thread.join(timeout=2)

    def test_01_navigation_targets_exist(self):
        ids = set(re.findall(r'id="([^"]+)"', HTML))
        hrefs = re.findall(r'<a[^>]+href="#([^"]+)"', HTML)
        self.assertTrue(hrefs)
        self.assertTrue(set(hrefs) <= ids)

    def test_02_three_locale_controls_exist(self):
        self.assertTrue(all(f'data-lang="{code}"' in HTML for code in ("kk", "ru", "en")))

    def test_03_all_locale_dictionaries_have_same_keys(self):
        locale_keys = {}
        for lang in ("kk", "ru", "en"):
            match = re.search(rf"\b{lang}:\{{(.*?)\}}", LOCALES, re.S)
            self.assertIsNotNone(match)
            locale_keys[lang] = set(re.findall(r"([A-Za-z][A-Za-z0-9]*):", match.group(1)))
        self.assertEqual(locale_keys["kk"], locale_keys["ru"])
        self.assertEqual(locale_keys["ru"], locale_keys["en"])
        self.assertIn("navLabel", locale_keys["en"])
        self.assertIn("visualAlt", locale_keys["en"])

    def test_04_validation_message_is_localized_and_accessible(self):
        self.assertIn('id="language-status"', HTML)
        self.assertIn('role="status" aria-live="polite"', HTML)
        self.assertEqual(LOCALES.count("languageError:"), 3)
        self.assertIn("languageError", APP)

    def test_05_switch_updates_document_language_and_metadata(self):
        self.assertIn("document.documentElement.lang = lang", APP)
        self.assertIn("document.title =", APP)
        self.assertIn("meta[name=\"description\"]", APP)

    def test_06_switch_does_not_navigate_away_from_current_section(self):
        self.assertNotRegex(APP, r"location\.(href|assign|replace)\s*=")
        self.assertIn("addEventListener('click'", APP)

    def test_07_mobile_layout_breakpoint_exists(self):
        self.assertRegex(CSS, r"@media\s*\(max-width:\s*720px\)")
        self.assertIn("grid-template-columns:1fr", CSS)

    def test_08_keyboard_accessibility_hooks_exist(self):
        self.assertIn('href="#main"', HTML)
        self.assertIn("focus-visible", CSS)
        self.assertIn('aria-expanded="false"', HTML)
        self.assertIn('aria-controls="main-nav"', HTML)

    def test_09_external_repository_link_is_safe(self):
        self.assertIn('target="_blank" rel="noopener noreferrer"', HTML)
        self.assertIn("github.com/ImMiko06/se-practice", HTML)

    def test_10_no_form_collects_visitor_data(self):
        self.assertNotRegex(HTML.lower(), r"<form\b|<input\b|<textarea\b")
        self.assertIn("privacyText", LOCALES)

    def test_11_no_image_lacks_alt_text(self):
        images = re.findall(r"<img\b[^>]*>", HTML, re.I)
        self.assertTrue(all(re.search(r"\balt=", image, re.I) for image in images))
        self.assertIn('aria-label="Abstract hills and rising sun illustration"', HTML)

    def test_12_static_assets_are_served_over_local_http(self):
        for path in ("/", "/assets/css/style.css", "/assets/js/locales.js", "/assets/js/app.js"):
            with urlopen(self.base + path) as response:
                self.assertEqual(response.status, 200, path)

    def test_13_missing_route_returns_404(self):
        with self.assertRaises(HTTPError) as error:
            urlopen(self.base + "/missing-route")
        self.assertEqual(error.exception.code, 404)

    def test_14_language_update_preserves_decorative_link_arrow(self):
        self.assertIn("firstChild.nodeValue", APP)
        self.assertIn('span[aria-hidden="true"]', APP)

    def test_15_source_contains_no_student_id_or_phone_number(self):
        all_source = "\n".join(p.read_text(encoding="utf-8") for p in ROOT.rglob("*.*"))
        self.assertNotIn("24B031740", all_source)
        self.assertNotRegex(all_source, r"\b\+?\d[\d ()-]{8,}\d\b")

if __name__ == "__main__":
    unittest.main(verbosity=2)
