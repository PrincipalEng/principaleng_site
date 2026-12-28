# Principal Engineering site rebrand — design

**Date:** 2026-12-28  
**Status:** Design sections approved by the operator

## Goal

Migrate the existing bilingual Techdelivery marketing site into the `../principaleng_site` repository as **Principal Engineering**, simplify its layout and phrasing, align the content with Javier Arrieta's CV, and remove the contact form.

## Source and migration

- Source: `/Users/javier/code/techdelivery_site`, a clean static HTML/CSS/JavaScript repository.
- Destination: `/Users/javier/code/principaleng_site`; at plan time it holds only the approved design and plan documents, has no commits beyond those, and has no usable remote.
- Copy the source working files, excluding `.git`, into the destination.
- Leave the source repository unchanged.
- Because the destination has no `origin/main`, use the approved empty destination directory directly rather than creating a worktree from a nonexistent base.
- Publish the supplied CV as `javier-arrieta-cv.pdf` and provide a **Download CV** link.

## Canonical identity

- Brand: **Principal Engineering**.
- Canonical URL: **https://www.principaleng.eu/**.
- Contact email: **info@principaleng.eu**.
- Retain the existing LinkedIn profile link: https://www.linkedin.com/in/jarrieta/.
- Preserve the English/Spanish toggle and the site's existing dark-mode support.

## Layout and content direction

- Simplify the header navigation to **Services**, **Experience**, **About**, and **Get in touch**, while retaining language, theme, and mobile-navigation controls.
- Replace the decorative delivery board with a compact credentials panel.
- Use a clear principal-engineering value proposition and direct, first-person phrasing.
- Remove negative or vague slogans such as “not slide decks,” “boring,” and “No hand-offs, ever.”
- Use consistent service/process grids on desktop and single-column layouts on mobile.
- Shorten the experience timeline and end with a compact contact card containing only direct email and LinkedIn links.
- Treat the supplied CV as the source of truth:
  - Use **25+ years of experience**, rather than the current site's 30+ claim.
  - Feature the current **Lead Principal Engineer** role at Oracle.
  - Feature the CV's **500 TB/day across 90+ regions** platform work where relevant.
  - Emphasize distributed systems, Kafka/event streaming, Kubernetes, cloud architecture, technical leadership, and local AI infrastructure.
  - Use CV technologies including Scala, Kafka, Kubernetes, Rust, Java/JVM, GCP/AWS/OCI, and Nix/GitOps.
- Correct and simplify the Spanish translations; keep the tone consistent across both languages.

## Technical scope

The copied static site will retain its no-build-step architecture. Changes will cover:

- `index.html`: rebranded content, simplified navigation and sections, CV download link, and removal of all form markup.
- `styles.css`: layout refinements and removal of form-only styles.
- `app.js`: updated EN/ES copy and removal of form behavior and translations.
- `security-headers.conf`: remove the `mailto:` allowance from `form-action`; retain the other security headers.
- `robots.txt`, `sitemap.xml`, and `README.md`: use the canonical Principal Engineering URL and new repository identity.
- `Dockerfile` and `.github/workflows/publish.yml`: update repo-local image/identity references without changing the static nginx deployment model.
- Favicon assets: replace Techdelivery branding and provide updated fallback assets.
- `javier-arrieta-cv.pdf`: include the operator-supplied PDF for download.

No external cluster manifest changes are included in this design.

## Verification

- Serve the site locally and check desktop, mobile, dark mode, and both languages.
- Check navigation, email, LinkedIn, and CV download links.
- Check JavaScript syntax and repository whitespace/diff quality.
- Confirm the runtime site files contain no Techdelivery references, contact-form elements, or form JavaScript; this specification may mention the old name.
- Build the container image if the local Docker tooling is available.

## Approval boundary

This design does not authorize a git push, deployment, cluster changes, or edits to another repository. Each of those actions requires separate explicit operator confirmation.
