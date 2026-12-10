# nightform — App UI Kit

## Overview
Interactive click-through prototype of the Nightform Protocol mobile app. Built from the brand concept spec (no codebase or Figma available). Represents the full user journey from morning score through expanded data, weekly report, and benchmark index.

## Screens
| Screen | Access | Notes |
|--------|--------|-------|
| Morning (Today) | Default | Score + sentence + decision buttons |
| Expanded Data | Tap the 84 | Slides up; biometric data rows |
| Weekly Report | WEEK tab | Bar chart + stats + prose |
| Nightform Index | INDEX tab | Sport/age percentile ranking |

## Files
- `index.html` — Interactive iOS prototype (entry point)
- `tokens.jsx` — Color + type tokens, shared primitives (Divider, MonoLabel, DataRow)
- `MorningScreen.jsx` — Morning screen + ExpandedDataPanel
- `WeeklyReport.jsx` — Weekly report screen with bar chart
- `NightformIndex.jsx` — Nightform Index benchmark screen
- `ios-frame.jsx` — iOS device frame starter component

## Design decisions
- Morning screen is full-bleed Midnight — no competing elements
- Recovery number breathes in on load (600ms ease-out fade)
- Expanded data panel slides up from bottom (320ms cubic-bezier)
- Bottom nav (TODAY / WEEK / INDEX) only uses JetBrains Mono 9px caps
- No icons used — the brand spec explicitly avoids decorative iconography
- DM Sans substituted for Söhne (see root README)

## Font substitution note
Söhne (Klim Type Foundry) is required for production. DM Sans is used here as a Google Fonts substitute. Replace by loading Söhne via @font-face and updating `--font-body` in colors_and_type.css.
