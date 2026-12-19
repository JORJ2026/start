# AllTurfRally

Two games in one, chosen when it opens. Produced by Jack Orville Rose Jr.

- **All Turf Rally**: StreetIllegalRally, TurfWarRally and OffCourseRally put together. 333 vehicles on 525 maps, with three kinds of handling.
- **Wild & Wonderful!**: real West Virginia roads, drawn from OpenStreetMap, with the same 333 vehicles. 14 roads in Kanawha County so far.

They share one garage and one wallet.

## All Turf Rally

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

## Wild & Wonderful!
- **The roads are real.** Each one follows the road's true line, with its own name, surface, bridges, side roads, creeks, rivers, railways, woods and buildings from the map. Where the map doesn't say what a road is paved with, main and back roads are taken as paved and tracks as dirt. Where no buildings have been mapped, a few farm buildings stand in. Seasons, weather, poles and crowds are made up.
- **The hills are real when you're online.** The first time you open a road the game fetches the land's true shape from public elevation tiles and keeps it. Without a connection it uses hills worked out from the heights, creeks and rivers in the map file. Turn this on or off in Settings, Real hills.
- `engines/wild` holds its page, road files and photos. It runs on the TurfWar engine. Times and the championship are kept apart from All Turf Rally's.

## Saved games
AllTurfRally has its own saves. On the first visit it copies in your times, garages and credits from the three original games if they are in the same browser. It never changes the originals' saves.

## Credits
West Virginia map data © [OpenStreetMap](https://www.openstreetmap.org/copyright) contributors, available under the Open Database License. The road files in `engines/wild/data` are made from it and are under the same licence. Hills: [Terrain Tiles on AWS](https://registry.opendata.aws/terrain-tiles/), from the US Geological Survey and others. 3D drawing by three.js (MIT). StreetIllegalRally's picture effects follow the recipe in Lemo-Opuscar by Lemomo (MIT). Fonts: Archivo, Barlow, IBM Plex Mono, Big Shoulders Display and Chivo Mono (SIL Open Font License).
