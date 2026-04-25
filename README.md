# Ishank Rajpal — Portfolio

Single-page personal site. Next.js (App Router) + TypeScript + Tailwind. Static export, deploys to GitHub Pages.

## Local

```bash
npm install
npm run dev
```

## Deploy

Push to `main`. The workflow at `.github/workflows/deploy.yml` builds with `output: 'export'` and publishes `out/` via GitHub Pages. Enable Pages → Source: GitHub Actions in repo settings.

For project pages (`username.github.io/repo`), `NEXT_PUBLIC_BASE_PATH` is auto-set by `actions/configure-pages`. For a user/organization site (`username.github.io`), no base path is needed.

## Replace placeholders

- `public/photos/candid-2026.jpg` — hero photo (already populated from `profile pic.jpeg`)
- `public/resume.pdf` — resume (already populated)
- `public/projects/trading-agent.png` — featured project image (currently renders striped placeholder if missing)
- `public/og.png` — Open Graph image
