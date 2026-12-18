# DoingTime

The jail from [LockDown](../lockdown/), as its own game. Produced by Jack Orville Rose Jr.

- **One Year Inside:** a one-year sentence across five jails, with classification, transfers, seven jobs, seven programs, good time, visits and the parole board. It saves every morning.
- **Other sentences:** Forty-Eight Hours, One Week, Two Weeks, Straight to the Hole, and The Breakout. Short sentences are not saved part-way.
- **The hundred:** 100 inmates of the game's own, each with a face, a charge, a temper, strength and speed. You play one and serve with the other 99.
- **Fights:** bump into a short fuse and he may swing the first time; bump into anyone often enough and he will too. Jab, heavy, block and dodge, with officers on the way. You can also start one yourself.
- **Contraband:** exactly 1,000 items. Make them at the workbench by your bunk, leave hooch and carvings to age over days, trade other inmates for theirs, sell, use or lose them to a search. A book keeps count across every sentence.
- **3D:** the whole jail is drawn in 3D with Three.js. Settings has a Classic choice for machines without a graphics chip. The Breakout is still side-on 2D.
- **Settings:** graphics, camera distance, how often inmates start fights, who goes in, which jail, clock speed, minimap and the first-day checklist, plus sound, controls, screen filters and accessibility.

Saves are separate from LockDown's. If LockDown has a saved year in the same browser, the title screen offers to copy it over.

## Building

`index.html` is built from LockDown's source in `../lockdown/src` plus the files in `src/`:

| File | What it holds |
| --- | --- |
| `inmates.js` | the 100 inmates |
| `render3d.js`, `tiers3d.js` | the 3D renderer and the nine areas |
| `doingtime.js` | title, modes, settings, records |
| `fight.js` | fights |
| `vice.js` | the 1,000 items and the workbench |

`three.min.js` is Three.js r170 and is loaded next to `index.html`.

```
python3 build.py
```

Run it after changing either one. Changes to LockDown's jail reach DoingTime the next time it is built.
