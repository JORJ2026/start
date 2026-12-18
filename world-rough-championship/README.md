# TurfWarRally

Produced by Jack Orville Rose Jr. First released as World Rough Championship; the folder name, web address and saved-game key still use the old name so links and saves keep working.

A 3D rally game for the browser, raced in golf carts, riding mowers, go-karts, four-wheelers, side-by-sides, dune buggies, mini trucks, tuk-tuks, snowmobiles and compact tractors. There are 22 vehicles across 10 classes, 20 countries and 150 stages (10 stages in each of the original 10 countries, 5 in each of the 10 new ones), and a co-driver who reads the pace notes aloud.

## Release 2.0

* **Select vehicle and Select map** on the title screen, with a picture of each of the 255 vehicles and 170 maps. Pick which end of the map you start from.
* 100 cars in the style of 1900 to 1970, 12 motorbikes, 10 pedal bikes, 5 balancers, 6 hoverboards and 100 military machines, all original designs. Nobody rides on them. They drive themselves.
* An **Off-road** category with 20 maps.
* Denser trees, rocks, ground plants, road edges and buildings on every map.
* Weapons: use the one fitted to the vehicle or add one in race set-up, then hit the target boards and clear obstacles.
* A tutorial, practice runs, a flyover of each map, Surprise me, corner calls with distance and seconds, a crash warning, a Recover to road button and quick restart.
* Seven more views (27 in all) and new engine sounds.
* Every menu works with a controller. Select changes the view.

`game.js` here is the built file. The shared parts are in [`../rally-kit`](../rally-kit/), and `routes.js` holds the outline and facts of every map.

## Play

* **Offline:** open the single-file version (`WRC-World-Rough-Championship.html`, made under the old name) in Chrome, Edge, Safari or Firefox. It's a single self-contained file.
* **Web build:** the `web/` folder (`index.html`, `three.min.js`, `game.js`) can be dropped onto any static host, such as GitHub Pages.

## Controls

| Action | Keyboard | Gamepad | Touch |
|---|---|---|---|
| Throttle | W / ↑ | Right trigger | GAS |
| Brake / reverse | S / ↓ | Left trigger | BRK |
| Steer | A D / ← → | Left stick | Slide left thumb (or buttons/tilt) |
| Handbrake | Space | A | HAND |
| Next view (27 views) | C / V | Select, Y or RB | CAM |
| Recover to road (+5 s) | R | X | RESET |
| Restart the stage | T | hold D-pad down |  |
| Fire | F | B | FIRE |
| Pause | Esc / P | Start | II |
| Horn, lights, mower blades | H, L, B | B (horn, when unarmed) | HORN |

## Build from source

```
python3 build.py            # writes dist/
python3 build.py M2         # also writes a milestone zip
```

The game files are in `src/`. The numbered files are joined in order:

| File | Contents |
|---|---|
| `00_util.js` | Math, random numbers, noise and spatial hashing |
| `01_data_worlds.js` | Surfaces, weather, time of day, and the 20 worlds (10 × 10 courses + 10 × 5 courses) |
| `02_data_vehicles.js` | The 10 vehicle classes and their 22 models |
| `10_track.js`, `11_terrain.js`, `12_scatter.js` | Procedural stage, terrain and scenery |
| `13_pacenotes.js` | Pace-note generation and the co-driver voice |
| `14_physics.js` | Tyres, suspension, collisions and damage |
| `15_ai.js` | Racing line, reference times and the autopilot |
| `2x_gfx_*.js` | Three.js rendering: world, vehicles, effects and the 20-view camera rig |
| `31_input.js`, `40_hud.js`, `41_ui.js`, `50_game.js` | Input, HUD, menus and the game loop |

## Milestones

1. **Core engine:** the generator for all 100 stages; physics for golf carts and mowers; pace notes with voice; Quick Race and Time Trial with par times and a ghost; 20 cameras; keyboard, gamepad and touch controls.
2. **Worlds and graphics:**
   * Each country has its own buildings, wildlife and landmarks: torii gates, ruins, windmills, golf greens and bunkers.
   * Forests now grow in natural clusters with clearings, and nothing spawns on the road.
   * Cloudy skies, sky reflections, wind-blown trees and grass, and textured roads and terrain.
   * Colour grading, bloom and vignette (Medium quality and up), plus a shaded-relief stage map.
