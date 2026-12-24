# Basira

Hebrew, right-to-left course app for reading the Quran. `BASIRA-Pilot.md` is the spec and sets the scope. Talk to the owner in simple Hebrew; they are non-technical.

## Skills: pick by need, never all at once

In this repository (`.claude/skills`):
- `design-director <mode>`: entry point for any UI/UX request; it routes to the others.
- `impeccable`: critique, audit, polish, typeset, layout, animate, adapt, harden. The primary quality bar. Its checker also runs automatically after UI edits (`.claude/settings.json`).
- `ui-ux-pro-max`: research on palettes, type pairings and product patterns, for a new direction rather than polish.
- `apple-design`: Apple-style motion, materials and typography.
- `logo-design`: logo and app icon. Show 3 concepts and wait for a choice. Its logo library is for study only, never copy.
- `playwright-cli`: screenshots and viewport checks.
- `quality-loop`: full check before delivery or merge.

From the owner's account, when available: `frontend-design` (creative direction for new screens), `code-review` (before landing), `simplify`.

## Design quality

Design tokens only, logical CSS properties (RTL), touch targets of at least 44px, reduced-motion support, and empty, loading and error states. Look at rendered screenshots before claiming a visual check, and say it is browser emulation, not a real device. At most 2 automatic fix cycles.
