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

    def test_publish_only_runs_for_valid_release_tags(self):
        workflow = (ROOT / ".github/workflows/publish.yml").read_text(encoding="utf-8")
        self.assertIn("release:\n    types: [published]", workflow)
        self.assertNotIn("workflow_dispatch:", workflow)
        self.assertNotIn("  push:\n", workflow)
        self.assertIn("github.event.release.tag_name", workflow)
        self.assertIn("ref: ${{ github.event.release.tag_name }}", workflow)
        self.assertIn("^v([0-9]+\\.[0-9]+\\.[0-9]+)$", workflow)

    def test_publish_builds_amd64_and_arm64(self):
        workflow = (ROOT / ".github/workflows/publish.yml").read_text(encoding="utf-8")
        self.assertIn("platforms: linux/amd64,linux/arm64", workflow)
        # The Dockerfile is COPY-only, so buildx needs no emulation.
        self.assertNotIn("setup-qemu-action", workflow)

    def test_publish_uses_release_version_and_latest_tags(self):
        workflow = (ROOT / ".github/workflows/publish.yml").read_text(encoding="utf-8")
        self.assertIn("type=raw,value=${{ steps.release.outputs.version }}", workflow)
        self.assertIn("type=raw,value=latest", workflow)
        self.assertNotIn("type=sha", workflow)

    def test_styles_and_png_fallbacks(self):
        css = (ROOT / "styles.css").read_text(encoding="utf-8")
        for marker in (".contact-form", ".field-error", ".form-success", ".spinner"):
            self.assertNotIn(marker, css)
        for name in ("favicon-32.png", "apple-touch-icon.png", "icon-192.png", "icon-512.png"):
            self.assertEqual(b"\x89PNG\r\n\x1a\n", (ROOT / name).read_bytes()[:8], name)

    def test_dockerfile_serves_the_cv(self):
        dockerfile = (ROOT / "Dockerfile").read_text(encoding="utf-8")
        copy_lines = [line for line in dockerfile.splitlines() if line.startswith("COPY ")]
        self.assertTrue(
            any("javier-arrieta-cv.pdf" in line and "/usr/share/nginx/html/" in line for line in copy_lines),
            "Dockerfile must copy javier-arrieta-cv.pdf into /usr/share/nginx/html/",
        )

    def test_mobile_layout_and_reduced_motion(self):
        css = (ROOT / "styles.css").read_text(encoding="utf-8")
        self.assertIn("@media (max-width: 767px)", css)
        mobile = css.split("@media (max-width: 767px)", 1)[1].split("@media", 1)[0]
        self.assertIn(".process-grid { grid-template-columns: 1fr; }", mobile)
        self.assertIn("@media (prefers-reduced-motion: reduce)", css)
        self.assertIn("scroll-behavior: auto", css)

    def test_reduced_motion_disables_transitions_and_animations(self):
        css = (ROOT / "styles.css").read_text(encoding="utf-8")
        reduced_motion = css.split("@media (prefers-reduced-motion: reduce)", 1)[1].split("\n}", 1)[0]
        self.assertIn("*, *::before, *::after", reduced_motion)
        self.assertIn("transition-duration: 1ms !important", reduced_motion)
        self.assertIn("animation-duration: 1ms !important", reduced_motion)

if __name__ == "__main__":
    unittest.main()
