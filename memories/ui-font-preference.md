---
name: ui-font-preference
description: User wants the UI font to look like a thin 8px monospace, upscaled, with a drop shadow
metadata:
  type: feedback
---

On Captain Blastroid (2026-10-26) the user said the debug overlay's text was "exactly the perfect font for the UI": canvas `8px monospace` at 240 px logical width, nearest-neighbor upscaled, with a 1 px black drop shadow. The bitmap font in `src/gfx/font.ts` reproduces that look and came with the scaffold.

**Why:** the user likes the narrow, clean monospace look better than a chunky NES-style 8×8 bitmap font.
**How to apply:** keep the UI font as it is: thin 1 px strokes, about 5 px wide glyphs in an 8 px cell, drop shadow. Don't swap it for a bold or chunky pixel font without asking. A game's logo is separate and can be anything.
