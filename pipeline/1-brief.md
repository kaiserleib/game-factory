# Stage 1: the brief

The brief is the high-level, verbose description of the game. Everything later is derived from it: the design doc, the art direction, the tickets, the store listing and the ad. It is written for a reader who has never heard the idea and will have to build it without asking questions.

The user gives a description, anything from one line to several paragraphs. Your job is to expand it into a brief that leaves no large decision open, and to say plainly which decisions were yours.

## How to write it

1. **Take the user's words as fixed.** Whatever they specified stays as they said it. Fill in only what they left out.
2. **Decide, don't survey.** Where the description is silent, pick the option that makes the best small game and write it down as the decision. Mark each of these with "(my call)" so the user can find and overrule them.
3. **Be concrete.** Give numbers, counts and names: how many levels, how long a run lasts, what the first thirty seconds look like, what each enemy does. A subagent should be able to start from any paragraph.
4. **Size it to the recipe.** These games are portrait, one thumb, 240 px wide, pixel art drawn in code, synthesized sound, runs of a few minutes, playable offline. A first release is about twenty tickets in four or five waves. If the idea is bigger, describe the whole thing and then draw the line for the first release.
5. **Keep it original.** A game in a genre or with familiar mechanics is fine. A recreation of a specific existing game is not: no borrowed names, characters, levels, art or music.

Write it to `briefs/<slug>.md` using `pipeline/brief-template.md`. Aim for 800 to 2000 words. Then show the user the brief's summary and the list of calls you made, and carry on to stage 2.

## Choosing the name and slug

- The display name is what appears on the title screen and the stores, at most 30 characters.
- The slug is the repo name, the package name and the GitHub Pages path: lowercase letters, digits and hyphens.
- Check that `~/git/<slug>` does not exist and that the name isn't an obvious clash with a well-known game.
- The bundle id will be `com.comedy302.<slug without hyphens>`. It becomes permanent at stage 7.

## What the earlier games teach

- **One strong mechanic.** Captain Blastroid is auto-fire and dodging; Plasmabricks is a paddle that breathes fluid. The brief should be able to name the mechanic in one sentence.
- **A run is short and complete.** About three minutes, ending in something with a name (a boss, a core).
- **Meta progress carries between runs.** A currency, unlocks, a reason to go again.
- **Difficulty help is silent.** Hidden assists that prevent a dead end are welcome. Visible easy modes are not, and a badly under-equipped player is allowed to lose.
- **Bots must be able to play it.** Balance is measured by headless bots. A mechanic a simple bot can't attempt will be tuned blind.
- **Showpiece moments.** Name two or three things that will look great in a fifteen-second ad. Stage 8 needs them, and they are cheapest to design in now.
