from pathlib import Path
import unittest

ROOT = Path(__file__).resolve().parents[1]
RUNTIME_FILES = (
    "index.html", "styles.css", "app.js", "theme.js", "README.md",
    "Dockerfile", "nginx.conf", "security-headers.conf", "robots.txt",
    "sitemap.xml", ".github/workflows/publish.yml", "favicon.svg",
)

class ConfigTests(unittest.TestCase):
    def test_runtime_identity_and_security(self):
        for name in RUNTIME_FILES:
            self.assertNotIn("techdelivery", (ROOT / name).read_text(encoding="utf-8").lower(), name)
        security = (ROOT / "security-headers.conf").read_text(encoding="utf-8")
        self.assertIn("form-action 'self'", security)
        self.assertNotIn("mailto:", security)
        self.assertIn("https://www.principaleng.eu/sitemap.xml", (ROOT / "robots.txt").read_text(encoding="utf-8"))
        self.assertIn("https://www.principaleng.eu/", (ROOT / "sitemap.xml").read_text(encoding="utf-8"))
        self.assertIn("ghcr.io/principaleng/principaleng-site", (ROOT / ".github/workflows/publish.yml").read_text(encoding="utf-8"))

    def test_styles_and_png_fallbacks(self):
        css = (ROOT / "styles.css").read_text(encoding="utf-8")
        for marker in (".contact-form", ".field-error", ".form-success", ".spinner"):
            self.assertNotIn(marker, css)
        for name in ("favicon-32.png", "apple-touch-icon.png", "icon-192.png", "icon-512.png"):
            self.assertEqual(b"\x89PNG\r\n\x1a\n", (ROOT / name).read_bytes()[:8], name)

if __name__ == "__main__":
    unittest.main()
