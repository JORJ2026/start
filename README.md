# Jack’s Guitar Projects

A library of browser apps on one site: guitar and music apps, games, 3D simulators, creative studios and everyday tools. No build step and no server code.

**Live site:** <https://jackrose2029.github.io/bk/>

## How it fits together

- `index.html` and `hub/`: the library page. Everything in it comes from `hub/apps.js`; to add an app, copy an entry there and put its 800 x 450 pictures in `hub/shots/`.
- `hub/pad.js`: controller support, loaded first on every page. Games that read a controller themselves are left alone. Other pages get Menus, Pointer and Keys modes: hold View to change, View + Menu to return to the library.
- `hub/back.js`: the "All apps" link inside apps.
- `hub/remote.js`: loads an app's large files from the `app-data` branch.

GitHub Pages allows 1 GB for a site, so large files are on other branches, and those branches have to stay:

| Branch | Holds |
|---|---|
| `app-data` | Music, maps, books and game data. Ridgeline Roads' 191,859 map tiles are packed 4 x 4 into bundles |
| `shape-models` | 2,000 models for the 3D print simulators |
| `windows-downloads` | Windows programs and phone projects, in parts of up to 45 MB that the download buttons join and check |

## Apps

### 3D simulators

- [Layer Shift](3d-sims/layershift/): A first-person 3D print shop and farm with 155 machines and more than 285 materials. Build a printer piece by piece, or just print.
- [PrintLab](3d-sims/printlab/): Build an Ender-style printer step by step, then slice and print your own models in the print studio.
- [PrintFarm](3d-sims/printfarm/): Run a farm of 3D printers with several cameras and walk-up service.
- [HomeFix 3D](3d-sims/homefix3d/): A walkable home-repair simulator. Diagnose and fix plumbing, electrical, car and building jobs. It’s for learning, so get a professional for real electrical, gas or structural work.
- [Offcut Workshop](3d-sims/offcut-workshop/): A walkable 3D woodshop. Mark, saw, drill, plane, sand and finish real projects from 525 plans.
- [Manufacturing Point](manufacturing-point/): A 3D industrial campus with 257 plants. Run production lines, answer alarms, build a company in Tycoon mode, or take quality courses.
- [Hollowbrook Library](hollowbrook-library/): Walk through a nine-floor library and 40 libraries from around the world.

### Games

- [TURFBURNER](turfburner/): World mower and cart rally: golf carts, riding mowers and other unlikely machines. 100 stages, five worlds and co-driver pace notes.
- [World Rough Championship](world-rough-championship/): Rally golf carts, mowers, tuk-tuks and snowmobiles through 150 stages in 20 countries, with a co-driver reading the notes.
- [Turf Rally Championship](turf-rally/): Pick a driver and co-driver, then race golf carts and riding mowers.
- [Ridgeline Roads](ridgeline-roads/): Drive, walk or fly across six states on real map data: West Virginia, Kentucky, Maryland, Ohio, Pennsylvania and Virginia.
- [Sunday Driver](sunday-driver/): An open-world rideshare and racing sandbox with 115 vehicles and a real West Virginia map.
- [Elk River Harvest](elk-river-harvest/): A farm game on a real map of the Elk River Valley in West Virginia. Explore on foot, by car or in the air, or play the story.
- [Living Rough](living-rough/): A 3D survival and life simulator about being homeless in a modern city.
- [LockDown](lockdown/): A survival drama about neighbors sharing one landing through a long winter siege, with a second game, The Long Walk, inside.
- [Threadbare](threadbare/): A silhouette adventure in a moonlit house. Enter the House and see who you meet.
- [Hollow Woods](hollow-woods/): A silhouette platformer: sneak, run and swing on vines through 10 worlds and 75 levels.
- [Hollow Woods II](hollow-woods-2/): A silhouette puzzle platformer with 50 levels in five worlds, ropes, levers and weather.
- [Night and Day](night-and-day/): Switch the world between night and day to find the way through 24 worlds.
- [Pew!-Pew!](pew-pew/): A neon arena shooter with quick matches, tournaments and a wardrobe.
- [Plush Valley](plush-valley/): A cozy felt-and-thread farming story.
- [Stuffing Showdown](stuffing-showdown/): Chaos in the kitchen: a cartoon cooking party game.
- [Play Something!](play-something/): More than 260 card, casino, puzzle, word and arcade games in one app, with no sign-up or ads.
- [Lantern Woods](weird-games/games/lanternwoods/): A farm sim about having too many jobs: a two-and-a-half-year story, missions, mazes and an almanac.
- [Wildroot](weird-games/games/wildroot/): 2D survival with story, sandbox and farming modes, crafting and a guided demo.
- [The Listening Dark](weird-games/games/listening-dark/): Play a blind bat and see the cave by sound.
- [Neon Borough](weird-games/games/neon-borough/): Taxi jobs, friends and city activities in the neon harbor city of Baybell, 1993.
- [Liberty ’95](weird-games/games/liberty-95/): Retro taxi and delivery jobs around Charleston, West Virginia, with police heat.
- [Time Served](weird-games/games/timeserved/): A first-person prison simulator demo: live a day in a cell block.

