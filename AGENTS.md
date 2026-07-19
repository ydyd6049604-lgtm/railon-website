# AGENTS.md

## Cursor Cloud specific instructions

This repo is the **Railon** marketing website — a zero-dependency static site (plain HTML/CSS/JS). There is no package manager, build step, lint config, or automated test suite.

### Running locally (development)

Serve the repo root over HTTP (opening files via `file://` breaks `nav.js`, which fetches shared nav/footer partials):

```
python3 -m http.server 8080
```

Then browse `http://localhost:8080/index.html`. Node is also available if you prefer `npx serve`.

### Structure gotchas

- `index.html` is fully self-contained (inline CSS + its own nav); its top-nav "Services"/"Pricing" links are in-page anchors that scroll, not separate pages.
- Other pages (`services.html`, `pricing.html`, `about.html`, `compliance.html`, `contact.html`, `legal/*.html`) share `style.css` and use `nav.js` to inject the nav/footer into `#nav-placeholder` / `#footer-placeholder`. These require serving over HTTP (not `file://`).
- The contact form (`contact.html`) has no backend — "Send Request" builds a `mailto:` link, so submitting opens the OS mail-client picker rather than posting to an API.

### Lint / test / build

None exist. Deployment is GitHub Pages (see `DEPLOY.md`); no build is required — files are served as-is.
