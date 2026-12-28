# TNL293107.github.io

Personal portfolio of **Trần Nhất Long**, Solution Architect / Quantitative
Developer. Live at **https://tnl293107.github.io/**

Adapted from [wendoj/developer-portfolio](https://github.com/wendoj/developer-portfolio)
(MIT, see [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md)).

## Stack

Next.js 14 (pages router, static export), Tailwind CSS 3, Framer Motion,
Locomotive Scroll, and a Spline 3D scene in the hero.

## Editing content

Projects, stats, expertise and credentials live in `src/data/site.ts`. The hero
and about copy is in `src/pages/index.tsx`. A project with no screenshot gets a
drawn cover, set by its `cover` field.

**Contact email:** set the repository variable `CONTACT_EMAIL` (Settings >
Secrets and variables > Actions > Variables) and re-run the deploy. Without it,
the contact buttons open LinkedIn. Locally, set `NEXT_PUBLIC_CONTACT_EMAIL`.

## Running it

```bash
npm install
npm run dev
```

`npm run lint`, `npm run typecheck` and `npm run build` are the same checks the
deploy runs. The build writes a static site to `out/`.

## Deploying

Every push to `main` runs `.github/workflows/deploy.yml`, which publishes `out/`
to GitHub Pages.

## Changes from the template

- Static export instead of a Node server; PWA, Docker and i18n setup removed.
- Name set in Space Grotesk: the template's fonts lack the Vietnamese glyphs.
- Spline runtime pinned to 1.0.38, the version the bundled scene was used with.
  It loads one wasm file from unpkg.com at runtime.
- Added project details, visible carousel arrows and a credentials section.

`legacy/` holds the original hand-written static site, for reference.
