# Samudra Yachts: design handoff package

Version 1 · 15 December 2026

This package holds everything a developer, or Claude Code, needs to build the Samudra Yachts website from the approved design.

## How to use it with Claude Code

1. Unzip this folder somewhere on your computer, for example `~/projects/samudra-yachts-handoff`.
2. Open a terminal in that folder and run `claude`.
3. Open `START_PROMPT.md`, copy the prompt and paste it into Claude Code.
4. Claude Code reads `CLAUDE.md` automatically and follows the spec in `docs/HANDOFF.md`.

## What is inside

| Path | Contents |
| --- | --- |
| `START_PROMPT.md` | The prompt to paste into Claude Code |
| `CLAUDE.md` | Project rules Claude Code reads on every session |
| `docs/HANDOFF.md` | Full design spec: tokens, components, sections, pricing logic, responsive and accessibility rules, open questions |
| `reference/homepage.html` | The approved homepage as a static page. Open it in a browser |
| `reference/booking.html` | The yacht detail and booking page, with working live pricing |
| `tokens/tokens.css`, `tokens/tokens.json` | Colours, type, spacing, radius and shadows |
| `data/*.json` | Yachts, packages, add-ons, destinations and site details |
| `assets/images/` | Hero and fleet photos |

## Before launch

- **Placeholders:** the brand name, prices, phone, email, address, GSTIN, reviews and destination photos are placeholders. See "Open questions" and "Assets and content placeholders" in `docs/HANDOFF.md`.
- **Photo licences:** confirm you may use every photo.
  - `saffron-star-60.jpg` carries an embedded copyright tag ("Quin Bisset 2013"). Get permission or replace it.
  - `hero-yacht.jpg` is from Unsplash.
  - Confirm the source of the other fleet photos.
- **Image sizes:** `sea-breeze-45.jpg` is only 236 x 236 px and will look blurry on the detail page. The other fleet photos are 735 px or smaller. Get photos at least 1600 px wide before launch.

## Design source

The live design canvas: https://claude.ai/artifact/NNa7ScANbcgfKf9ukc2J5A
