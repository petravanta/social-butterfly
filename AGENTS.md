# Notes for coding agents

Follow the shared standards in https://github.com/petravanta/general/blob/main/STANDARDS.md (hub link, theme switch, shared look, built-in knowledge, user data). Take patterns from there, not from the other apps. This file only adds what's specific to Social Butterfly.

- The app is `index.html` with no build step. Serve the folder (`python3 -m http.server`) to run it; the datasets load with `fetch()` into `K`. The shared look, `google-token.js`, `drive-store.js`, `local-day.js` and `app.js` (back stack, hub link, theme switch, version footer, service worker) load by URL from general; nothing is pasted in.
- **The engine is pain points.** `data/pain-points.json` lists what gets in people's way socially. The self-assessment (`runAssessment()`) stores a 1 to 5 rating per pain point in `settings.assessment` and suggests up to three `settings.focus` areas. Tips and challenges are tagged with pain-point ids; `ppWeight()` (rating + 2 for a focus area) ranks them in `rankedTips()` and `rankedChallenges()`. Tip feedback (`tipFeedback`, one record per tip id: `helpful`, `tried`, `nope`) reorders or hides tips. Today shows one of the top eight tips and top six challenges, rotated by day.
- **Personality uses two models.** `data/traits.json` holds the Big Five (`bf-*`) and HEXACO (`hx-*`) factors. The quiz (`data/personality-items.json`) scores the person on both: Big Five items are the public-domain Mini-IPIP; HEXACO items have `source: "app"`, written for this app and not validated (see the README). `selfScore()` is the mean of a trait's answered items, reverse-keyed ones flipped.
- **Other people's traits** come from cues (`data/cues.json`) ticked when logging a chat. `estimate()` averages the cue nudges per trait and stays at "too early" until there are enough chats and cues for the trait's `visibility` (`NEED`): low-visibility traits such as Honesty-Humility need three chats. Keep estimates worded as impressions, never labels.
- The document (`socialButterfly.data` in `localStorage`, `Social Butterfly data.json` in Drive through `DriveStore`) follows the standards' *User data* shape, version 1, with these lists:
  - `people`: `{ name, say (pronunciation), pronouns, where, met (YYYY-MM-DD), facts, hook (name memory hook), tags: [] }`.
  - `interactions`: `{ person, day, where, notes, cues: [cue ids] }`.
  - `followUps`: `{ person, what, due, done }`.
  - `practice`: `{ ref (challenge id), day, note }`.
  - `tipFeedback`: `{ id (= tip id), v }`.
  Settings hold `assessment`, `assessedAt`, `focus`, `quiz` (item id → 1 to 5) and `quizAt`. The open tab (`socialButterfly.tab`) is per device.
- Notes about people are the most private data in the app family. There is no share export, and there should not be one that includes `people`, `interactions` or `followUps`.
- Overlays go through `openDrawer()` / `closeDrawer()`: a stack of drawers is one `BackStack` layer, so Close, Esc and Back close it, and opening the next drawer in place keeps the layer.
- `exportToDrive()` saves a dated `Social Butterfly export YYYY-MM-DD.json` into `petravanta/Social Butterfly/` without turning sync on: it takes the shared token (or asks `GoogleToken.request` for one) and finds or makes the folders itself, or uses `store.folder()` when sync is connected. Its button carries `data-drive` so `DriveStore`'s renew-on-tap doesn't race it.
- `?do=meet` (the manifest shortcut) opens the Just met someone form.

Checked against General as of 2026-12-03
