# Tokens

Every place the scaffold names the game. The factory stamps a new game by literal string
replacement of the stand-in values below, in this order (longest first, so the bundle id
is not half-replaced): `com.comedy302.gametemplate`, `game-template`, `Game Template`,
`GAME TEMPLATE`. The publisher is real and stays.

Generated with `grep -rIl -F <token>` over the tree, excluding `node_modules/`, `dist/`,
`.git/` and this file. Regenerate after adding a file that names the game; prefer reading
`game.config.json` (`src/config.ts`, `tools/release/config.mjs`) over adding one.

Not tokens, and not replaced: `gametemplate` only ever appears inside the bundle id;
`GAME TEMPLATE` is never written in the source (the pixel-font title is
`GAME_NAME.toUpperCase()` in `src/config.ts`); the Pages host in `game.config.json` → `site`,
belongs to the publisher and is the same for every game.

Two publisher values are private to the factory's owner and come from the factory's
gitignored `publisher.local.json`, not written here. The contact address (stand-in
`contact@example.com`, in `public/privacy.html`) is stamped into the game. The Apple team
id is in no tracked file: stamping writes it to the game's gitignored `.env.local` as
`APPLE_TEAM_ID`, where `tools/release/ios.sh` reads it (the stand-in `TEAMID0000` appears
only in the factory's `memories/`, which are copied outside the repo).

## `game-template`
slug: package name, repo name, Pages path, storage key prefix, cache prefix. 12 file(s).

- `docs/mobile.md` (2)
- `docs/tech-stack.md` (1)
- `game.config.json` (2)
- `package-lock.json` (2)
- `package.json` (1)
- `src/meta/save.test.ts` (2)
- `src/meta/save.ts` (1)
- `src/platform/capacitor/capacitor.test.ts` (8)
- `src/platform/capacitor/storage.ts` (2)
- `store/listing.md` (1)
- `tools/gallery.ts` (1)
- `tools/pwa/sw.js` (1)

## `Game Template`
display name. 13 file(s).

- `CLAUDE.md` (1)
- `README.md` (1)
- `capacitor.config.ts` (1)
- `docs/art-direction.md` (1)
- `docs/design.md` (1)
- `docs/tech-stack.md` (1)
- `game.config.json` (1)
- `index.html` (2)
- `public/manifest.webmanifest` (2)
- `public/privacy.html` (3)
- `store/listing.md` (2)
- `tools/audio.html` (1)
- `tools/gallery.html` (2)

## `GAME TEMPLATE`
display name, upper-cased. 0 file(s).

- *(none)*

## `com.comedy302.gametemplate`
bundle id / application id. 4 file(s).

- `capacitor.config.ts` (1)
- `docs/mobile.md` (1)
- `game.config.json` (1)
- `store/listing.md` (1)

## `302 Comedy LLC`
publisher (real: not replaced). 5 file(s).

- `capacitor.config.ts` (1)
- `docs/mobile.md` (1)
- `game.config.json` (1)
- `public/privacy.html` (1)
- `store/listing.md` (1)
