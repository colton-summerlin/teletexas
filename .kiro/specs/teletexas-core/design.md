# Design: TeleTexas core

## Overview
```
data/prices.json --tools/build-pages.mjs--> src/catalogue.gen.js
src/grid.js   40x25 cell model, fitRow/fitPage, spread(), money()
src/pages.js  getPage(num, sub) -> { rows, subs }; allPageNumbers()
src/app.js    state, renderer, header clock, rolling search, remote, keyboard, sub-page timer
site/         deployed copy (npm run build)
```

## Data model
- Segment: `{ t, fg, bg, dh?, conceal?, flash?, goto?, href? }`.
- Row: `Segment[]`, padded to 40 cells by `fitRow`.
- Page: `{ rows: Row[] (max 23 content rows), subs?: number }`.

## Price rule
For an item with cited ranges `[{low, high, plus, refs}]`: show `min(low)` to `max(high)`, `+` if the range that supplies the high is open-ended, and the union of refs. Both numbers are published values (tested in tests/prices.test.mjs).

## Spanish mode (task 7)
`src/i18n.js` exports `t(key)` and `lang`. Pages call `t()` for every fixed string. A cyan press or P888 toggles `lang` and redraws. Translation table reviewed for plain, Texas-friendly Spanish.

## Offline (task 9)
`sw.js` caches the five site files on install, serves cache-first, and updates in the background.

## Testing
- Unit: grid width, double-height rule, price provenance.
- Property-based (task 8): for any page number and sub-page, rendering never exceeds 40 cells; for any city, every displayed number is found in the source data; Spanish and English pages show identical dollar strings.
