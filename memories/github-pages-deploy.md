---
name: github-pages-deploy
description: Game Template is public on GitHub and auto-deploys to GitHub Pages on every push to main
metadata:
  type: reference
---

Repo: https://github.com/kaiserleib/game-template (public once stage 5 of the factory pipeline has run). Live game: https://kaiserleib.github.io/game-template/. `.github/workflows/pages.yml` runs lint, test and build and deploys on every push to `main`, so pushing to main publishes publicly.

**How to apply:** pushing is outward-facing. In a fresh session, confirm once before the first push; after that, verified work the user asked for can be pushed as it lands. Only push what passes every check. Related: [[build-process]].
