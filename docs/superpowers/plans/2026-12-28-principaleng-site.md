# Principal Engineering Site Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [x]`) syntax for tracking.

**Goal:** Migrate the static Techdelivery site into `principaleng_site` as a CV-aligned Principal Engineering site with simpler layout and copy, no contact form, and a downloadable CV.

**Architecture:** Preserve the dependency-free HTML/CSS/JavaScript site and nginx image. Copy the source working files without Git metadata, then replace the page, translations, styles, and repo-local configuration in small testable increments.

**Tech Stack:** Plain HTML, CSS, JavaScript, nginx, Docker, Python standard-library `unittest`.

**Spec:** `docs/superpowers/specs/2026-12-28-principaleng-site-design.md`

## Global Constraints

- Brand: **Principal Engineering**.
- Canonical URL: **https://www.principaleng.eu/**.
- Contact email: **info@principaleng.eu**.
- Source: `/Users/javier/code/techdelivery_site`; leave it unchanged.
- Destination: `/Users/javier/code/principaleng_site`; use the approved direct-workspace exception because there was no `origin/main` when the task started.
- Include the supplied CV as `javier-arrieta-cv.pdf` and link it with a download attribute.
- Use CV facts: 25+ years, Lead Principal Engineer at Oracle, 500 TB/day across 90+ regions.
- Preserve EN/ES, responsive layout, mobile navigation, dark mode, and the no-build-step architecture.
- Do not push, deploy, change cluster manifests, or edit another repository without separate explicit confirmation.

## Review Focus

1. Old Techdelivery names or URLs remaining in runtime files — covered by `tests/test_config.py`.
2. Form markup, JavaScript, CSS, translations, or `mailto:` CSP remaining — covered by `tests/test_html.py`, `tests/test_i18n.py`, and `tests/test_config.py`.
3. Missing English or Spanish keys for HTML text and accessibility labels — covered by `tests/test_i18n.py`.
4. CV PDF missing or its download link absent — covered by `tests/test_html.py` and `tests/test_config.py`.
5. Mobile navigation, dark mode, or responsive layout regressing — covered by the manual browser checks in Task 5.

---

### Task 1: Copy the clean static-site baseline

**Files:**
- Create: all runtime files copied from `/Users/javier/code/techdelivery_site` into `/Users/javier/code/principaleng_site`, excluding `.git`.
- Create: `/Users/javier/code/principaleng_site/javier-arrieta-cv.pdf`.

- [x] **Step 1: Copy the source files without Git metadata**

Run under bash:

```bash
mkdir -p /Users/javier/code/principaleng_site/.github/workflows
cp /Users/javier/code/techdelivery_site/index.html /Users/javier/code/techdelivery_site/styles.css /Users/javier/code/techdelivery_site/app.js /Users/javier/code/techdelivery_site/theme.js /Users/javier/code/techdelivery_site/README.md /Users/javier/code/techdelivery_site/Dockerfile /Users/javier/code/techdelivery_site/nginx.conf /Users/javier/code/techdelivery_site/security-headers.conf /Users/javier/code/techdelivery_site/robots.txt /Users/javier/code/techdelivery_site/sitemap.xml /Users/javier/code/techdelivery_site/.gitignore /Users/javier/code/principaleng_site/
cp /Users/javier/code/techdelivery_site/favicon.svg /Users/javier/code/techdelivery_site/favicon-32.png /Users/javier/code/techdelivery_site/apple-touch-icon.png /Users/javier/code/techdelivery_site/icon-192.png /Users/javier/code/techdelivery_site/icon-512.png /Users/javier/code/principaleng_site/
cp /Users/javier/code/techdelivery_site/.github/workflows/publish.yml /Users/javier/code/principaleng_site/.github/workflows/publish.yml
cp /Users/javier/Downloads/2026-12_Javier_Arrieta_CV_principal-architect.pdf /Users/javier/code/principaleng_site/javier-arrieta-cv.pdf
```

- [x] **Step 2: Verify the copied baseline**

Run:

```bash
test -f /Users/javier/code/principaleng_site/index.html
test -f /Users/javier/code/principaleng_site/app.js
test -f /Users/javier/code/principaleng_site/javier-arrieta-cv.pdf
```

Expected: all commands exit 0; no source Git metadata was copied.

- [x] **Step 3: Commit the baseline**

```bash
git -C /Users/javier/code/principaleng_site add .
git -C /Users/javier/code/principaleng_site commit -m "chore: migrate static site baseline"
```

---

### Task 2: Rebuild the page and add HTML regression tests

**Files:**
- Create: `/Users/javier/code/principaleng_site/tests/__init__.py` (empty).
- Create: `/Users/javier/code/principaleng_site/tests/test_html.py`.
- Modify: `/Users/javier/code/principaleng_site/index.html` using Appendix A.

**Interfaces:**
- Consumes: the copied baseline files and `javier-arrieta-cv.pdf`.
- Produces: the final semantic section IDs and the relative CV download URL used by later tasks.

- [x] **Step 1: Write the failing HTML tests**

```python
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
```

- [x] **Step 2: Run the tests and confirm they fail**

From `/Users/javier/code/principaleng_site`:

```bash
python3 -m unittest tests.test_html -v
```

Expected: FAIL because the copied page still contains the old page and form.

- [x] **Step 3: Replace `index.html` with Appendix A**

Use the complete document in Appendix A; do not retain the old contact form or old navigation labels.

- [x] **Step 4: Run the HTML tests**

```bash
python3 -m unittest tests.test_html -v
```

Expected: PASS.

- [x] **Step 5: Commit the page and tests**

```bash
git -C /Users/javier/code/principaleng_site add index.html tests/__init__.py tests/test_html.py
git -C /Users/javier/code/principaleng_site commit -m "feat: rebuild Principal Engineering page"
```

---

### Task 3: Replace translations and remove form JavaScript

**Files:**
- Create: `/Users/javier/code/principaleng_site/tests/test_i18n.py`.
- Modify: `/Users/javier/code/principaleng_site/app.js` using Appendix B.
- Modify: `/Users/javier/code/principaleng_site/theme.js` to use `pe-theme` instead of `td-theme`.

**Interfaces:**
- Consumes: every `data-i18n` and `data-i18n-aria` key in Appendix A.
- Produces: the complete EN/ES dictionary, `pe-lang` storage key, and `pe-theme` storage key.

- [x] **Step 1: Write the failing translation tests**

