---
name: sibling-games
description: Earlier games on the same engine live as sibling repos in ~/git and can be ported from freely
metadata:
  type: reference
---

Games built on this scaffold are siblings in `~/git/`. `../captain-blastroid` (vertical shmup; the most complete: ten sectors, bosses, store release, paid-pack plumbing, milestone counts, ad tooling) and `../plasmabricks` (brick-breaker with a fluid sim) came first. `~/git/game-factory/games.md` lists all of them.

**How to apply:** before writing a system from scratch, check whether a sibling has it and port it. Copy the code in; never import across repos. Verify a file still exists in the sibling before pointing a ticket at it.
