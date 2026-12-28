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

Publishing a GitHub Release with a `vX.Y.Z` tag (for example, `v1.2.3`) publishes a multi-architecture (`linux/amd64` and `linux/arm64`) image to `ghcr.io/principaleng/principaleng-site` with both the `1.2.3` and `latest` tags. Other tag formats are rejected. Deployment to the cluster is a separate, explicitly approved operation.

Local container test:

```sh
docker build -t pe .
docker run -p 8080:8080 pe
```
