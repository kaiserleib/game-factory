# Stage 8: ads

Runs in the game repo, once the game is live in at least one store. The output is a set of videos and stills ready to upload, and a short plan for spending a small budget. The user runs the campaign and spends the money.

## The tools

`tools/ads/` in the game:

- `capture.mjs` films the dev build frame by frame on a virtual clock, with the test suite's god bot playing. Every frame is exactly one display frame and the audio is rendered offline on the same clock, so footage is smooth and in sync however slow the machine is. It writes PNG frames, a WAV of the sound effects, and a log of frame numbers for key events.
- `clips.mjs` lists what to film: a level, the time to skip to, how long to pre-roll and how long to record. It also defines the title-screen clip and music beds.
- `edit.mjs` cuts clips into videos. Cut lengths are counted in beats of the music bed so cuts land on the beat. It adds captions in the game's own font, ends on the title screen, and exports 9:16, 1:1 and 16:9, plus versions without captions.
- `stills.mjs` composes single frames with the logo and a pitch line at the sizes ad platforms ask for.

They need the dev server running and `ffmpeg` on the PATH. Output goes to `store/ads/`, which is gitignored.

## How to make the ad

1. **List the showpiece moments.** Start from the brief's list and add what turned out well: things that are large on screen, move fast, or end in an explosion. Boss entrances and boss deaths were the strongest material in the first game.
2. **Film generously.** Add a clip per moment to `clips.mjs`, starting well before it so scenery and terrain are already in place, and record more than you need. Capture is fast.
3. **Look before you cut.** Make contact sheets from the frames with ffmpeg's `tile` filter and view them. Find the exact frame where each moment starts. Use the event log for boss deaths.
4. **Open on the best moment.** The first two seconds decide whether anyone watches. Then alternate set pieces with short stretches of normal play, and end on the title with the pitch.
5. **Captions make claims, so they must be true** of the build in the stores: counts of levels and bosses, "free", "no ads". Check them against `store/listing.md`.
6. **Check the result.** Pull frames from each cut and look at them, and measure loudness (the edit targets about -14 LUFS). You can't hear the mix, so ask the user to watch one with sound before anything is uploaded.
7. **Make variants for testing.** A long and a short cut, with and without captions, and stills of several different moments.

Things to keep honest and safe: the bot plays with a loadout a real player would have by that point, and say so when reporting; avoid cutting several full-screen flashes close together; don't use store badges or other companies' logos in the artwork.

## Formats

Check the current requirements when you get here, because they change. As of December 2026:

| Placement | Video | Stills |
|---|---|---|
| Google App campaigns | 16:9, 9:16 and 1:1, 10 to 60 s, uploaded to YouTube first | 1200×628, 1200×1200, 1200×1500 |
| TikTok, Snapchat, Reels | 9:16, 1080×1920, 9 to 15 s works best | |
| Apple Ads | none: ads are built from the App Store screenshots and previews | none |

## Spending a small budget

What was found for the first campaign (December 2026; verify before relying on it):

- **Apple Ads** gives a new account a $100 credit with no spend requirement. Sign up as the App Store Connect account holder and link the top-level account.
- **Google Ads** offers spend-and-get credits to new advertisers, claimed from the offer button at signup, with the spend to be met within 60 days. It must be the business's first Google Ads account, so check whether one already exists.
- **Snapchat** had the lowest threshold: spend $50, get $75.
- **TikTok** may show an offer at registration.
- Meta, X, Reddit and the game ad networks had nothing usable at a few hundred dollars.

Spend-and-get credits arrive after the spend, so they fund a second round. Start those clocks only when the creative is ready. An ad account that already exists for the publisher is probably not eligible again for new-advertiser offers; ask the user which accounts exist.

Free reach to do alongside: Apple's featuring nomination in App Store Connect, a Google Play promotional content event (both want two to three weeks' notice), and posts in communities for the genre, following each one's self-promotion rules.

## Done

Videos and stills are in `store/ads/`, the user has watched one with sound, and they have the list of offers with what to do before creating each account. Offer to port any improvement to the ad tools back to the factory.