```python
from pathlib import Path
import re
import unittest

ROOT = Path(__file__).resolve().parents[1]

class I18nTests(unittest.TestCase):
    def test_all_html_keys_exist_in_both_languages(self):
        html = (ROOT / "index.html").read_text(encoding="utf-8")
        js = (ROOT / "app.js").read_text(encoding="utf-8")
        i18n = js.split("var I18N = {", 1)[1].split("var LANG_KEY", 1)[0]
        en, es = i18n.split("es: {", 1)
        key_pattern = re.compile(r'"([A-Za-z0-9.]+)"\s*:')
        en_keys = set(key_pattern.findall(en))
        es_keys = set(key_pattern.findall(es))
        html_keys = set(re.findall(r'data-i18n(?:-aria|-ph)?="([^"]+)"', html))
        self.assertEqual(set(), html_keys - en_keys)
        self.assertEqual(set(), html_keys - es_keys)

    def test_form_code_and_old_storage_keys_are_gone(self):
        js = (ROOT / "app.js").read_text(encoding="utf-8")
        theme = (ROOT / "theme.js").read_text(encoding="utf-8")
        for marker in ("contact-form", "form-wrap", "form-success", "submitForm", "MAILTO", "td-lang", "td-theme"):
            self.assertNotIn(marker, js + theme)
        self.assertIn("pe-lang", js)
        self.assertIn("pe-theme", js + theme)
        self.assertIn("Descargar CV", js)
        self.assertIn("Más de 25 años", js)

if __name__ == "__main__":
    unittest.main()
```

- [x] **Step 2: Run the tests and confirm they fail**

```bash
python3 -m unittest tests.test_i18n -v
```

Expected: FAIL because the old JavaScript does not contain the new dictionary or keys.

- [x] **Step 3: Replace `app.js` with Appendix B and update `theme.js`**

In `theme.js`, replace `localStorage.getItem("td-theme")` with `localStorage.getItem("pe-theme")`.

- [x] **Step 4: Run translation and syntax checks**

```bash
python3 -m unittest tests.test_i18n -v
node --check app.js
node --check theme.js
```

Expected: all commands pass; if Node.js is unavailable, report that syntax check as not run rather than installing it.

- [x] **Step 5: Commit the JavaScript and tests**

```bash
git -C /Users/javier/code/principaleng_site add app.js theme.js tests/test_i18n.py
git -C /Users/javier/code/principaleng_site commit -m "feat: add Principal Engineering translations"
```

---

### Task 4: Finish styles, security, deployment metadata, and icons

**Files:**
- Create: `/Users/javier/code/principaleng_site/tests/test_config.py`.
- Create: `/Users/javier/code/principaleng_site/scripts/generate_icons.py` using Appendix D.
- Modify: `styles.css`, `security-headers.conf`, `robots.txt`, `sitemap.xml`, `README.md`, `Dockerfile`, `.github/workflows/publish.yml`, `favicon.svg`, and the four PNG icons.

**Interfaces:**
- Produces: canonical URLs, `form-action 'self'`, the Principal Engineering image name, and valid PNG fallbacks.

- [x] **Step 1: Write the failing configuration tests**

```python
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
```

- [x] **Step 2: Run the tests and confirm they fail**

```bash
python3 -m unittest tests.test_config -v
```

Expected: FAIL because the copied configuration and assets still contain the old identity.

- [x] **Step 3: Apply the exact configuration changes**

Replace `security-headers.conf` with the complete file:

```nginx
# Security response headers, included from every location block.
# HSTS is narrow because the canonical host is controlled by this site.
# CSP remains strict: all scripts and styles are local; no form submission is allowed.
add_header Strict-Transport-Security "max-age=31536000" always;
add_header Content-Security-Policy "default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self' data:; font-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'" always;
add_header X-Content-Type-Options "nosniff" always;
add_header X-Frame-Options "DENY" always;
add_header Referrer-Policy "strict-origin-when-cross-origin" always;
add_header Permissions-Policy "camera=(), microphone=(), geolocation=(), payment=()" always;
```

Replace `robots.txt` with:

```text
# https://www.principaleng.eu/robots.txt
# Public marketing site: crawl everything, there is nothing private here.
User-agent: *
Allow: /

Sitemap: https://www.principaleng.eu/sitemap.xml
```

Replace `sitemap.xml` with:

```xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://www.principaleng.eu/</loc>
    <lastmod>2026-12-28</lastmod>
    <changefreq>monthly</changefreq>
  </url>
</urlset>
```

In `.github/workflows/publish.yml`, replace the image value with:

```yaml
images: ghcr.io/principaleng/principaleng-site
```

Then replace the two stale deployment comments so they no longer describe the old site's cluster wiring:

- Header comment: replace `# The cluster (k8s-titan) pins the resulting image by digest.` with `# Cluster deployment is a separate, explicitly approved operation; no cluster currently pins this image.`
- Digest step: replace `run: echo "Cluster pins this image by digest -> ${{ steps.build.outputs.digest }}"` with `run: echo "Built image digest -> ${{ steps.build.outputs.digest }}"`

In `Dockerfile`, replace the header comment `# Same shape as the cluster's other static hosts (vert-sh, bentopdf).` with `# Standalone marketing site; cluster deployment is a separate, explicitly approved operation.`

Replace `README.md` with:

````markdown
# Principal Engineering — marketing site

Single-page bilingual (EN/ES) marketing site for Principal Engineering, the principal software and systems architecture practice of Javier Arrieta.

No build step and no runtime dependencies: plain HTML, CSS and JavaScript.

## Structure

| File | Purpose |
|---|---|
| `index.html` | Page markup; all translatable text uses `data-i18n` keys |
| `styles.css` | Design tokens and responsive layout |
| `app.js` | EN/ES translations, navigation, and dark-mode behavior |
| `theme.js` | Applies the saved theme before first paint |
| `javier-arrieta-cv.pdf` | Downloadable CV |
| `tests/` | Standard-library static regression tests |

## Preview locally

```sh
python3 -m http.server 8080
```

Run the checks with:

```sh
python3 -m unittest discover -s tests -v
node --check app.js
node --check theme.js
```

## Deployment

Canonical site: **https://www.principaleng.eu/**.

The GitHub Actions workflow builds an nginx image and publishes it to `ghcr.io/principaleng/principaleng-site`. Deployment to the cluster is a separate, explicitly approved operation.

