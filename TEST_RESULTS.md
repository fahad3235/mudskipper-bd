# Test Results — mudskipper-bd (run #694, 2026-12-20)

Real results from this build, run locally before publishing:

- `node tests/run-tests.js` — **32/32 passed** (facts/profiles bilingual + sourced, 6 recorded / 2 regional split, EN/BN/scientific search, filters, ID-helper rankings, quiz scoring, log validation incl. future-date rejection, Bengali digits).
- `node tests/smoke.mjs` — **34/34 passed** (headless Chrome at 1280px and 390px: title, 5 tabs, 6 fact cards + safety card, no horizontal overflow, 8 species cards, Bangla search, regional filter = 2, favourites, ID helper top result, empty-place rejection, log add + localStorage persistence, quiz 8/8, Bangla toggle persisted, 0 page errors, 0 network requests).

No repair cycles were needed; both suites passed on first run.
