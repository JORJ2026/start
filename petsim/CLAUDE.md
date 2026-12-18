# PetSim repo notes (for Claude)

- This repo is a Steam-style hub (`index.html`, `hub/`) for the user's pet simulator games in `games/<slug>/`.
- **Every update, before committing: run `sh tools/stamp.sh`.** It writes the current America/New_York time into `hub/version.js`, which the hub shows as "Last updated" at the bottom right. Never skip this, never hand-edit that file.
- UI must have square edges: no `border-radius` anywhere (user preference).
- Each game needs `games/<slug>/screenshot.png` (one screenshot, shown at the bottom of its page) and an entry in `hub/games.js`.
- Push to `main`.
- Every game's `games/<slug>/index.html` must load `hub/version.js` and `hub/stamp-badge.js` before `</body>` so the game itself shows the "Last updated" timestamp (bottom right). Add this to any new game.