Local container test:

```sh
docker build -t pe .
docker run -p 8080:8080 pe
```
````

In `styles.css`, change the header comment to `Principal Engineering — Modern Minimal design system`, remove the dark-mode `.form-success` rule, replace the entire Contact section (from `/* ============ Contact ============ */` up to the Footer comment) with Appendix C, remove the Reveal motion section, remove the `.contact-grid` and `.form-row` responsive rules, and remove the `.service-list svg` rule (the new markup uses the `span.check` glyph styled in Appendix C, so the SVG rule is dead CSS).

Replace `favicon.svg` with:

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
  <title>Principal Engineering</title>
  <rect width="64" height="64" rx="14" fill="#2f62ff"/>
  <text x="32" y="41" text-anchor="middle" font-family="Arial, sans-serif" font-size="24" font-weight="700" fill="#ffffff">PE</text>
</svg>
```

The PNG fallbacks from Appendix D are intentionally simplified full-bleed square glyphs; exact visual parity with the rounded SVG mark is not required and is accepted as-is.

- [x] **Step 4: Generate and verify the PNG icons**

Create `scripts/generate_icons.py` using Appendix D, then run:

```bash
python3 /Users/javier/code/principaleng_site/scripts/generate_icons.py
python3 -m unittest tests.test_config -v
```

Expected: PASS and four valid PNG files.

- [x] **Step 5: Commit the configuration and assets**

```bash
git -C /Users/javier/code/principaleng_site add styles.css security-headers.conf robots.txt sitemap.xml README.md Dockerfile .github/workflows/publish.yml favicon.svg favicon-32.png apple-touch-icon.png icon-192.png icon-512.png scripts/generate_icons.py tests/test_config.py
git -C /Users/javier/code/principaleng_site commit -m "chore: complete Principal Engineering site identity"
```

---

### Task 5: Run the complete offline verification

- [x] **Step 1: Run all static tests**

From `/Users/javier/code/principaleng_site`:

```bash
python3 -m unittest discover -s tests -v
node --check app.js
node --check theme.js
git diff --check
```

Expected: all available commands pass. If Node.js is unavailable, record that limitation.

- [x] **Step 2: Check the rendered site locally**

```bash
python3 -m http.server 8080 --directory /Users/javier/code/principaleng_site
```

In a browser, check desktop and mobile widths, EN/ES switching, dark mode, mobile menu, all anchor links, `mailto:info@principaleng.eu`, LinkedIn, and the CV download. Stop the server afterward.

Verified with headless Chrome at desktop and mobile widths, including EN/ES labels, theme toggle, mobile menu and resize behavior, anchor/email/LinkedIn links, CV response, a fresh mobile load, and reduced-motion computed styles.

- [x] **Step 3: Check for leftover runtime references**

```bash
grep -RniE 'techdelivery|contact-form|form-wrap|form-success|submitForm|MAILTO' /Users/javier/code/principaleng_site --exclude-dir=.git --exclude-dir=docs --exclude-dir=tests || true
```

Expected: no output.

- [x] **Step 4: Build the image if Docker is available**

```bash
docker build -t pe /Users/javier/code/principaleng_site
```

Expected: successful build when Docker is installed; otherwise report that the build was not run.

- [x] **Step 5: Review and commit any remaining changes**

Run under bash:

```bash
git -C /Users/javier/code/principaleng_site status -sb
git -C /Users/javier/code/principaleng_site diff --check
if test -n "$(git -C /Users/javier/code/principaleng_site status --porcelain)"; then
  git -C /Users/javier/code/principaleng_site add .
  git -C /Users/javier/code/principaleng_site commit -m "test: verify Principal Engineering site"
