# Stage 2: stamp the repo

```
node bin/new-game.mjs <slug> "<Display Name>" --brief briefs/<slug>.md
```

It needs `publisher.local.json` in this repo (copy `publisher.example.json`): the Apple team id and the contact address for the privacy page. Those are kept out of the public factory. The contact address is written into the game; the team id goes only into the game's gitignored `.env.local` (`APPLE_TEAM_ID`), since game repos are public too.

The script:

1. copies `template/` to `~/git/<slug>/` (without `node_modules`, build output or `TOKENS.md`);
2. replaces the identity tokens in file contents and file names, and fails if any are left;
3. copies the brief to `docs/brief.md` in the game;
4. copies `memories/` into `~/.claude/projects/-Users-kaiser-git-<slug>/memory/`, with tokens replaced, so a session opened in the game starts with them;
5. runs `git init`, `npm ci`, then `npm run build`, `npm run test` and `npm run lint`;
6. makes the first commit and adds a row to `games.md`.

`--dry-run` prints what it would do. `--no-verify` skips step 5's checks, for when you are debugging the script itself.

If a check fails, the template is broken. Fix it in `template/`, confirm the template passes on its own, delete the half-made game directory and its memory directory, and stamp again. Don't patch the new game to get past it.

After stamping, the game has a working placeholder: a title screen, a tiny run, pause, settings and results. It is there so every contract has a working example. Stage 3 plans its removal.

The game's identity lives in `game.config.json` (name, slug, bundle id, site URL, theme color); the few files that can't read it are checked against it by a test. Set the theme color there once the art direction exists.

Nothing is pushed at this stage, and no GitHub repo exists yet.
