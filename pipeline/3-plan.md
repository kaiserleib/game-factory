# Stage 3: plan

Turn the brief into the documents subagents build from. All of this is written into the game repo (`~/git/<slug>/`) and committed there. The coordinator does this stage itself: the documents have to agree with each other, and that is hard to get from parallel writers.

Work in this order. Each document is the input to the next.

## 1. `docs/design.md`

The game, completely, with numbers. Follow the skeleton already in the file. The brief says what the game is; the design says exactly how much of everything: speeds in px/s, hit points, timings, drop rates, the full roster, each level's timeline or layout, scoring, the save's contents, every menu.

This is the longest document and the one tickets quote from. A ticket should be able to say "everything is specified in `docs/design.md` → <section>" and be right. `../captain-blastroid/docs/design.md` and `../plasmabricks/docs/design.md` show the level of detail that worked.

Mark what is out of scope for the first release.

## 2. `docs/art-direction.md`

Palette (named colors with hex values, 15-bit style), sprite sizes for each kind of thing, outline and shading rules, animation frame counts, the id prefix scheme for sprites, background layers, and the UI look. The UI font is already in the template and the user likes it as it is.

## 3. `docs/tech-stack.md` and the contracts

The template's `docs/tech-stack.md` already describes the stack, the layout, the system order and the contracts as they exist. Extend it for this game:

- the entity types and pools the sim needs (`src/sim/types.ts`, `src/sim/world.ts`);
- the events features will use to talk to each other (`src/engine/events.ts`);
- the content table shapes (`src/content/`);
- the system order for this game;
- the feature folders and what each owns.

Then make those contracts real. This is **wave 0** and the coordinator does it:

- write the types, the world, the event map and the content type definitions;
- delete the placeholder game (`src/game/placeholder/`, `src/content/placeholder.ts`, its sprites, tests and gallery section) and put a stub module in each feature folder, so every later ticket has a file to fill and a registration point that already exists;
- keep the game booting to a title screen and an empty run, and keep build, test, lint and e2e passing;
- commit as `T00: contracts and module stubs`.

Contracts-first is what lets a wave run in parallel. Two tickets that both need a new event or a new field on the world will conflict unless the field is already there. After wave 0, contracts change only additively, and a ticket that changes one says so in its "Contract changes" section.

## 4. Tickets

Write `tickets/README.md` (the wave diagram and the status table) and one file per ticket from `tickets/TEMPLATE.md`.

A ticket is a self-contained brief for one subagent that will have no other context. It has:

- **Goal**: what exists when it is done, in two or three sentences.
- **Owns**: the paths it may write. Everything else is read-only. Owned paths must not overlap within a wave.
- **Read first**: the exact doc sections, and files in the sibling games worth porting from.
- **Requirements**: the specifics, quoting the design's numbers or pointing at its section.
- **Acceptance criteria**: checkboxes a reviewer can verify, always including build, test and lint.
- **Contract changes** and **Notes**: filled in by the subagent. Notes is where it documents the API it built for later tickets.

### The usual wave shape

Both earlier games fell into the same shape, about twenty tickets:

```
Wave 0  contracts and stubs                          (coordinator)
Wave 1  foundations with no game rules: input feel, art kit, sim core,
        sound effects, music, save data, backgrounds
Wave 2  the things in the world, one ticket each: player, the main
        interaction, obstacles or enemies, pickups, fx and juice, HUD
Wave 3  what ties them together: director and levels, menus and flow, bosses
Wave 4  integration, bots and balance; then PWA and deploy, and e2e and perf
```

Adjust it to the game. The rules that matter:

- everything in a wave can be built at once, with no ticket needing another from the same wave;
- a ticket is a day of focused work for an agent, not a week. Split anything bigger;
- every ticket that draws something adds it to `tools/gallery.html`, and every ticket with pure logic adds tests;
- the integration ticket owns the fixes that only appear when everything runs together, and it produces a balance table from the bots.

### Wave notes

Tickets for a later wave often can't be finished until the earlier wave has merged, because they depend on APIs that don't exist yet. Write those tickets now with what is known, and write `tickets/WAVE<N>-NOTES.md` after the previous wave merges: the APIs as they actually landed, ids and key bindings each ticket should use, ports, and anything already wired. `../captain-blastroid/tickets/WAVE9-NOTES.md` is a good example.

## Before moving on

- The four checks pass in the game repo.
- `docs/design.md`, `docs/art-direction.md`, `docs/tech-stack.md`, `tickets/README.md` and every ticket are committed.
- Read the wave 1 tickets once as if you knew nothing else. If one would need a question answered, answer it in the ticket.
