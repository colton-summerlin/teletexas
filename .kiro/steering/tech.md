---
inclusion: always
---
# Tech steering

- Plain ES modules, no framework, no bundler. The deployed site must stay under 40 KB gzipped so it loads on 2G.
- `tools/build-pages.mjs` generates `src/catalogue.gen.js` from `data/prices.json`. Never hand-edit the generated file.
- Tests use `node --test` (built in). Property-based tests use `fast-check` as a dev dependency only.
- `npm run build` writes `site/`. `npm test` must pass before any commit.
- Accessibility: every clickable cell is a real link with role and tabindex; respect prefers-reduced-motion.
