# How Kiro was used

> Draft write-up. Every section marked **TO FILL** must describe only what actually happened in Kiro, with commit hashes. Do not submit with a TO FILL left in.

## Spec-driven development
`.kiro/specs/teletexas-core/` holds requirements in EARS form (R1 to R6), a design, and a task list. Tasks 1 to 6 (grid, data build, pages, renderer, unit tests, bundle) were written from that spec before Kiro access was set up, and the task file says so. Tasks 7 to 11 (Spanish subtitles, property-based tests, offline service worker, Spanish glosses, accessibility) are built by Kiro from the same spec.

**TO FILL:** which Kiro surface ran each task (Kiro CLI `kiro-cli chat --agent teletexas-builder`, IDE, Web or Crew), how the spec changed when Kiro questioned it, and the commit for each task.

## Steering
- `product.md` (always on): the honesty rules. No invented prices, "not a quote" on every price page, no fake traction.
- `teletext.md` (file match on `src/**/*.js`): the costume rules. 40 x 25 cells, eight colours, double height covers the next row, REVEAL conceals source numbers, sub-pages rotate every 9 s.
- `tech.md` (always on): no framework, under 40 KB gzipped, generated catalogue never hand-edited.

**TO FILL:** an example where steering changed Kiro's output (for example, refusing to "round" a price or wrapping a long item name instead of clipping it).

## Hooks
- `grid-guard`: after page or grid edits, run build and tests, fix content instead of weakening tests.
- `price-provenance`: when data or the build script changes, regenerate and prove every number is published.
- `spanish-sync`: when English strings change, keep the Spanish table complete.

**TO FILL:** what each hook caught during the build.

## Custom agent
`.kiro/agents/teletexas-builder.json` loads the steering and spec as resources and works one task at a time, committing per task.

## Property-based testing
**TO FILL** after task 8: what fast-check found that the unit tests did not.

## MCP / Powers
**TO FILL** only if used.
