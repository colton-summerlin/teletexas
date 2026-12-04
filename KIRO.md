# How Kiro was used

This write-up only describes what is actually in the repository. Kiro CLI was never signed in, so no Kiro CLI, IDE, Web, or Crew session ran against this project, and there are no Kiro task commits.

## What is in `.kiro`

The public repo has `/.kiro` at the root, tracked in git (not gitignored):

- Specs: `.kiro/specs/teletexas-core/requirements.md` (EARS requirements R1 to R6), `design.md`, and `tasks.md`.
- Steering: `.kiro/steering/product.md` (no invented prices, "not a quote" on every price page, no fake traction), `teletext.md` (40 x 25 cells, eight colours, double-height rows, REVEAL, rotating sub-pages), and `tech.md` (no framework, under 40 KB gzipped, generated catalogue never hand-edited).
- Hooks: `.kiro/hooks/grid-guard.kiro.hook`, `price-provenance.kiro.hook`, and `spanish-sync.kiro.hook`. These are hook definitions. They did not fire, because no Kiro session was logged in.
- Custom agent: `.kiro/agents/teletexas-builder.json`, set up to work one spec task at a time. It was not run.

## What was built, and by whom

Commits on `master`:

- `64f4e83` TeleTexas: teletext grid, Texas Repair Costs pages, remote, tests, Kiro steering/spec/hooks
- `7c37e0e` README: live URL on GitHub Pages; deploy notes

Tasks 1 to 6 in `tasks.md` are checked off. The task file says those tasks were written by hand from the spec before Kiro access was set up. Tasks 7 to 11 are still open:

- 7. Spanish subtitles (P888)
- 8. Property-based tests
- 9. Offline service worker
- 10. Spanish glosses
- 11. Accessibility pass

Page 888 currently says the Spanish pages are still being built from task 7. It does not switch the service to Spanish.

## Checks that do run

`npm test` passes 5 tests, including: every page is exactly 40 x 25 cells, the row under a double-height row is blank, and every low and high shown is a number a cited source published. Those tests are in the repo. They were not triggered by a Kiro hook during a Kiro session.

## Not used

MCP and Powers were not used.
