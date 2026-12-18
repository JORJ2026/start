# Jack’s Guitar Projects

Browser music apps on one site, with a hub page (`index.html`) that links to all of them and offers the Windows programs. No build step and no server code.

**Live site:** <https://jackrose2029.github.io/bk/>

## Apps

| Folder | App | What it is for |
|---|---|---|
| [`fretlab/`](fretlab/) | ManicRules FretLab (ManicRulesGuitar 3.1) | Fretboard, theory, lessons, games, jam band and song library. Includes the 3D fretboard (`theta/`) and the Original site (`original/`) |
| [`fretly/`](fretly/) | Fretly | Interactive guitar classroom: a 20-lesson course, chords, scales, theory, rhythm, jam station and ear training |
| [`guitar/`](guitar/) | ManicRulesGuitar 1.0 | The earlier release, with its Windows and Android packages and PDF guide |
| [`fretboard/`](fretboard/) | Fretboard | Scales, chords, intervals, lessons, drills and quizzes in one packed file |
| [`tabforge/`](tabforge/) | TabForge X | Guitar tab editor and player with 7,721 songs |
| [`music-toolkit/`](music-toolkit/) | Music Toolkit | 157 music tools on one page |
| [`guitar-practice/`](guitar-practice/) | Guitar Practice Suite | Ten practice tools |
| [`string-shapes/`](string-shapes/) | String Shapes (Guitar Drill) | Finger-pattern drills |
| [`training-center/`](training-center/) | Musician Training Center | Ten courses |
| [`chalk-band/`](chalk-band/) | Chalk Band | MIDI / Guitar Pro to video, every track drawn as its real instrument |
| [`backing-tracks/`](backing-tracks/) | Backing Track Video Studio | MIDI / Guitar Pro to video, a theory board for soloing |
| [`chord-charts/`](chord-charts/) | Chord Chart Studio | MIDI / Guitar Pro to video, bar-by-bar chord charts |
| [`play-along/`](play-along/) | Play-Along Studio | MIDI / Guitar Pro to video, melody on a large fretboard |
| [`play-along-2/`](play-along-2/) | Play-Along Studio 2 | MIDI / Guitar Pro to video, with a songwriting timeline and 1,000 drum loops. A separate program that also calls itself "Play-Along Studio"; the 2 is only used here to tell them apart |
| [`chalktab/`](chalktab/) | ChalkTab | MIDI / Guitar Pro to video, scrolling guitar and bass tab with a song builder and 1,000 drum loops |

The hub's own files are in `hub/`. The list, featured apps, previews and search are all built from the items in `index.html`: to add an app, copy an item and put its screenshots in `hub/shots/` (800 x 450).

## Windows programs and phone projects

These are on the [`windows-downloads`](https://github.com/jackrose2029/bk/tree/windows-downloads) branch, except ManicRulesGuitar 1.0 for Windows and Android, which are in `guitar/downloads/`. GitHub limits files in a repository to 100 MB, so each zip is stored in parts of up to 45 MB. The hub's download buttons fetch the parts, check each one against the SHA-256 values in `hub/packages.js`, and save the original zip.

GitHub Releases takes files up to 2 GB, so it can replace this: upload the zips to a release, then swap the buttons in `index.html` for plain links.

## Publish on GitHub Pages

**Settings → Pages → Build and deployment → Source: Deploy from a branch**, branch `main`, folder `/ (root)`, then Save.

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

## Licenses

The apps keep their own licenses; there is no single license for the whole repository. `guitar/` and `fretlab/` are GPL-3.0-or-later, except their `theta/` folders, which are all rights reserved (see `AUTHORS.md` in each). See each folder's README, credits and notices for third-party parts. The hub's fonts, Titan One and Barlow Semi Condensed, are under the SIL Open Font License (`hub/*.LICENSE.txt`).

Produced by Jack Orville Rose Jr.
