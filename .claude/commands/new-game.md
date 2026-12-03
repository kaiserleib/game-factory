---
description: Build a new game from a description, through to a live web build
argument-hint: <a description of the game, as long as you like>
---

Make a new game from this description:

$ARGUMENTS

Run stages 1 to 5 of the pipeline in `CLAUDE.md`, reading each stage's playbook in `pipeline/` as you reach it:

1. Write the brief to `briefs/<slug>.md` and show me its summary and the calls you made.
2. Stamp the repo with `bin/new-game.mjs`.
3. Write the design, art direction, contracts and tickets into the game, and do wave 0 yourself.
4. Run the ticket waves with subagents in the game's worktrees, merging and verifying each wave.
5. Create the public GitHub repo, push, turn on Pages, and check the live game in a browser.

I may be away while this runs. Make the calls yourself, keep going, and finish with the summary described in `pipeline/5-ship-web.md`. Stop only for what `CLAUDE.md` lists under "What needs the user".

If the description above is empty, ask me for one and do nothing else.
