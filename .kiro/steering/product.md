---
inclusion: always
---
# TeleTexas: product steering

TeleTexas raises 1980s teletext from the dead and uses it to show Texas homeowners the published price range for a repair in their city, before they say yes to a quote.

Who it is for: Texas homeowners holding a repair quote, often on a phone with one bar of signal after a storm, in English or Spanish.

Founder: Colton Summerlin, Summerlin Automation (El Paso, Texas). Data: Texas Repair Costs (texasrepaircosts.com), his source-cited Texas repair-cost guide.

Non-negotiables:
- Every dollar figure on screen must be copied from `data/prices.json`, which was extracted from live texasrepaircosts.com pages. Never compute, round to a new value, average, or invent a price. Lows and highs shown must each appear in a cited source range.
- Every price page says it is a typical published range and not a quote.
- No fake users, reviews, testimonials, or traction anywhere (README, pages, video).
- The Ghost Quotes page (P666) gives cautious, general advice. It never calls a specific business a scam.
- Spanish pages (P888 mode) translate meaning faithfully; dollar figures stay identical.
