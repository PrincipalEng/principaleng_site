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

    def test_panel_and_nav_labels_are_translatable(self):
        html = (ROOT / "index.html").read_text(encoding="utf-8")
        js = (ROOT / "app.js").read_text(encoding="utf-8")
        for marker in ('data-i18n="panel.years"', 'data-i18n="panel.tbday"',
                       'data-i18n="panel.regionsCount"', 'data-i18n-aria="nav.mainLabel"',
                       'data-i18n-aria="nav.footerLabel"'):
            self.assertIn(marker, html)
        i18n = js.split("var I18N = {", 1)[1].split("var LANG_KEY", 1)[0]
        en, es = i18n.split("es: {", 1)
        for key in ("panel.years", "panel.tbday", "panel.regionsCount", "nav.mainLabel", "nav.footerLabel"):
            self.assertIn('"%s"' % key, en)
            self.assertIn('"%s"' % key, es)

if __name__ == "__main__":
    unittest.main()
