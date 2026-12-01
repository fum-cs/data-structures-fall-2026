# Data Structures & Algorithms — Bilingual Textbook

A Persian-English, static, open-source learning resource for Data Structures and Fundamentals of Algorithms. The project is built with Astro and Starlight and is designed around lecture notes, pseudocode, exercises, reviewed solutions, projects, and interactive visualizations.

## Local development

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
npm run preview
```

Astro writes the static website to `dist/`.

## Cloudflare Pages settings

- Framework preset: `Astro`
- Build command: `npm run build`
- Build output directory: `dist`
- Root directory: `/` (repository root)
- Environment variable: `NODE_VERSION=22.23.4`

This is a static site: it does not need the Cloudflare Workers adapter or a Wrangler Worker entry point.

## Content layout

- `src/content/docs/`: Persian pages (root locale)
- `src/content/docs/en/`: English pages
- `public/materials/lectures/`: original lecture PDFs
- `public/materials/exercises/`: original exercise PDFs
- `src/components/`: reusable Astro components
- `src/lib/algorithms/`: language-independent algorithm logic and visualizer state
- `src/data/solutions/`: structured solution metadata, if needed later

The initial lecture and exercise pages link to the original PDFs. They are scaffolding, not rewritten or independently verified lecture notes or solutions.
