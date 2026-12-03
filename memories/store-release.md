---
name: store-release
description: Publisher identity, pricing approach and who does what for app-store releases of the user's games
metadata:
  type: project
---

Carried over from the Captain Blastroid release (decided by the user 2026-11-23); confirm anything game-specific before relying on it:
- Publisher is 302 Comedy LLC (Apple team TEAMID0000). Bundle ids follow `com.comedy302.<name>`; this game's default is `com.comedy302.gametemplate`, permanent once a build is uploaded.
- Pricing approach so far: the base game and the first expansion free, with later content packs paid ("Once people are getting the DLC we will start charging for a new DLC that follows it"). The public web build can be a subset of the apps.
- Claude may upload builds to TestFlight and Play internal testing once the app record exists; nothing gets submitted for review without the user.
- Android upload keys live in `~/keystores/<slug>-upload.jks`, with passwords in the gitignored `android/local.properties`. Back both up before the first upload.
- Apps ship with no ads, no accounts and no tracking. Anonymous once-per-install milestone counts are acceptable and must be declared in both stores' privacy forms.

**Why:** grow an audience with free content first, monetize follow-up packs.
**How to apply:** release steps are in `docs/mobile.md` → "Store release" and `~/git/game-factory/pipeline/7-stores.md`. Ask the user to confirm the bundle id and price model for this game before the first upload. See [[android-toolchain]], [[github-pages-deploy]], [[ad-production]].