fi
```

Expected: a clean working tree; if verification produced no changes, no commit is created. Do not push or deploy.

---

## Appendix A — complete `index.html`

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Principal Engineering — Principal software &amp; systems architecture</title>
  <meta name="description" content="Principal Engineering provides principal software and systems architecture, distributed systems, cloud platform engineering, and technical leadership.">
  <link rel="icon" href="favicon.svg" type="image/svg+xml">
  <link rel="icon" href="favicon-32.png" sizes="32x32">
  <link rel="apple-touch-icon" href="apple-touch-icon.png">
  <meta name="theme-color" media="(prefers-color-scheme: light)" content="#ffffff">
  <meta name="theme-color" media="(prefers-color-scheme: dark)" content="#0d0f13">
  <link rel="stylesheet" href="styles.css">
  <script src="theme.js"></script>
</head>
<body>
  <a class="skip-link" href="#main" data-i18n="a11y.skip">Skip to content</a>
  <header class="site-header">
    <div class="container nav-bar">
      <a class="brand" href="#top" data-i18n-aria="brand.home" aria-label="Principal Engineering — home">
        <svg class="brand-mark" viewBox="0 0 26 26" fill="none" aria-hidden="true">
          <rect x="1" y="1" width="24" height="24" rx="6" fill="var(--accent)"/>
          <text x="13" y="17" text-anchor="middle" font-family="Arial, sans-serif" font-size="9" font-weight="700" fill="var(--on-accent)">PE</text>
        </svg>
        <span>Principal Engineering</span>
      </a>
      <nav aria-label="Main navigation" data-i18n-aria="nav.mainLabel">
        <ul class="nav-links" id="nav-links">
          <li><a href="#services" data-i18n="nav.services">Services</a></li>
          <li><a href="#experience" data-i18n="nav.experience">Experience</a></li>
          <li><a href="#about" data-i18n="nav.about">About</a></li>
          <li><a href="#contact" data-i18n="nav.contact">Get in touch</a></li>
        </ul>
      </nav>
      <div class="nav-actions">
        <button class="theme-toggle" id="theme-toggle" type="button" data-i18n-aria="theme.toDark" aria-label="Switch to dark mode">
          <svg class="icon-moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M20 13.5A8.5 8.5 0 0 1 10.5 4a8.5 8.5 0 1 0 9.5 9.5z"/></svg>
          <svg class="icon-sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5 5l1.5 1.5M17.5 17.5 19 19M19 5l-1.5 1.5M6.5 17.5 5 19"/></svg>
        </button>
        <a class="social-link" href="https://www.linkedin.com/in/jarrieta/" target="_blank" rel="noopener" data-i18n-aria="social.linkedin" aria-label="LinkedIn profile">
          <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M4.98 3.5C4.98 4.88 3.87 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5zM.4 8.2h4.2V23H.4V8.2zm7.2 0h4.02v2.02h.06c.56-1.06 1.93-2.18 3.97-2.18 4.25 0 5.03 2.8 5.03 6.43V23h-4.2v-6.6c0-1.57-.03-3.6-2.2-3.6-2.2 0-2.54 1.72-2.54 3.49V23H7.6V8.2z"/></svg>
        </a>
        <div class="lang-toggle" role="group" data-i18n-aria="lang.label" aria-label="Language">
          <button type="button" data-lang="en" aria-pressed="true">EN</button>
          <button type="button" data-lang="es" aria-pressed="false">ES</button>
        </div>
        <a class="btn btn-primary" href="mailto:info@principaleng.eu" data-i18n="nav.cta">Get in touch</a>
        <button class="burger" id="menu-toggle" type="button" aria-expanded="false" aria-controls="nav-links" data-i18n-aria="menu.open" aria-label="Open menu">
          <svg class="icon-open" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>
          <svg class="icon-close" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>
        </button>
      </div>
    </div>
  </header>
  <main id="main">
    <section class="hero" id="top">
      <div class="container hero-grid">
        <div>
          <p class="eyebrow" data-i18n="hero.eyebrow">Principal software &amp; systems architecture</p>
          <h1 data-i18n="hero.title">Principal engineering for mission-critical systems.</h1>
          <p class="hero-sub" data-i18n="hero.sub">I design, scale, and operate distributed platforms—from architecture to production, with direct access to the engineer doing the work.</p>
          <div class="hero-ctas">
            <a class="btn btn-primary" href="mailto:info@principaleng.eu" data-i18n="hero.cta1">Discuss your project</a>
            <a class="btn btn-secondary" href="#services" data-i18n="hero.cta2">Explore services</a>
          </div>
          <ul class="hero-points">
            <li><span data-i18n="hero.p1">25+ years of experience</span></li>
            <li><span data-i18n="hero.p2">Distributed systems &amp; cloud</span></li>
            <li><span data-i18n="hero.p3">Technical leadership</span></li>
          </ul>
        </div>
        <div class="hero-figure">
          <div class="hero-panel" role="img" data-i18n-aria="panel.aria" aria-label="Credentials: 25+ years of experience, 500 TB/day ingestion, and 90+ regions">
            <div class="panel-head"><span class="panel-title">principal-engineering</span><span class="panel-week" data-i18n="panel.week">credentials</span></div>
            <ul class="panel-rows">
              <li><span class="panel-task" data-i18n="panel.years">25+ years</span><span class="pill pill-ok" data-i18n="panel.experience">experience</span></li>
              <li><span class="panel-task" data-i18n="panel.tbday">500 TB/day</span><span class="pill pill-ok" data-i18n="panel.ingestion">ingestion</span></li>
              <li><span class="panel-task" data-i18n="panel.regionsCount">90+ regions</span><span class="pill pill-merged" data-i18n="panel.regions">global reach</span></li>
              <li><span class="panel-task">Oracle</span><span class="pill pill-review" data-i18n="panel.currentRole">current role</span></li>
            </ul>
            <div class="panel-foot"><span class="panel-foot-item">Kafka</span><span class="panel-foot-item">Kubernetes</span><span class="panel-foot-item">Scala</span></div>
          </div>
        </div>
      </div>
    </section>
    <div class="stack"><div class="container stack-inner"><span class="stack-label" data-i18n="stack.label">Technologies</span><span class="stack-item">Scala</span><span class="stack-item">Kafka</span><span class="stack-item">Kubernetes</span><span class="stack-item">Rust</span><span class="stack-item">Java/JVM</span><span class="stack-item">AWS</span><span class="stack-item">GCP</span><span class="stack-item">OCI</span><span class="stack-item">Nix</span><span class="stack-item">GitOps</span></div></div>
    <section class="section" id="services">
      <div class="container">
        <div class="section-head"><p class="eyebrow" data-i18n="services.eyebrow">Services</p><h2 data-i18n="services.title">Architecture, platforms, and leadership.</h2><p data-i18n="services.sub">I help teams build and operate complex systems without losing sight of the people who run them.</p></div>
        <div class="services-grid">
          <article class="service-card"><h3 data-i18n="svc1.title">Distributed systems &amp; event streaming</h3><p data-i18n="svc1.desc">I design low-latency, high-throughput platforms with Kafka, Scala, and reactive systems.</p><ul class="service-list"><li><span class="check" aria-hidden="true">✓</span><span data-i18n="svc1.f1">Architecture and scalability reviews</span></li><li><span class="check" aria-hidden="true">✓</span><span data-i18n="svc1.f2">Event-driven design and migrations</span></li><li><span class="check" aria-hidden="true">✓</span><span data-i18n="svc1.f3">Reliability and observability</span></li></ul></article>
          <article class="service-card"><h3 data-i18n="svc2.title">Cloud &amp; platform engineering</h3><p data-i18n="svc2.desc">I build cloud-native platforms and declarative infrastructure that teams can operate.</p><ul class="service-list"><li><span class="check" aria-hidden="true">✓</span><span data-i18n="svc2.f1">Kubernetes and GitOps</span></li><li><span class="check" aria-hidden="true">✓</span><span data-i18n="svc2.f2">AWS, GCP, and OCI</span></li><li><span class="check" aria-hidden="true">✓</span><span data-i18n="svc2.f3">Nix and reproducible environments</span></li></ul></article>
          <article class="service-card"><h3 data-i18n="svc3.title">Technical leadership</h3><p data-i18n="svc3.desc">I lead cross-functional teams and make complex architecture decisions clear.</p><ul class="service-list"><li><span class="check" aria-hidden="true">✓</span><span data-i18n="svc3.f1">Architecture direction and coaching</span></li><li><span class="check" aria-hidden="true">✓</span><span data-i18n="svc3.f2">Cross-functional alignment</span></li><li><span class="check" aria-hidden="true">✓</span><span data-i18n="svc3.f3">Engineering enablement</span></li></ul></article>
          <article class="service-card"><h3 data-i18n="svc4.title">AI &amp; data infrastructure</h3><p data-i18n="svc4.desc">I apply AI and data engineering pragmatically, including local inference and evaluation.</p><ul class="service-list"><li><span class="check" aria-hidden="true">✓</span><span data-i18n="svc4.f1">LLM inference and workflows</span></li><li><span class="check" aria-hidden="true">✓</span><span data-i18n="svc4.f2">Data pipelines and analytics</span></li><li><span class="check" aria-hidden="true">✓</span><span data-i18n="svc4.f3">Monitoring and cost control</span></li></ul></article>
        </div>
      </div>
    </section>
    <section class="section process" id="process">
      <div class="container"><div class="section-head"><p class="eyebrow" data-i18n="process.eyebrow">How I work</p><h2 data-i18n="process.title">A clear path from architecture to operation.</h2><p data-i18n="process.sub">I keep the scope explicit, the feedback frequent, and the handover practical.</p></div><div class="process-grid">
        <div class="process-step"><span class="process-num">01</span><h3 data-i18n="step1.title">Architecture review</h3><p data-i18n="step1.desc">Understand the systems, constraints, and risks before changing course.</p></div>
        <div class="process-step"><span class="process-num">02</span><h3 data-i18n="step2.title">Focused proposal</h3><p data-i18n="step2.desc">Agree on deliverables, timeline, and success criteria.</p></div>
        <div class="process-step"><span class="process-num">03</span><h3 data-i18n="step3.title">Delivery partnership</h3><p data-i18n="step3.desc">Work in short feedback loops with working software and direct communication.</p></div>
        <div class="process-step"><span class="process-num">04</span><h3 data-i18n="step4.title">Handover &amp; support</h3><p data-i18n="step4.desc">Leave documentation, runbooks, and a team ready to operate.</p></div>
      </div></div>
    </section>
    <section class="section" id="experience">
      <div class="container"><div class="section-head"><p class="eyebrow" data-i18n="exp.eyebrow">Experience</p><h2 data-i18n="exp.title">25+ years building systems that matter.</h2><p data-i18n="exp.sub">I lead architecture for mission-critical distributed platforms, with a focus on reliability, scale, and operational excellence.</p></div>
        <div class="exp-grid"><div><div class="exp-stats"><div class="exp-stat"><span class="exp-num">25+</span><span class="exp-cap" data-i18n="exp.s1">years of experience</span></div><div class="exp-stat"><span class="exp-num">500</span><span class="exp-cap" data-i18n="exp.s2">TB/day ingestion</span></div><div class="exp-stat"><span class="exp-num">90+</span><span class="exp-cap" data-i18n="exp.s3">regions supported</span></div></div>
          <ol class="exp-timeline">
            <li class="exp-item"><span class="exp-when" data-i18n="exp.now">Present</span><div class="exp-what"><h3 data-i18n="exp.r1t">Lead Principal Engineer</h3><p class="exp-org">Oracle</p><p data-i18n="exp.r1d">Cloud SaaS Security &amp; Telemetry: end-to-end architecture for a platform processing 500 TB/day across 90+ regions.</p></div></li>
            <li class="exp-item"><span class="exp-when">2022 — 2023</span><div class="exp-what"><h3 data-i18n="exp.r2t">Staff Site Reliability Engineer</h3><p class="exp-org">Google</p><p data-i18n="exp.r2d">Google Cloud Platform: led global cloud bootstrapping architecture and engineering enablement.</p></div></li>
            <li class="exp-item"><span class="exp-when">2016 — 2022</span><div class="exp-what"><h3 data-i18n="exp.r3t">Principal Software Engineer</h3><p class="exp-org">Zalando SE</p><p data-i18n="exp.r3d">Led the Customer Data Platform monolith-to-microservices migration and the Scala Guild.</p></div></li>
          </ol></div>
          <aside class="exp-side"><div class="exp-card"><p class="exp-card-label" data-i18n="exp.eduLabel">Education</p><p class="exp-card-title" data-i18n="exp.eduTitle">MSc in Mechanical Engineering</p><p class="exp-card-meta">Universidad de Zaragoza</p></div></aside>
        </div>
      </div>
    </section>
    <section class="section team" id="about">
      <div class="container"><div class="section-head"><p class="eyebrow" data-i18n="about.eyebrow">About</p><h2 data-i18n="about.title">You work directly with me.</h2><p data-i18n="about.sub">Principal Engineering is a solo practice built around senior architecture, hands-on delivery, and clear technical leadership.</p></div>
        <div class="team-solo"><div class="avatar avatar-lg" aria-hidden="true">JA</div><div class="team-solo-body"><h3>Javier Arrieta</h3><p class="team-role" data-i18n="about.role">Founder &amp; Principal Software &amp; Systems Architect</p><p data-i18n="about.bio">I have 25+ years of experience designing, scaling, and rescuing mission-critical distributed platforms. Currently I lead end-to-end architecture for Oracle Cloud’s global SaaS security telemetry platform.</p><div class="team-solo-links"><a class="team-solo-link" href="https://www.linkedin.com/in/jarrieta/" target="_blank" rel="noopener" data-i18n="about.linkedin">LinkedIn</a><a class="team-solo-link cv-link" href="javier-arrieta-cv.pdf" download data-i18n="about.cv">Download CV</a></div></div></div>
      </div>
    </section>
    <section class="section" id="contact"><div class="container"><div class="contact-card"><p class="eyebrow" data-i18n="contact.eyebrow">Get in touch</p><h2 data-i18n="contact.title">Tell me about your platform.</h2><p data-i18n="contact.sub">Email me directly to discuss architecture, delivery, or technical leadership.</p><div class="contact-links"><a href="mailto:info@principaleng.eu">info@principaleng.eu</a><a href="https://www.linkedin.com/in/jarrieta/" target="_blank" rel="noopener" data-i18n="contact.linkedin">LinkedIn</a></div><p class="contact-location" data-i18n="contact.location">Remote · IE / UK / EU</p></div></div></section>
  </main>
  <footer class="site-footer"><div class="container footer-inner"><a class="brand" href="#top" data-i18n-aria="brand.home" aria-label="Principal Engineering — home"><span>Principal Engineering</span></a><nav class="footer-links" aria-label="Footer" data-i18n-aria="nav.footerLabel"><a href="#services" data-i18n="nav.services">Services</a><a href="#experience" data-i18n="nav.experience">Experience</a><a href="#about" data-i18n="nav.about">About</a><a href="#contact" data-i18n="nav.contact">Get in touch</a></nav><p class="footer-meta" data-i18n="footer.rights">© 2026 Principal Engineering. All rights reserved.</p></div></footer>
  <script src="app.js"></script>
</body>
</html>
```

