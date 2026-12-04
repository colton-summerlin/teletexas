# How Kiro was used

This write-up only describes what actually happened. Kiro was used through **Kiro CLI** with the custom agent `.kiro/agents/teletexas-builder.json`. There was no Kiro IDE, Web, or Crew session, and MCP and Powers were not used.

## What is in `.kiro`

The public repo has `/.kiro` at the root, tracked in git (not gitignored):

- Specs: `.kiro/specs/teletexas-core/requirements.md` (EARS requirements R1 to R6), `design.md`, and `tasks.md`.
- Steering: `.kiro/steering/product.md` (no invented prices, "not a quote" on every price page, no fake traction), `teletext.md` (40 x 25 cells, eight colours, double-height rows, REVEAL, rotating sub-pages), and `tech.md` (no framework, under 40 KB gzipped, generated catalogue never hand-edited).
- Hooks: `.kiro/hooks/grid-guard.kiro.hook`, `price-provenance.kiro.hook`, and `spanish-sync.kiro.hook`. These are hook definitions. Nothing in the logs shows them firing during the CLI session.
- Custom agent: `.kiro/agents/teletexas-builder.json`, set up to work one spec task at a time. The CLI session ran with this agent.

## What was built, and by whom

Tasks 1 to 6 in `tasks.md` were written by hand from the spec before Kiro CLI was signed in.

The commits on `master` before the Kiro session:

- `64f4e83` TeleTexas: teletext grid, Texas Repair Costs pages, remote, tests, Kiro steering/spec/hooks
- `7c37e0e` README: live URL on GitHub Pages; deploy notes
- `470f0ef` KIRO.md: describe only the Kiro files that exist, no unrun tasks

Tasks 7 to 11, and every later click-through fix, were done by Kiro CLI. Those commits, in order:

- `736455c` Kiro: task 7 Spanish subtitles (P888)
- `9bfeed4` Kiro: task 7 follow-up, Spanish clipping fixes and bilingual test
- `04f8cb7` Kiro: task 8 property-based tests (fast-check)
- `fb60b40` Kiro: task 9 service worker for offline use
- `1aa9cc6` Kiro: task 10 Spanish glosses for common item names
- `0e8769e` Kiro: task 11 accessibility pass
- `0285a63` Kiro: post-task review — clip sources-page header to 40 cols in ES
- `d47d51a` Kiro: fix 1 — word-wrap source titles, never clip mid-word or drop text
- `c39bbfe` Kiro: fix 2 — Fastext green key uses short complete-word labels in both languages
- `707b243` Kiro: add click-through fixes log to docs/
- `9039dbb` Kiro: fix Fastext colour-key collision — green label ≤8 chars, gap always present
- `a10a784` Kiro: fix P888 title — ES mode shows ESPANOL not ENGLISH
- `1ec2ba6` Kiro: fix nested parentheses in Spanish glosses — use comma not inner parens

Session logs for the CLI work are in `docs/kiro-task-7.log`, `docs/kiro-task-7-fix.log`, `docs/kiro-tasks-8-11.log`, and `docs/kiro-clickthrough-fixes.log`.

## Checks that do run

`npm test` passes 11 tests, including: every page is exactly 40 x 25 cells, the row under a double-height row is blank, every page renders without clipping in English and in Spanish, dollar strings are identical in both languages, and every low and high shown is a number a cited source published. Tasks 8 added property-based tests with fast-check, so `npm install` is required before `npm test`. Those tests are in the repo. They were run from the Kiro CLI session; they were not triggered by a hook.

## Price data

The dollar figures come from [Texas Repair Costs](https://texasrepaircosts.com), a site that existed before this contest. TeleTexas does not invent prices.

## Not used

Kiro IDE, Web, Crew, MCP, and Powers were not used. The hooks are defined in the repo; there is no evidence they fired.
