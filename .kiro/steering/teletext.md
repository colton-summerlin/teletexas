---
inclusion: fileMatch
fileMatchPattern: "src/**/*.js"
---
# Teletext rules (the costume must be accurate)

- The screen is 40 columns x 25 rows. Row 0 is the header (page being typed, service name, rolling page counter, clock). Row 24 is the Fastext bar (red, green, yellow, cyan). Content lives in rows 1 to 23.
- Eight colours only: black, red, green, yellow, blue, magenta, cyan, white. No gradients inside the grid.
- Double height covers the row below. The row under a double-height row must be blank (tested in tests/doubleheight.test.mjs).
- Concealed text is hidden until REVEAL, like 1980s quiz answers. Use it for source numbers.
- Sub-pages rotate every 9 seconds unless HOLD is on. Show "n/m" in the Fastext row.
- Page numbers: 100 index, 200 help, 300 to 700 one hundred per repair type (job index at the base, cities from base+1, their source pages at +50), 666 Ghost Quotes, 888 subtitles (Spanish), 999 credits.
- Text that would overflow a row must wrap (see `wrap()` in src/pages.js), never clip silently.
