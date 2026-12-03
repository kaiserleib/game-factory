# Stage 5: ship the web build

The game goes public on GitHub Pages. Pushing to `main` deploys it, so this happens only when everything in stage 4's "Done" list is true.

## Steps

From `~/git/<slug>`:

1. **Check what is about to become public.** `git status` is clean, no `.env.local` or key material is tracked (`git ls-files | grep -i -E "env|key|secret|jks|p8"` shows nothing sensitive), and the README describes the game.
2. **Decide the web build's scope.** If the brief says the web build is a demo, confirm the workflow builds it that way (both earlier games use a `VITE_WEB_*` variable set in `.github/workflows/pages.yml`).
3. **Create the repo and push.**
   ```
   gh repo create kaiserleib/<slug> --public --source . --remote origin --description "<one line>" --push
   ```
4. **Turn on Pages with the Actions source.**
   ```
   gh api -X POST repos/kaiserleib/<slug>/pages -f build_type=workflow
   ```
   If the first workflow run started before Pages was on and failed at the deploy step, re-run it: `gh run rerun --failed $(gh run list --limit 1 --json databaseId -q '.[0].databaseId')`.
5. **Watch the deploy.** `gh run watch` until it finishes. The workflow runs lint, test and build before deploying, so a red run means something passed locally that doesn't pass clean. Fix it and push again.
6. **Check the live game** at `https://kaiserleib.github.io/<slug>/` in a browser: it loads, the title appears, a run starts, sound plays after the first tap, there are no console errors, and `/privacy.html` is served. Check once at a phone-sized viewport.
7. **Record it.** Update the game's row in `games.md` here with the repo and live URLs and the stage. Update the `github-pages-deploy` memory in the game's memory directory if anything differs from the default.

## Handing over

Finish with a summary for the user:

- the live URL and the repo URL;
- what the game is, in two sentences, and what is in this first build;
- every judgment call made since the brief, grouped by stage;
- what is known to be weak, and the human-judgment checks only they can do;
- how to continue: open a session in `~/git/<slug>` and iterate (stage 6).

From here on, work happens in the game repo.