## Appendix B — complete `app.js`

```javascript
/* Principal Engineering — EN/ES translations, navigation, and theme behavior */
(function () {
  "use strict";

  var I18N = {
    en: {
      "doc.title": "Principal Engineering — Principal software & systems architecture",
      "a11y.skip": "Skip to content",
      "brand.home": "Principal Engineering — home",
      "nav.services": "Services",
      "nav.experience": "Experience",
      "nav.about": "About",
      "nav.contact": "Get in touch",
      "nav.cta": "Get in touch",
      "nav.mainLabel": "Main navigation",
      "nav.footerLabel": "Footer",
      "theme.toDark": "Switch to dark mode",
      "theme.toLight": "Switch to light mode",
      "social.linkedin": "LinkedIn profile",
      "lang.label": "Language",
      "menu.open": "Open menu",
      "menu.close": "Close menu",
      "hero.eyebrow": "Principal software & systems architecture",
      "hero.title": "Principal engineering for mission-critical systems.",
      "hero.sub": "I design, scale, and operate distributed platforms—from architecture to production, with direct access to the engineer doing the work.",
      "hero.cta1": "Discuss your project",
      "hero.cta2": "Explore services",
      "hero.p1": "25+ years of experience",
      "hero.p2": "Distributed systems & cloud",
      "hero.p3": "Technical leadership",
      "panel.aria": "Credentials: 25+ years of experience, 500 TB/day ingestion, and 90+ regions",
      "panel.week": "credentials",
      "panel.years": "25+ years",
      "panel.tbday": "500 TB/day",
      "panel.regionsCount": "90+ regions",
      "panel.experience": "experience",
      "panel.ingestion": "ingestion",
      "panel.regions": "global reach",
      "panel.currentRole": "current role",
      "stack.label": "Technologies",
      "services.eyebrow": "Services",
      "services.title": "Architecture, platforms, and leadership.",
      "services.sub": "I help teams build and operate complex systems without losing sight of the people who run them.",
      "svc1.title": "Distributed systems & event streaming",
      "svc1.desc": "I design low-latency, high-throughput platforms with Kafka, Scala, and reactive systems.",
      "svc1.f1": "Architecture and scalability reviews",
      "svc1.f2": "Event-driven design and migrations",
      "svc1.f3": "Reliability and observability",
      "svc2.title": "Cloud & platform engineering",
      "svc2.desc": "I build cloud-native platforms and declarative infrastructure that teams can operate.",
      "svc2.f1": "Kubernetes and GitOps",
      "svc2.f2": "AWS, GCP, and OCI",
      "svc2.f3": "Nix and reproducible environments",
      "svc3.title": "Technical leadership",
      "svc3.desc": "I lead cross-functional teams and make complex architecture decisions clear.",
      "svc3.f1": "Architecture direction and coaching",
      "svc3.f2": "Cross-functional alignment",
      "svc3.f3": "Engineering enablement",
      "svc4.title": "AI & data infrastructure",
      "svc4.desc": "I apply AI and data engineering pragmatically, including local inference and evaluation.",
      "svc4.f1": "LLM inference and workflows",
      "svc4.f2": "Data pipelines and analytics",
      "svc4.f3": "Monitoring and cost control",
      "process.eyebrow": "How I work",
      "process.title": "A clear path from architecture to operation.",
      "process.sub": "I keep the scope explicit, the feedback frequent, and the handover practical.",
      "step1.title": "Architecture review",
      "step1.desc": "Understand the systems, constraints, and risks before changing course.",
      "step2.title": "Focused proposal",
      "step2.desc": "Agree on deliverables, timeline, and success criteria.",
      "step3.title": "Delivery partnership",
      "step3.desc": "Work in short feedback loops with working software and direct communication.",
      "step4.title": "Handover & support",
      "step4.desc": "Leave documentation, runbooks, and a team ready to operate.",
      "exp.eyebrow": "Experience",
      "exp.title": "25+ years building systems that matter.",
      "exp.sub": "I lead architecture for mission-critical distributed platforms, with a focus on reliability, scale, and operational excellence.",
      "exp.s1": "years of experience",
      "exp.s2": "TB/day ingestion",
      "exp.s3": "regions supported",
      "exp.now": "Present",
      "exp.r1t": "Lead Principal Engineer",
      "exp.r1d": "Cloud SaaS Security & Telemetry: end-to-end architecture for a platform processing 500 TB/day across 90+ regions.",
      "exp.r2t": "Staff Site Reliability Engineer",
      "exp.r2d": "Google Cloud Platform: led global cloud bootstrapping architecture and engineering enablement.",
      "exp.r3t": "Principal Software Engineer",
      "exp.r3d": "Led the Customer Data Platform monolith-to-microservices migration and the Scala Guild.",
      "exp.eduLabel": "Education",
      "exp.eduTitle": "MSc in Mechanical Engineering",
      "about.eyebrow": "About",
      "about.title": "You work directly with me.",
      "about.sub": "Principal Engineering is a solo practice built around senior architecture, hands-on delivery, and clear technical leadership.",
      "about.role": "Founder & Principal Software & Systems Architect",
      "about.bio": "I have 25+ years of experience designing, scaling, and rescuing mission-critical distributed platforms. Currently I lead end-to-end architecture for Oracle Cloud’s global SaaS security telemetry platform.",
      "about.linkedin": "LinkedIn",
      "about.cv": "Download CV",
      "contact.eyebrow": "Get in touch",
      "contact.title": "Tell me about your platform.",
      "contact.sub": "Email me directly to discuss architecture, delivery, or technical leadership.",
      "contact.linkedin": "LinkedIn",
      "contact.location": "Remote · IE / UK / EU",
      "footer.rights": "© 2026 Principal Engineering. All rights reserved."
    },
    es: {
      "doc.title": "Principal Engineering — Arquitectura principal de software y sistemas",
      "a11y.skip": "Saltar al contenido",
      "brand.home": "Principal Engineering — inicio",
      "nav.services": "Servicios",
      "nav.experience": "Experiencia",
      "nav.about": "Sobre mí",
      "nav.contact": "Contacto",
      "nav.cta": "Hablemos",
      "nav.mainLabel": "Navegación principal",
      "nav.footerLabel": "Pie de página",
      "theme.toDark": "Cambiar a modo oscuro",
      "theme.toLight": "Cambiar a modo claro",
      "social.linkedin": "Perfil de LinkedIn",
      "lang.label": "Idioma",
      "menu.open": "Abrir menú",
      "menu.close": "Cerrar menú",
      "hero.eyebrow": "Arquitectura principal de software y sistemas",
      "hero.title": "Ingeniería principal para sistemas críticos.",
      "hero.sub": "Diseño, escalo y opero plataformas distribuidas —de la arquitectura a producción—, con acceso directo al ingeniero que realiza el trabajo.",
      "hero.cta1": "Hablemos de tu proyecto",
      "hero.cta2": "Ver servicios",
      "hero.p1": "Más de 25 años de experiencia",
      "hero.p2": "Sistemas distribuidos y cloud",
      "hero.p3": "Liderazgo técnico",
      "panel.aria": "Credenciales: más de 25 años de experiencia, ingesta de 500 TB/día y 90+ regiones",
      "panel.week": "credenciales",
      "panel.years": "25+ años",
      "panel.tbday": "500 TB/día",
      "panel.regionsCount": "90+ regiones",
      "panel.experience": "experiencia",
      "panel.ingestion": "ingesta",
      "panel.regions": "alcance global",
      "panel.currentRole": "rol actual",
      "stack.label": "Tecnologías",
      "services.eyebrow": "Servicios",
      "services.title": "Arquitectura, plataformas y liderazgo.",
      "services.sub": "Te ayudo a construir y operar sistemas complejos sin perder de vista a las personas que los operan.",
      "svc1.title": "Sistemas distribuidos y streaming de eventos",
      "svc1.desc": "Diseño plataformas de baja latencia y alto rendimiento con Kafka, Scala y sistemas reactivos.",
      "svc1.f1": "Revisiones de arquitectura y escalabilidad",
      "svc1.f2": "Diseño basado en eventos y migraciones",
      "svc1.f3": "Fiabilidad y observabilidad",
      "svc2.title": "Ingeniería de plataformas cloud",
      "svc2.desc": "Construyo plataformas cloud-native e infraestructura declarativa que los equipos pueden operar.",
      "svc2.f1": "Kubernetes y GitOps",
      "svc2.f2": "AWS, GCP y OCI",
      "svc2.f3": "Nix y entornos reproducibles",
      "svc3.title": "Liderazgo técnico",
      "svc3.desc": "Lidero equipos multifuncionales y hago claras las decisiones de arquitectura complejas.",
      "svc3.f1": "Dirección de arquitectura y mentoría",
      "svc3.f2": "Alineación multifuncional",
      "svc3.f3": "Formación y habilitación de ingeniería",
      "svc4.title": "Infraestructura de IA y datos",
      "svc4.desc": "Aplico IA e ingeniería de datos de forma práctica, incluida la inferencia local y la evaluación.",
      "svc4.f1": "Inferencia y flujos de trabajo con LLMs",
      "svc4.f2": "Pipelines de datos y analítica",
      "svc4.f3": "Monitoreo y control de costos",
      "process.eyebrow": "Cómo trabajo",
      "process.title": "Un camino claro de la arquitectura a la operación.",
      "process.sub": "Mantengo el alcance explícito, la retroalimentación frecuente y el traspaso práctico.",
      "step1.title": "Revisión de arquitectura",
      "step1.desc": "Entiendo los sistemas, las restricciones y los riesgos antes de cambiar de rumbo.",
      "step2.title": "Propuesta centrada",
      "step2.desc": "Acordamos entregables, cronograma y criterios de éxito.",
      "step3.title": "Colaboración en la entrega",
      "step3.desc": "Trabajamos en ciclos cortos con software funcional y comunicación directa.",
      "step4.title": "Traspaso y soporte",
      "step4.desc": "Dejo documentación, manuales y un equipo preparado para operar.",
      "exp.eyebrow": "Experiencia",
      "exp.title": "Más de 25 años construyendo sistemas que importan.",
      "exp.sub": "Lidero la arquitectura de plataformas distribuidas críticas para la misión, con foco en fiabilidad, escala y excelencia operativa.",
      "exp.s1": "años de experiencia",
      "exp.s2": "TB/día de ingesta",
      "exp.s3": "regiones atendidas",
      "exp.now": "Actualidad",
      "exp.r1t": "Ingeniero Principal Líder",
      "exp.r1d": "Seguridad y telemetría de SaaS cloud: arquitectura integral de una plataforma que procesa 500 TB/día en más de 90 regiones.",
      "exp.r2t": "Ingeniero Staff de Fiabilidad del Sitio",
      "exp.r2d": "Google Cloud Platform: lideré la arquitectura de arranque cloud global y la formación de ingeniería.",
      "exp.r3t": "Ingeniero de Software Principal",
      "exp.r3d": "Lideré la migración de monolito a microservicios de Customer Data Platform y el Scala Guild.",
      "exp.eduLabel": "Formación",
      "exp.eduTitle": "Máster en Ingeniería Mecánica",
      "about.eyebrow": "Sobre mí",
      "about.title": "Trabajas directamente conmigo.",
      "about.sub": "Principal Engineering es una práctica individual basada en arquitectura senior, entrega práctica y liderazgo técnico claro.",
      "about.role": "Fundador e Ingeniero Principal de Software y Sistemas",
      "about.bio": "Tengo más de 25 años de experiencia diseñando, escalando y recuperando plataformas distribuidas críticas para la misión. Actualmente lidero la arquitectura integral de la plataforma global de telemetría de seguridad SaaS de Oracle Cloud.",
      "about.linkedin": "LinkedIn",
      "about.cv": "Descargar CV",
      "contact.eyebrow": "Contacto",
      "contact.title": "Cuéntame sobre tu plataforma.",
      "contact.sub": "Escríbeme directamente para hablar de arquitectura, entrega o liderazgo técnico.",
      "contact.linkedin": "LinkedIn",
      "contact.location": "Remoto · IE / UK / UE",
      "footer.rights": "© 2026 Principal Engineering. Todos los derechos reservados."
    }
  };

  var LANG_KEY = "pe-lang";
  var lang = "en";
  try {
    var saved = localStorage.getItem(LANG_KEY);
    if (saved === "en" || saved === "es") lang = saved;
  } catch (e) { /* storage unavailable */ }

  function t(key) {
    return (I18N[lang] && I18N[lang][key]) || I18N.en[key] || key;
  }

  function updateThemeLabel() {
    var button = document.getElementById("theme-toggle");
    if (!button) return;
    var dark = document.documentElement.dataset.theme === "dark";
    var key = dark ? "theme.toLight" : "theme.toDark";
    button.setAttribute("data-i18n-aria", key);
    button.setAttribute("aria-label", t(key));
  }

  function applyLang() {
    document.documentElement.lang = lang;
    document.title = t("doc.title");
    var nodes = document.querySelectorAll("[data-i18n]");
    for (var i = 0; i < nodes.length; i++) nodes[i].textContent = t(nodes[i].getAttribute("data-i18n"));
    var labels = document.querySelectorAll("[data-i18n-aria]");
    for (var j = 0; j < labels.length; j++) labels[j].setAttribute("aria-label", t(labels[j].getAttribute("data-i18n-aria")));
    var buttons = document.querySelectorAll(".lang-toggle button");
    for (var k = 0; k < buttons.length; k++) buttons[k].setAttribute("aria-pressed", String(buttons[k].dataset.lang === lang));
    updateThemeLabel();
  }

  var langButtons = document.querySelectorAll(".lang-toggle button");
  for (var b = 0; b < langButtons.length; b++) {
    langButtons[b].addEventListener("click", function () { setLang(this.dataset.lang); });
  }

  function setLang(next) {
    if (next !== "en" && next !== "es") return;
    lang = next;
    try { localStorage.setItem(LANG_KEY, lang); } catch (e) { /* ignore */ }
    applyLang();
  }

  var themeButton = document.getElementById("theme-toggle");
  function setTheme(next) {
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem("pe-theme", next); } catch (e) { /* ignore */ }
    updateThemeLabel();
  }
  if (themeButton) {
    themeButton.addEventListener("click", function () {
      setTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark");
    });
  }

  var burger = document.getElementById("menu-toggle");
  var navLinks = document.getElementById("nav-links");
  function closeMenu() {
    navLinks.hidden = true;
    burger.setAttribute("aria-expanded", "false");
    burger.setAttribute("data-i18n-aria", "menu.open");
    burger.setAttribute("aria-label", t("menu.open"));
  }
  function openMenu() {
    navLinks.hidden = false;
    burger.setAttribute("aria-expanded", "true");
    burger.setAttribute("data-i18n-aria", "menu.close");
    burger.setAttribute("aria-label", t("menu.close"));
  }
  if (window.matchMedia("(max-width: 767px)").matches) closeMenu();
  burger.addEventListener("click", function () { if (navLinks.hidden) openMenu(); else closeMenu(); });
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && !navLinks.hidden && window.matchMedia("(max-width: 767px)").matches) {
      closeMenu();
      burger.focus();
    }
  });
  var navAnchors = navLinks.querySelectorAll("a");
  for (var n = 0; n < navAnchors.length; n++) {
    navAnchors[n].addEventListener("click", function () {
      if (window.matchMedia("(max-width: 767px)").matches) closeMenu();
    });
  }
  window.addEventListener("resize", function () {
    if (!window.matchMedia("(max-width: 767px)").matches) {
      navLinks.hidden = false;
      burger.setAttribute("aria-expanded", "false");
      burger.setAttribute("data-i18n-aria", "menu.open");
      burger.setAttribute("aria-label", t("menu.open"));
    } else if (burger.getAttribute("aria-expanded") === "false") {
      navLinks.hidden = true;
    }
  });

  applyLang();
})();
```

