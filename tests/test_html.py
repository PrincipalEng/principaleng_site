from pathlib import Path
import unittest

ROOT = Path(__file__).resolve().parents[1]

class HtmlTests(unittest.TestCase):
    def setUp(self):
        self.html = (ROOT / "index.html").read_text(encoding="utf-8")

    def test_structure_and_contact_removal(self):
        self.assertNotIn("<form", self.html.lower())
        for marker in ("contact-form", "form-wrap", "form-success", "f-name"):
            self.assertNotIn(marker, self.html)
        for section in ("services", "process", "experience", "about", "contact"):
            self.assertIn('id="%s"' % section, self.html)
        for href in ("#services", "#experience", "#about", "#contact", "mailto:info@principaleng.eu"):
            self.assertIn('href="%s"' % href, self.html)

    def test_cv_download_and_aligned_copy(self):
        self.assertIn('href="javier-arrieta-cv.pdf"', self.html)
        self.assertIn("download", self.html)
        self.assertTrue((ROOT / "javier-arrieta-cv.pdf").read_bytes().startswith(b"%PDF"))
        for text in ("25+", "500 TB/day", "90+", "Scala", "Kafka", "Kubernetes", "Rust", "Java/JVM", "Nix"):
            self.assertIn(text, self.html)
        self.assertIn("Principal Engineering", self.html)
        self.assertNotIn("Techdelivery", self.html)

if __name__ == "__main__":
    unittest.main()