3. **Crews and championship:**
   * 12 crews, each a driver and co-driver pair with a perk, colours and voice. The other 11 crews are your rivals.
   * Championship: Golf Cart Cup, Mower Masters or Open; 5 rival-pace levels; 3, 5 or 10 stages per rally; 5 or 10 rallies.
   * Damage carries over between stages, and the service park gives you a 30-minute time budget. Power Stage bonus points, standings and season titles.
   * Quick Race against 11 rival times, with live split comparisons on the HUD, plus credits for every stage.
4. **Garage and controllers:**
   * A garage showroom with a turntable.
   * Seven performance mods, three stages each: engine, drivetrain, tyre compound, suspension, brakes, weight reduction and armour.
   * Paint: 24 colours, 12 liveries (including flames, camo, argyle socks, golf-pants plaid and golf-ball dimples), 8 rim colours, race number and horn.
   * Accessories: rally lights, roof rack, bull bar, snorkel, golf-flag antenna, wing, mud flaps and underglow.
   * Setup: gearing and default tyres.
   * Full controller support: menus work with the D-pad or stick (A to select, B to go back, LB/RB to switch tabs), plus rumble and a stick-response setting. The keyboard arrows and Enter work in menus too.
5. **Sound, replays and polish:**
   * Synthesised engines for every vehicle type: electric whine, single-cylinder thump, two-stroke buzz, diesel chug and more, with gear shifts.
   * Tyre squeal and gravel scrabble, surface rumble, wind, crowd noise near spectators, and water splashes.
   * Impact and landing sounds, countdown beeps, and 5 horns.
   * Full replays with auto-switching TV, chase, helicopter and onboard cameras, playable at 0.25× to 2×.
   * A volume setting.
6. **Release 1:** all 10 vehicle classes:
   * Go-karts: Apex Imp, Dirt Dart
   * Four-wheelers: Quad Squad, Mud Mule
   * Side-by-sides: Side Hustle, Ranch Hand
   * Dune buggies: Sand Flea, Rail Rattler
   * Mini trucks: Tiny Hauler, Kei Kaiju
   * Tuk-tuks: Tuk-Tuk Turbo, Rickshaw Rocket (three wheels, and they can tip)
   * Snowmobiles: Frost Bite, Powder Hound (skis and track; brilliant on snow, slow on everything else)
   * Compact tractors: Hay Maker, Plow King

   Each class has its own championship series, and rivals can drive any of them in the Open championship.

## Notes

* Gamepads: some browsers block controllers inside embedded preview frames. If your pad isn't detected on the hosted page, open the single-file HTML directly.
* The co-driver voice uses your browser's built-in speech voices, so it sounds different on each device.
* Progress is saved in your browser's local storage.
7. **Release 1.1:** 10 new countries with 5 stages each (50 new stages):
   * Scotland, Highland Links Rally: wet gravel, heather, dry-stone walls, lochs, sheep and links greens
   * USA, Rally Mow-tana: fast ranch gravel, ponderosa pines, barns, windmills and moose
   * Iceland, Rally Ice-Land Iron: black lava rock, moss, glacier-river fords and no trees
   * Chile, Atacama Albatross: pale desert gravel, salt flats, mesas and volcanoes
   * Norway, Fjord Fairway Rally: snow and ice, frozen lakes, spruce, reindeer and the aurora at night
   * Croatia, Croatia Coast Chip: narrow coastal tarmac, cypress and olive trees, stone walls and villas
   * Argentina, Rally Argen-Tee-Na: pampas grass, river crossings and mountain gravel
   * New Zealand, Rally New Zea-Lawn: flowing gravel over green hills, tree ferns and sheep
   * Morocco, Sahara Sand Wedge: dunes, kasbahs, rocky oueds and big jumps
   * Canada, Rally Cana-Divot: autumn maples, lakes, cabins and the first snow

   Championships now offer four seasons: 5 rallies, Classic 10, New World 10, or All 20 rallies.
