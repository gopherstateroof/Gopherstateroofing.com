# Gopher State Roofing

Premium, responsive roofing website built with React, Vite, and a custom Three.js roof-inspection scene.

## Local development

```sh
npm install
npm run dev
```

## Deploy to GitHub Pages

Push this project to a GitHub repository, set its default branch to `main`, and enable **Settings → Pages → GitHub Actions**. The included workflow builds and publishes `dist` on each push to `main`. The `public/CNAME` file configures the published site for `gopherstateroofing.com`.

At the domain registrar, point the apex domain to GitHub Pages using its current A/AAAA records and point `www` to the repository's GitHub Pages hostname with a CNAME record. Set the custom domain under **Settings → Pages** and enable HTTPS once DNS has propagated.

## Inspection requests

The request form validates required fields and opens a pre-addressed email draft to `Talib.hamzah@yahoo.com`. It does not transmit form data in the background; a hosted form provider or server endpoint can be connected if direct submission is needed.

Service photography is loaded from Unsplash. The hero and drone inspection visuals are rendered in-browser as interactive Three.js scenes.
