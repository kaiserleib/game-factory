# Game Factory

This repo turns a written description of a game into a shipped game. It holds the pipeline, the scaffold that every game starts from, and the memories worth carrying into each one. It does not hold any game.

Each game is its own repo, a sibling of this one in `~/git/`. A game is made by **copying**: `bin/new-game.mjs` stamps `template/` into `~/git/<slug>/` and seeds that repo's Claude memory. After that the game owns its copy and never pulls from here again. There is no shared package and nothing to inherit. Diverge freely.

Games made so far are listed in `games.md`. `../captain-blastroid` and `../plasmabricks` came first, by hand; the template was extracted from them and they stay the best reference for what a finished game looks like.

## The pipeline

A session in this repo is the **coordinator** for a new game, from the brief to the first public web build. Each stage has a playbook in `pipeline/`. Read the playbook when you reach the stage.

| Stage | Playbook | Where it runs | Ends when |
|---|---|---|---|
| 1. Brief | `pipeline/1-brief.md` | here | `briefs/<slug>.md` is written and the user has seen it |
| 2. Stamp | `pipeline/2-stamp.md` | here | `~/git/<slug>/` exists, builds green, has its first commit |
| 3. Plan | `pipeline/3-plan.md` | here, writing into the game | design, art direction, contracts and tickets are committed |
| 4. Build | `pipeline/4-build.md` | here, subagents in the game's worktrees | every ticket is done and merged, all checks pass |
| 5. Ship the web build | `pipeline/5-ship-web.md` | here | the game is live on GitHub Pages and checked in a browser |
| 6. Iterate | `pipeline/6-iterate.md` | a session **in the game repo** | the user says it is ready for the stores |
| 7. Stores | `pipeline/7-stores.md` | the game repo | the builds are uploaded; the user submits |
| 8. Ads | `pipeline/8-ads.md` | the game repo | videos and stills are rendered; the user runs the campaign |

Stages 1 to 5 are meant to run in one go. The user gives the description and is then usually away, so make the calls yourself, keep going, and report every judgment call at the end. Stop only for the things under "What needs the user".

From stage 6 on, work happens in a session opened in the game's own directory, where its `CLAUDE.md` and seeded memories load. This repo's job is finished for that game, apart from taking improvements back (below).

## What needs the user

- **The brief.** Show it before stamping, in the same turn you carry on from. The user reads it when they are back. Don't wait for approval unless the description left a choice you can't make sensibly, such as two different games it could mean.
- **Anything that costs money or reaches a store.** Submitting for review, paid developer agreements, in-app purchase products, and ad spend are the user's. Uploading a build to TestFlight or Play internal testing is fine once the app record exists.
- **Names that are permanent.** The bundle id can't change after the first upload. Confirm it at stage 7, not before.

Creating the game's public GitHub repo and pushing to it is part of the pipeline the user asked for. Do it at stage 5 without asking. Pushing to `main` deploys the live game, so only push what passes every check.

## Rules for work in this repo

- **Never import from here.** A game must build with this repo deleted. If a game needs something, it gets a copy.
- **The template stays green.** `template/` is a working repo with a tiny placeholder game. After any change to it, run `npm run build`, `npm run test`, `npm run lint` and `npm run e2e` inside it.
- **The template holds only what is truly shared.** A file belongs here if every game would otherwise write the same thing. Game flavor, such as a weapon, a level format or a palette, stays in the game. When unsure, leave it out: a game can always port from a sibling.
- **Identity is by token.** The template uses the stand-in values in `template/TOKENS.md` (`game-template`, `Game Template`, `com.comedy302.gametemplate`). `bin/new-game.mjs` replaces them. Don't use those strings for anything else.
- **This repo is public; two values are not.** The Apple team id and the contact address live in the gitignored `publisher.local.json` (shape in `publisher.example.json`). The template and memories carry the stand-ins `TEAMID0000` and `contact@example.com`, and stamping fills in the real ones. Never write the real values into a tracked file here.
- **Memories are copied, not linked.** `memories/` holds the ones that apply to every game. Stamping copies them into the new game's memory directory with the tokens replaced.

## Taking improvements back

Games don't update from the factory, but the factory learns from games. When a game produces something the next game would want (a better harness, a fix to shared code, a new release script, a lesson about the process), bring it back here as a deliberate change:

- shared code or tooling goes into `template/`, generalized and with the template's checks passing;
- process lessons go into the playbook for that stage;
- durable facts about the user or their accounts go into `memories/`.

Do this when the user asks, or offer it at the end of stage 6, 7 or 8. Don't port game flavor back.

## Layout

```
CLAUDE.md          this file
README.md          the same story for a human
games.md           every game made here, with links and stage
pipeline/          one playbook per stage, plus the brief and ticket guidance
briefs/            the brief for each game, as written at stage 1
template/          the scaffold: shared engine, tools, docs skeletons, placeholder game
memories/          memories copied into every new game's Claude project
bin/new-game.mjs   stamps template/ into ~/git/<slug>/ and seeds its memory
publisher.example.json   shape of publisher.local.json (gitignored: team id, contact address)
.claude/commands/  /new-game: runs stages 1 to 5 from a description
```