### Pet simulators

- [Critter Haven](petsim/games/critter-haven/): A hands-on 3D pet simulator with 394 breeds.
- [PetVerse](petsim/games/petverse3d/): Every animal here is generated in code.
- [Zoo Garden](petsim/games/zoogarden/): Look after 301 animals from 36 exotic species.
- [Pocket Paws Island](petsim/games/pocket-paws/): A cozy, cartoon-style pet life sim.
- [PawPrint](petsim/games/pawprint2026/): A hands-on 3D virtual pet for desktop and phone.
- [Hollow Paws](petsim/games/hollow-paws/): Every creature here is a little bit cursed.
- [Night Keeper](petsim/games/nightkeeper/): First-person horror: look after your animals through the night.
- [KEPT](petsim/games/kept/): First-person horror pet care in an old house on Hollow Lane.

### Guitar and music

- [ManicRules FretLab](fretlab/): Version 3.1 of ManicRulesGuitar: scales, chords, lessons, games, a jam band and a 9,720-song library, for guitar, bass and more than fifty other instruments.
- [Fretly](fretly/): A 20-lesson guitar course with chords, scales, theory, rhythm reading and a jam station. A good place to start if you’re new.
- [TabForge X](tabforge/): Write, edit and play guitar tab. Opens Guitar Pro, MIDI and MusicXML files, and comes with 7,721 songs.
- [Music Toolkit](music-toolkit/): 157 small tools on one page: drum machine, looper, tuner, metronome and ear trainers.
- [Fretboard](fretboard/): A quieter, dark fretboard explorer with fifty guided lessons, drills and quizzes.
- [Guitar Practice Suite](guitar-practice/): Ten practice tools: finger drills, pattern generators and a fretboard trainer.
- [String Shapes](string-shapes/): One finger pattern at a time, on every string.
- [Musician Training Center](training-center/): Ten courses, from the basics of theory, piano and guitar up to advanced harmony.
- [Multicart](multicart/): Watch piano MIDI files on a falling-note roll and an 88-key keyboard. Comes with classical pieces, or import your own.

### Play-along videos

- [Play-Along Studio 2](play-along-2/): Shows the chord now and next, where both sit on the neck, and every part in the song. You can also write songs on a timeline, with 79 bands and 1,000 drum loops.
- [ChalkTab](chalktab/): Scrolling guitar and bass tab on one board with fretboards, pianos and chord shapes, plus a song builder.
- [Chalk Band](chalk-band/): Draws every track as its real instrument, even trumpet valves and sax fingerings.
- [Backing Track Video Studio](backing-tracks/): A theory board for soloing: the chord, its shape, the scale that fits it and what comes next.
- [Chord Chart Studio](chord-charts/): A bar-by-bar chart in the style of a 1920s newsreel, with voicings you can swap.
- [Play-Along Studio](play-along/): The melody on one big fretboard, with the next notes shown early. Can follow your own recording.

### Create

- [EasyMix Studio](easymix/): The audio editor and player, running in your browser: one-click fixes, effects, MIDI tools and visualizers. The first visit downloads about 75 MB.
- [ClayStudioMax](animation/apps/claystudiomax/): A 3D claymation studio: build a scene, pose clay models, snap pictures and save the movie.
- [ClayStudio](animation/apps/claystudio/): Claymation on a phone: build clay friends, pick a world, add sounds and save a video.
- [OrigamiStudio](animation/apps/origamistudio/): Fold paper, make friends, pick a world and share a stop-motion movie.
- [Clay Studio](clay-studio/): Pick or shape clay models, choose a place, and save a stop-motion movie. Models can go to and from Blender.
- [Paint 3D](paint-3d/): Draw with brushes, shapes and text, on flat and 3D canvases.
- [locatube](localtube/): Your own videos and music, arranged like a video site. Nothing is uploaded.

