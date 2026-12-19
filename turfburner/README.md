# OffCourseRally — World Mower & Cart Rally

First released as TURFBURNER. The folder, file names and saved-game key still use the old name so links, saves and stage layouts stay the same.

*Produced by Jack Orville Rose Jr.*

A 3D rally game for the browser: 253 vehicles, from golf carts and 1900s cars to tanks and hoverboards, on 190 maps in 15 countries, an off-road category and a fantasy category. Every vehicle is free and unlocked.

## How to play
Open the [game page](https://jackrose2029.github.io/bk/turfburner/). To run it from a copy of the repository, keep the `rally-kit` folder next to this one.

### Controls
| Action | Keyboard | Gamepad |
|---|---|---|
| Throttle | W / ↑ | RT |
| Brake / reverse | S / ↓ | LT |
| Steer | A D / ← → | Left stick |
| Handbrake | Space | A or RB |
| Boost | Shift | LB |
| Horn | H | Click either stick |
| Launch control | Hold W during the countdown | Hold RT during the countdown |
| Recover to road (+5 s) | R | X |
| Restart the stage | T | Hold D-pad down |
| Fire | F | B |
| Next / previous view (27 views) | C / V | Select or Y |
| Pause | Esc | Start |
| Menus | Arrow keys + Enter, Backspace = back | D-pad / left stick, A = select, B = back, LB and RB = change tab, right stick = scroll |

### Touch screens
On phones and tablets, the on-screen controls appear automatically. You can turn them on or off in Settings.

### Graphics
Settings → Graphics quality: **Ultra** (bloom, grading, dense grass, 4K shadows), **High** (recommended) or **Performance** (older laptops).

## What's in this build
- 190 maps: 150 stages in 15 countries, 20 off-road maps and 20 fantasy maps in five made-up realms. Start any of them from either end, fly over it first, or practise without damage
- 253 vehicles: the 20 originals, 100 cars in the style of 1900 to 1970, 12 motorbikes, 10 pedal bikes, 5 balancers, 6 hoverboards and 100 military machines. The added ones are original designs. Nobody rides on anything
- Weapons, target boards, a tutorial, corner calls with distance and seconds, a crash warning, 27 views
- Quick race with medals, a championship, a garage for parts, tyres, tuning and paint, and 8 crews with spoken co-drivers

See CHANGELOG.md for the full list.

## Files
| File | What it holds |
|---|---|
| `dist/turfburner.js` | the built game |
| `src/game.js` | the game. It was recovered from an earlier build, so many names are short. The newest part, at the end, is readable |
| `src/three-part.js`, `src/end.js` | three.js, and the closing lines |
| `styles.css`, `fonts.css`, `fonts/` | the look (see DESIGN.md), and the fonts: Big Shoulders Display, Archivo and Chivo Mono, all SIL Open Font License |
| `routes.js`, `stages/` | outline, facts and a photo of every map |
| `../rally-kit/` | parts shared by the three rally games |

To rebuild: `npm install esbuild`, then `node build.mjs`. It also rewrites `fonts.css` and the "Last updated" stamp in `index.html`.
