# Stage 4: build

Run the tickets wave by wave. Each ticket goes to its own fresh subagent working in its own git worktree of the game repo. The coordinator merges a wave, verifies it, and starts the next.

## Starting a wave

For each ticket in the wave, in one message so they run together, launch a general-purpose agent with a brief like this:

> You are building ticket T07 of <Display Name>, a game in `/Users/kaiser/git/<slug>`. Work in your own git worktree: from that directory run `git worktree add .claude/worktrees/T07 -b T07 main`, then `cd` into it and run `ln -s /Users/kaiser/git/<slug>/node_modules node_modules`. Read `CLAUDE.md`, then `tickets/README.md` → "Rules for every ticket", then `tickets/T07-<name>.md`, and follow them. [Wave notes file, if there is one.] Use dev-server port 5107 with `?mute` on every URL, and `E2E_PORT=5157`. The user is away: make sensible calls and record them in the ticket's Notes. Don't push. When done, commit on your branch and reply with what you built, contract changes, follow-ups, and anything that failed or was left unverified.

Points that have mattered:

- **The Agent tool's worktree isolation makes worktrees of this repo, not the game's.** That is why the agent creates its own with `git worktree add`.
- **One fresh agent per ticket.** Don't reuse a long-running agent for a second ticket.
- **Ports.** Ticket TNN uses port 51NN, and 51NN+50 for e2e, so parallel agents don't share a server.
- **`?mute`** on every URL an agent opens, and each agent uses its own browser tab.
- **`npm ci`, never a fresh `npm install`**, if dependencies must be installed at all. Linking the main checkout's `node_modules` is faster and is the default.
- **No new dependencies** without it being in the ticket.

## Merging a wave

When every agent in the wave has reported:

1. Read each report, then read the diff. A report is a claim. Check that the acceptance boxes match what is in the branch, and that the agent stayed inside its owned paths.
2. Merge each branch into `main` with a merge commit (`Merge T07: <title>`). Conflicts are almost always in append-only registration files (module lists, sprite id lists, the gallery registry): keep both sides.
3. After each merge, or after the batch if they are clearly independent, run `npm run build`, `npm run test`, `npm run lint`, and `npm run e2e`. From the integration wave on, also `npm run test:sim`.
4. Fix what the merge broke yourself if it is small. If a ticket's work is wrong or incomplete, send it back to a fresh agent with the specific failure, rather than patching around it.
5. Update `tickets/README.md` statuses, remove the worktrees (`git worktree remove`), delete the merged branches, and commit.
6. Write the next wave's notes file if its tickets need the APIs that just landed.

Look at the game in a browser at the end of every wave from wave 2 on. Checks passing does not mean it plays. Note anything off as a follow-up for the integration ticket.

## The integration wave

The last wave is where it becomes a game:

- the integration ticket plays every level with bots, fixes what only breaks when everything runs together, and records a balance table (clear rate by skill, time, hits by cause);
- then, in parallel, the PWA and Pages ticket and the e2e and perf ticket.

Balance targets come from the design. Where a bot fails because it can't see something a person can, the ticket should show the evidence and tune for a person. Difficulty help should be silent and should remove dead ends, not guarantee wins.

## Done

- Every ticket is `done` and merged; no worktrees or ticket branches remain.
- build, test, lint, e2e and test:sim pass on `main`.
- You have played a full run in a browser, on the dev server, start to results.
- A list of open follow-ups and human-judgment checks (how the music sounds, whether a level feels right) is written in the integration ticket's Notes. You can't judge these; the user will.
