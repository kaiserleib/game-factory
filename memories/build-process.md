---
name: build-process
description: How these games are built — docs, contracts, then ticket waves run by parallel subagents in worktrees and merged by the main session
metadata:
  type: project
---

Game Template was stamped from `~/git/game-factory` and is built the way Captain Blastroid and Plasmabricks were: `docs/design.md` first, contracts before features, then self-contained tickets in `tickets/` run as waves of parallel subagents, each in its own git worktree under `.claude/worktrees/`. The main session reviews each result, merges it and commits.

**Why:** the user asked for tickets that kick off subagents, with the main session merging and verifying (build, test, lint, test:sim, e2e) and one commit per merge.
**How to apply:**
- Check `tickets/README.md` statuses before starting work.
- Merge worktree branches and resolve the append-only registration conflicts by keeping both sides.
- Use `npm ci`, not a fresh `npm install`. In a worktree, link the main checkout's `node_modules`.
- Each agent uses dev-server port 51NN (NN = ticket number) plus `?mute`, in its own browser tab.
- Start a fresh subagent per ticket rather than reusing a long-running one.
- The playbooks for every stage are in `~/git/game-factory/pipeline/`. This repo never imports from the factory; port improvements back there deliberately.

See [[autonomy-preference]], [[sibling-games]], [[github-pages-deploy]].