8. **Release 1.2 (this build): 50 vehicle improvements**

   *Driving and physics*
   1. Real gearboxes: single-speed electric carts, direct-drive karts, CVTs on mowers, quads, side-by-sides and sleds, and 4/5/6-speed manual boxes on buggies, mini trucks, tuk-tuks, tractors and the Quad Squad
   2. Power drops briefly during each gear change on manual gearboxes
   3. Optional manual transmission (Settings): E / Q on keyboard, RB / LB on a controller
   4. Rev limiter that bounces off the redline
   5. Engine braking when you lift off, stronger in low gears and on diesels
   6. Regenerative braking on the electric carts
   7. Launch control: hit the throttle in the last second of the countdown for a perfect launch; hold it too long and you bog down in wheelspin
   8. Turbo spool and lag (Rickshaw Rocket, Plow King and the new turbo mod)
   9. Air control: steer to turn in the air, throttle lifts the nose and brake drops it
   10. Landing angle matters: land parallel to the slope for a soft, damage-free landing
   11. Per-wheel tyre wear: grip fades through a stage, faster when sliding on rocks and gravel
   12. Flat tyres pull to one side and add drag
   13. Misfires when the engine is badly damaged
   14. Engine temperature: overheating cuts power; snowmobiles overheat away from snow and water cools everything down
   15. The Zero-Turn Zephyr can spin on the spot

   *Setup and tuning*
   16. Differential: open, limited-slip or locked
   17. Brake bias
   18. Steering ratio
   19. Ride height
   20. Spring stiffness
   21. One-tap setup presets: Tarmac, Gravel, Snow & ice, Rough & jumps
   22. New mod: turbo / overvolt kit
   23. New mod: cooling

   *Looks*
   24. Brake lights
   25. Tyres get caked in mud, dust or snow
   26. Backfire flames when you lift off at high revs
   27. Exhaust smoke by engine type: black diesel smoke under load, blue two-stroke haze
   28. Dirt builds up on the bodywork from the surfaces you drive on and stays until you wash it in the garage
   29. Water crossings and rain wash mud off and leave a wet shine
   30. Bent suspension gives the car a crooked stance
   31. Damaged steering makes the front wheels wobble
   32. Body damage scuffs and dulls the paint
   33. Sparks on hard impacts, and from the bare rim on a flat tyre on hard ground
   34. Wheel blur at speed
   35. Drivers and riders lean into corners and brace in the air
   36. Soft headlight beams at night, stronger in fog and rain

   *Customisation*
   37. Paint finishes: gloss, matte, metallic, chrome, pearl
   38. Four new liveries: Highland tartan, Hex carbon, Arrows, Retro sunset
   39. LED light bar (also makes the rally light pod brighten night stages as described)
   40. Spinning amber beacon
   41. Golf bag
   42. Cooler box
   43. Fender flares
   44. Tow hooks

   *Sound and HUD*
   45. Engine sound follows the real gearbox, with shift blips and limiter bounce
   46. Turbo whistle and blow-off
   47. Backfire and misfire pops, loose-panel rattles and flat-tyre flapping
   48. Gear indicator, redline and a flashing shift light
   49. Temperature and boost gauges, plus per-wheel tyre wear bars next to TYR

   *Garage*
   50. Vehicle logbook and mastery: distance, stages, wins, top speed and airtime per vehicle, a mastery level every 15 km (up to +15% credits), a spec sheet with 0–60 km/h time and power-to-weight, and a car wash

   Also fixed: crowd tape, signs and guardrails that could stand on the road on hairpins (this blocked a stage in Japan), and the menu demo crashing on the new 5-stage countries.

## Menu pictures

* **Vehicles** are drawn live from the game's own 3D models, in the player's paint and accessories, so there are no picture files to update.
* **Stages** use `stages/<stage id>.webp` (480 x 270, photographed in the game) and the route outlines in `stage-maps.js`. Night stages are photographed with extra light. If a stage's road or scenery changes, its picture and outline need to be made again.
