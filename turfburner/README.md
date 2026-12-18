# OffCourseRally — World Mower & Cart Rally

First released as TURFBURNER. The folder, file names and saved-game key still use the old name so links, saves and stage layouts stay the same.

*Produced by Jack Orville Rose Jr.*

A full 3D point-to-point rally game that runs in your browser, starring golf carts and riding mowers.

## How to play
1. Unzip the folder anywhere.
2. Double-click **index.html**. It opens in Chrome, Edge or Firefox. No install and no internet needed.

### Controls
| Action | Keyboard | Gamepad |
|---|---|---|
| Throttle | W / ↑ | RT or A |
| Brake / reverse | S / ↓ | LT or X |
| Steer | A D / ← → | Left stick |
| Handbrake | Space | B or RB |
| Boost | Shift | LB |
| Horn | H | Click either stick |
| Launch control | Hold W during the countdown | Hold RT during the countdown |
| Reset to road (+5 s) | R | Y |
| Next / previous camera (20 views) | C / V | Back |
| Pause | Esc | Start |
| Menus | Arrow keys + Enter, Backspace = back | D-pad / left stick, A = select, B = back |

### Touch screens
On phones and tablets, the on-screen controls appear automatically. You can turn them on or off in Settings.

### Graphics
Settings → Graphics quality: **Ultra** (bloom, grading, dense grass, 4K shadows), **High** (recommended) or **Performance** (older laptops).

## What's in this build
- 150 stages across 15 worlds: Scotland, Florida, Sweden, Kenya and Japan (20 stages each), plus Australia, Iceland, Mexico, Italy, Ireland, Egypt, Canada, Brazil, Switzerland and Norway (5 stages each)
- 20 vehicles in 10 classes: golf carts, riding mowers, go-karts, four-wheelers, side-by-sides, dune buggies, tuk-tuks, kei mini-trucks, mobility scooters and mini monster trucks
- Championship, Quick Race with medals, Garage (parts, tyres, tuning, paint, dealer, share codes), 8 crews with spoken co-drivers, and 20 camera views

See CHANGELOG.md for the full list.

## Rebuilding from source (optional)
The game is already built in `dist/`. To change the code in `src/`, run:
```
npm install
node build.mjs --min
```