## Appendix C — replacement Contact CSS

```css
/* ============ Contact ============ */
.contact-card {
  max-width: 680px;
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: var(--s4);
}
.contact-card h2 { font-size: clamp(1.6rem, 3vw, 2.25rem); letter-spacing: -0.02em; }
.contact-card > p:not(.eyebrow):not(.contact-location) { color: var(--muted); margin-top: var(--s2); max-width: 48ch; }
.contact-links { display: flex; flex-wrap: wrap; gap: var(--s3); margin-top: var(--s4); }
.contact-links a { color: var(--fg); text-decoration: underline; text-underline-offset: 3px; }
.contact-location { color: var(--muted); font-size: 14px; margin-top: var(--s3); }
.team-solo-links { display: flex; flex-wrap: wrap; gap: var(--s2); margin-top: var(--s3); }
.team-solo-links .team-solo-link { margin-top: 0; }
.cv-link { color: var(--accent-strong); }
.service-list .check { color: var(--accent); flex: none; font-weight: 700; }
```

## Appendix D — standard-library PNG generator

```python
from pathlib import Path
import binascii
import struct
import zlib

ROOT = Path(__file__).resolve().parents[1]
SIZES = {
    "favicon-32.png": 32,
    "apple-touch-icon.png": 180,
    "icon-192.png": 192,
    "icon-512.png": 512,
}
GLYPHS = {
    "P": ("11110", "10001", "10001", "11110", "10000", "10000", "10000"),
    "E": ("11111", "10000", "10000", "11110", "10000", "10000", "11111"),
}


def chunk(kind, payload):
    return struct.pack(">I", len(payload)) + kind + payload + struct.pack(">I", binascii.crc32(kind + payload) & 0xFFFFFFFF)


def make_png(size):
    scale = max(1, size // 12)
    width = 11 * scale
    height = 7 * scale
    left = (size - width) // 2
    top = (size - height) // 2
    rows = []
    for y in range(size):
        row = bytearray([0])
        for x in range(size):
            color = (47, 98, 255, 255)
            gx = x - left
            gy = y - top
            if 0 <= gx < width and 0 <= gy < height:
                glyph_index = 0 if gx < 5 * scale else 1
                local_x = gx if glyph_index == 0 else gx - 6 * scale
                glyph = GLYPHS["P" if glyph_index == 0 else "E"]
                if 0 <= local_x < 5 * scale and 0 <= gy < height:
                    if glyph[gy // scale][local_x // scale] == "1":
                        color = (255, 255, 255, 255)
            row.extend(color)
        rows.append(bytes(row))
    raw = b"".join(rows)
    header = struct.pack(">IIBBBBB", size, size, 8, 6, 0, 0, 0)
    return b"\x89PNG\r\n\x1a\n" + chunk(b"IHDR", header) + chunk(b"IDAT", zlib.compress(raw)) + chunk(b"IEND", b"")


for filename, size in SIZES.items():
    (ROOT / filename).write_bytes(make_png(size))
```
