# Stage 7: the stores

Runs in the game repo. The runbook with the exact commands is the game's own `docs/mobile.md`; this page is the order of work and the lessons from the first release. Captain Blastroid's history (`../captain-blastroid`, commits from "T45" on, and its `store/listing.md`) is the worked example.

## What the user does and what you do

The user owns the accounts and every irreversible or paid step: creating the app records, agreements, pricing, submitting for review, and replying to reviewers. You do everything else: the native shells, builds, signing setup, screenshots, listing copy, uploads to TestFlight and Play internal testing once the app records exist, and drafts of review replies.

Publisher details and toolchain paths are in the game's seeded memories (`store-release`, `android-toolchain`).

## Order of work

1. **Confirm the permanent names** with the user: display name, bundle id, and the price model. The bundle id can't change after the first upload.
2. **Add the native shells.** `npx cap add ios` and `npx cap add android`, then the settings in `docs/mobile.md` (portrait lock on phones, free rotation on tablets, status bar, safe areas, haptics). Commit the generated projects.
3. **Icons and splash** come from the generator in `tools/pwa/`, so they match the web build.
4. **Listing.** Write `store/listing.md`: name, subtitle, short and long descriptions, keywords, category, age rating answers, privacy answers, review notes. Every claim must be true of the build being submitted. Say what data is collected exactly; "none" only if it is none.
5. **Screenshots.** `tools/release/screenshots.mjs` drives the dev build to chosen moments at each store's sizes. Pick moments that show different places and the best-looking action, with one menu shot. Then the Play feature graphic.
6. **Privacy policy.** `public/privacy.html`, served from GitHub Pages, linked in the listing and inside the app.
7. **Builds.** `tools/release/android.sh` and `tools/release/ios.sh`. Bump the build number for every upload. The Android upload key and its passwords must be backed up outside the repo before the first upload.
8. **Upload** to TestFlight and Play internal testing. Have the user install and play both on real devices.
9. **Submit.** The user's step. Give them a checklist of what to click and what each form's answers are.

## Lessons from the first release

- **App Review asks for information.** Expect a request for a screen recording and a description of the app's purpose. Have a recording of the real build ready (the iOS Simulator is acceptable if you say so) and put the answers in the review notes up front.
- **Support tablets from the start.** iPad needed a follow-up build: universal app, rotation allowed on tablets, layouts that hold at 4:3.
- **Link the privacy policy inside the app**, not only in the listing.
- **Hide desktop-only hints on touch devices.** A keyboard hint on a phone's title screen was a review build's worth of delay.
- **Paid content needs agreements first.** The store plumbing for purchases is in the template's platform layer, but selling anything needs the Paid Apps agreement and products created on both stores, then sandbox tests of buy, cancel, restore and refund. Captain Blastroid's content-pack and entitlement code is the reference to port.
- **Count something.** Anonymous once-per-install milestone counts answered "is anyone playing" without accounts or tracking. The implementation to port is Captain Blastroid's (`tools/telemetry/`, T46). Declare it in both stores' privacy forms.
- **Lint the release tooling too.** The Pages workflow runs lint; a script that fails it blocks the deploy.

## Done

Both builds are uploaded and installable by testers, the listing and screenshots are in `store/`, and the user has what they need to submit. After approval, update the game's row in `games.md` with the store links.
