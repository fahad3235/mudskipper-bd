# Mudskipper BD — চিরিং / ডাহুক Field Guide

Offline bilingual (English / বাংলা) field guide to the mudskippers of Bangladesh — the fish that walk on mud, breathe through wet skin and blink. Factory run #694, 2026-12-20.

**Live site:** https://fahad3235.github.io/mudskipper-bd/
**Repository:** https://github.com/fahad3235/mudskipper-bd

## Problem

Mudskippers are easy to see on any Sundarbans or Cox's Bazar mudflat at low tide, but hard to name: the Bangla names চিরিং / ডাহুক are shared by several close species, and most guides are English-only or online-only. This app puts source-labelled facts, species profiles and an honest ID helper in one offline page.

## Features

- **Guide** — 6 source-labelled fact cards (15 species recorded at Cox's Bazar in 2023–24, the shared চিরিং/ডাহুক names, skin breathing, blinking, burrow air-carrying, tidal-frontier ecology) plus a do-not-dig safety card.
- **Species** — 8 profiles with English/Bangla/scientific search, "named for Bangladesh" vs "regional — verify" filter, and favourites. Regional species are labelled as such and never claimed as confirmed Bangladesh records.
- **ID helper** — tick what you saw (grazing vs hunting, size, spots, upriver, beard…); species are ranked by score. It ranks, it never proves an ID.
- **Sighting log** — localStorage only, with validation (including future-date rejection), delete, JSON export/import, and typed-DELETE erase.
- **Quiz** — 8 bilingual questions with explanations and a persisted best score.
- **EN/বাংলা toggle** persisted, with Bengali digits. Zero network requests.

## Stack

Plain HTML/CSS/JavaScript. No build step, no dependencies, no backend. `js/core.js` holds data and pure logic (also loadable in Node for tests); `js/app.js` renders the UI.

## Prerequisites

Any modern browser. Node.js only if you want to run the tests.

## Install / run

```bash
git clone https://github.com/fahad3235/mudskipper-bd.git
cd mudskipper-bd
# open index.html in a browser, or serve it:
python3 -m http.server 8000
```

## Environment

No environment variables, no API keys, no secrets.

## Testing

```bash
node tests/run-tests.js   # unit tests for core logic
node tests/smoke.mjs      # headless-Chrome smoke at 1280px and 390px
```

Results for this release are recorded in `TEST_RESULTS.md`.

## Deployment

Static site; deployed on GitHub Pages from the `main` branch root. Any static host works — upload the folder as-is.

## Limitations

- Only 8 of the 15 Cox's Bazar species get profiles; the rest need verified profile data first.
- Species-level mudskipper ID from photos is genuinely hard; the ID helper is a ranking aid, not proof.
- The giant mudskipper's "not threatened" note is the old IUCN Bangladesh (2000) assessment, labelled as old in the app.
- Sighting log lives in one browser's localStorage; export JSON to move it.

## Status

PUBLISHED_AND_VERIFIED — public repo, GitHub Pages live (HTTP 200 verified at release). Facts checked 2026-12-20 against Natural Resources Conservation and Research 2024, 7(2):10014; Al-Asif 2025, J. Aquatic Research and Sustainability 3(1):1–3; PNAS 2023 blinking study; Bangladeshi name lists (Marine Biodiversity Portal of Bangladesh / BdFISH). No prices, no contact numbers, no exact sensitive locations.
