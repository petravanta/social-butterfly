# Adding to Social Butterfly

You don't need to be a programmer to add a tip, a challenge or a cue. Each lives in a JSON file in `data/`.

1. Open the file on GitHub (for example `data/tips.json`) and press the pencil to edit.
2. Copy an existing entry, paste it where you want it (the order in the file is the order the app uses), and change it.
3. Give it a new `id`: lowercase letters, digits and hyphens, never one already used.
4. Tag it with the pain points it helps (`painPoints`), using ids from `data/pain-points.json`.
5. For a tip, add a one-sentence `why`: the reason it works.
6. Propose the change. A check runs on your pull request and says if anything doesn't fit the schema.
