# Stage 6: iterate

Runs in a session opened in the game repo. The game is live on the web and the user is playing it and reacting. This stage has no fixed end; it lasts until the user says the game is ready for the stores.

## How the work arrives

- **A small fix or tuning change.** Do it directly on `main`: change, run the checks, look at it in the browser, commit. Tunables are in `src/content/`, so most balance requests are one-line changes plus a balance run.
- **A feature or a batch of content.** Treat it like a small version of stages 3 and 4: add the section to `docs/design.md`, land any contract changes first in their own commit, write tickets, run them as a wave. Content that follows a pattern (a level, a boss, a ship) is one ticket each and parallelizes well once the framework for it exists.
- **A feel complaint** ("the jump is floaty", "level 3 is boring"). Ask what they felt only if the complaint could mean two different things. Otherwise make a specific change, say what you changed and by how much, and let them try it.

## Standing rules

- **Pushing deploys.** Confirm before the first push of a session. After that, verified work the user asked for can be pushed as it lands.
- **Old levels must not move by accident.** When changing shared systems, compare bot run hashes for existing levels before and after. A changed hash is fine when intended and a bug when not.
- **Saves are forever.** Any change to the save's shape needs a schema version bump and a migration with a test. Players' progress must survive every update, on the web now and in the stores later.
- **Measure balance with the bots, judge it with a person.** Report clear rates and where hits come from, and list what only a human can judge.
- **Keep the docs true.** When the game changes, `docs/design.md` changes in the same commit.

## What to have ready before the stores

- The first release's scope from the brief is complete.
- The user has played all of it on a phone (the dev server is reachable on the LAN; `docs/mobile.md` covers it).
- Performance holds on a slow phone (`npm run e2e` includes a throttled perf check).
- A privacy policy page that says what the game actually does.
- A decision on what is free, what is paid later, and whether the web build stays a demo.

## Feeding the factory

If this stage produced something the next game will want, offer to port it back to `../game-factory` (see "Taking improvements back" in its `CLAUDE.md`).
