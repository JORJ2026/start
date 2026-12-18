# WeirdGames repo notes (for Claude)

- This repo is a Steam-style library (`index.html`, `hub/`) for the user's games in `games/<slug>/` (moved here from JORJ1989/split).
- **Every update, before committing: run `sh tools/stamp.sh`.** It writes the current America/New_York time into `hub/version.js`, which the library shows as "Last updated" at the bottom right (8pt). Never skip this, never hand-edit that file.
- UI must have square edges: no `border-radius` anywhere (user preference).
- Each game needs `games/<slug>/screenshot.png` and an entry in `hub/games.js`.
- Every game page keeps its own "Last updated" stamp (bottom right, 8pt); new pages must show one too.
- Game pages load `games/back-to-library.js` for a way back to the library.
- Push to `main`. Pushes from Claude's sandbox do not trigger GitHub Pages; a commit made on github.com from the user's account does.
