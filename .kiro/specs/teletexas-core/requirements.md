# Requirements: TeleTexas core

## Introduction
A teletext-style web service that shows published Texas repair price ranges by repair type and city, with a working remote control, authentic teletext behaviour, Spanish subtitles, and offline use.

## Requirements

### R1 Page navigation
**User story:** As a homeowner, I want to type a three-digit page number, so that I can jump straight to my repair and city.
1. WHEN the user enters three digits by keyboard or remote THEN the system SHALL show the header page counter rolling, then display that page.
2. IF the page does not exist THEN the system SHALL show "Pnnn NOT IN SERVICE" on row 23 and stay on the current page.
3. WHEN the user presses up or down THEN the system SHALL move to the next or previous page that exists.
4. WHEN the URL hash is a valid page number on load THEN the system SHALL open that page.

### R2 Honest prices
**User story:** As a homeowner, I want to see the range that sources actually published, so that I can judge a quote without being misled.
1. The system SHALL show, for each repair item, the lowest published low and the highest published high among the cited ranges for that city.
2. The system SHALL NOT display any number that does not appear in `data/prices.json`.
3. Every city page SHALL include "Typical published range. Not a quote." and a link to the live texasrepaircosts.com guide.
4. WHEN REVEAL is pressed THEN the system SHALL unmask the source numbers for each item, and page n+50 SHALL list the source titles.

### R3 Teletext fidelity
1. The system SHALL render exactly 40 x 25 cells per page in eight colours.
2. Sub-pages SHALL rotate every 9 seconds; HOLD SHALL stop rotation.
3. Double-height rows SHALL leave the row beneath blank.

### R4 Spanish subtitles (page 888)
**User story:** As a Spanish-speaking homeowner in El Paso, the Valley, or San Antonio, I want the whole service in Spanish.
1. WHEN the user opens P888 or presses cyan THEN the system SHALL toggle Spanish mode for every page.
2. In Spanish mode every fixed string and every job label SHALL come from one translation table; item names from the data MAY stay in English with a Spanish gloss where a gloss exists.
3. Dollar figures SHALL be identical in both languages.

### R5 Works on one bar
1. The deployed site SHALL be under 40 KB gzipped.
2. WHEN the site has loaded once THEN it SHALL work offline (service worker cache).

### R6 Ghost Quotes (P666)
1. The page SHALL list general red flags for repair quotes, with no named business, and a reminder that a high price is not always a scam.