### Books and everyday

- [PopStudio03 Storybooks](popstudio-3/): 245 animated pop-up books, read aloud. Pull the tabs, turn the wheels and lift the flaps.
- [PopFold Studio](popstudio-4/): 200 pop-up stories with real paper folds: classics, fun, spooky and learning.
- [PopStudio05 Storybooks](popstudio-5/): 200 pop-up storybooks. Tap the glowing part to make it move.
- [Pocket Technical Reference](pocket-ref/): 47 chapters of trades, math, science and everyday facts, with 637 calculators and 38 downloadable textbooks.
- [Polyglot](polyglot/): Study Spanish, French, Italian, German, Portuguese and Dutch side by side: 50 lessons and 20 games.
- [Bible Verses](bible-verses/): A quiet King James Bible reader with notes, highlights, devotionals and prayers.
- [0h $hit](budget/): A household budget built around one number: what’s safe to spend until payday.
- [Quiet Corner](quiet-corner/): Two notebooks and a guided personal reset. Your writing stays in this browser.

### Quality

- [Offline QMS](qms/qms/): A quality management system that runs in the browser.
- [ISO 9001 Audit Kit](iso-9001/): Internal audits, checklists, onboarding and dashboards for ISO 9001. The standard’s own text isn’t included; you can buy it from ISO.
- [Site Ready](site-ready/): Assess a new location’s readiness, capture the evidence and plan the gaps.

## Publish on GitHub Pages

**Settings → Pages → Deploy from a branch**, branch `main`, folder `/ (root)`.

## Run locally

```
python3 -m http.server 8000
```

Then open <http://localhost:8000>.

## Changes made when combining the apps

All the apps share one web address, so they also share browser storage and offline caches. These edits keep them apart:

- `chalk-band/sw.js`, `tabforge/sw.js`: clear only their own old caches. They used to delete every cache on the site.
- `fretlab/sw.js`, `guitar/sw.js`: each clears only its own version's caches, so 3.1 and 1.0 can both be saved offline.
- `fretlab/theta/`, `guitar/theta/` and `guitar/downloads/ManicRulesGuitar-Theta.html`: "Reset Theta" clears only that app's caches and service workers.
- `fretlab/original/app-events-core.js`, `guitar/original/app-events-core.js`: the reset button skips the other apps' saved settings.
- `guitar-practice/index.html`: its tools can't see or clear the other apps' caches.
- `.github/` was removed from the app folders (workflows only run from the repository root), along with the entry for it in each `sw.js`.
- `fretlab/downloads.html`: links to the 3.1 packages on the hub.
- `fretboard/index.html`: keeps its saved data under `fbapp:`, because it uses the same setting names as ManicRulesGuitar's Original site.
- `play-along/styles.css`: the top bar wraps on phones.
- Every app links back to the hub: "All apps" at the top, Menu › Site in FretLab and ManicRulesGuitar, or Help in TabForge.

FretLab, ManicRulesGuitar 1.0 and TabForge's ScaleApp are versions of the same app and use the same saved settings.

To update an app, replace the files in its folder and make the matching edit above again.
- `bible-verses/sw.js`, `clay-studio/sw.js`: clear only their own old caches.
- `play-something/index.html`: it and its games keep their saved data under `play:`, so "erase all" can't clear the other apps. A credit snippet that had been pasted into the middle of a script (here and in `budget/`) was moved to the end of the page; it stopped Budget from opening.
- `iso-9001/requirements.html`: the full text of ISO 9001:2026 was replaced by a note, because ISO owns and sells it.
- `weird-games/games/`: Hollow Woods, Hollow Woods II and Living Rough open the full versions with music.
- Left out: developer tests and raw map sources (`lockdown/test`, `sunday-driver/project`), and an unused trailer.

## Licenses

The apps keep their own licenses; there is no single license for the whole repository. `guitar/` and `fretlab/` are GPL-3.0-or-later, except their `theta/` folders, which are all rights reserved (see `AUTHORS.md` in each). See each folder's README, credits and notices for third-party parts. The hub's fonts, Titan One and Barlow Semi Condensed, are under the SIL Open Font License (`hub/*.LICENSE.txt`).

Produced by Jack Orville Rose Jr.
