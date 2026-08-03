# Helena Wong Portfolio

A Next.js + React portfolio site styled with Tailwind CSS and based on the supplied Figma design.

## Local development

Install a current Node.js LTS release, then run:

```bash
npm install
npm run dev
```

The homepage is available at `/`, and the About Me page is available at `/about-me/`.

## GitHub Pages

The workflow at `.github/workflows/deploy-pages.yml` deploys the production build after a push to `main`. Before the first run, open **Settings → Pages** in the GitHub repository and set **Source** to **GitHub Actions**. The workflow cannot enable Pages automatically with the default `GITHUB_TOKEN`.
