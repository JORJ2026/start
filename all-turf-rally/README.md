# AllTurfRally

StreetIllegalRally, TurfWarRally and OffCourseRally in one game. Produced by Jack Orville Rose Jr.

**333 vehicles on 525 maps**, with one title screen, one garage, one wallet and three kinds of handling.

| | StreetIllegal | TurfWar | OffCourse | Together |
|---|---|---|---|---|
| Maps | 145 | 190 | 190 | **525** |
| Vehicles only it had | 58 | 22 | 20 | **100** |
| Vehicles all three shared | 233 | 233 | 233 | **233** |

Any vehicle drives on any map. A map keeps the handling, scenery, weather and display it was built with.

## Play it
`https://jackrose2029.github.io/bk/all-turf-rally/`. Apart from the library's back button and controller script in `hub/`, it needs nothing from the other folders. To run it on your own computer, serve the folder with any static web server.

## How it works
- `index.html`, `app.js`, `app.css`: the menus, the wallet and the records.
- `engines/street`, `engines/turfwar`, `engines/offcourse`: the three original engines with their maps and photos. A race opens one of them in a page of its own, and that page is thrown away afterwards.
- `kit/guests.js`: the 100 vehicles that lived in only one game, described in real-world figures so every engine can tune them. Their shapes are in `vehicles/`, one file each, loaded when needed.
- `kit/bridge.js`: how the menu talks to the engines, plus steady frame rate, sharp pause, tyre tracks and crash recovery.
- `kit/gpu.js`: the WebGPU layer: loose stones, thrown dirt, and the sharpening enlarger.
- `kit/rich.js`, `classics.js`, `military.js`, `kit.js`: the shared rally kit.

## Saved games
AllTurfRally has its own saves. On the first visit it copies in your times, garages and credits from the three original games if they are in the same browser. It never changes the originals' saves.

## Credits
3D drawing by three.js (MIT). StreetIllegalRally's picture effects follow the recipe in Lemo-Opuscar by Lemomo (MIT). Fonts: Archivo, Barlow, IBM Plex Mono, Big Shoulders Display and Chivo Mono (SIL Open Font License).
