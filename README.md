# TeleTexas

**Teletext, back from the dead to tell Texans what a repair should cost.**

TeleTexas is a Kiroween 2026 entry in the **Resurrection** category. It brings back 1980s broadcast teletext (the 40 x 25 page service with page numbers, a remote control, colour Fastext buttons, rotating sub-pages, and the REVEAL button that unmasked quiz answers) and puts it to work on a current problem: a Texas homeowner holding a repair quote who wants to know, right now, whether the price is in the normal range.

- **Live:** https://colton-summerlin.github.io/teletexas/
- **Data:** published, source-cited Texas repair-cost ranges from [Texas Repair Costs](https://texasrepaircosts.com) (63 city guides across AC repair, roof repair, foundation repair, slab leaks and water heaters, snapshot 2026-11-28)
- **Built by:** Colton Summerlin, [Summerlin Automation](https://summerlinautomation.com), El Paso, Texas

## Why teletext

Teletext was built for a narrow broadcast channel: tiny pages, instant navigation by number, readable on any set. That is still the right shape for someone standing in a hot attic or a storm-damaged yard with one bar of signal. The whole TeleTexas site stays under 40 KB gzipped, needs no account, and works by typing three digits.

## Using it

| Page | What is there |
| --- | --- |
| 100 | Index |
| 200 | How to read the service |
| 300 / 400 / 500 / 600 / 700 | AC repair / Roof repair / Foundation / Slab leak / Water heater. Each city has its own page (for example **306** is AC repair in El Paso). |
| city + 50 | Source titles behind that city page (press REVEAL on a city page to see which sources back each line) |
| 666 | Ghost Quotes: general red flags for repair quotes |
| 888 | Subtitles: Spanish mode. The cyan key switches menus, headings and advice; it remembers the choice. |
| 999 | Sources and credits |

Keyboard: digits to type a page, arrows for next and previous, `R` reveal, `H` hold, `S` next sub-page, `I` index. Or use the on-screen remote.

## Honesty rules

- Every dollar figure is copied from a cited source range in `data/prices.json` (extracted from live texasrepaircosts.com pages). For each item TeleTexas shows the lowest published low and the highest published high. Nothing is averaged, estimated or generated. `tests/prices.test.mjs` checks this for every number on every page.
- Every price page says "Typical published range. Not a quote."
- TeleTexas has no users, reviews or revenue to report. It is a new project built for Kiroween 2026.

## Run it

```bash
npm install     # required: tests use the fast-check devDependency
npm run build   # regenerate the catalogue from data/prices.json and write site/
npm test        # 40x25 grid, clipping, bilingual, provenance, and property tests
npm run serve   # http://localhost:8899
```

Run `npm install` first. The tests use fast-check. The `.kiro/` directory holds the steering, spec, hooks and custom agent used to build it. See [KIRO.md](KIRO.md).

## License

MIT. Price data and source citations belong to their publishers; see each source page (city page + 50).

## Deploy

`site/` is published to GitHub Pages from the `gh-pages` branch. `tools/deploy-worker.py` can alternatively pack `site/` into a single Cloudflare Worker.
