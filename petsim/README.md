# PetSim

A hub for the pet simulator games, styled like a game store. Pick a game to read about it, see its screenshot, and press Play to launch it.

## Layout

```
index.html              the hub (open this first)
hub/
  games.js              game catalogue: title, description, facts, tags
  hub.js                list, search, detail panel, launch
  style.css             styles (square edges throughout)
games/<slug>/
  index.html            the playable single-file build
  screenshot.png        the one screenshot shown on the hub (bottom of the game page)
  source/               the game's source tree
```

## Running it

Open `index.html`, or serve the folder (`python3 -m http.server`) and go to `http://localhost:8000`.

Most games load three.js from a CDN the first time, so they need an internet connection. Zoo Garden has no outside dependencies and works offline.

## Adding a game

1. Put the single-file build at `games/<slug>/index.html`.
2. Add a screenshot at `games/<slug>/screenshot.png`. If it is missing, the hub shows a placeholder.
3. Add an entry to `hub/games.js`.
4. Add `<script src="../../hub/version.js"></script><script src="../../hub/stamp-badge.js"></script>` just before `</body>` in the game's `index.html`, so the game shows the "Last updated" stamp too.

## Last updated stamp (required on every update)

The hub shows a full "Last updated" timestamp at the bottom right of the page. It reads `hub/version.js`, which is generated.

**Before every commit/push, run `sh tools/stamp.sh`** and commit the result. Every change to the repo needs a fresh stamp, including a new game, a screenshot, or a style tweak.

Games: Critter Haven, PetVerse, Zoo Garden, Hollow Paws, KEPT, Pocket Paws Island, PawPrint, Night Keeper.

Live site: https://jorj1989.github.io/PetSim/
