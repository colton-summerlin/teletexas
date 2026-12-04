# Tasks: TeleTexas core

Tasks 1 to 6 were written by hand from this spec before Kiro access was set up (see KIRO.md). Tasks 7 onward are for Kiro.

- [x] 1. Cell model and row fitting (`src/grid.js`) — R3.1
- [x] 2. Data build script producing `src/catalogue.gen.js` with the published min-low / max-high rule — R2.1, R2.2
- [x] 3. Pages: index, help, job indexes with rotating sub-pages, city pages, source pages (+50), Ghost Quotes, credits — R1, R2.3, R2.4, R6
- [x] 4. Renderer, header clock, rolling page search, remote control, keyboard, HOLD, REVEAL — R1.1 to R1.4, R3.2
- [x] 5. Unit tests: 40x25 for every page, double-height rule, price provenance — R2.2, R3
- [x] 6. Static bundle to `site/` with size report — R5.1
- [x] 7. Spanish subtitles: `src/i18n.js`, translate every fixed string and job label, cyan/P888 toggle, persist choice in localStorage — R4
- [ ] 8. Property-based tests with fast-check for grid width, price provenance and identical dollar strings across languages — R2.2, R3.1, R4.3
- [ ] 9. Service worker for offline use after first load; keep site under 40 KB gzipped — R5
- [ ] 10. Plain-language Spanish glosses for the most common item names (diagnostic call, capacitor, leak repair, tarp, piers) — R4.2
- [ ] 11. Accessibility pass: screen-reader text for each page, focus order, reduced motion — tech steering
