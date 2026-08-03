# Helena Wong Portfolio

A Vite + React homepage styled with Tailwind CSS and based on the supplied Figma design.

## Local development

Install a current Node.js LTS release, then run:

```bash
npm install
npm run dev
```

## GitHub Pages

The workflow at `.github/workflows/deploy-pages.yml` deploys the production build after a push to `main`. Before the first run, open **Settings → Pages** in the GitHub repository and set **Source** to **GitHub Actions**. The workflow cannot enable Pages automatically with the default `GITHUB_TOKEN`.
