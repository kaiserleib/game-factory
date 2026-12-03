---
name: ad-production
description: How ad videos and stills are made for these games, and what new-advertiser credits existed in December 2026
metadata:
  type: reference
---

`tools/ads/` films the dev build frame-exactly with a bot playing (`capture.mjs`), cuts beat-matched videos in 9:16, 1:1 and 16:9 (`edit.mjs`) and composes stills (`stills.mjs`). Output goes to the gitignored `store/ads/`. The process is in `~/git/game-factory/pipeline/8-ads.md`.

What the user asked for on the first campaign (Captain Blastroid, 2026-12-03): a video of the most visually impressive moments (a boss erupting from a wall, a boss diving, short clips of bosses exploding) plus compelling stills, with several variants because the campaign would be A/B tested.

Ad credits found then, for a first campaign of a few hundred dollars: Apple Ads $100 free on a new account; Google Ads spend-and-get from the signup offer button (first account only, 60-day window); Snapchat spend $50 get $75; TikTok possibly an offer at registration; nothing usable from Meta, X, Reddit or the game ad networks. New-advertiser offers are once per business, so by now accounts opened for an earlier game probably don't qualify again.

**How to apply:** re-check offers and creative specs before relying on them; they change. Ask which ad accounts already exist. The user spends the money and watches a cut with sound before anything is uploaded.
