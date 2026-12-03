# Game Factory

Turns a written description of a game into a shipped mobile-first arcade game: a web build on GitHub Pages first, then iOS and Android, then ads.

Each game is its own repo next to this one in `~/git/`. A game starts as a **copy** of `template/` and never depends on this repo afterwards.

## Make a game

Open Claude Code in this directory and run:

```
/new-game A one-thumb game where ... (describe it at whatever length you like)
```

Claude writes a full brief, stamps a new repo at `~/git/<slug>`, writes the design and tickets, builds the game with parallel subagents, and pushes it to a public GitHub repo with GitHub Pages turned on. It reports the live URL and every decision it made.

Then open Claude Code in `~/git/<slug>` and iterate. When the game is ready: the stores (`pipeline/7-stores.md`), then ads (`pipeline/8-ads.md`).

Before the first game on a new machine, copy `publisher.example.json` to `publisher.local.json` and fill in the Apple team id and the contact address shown on each game's privacy page.

## What is here

| | |
|---|---|
| `pipeline/` | A playbook for each stage: brief, stamp, plan, build, ship the web build, iterate, stores, ads |
| `template/` | The scaffold every game starts from: engine, renderer, pixel-art and audio kits, input, save, platform layer, tools, CI, doc skeletons, and a tiny placeholder game that keeps it all verifiable |
| `memories/` | What Claude should remember in every game: how the build runs, preferences, toolchain paths, store and ad facts |
| `bin/new-game.mjs` | Copies the template to a new sibling repo, renames it, seeds its Claude memory, and checks it builds |
| `briefs/` | The brief each game was built from |
| `games.md` | The games so far |

## The recipe

TypeScript, Vite and Vitest, with no game framework. Canvas 2D at 240 px wide, portrait, one thumb. All art is code (pixel sprites from string grids) and all sound is synthesized, so a repo has no image or audio files. The simulation is deterministic from a seed, so bots can play it headlessly for balance and for filming ads. Capacitor wraps the web build for the stores.

## Working on the factory itself

`template/` is a real project: `cd template && npm ci && npm run build && npm run test && npm run lint && npm run e2e`. Keep it passing. Put something in the template only if every game would otherwise write the same thing. `template/TOKENS.md` lists the stand-in names that stamping replaces.

Stamp a throwaway game to test a change: `node bin/new-game.mjs scratch-game "Scratch Game" --dir /tmp/scratch-game`, then delete it and its row in `games.md`.
