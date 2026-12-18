# OffCourseRally: how it looks, and why

**Feels like:** a golf club's starter hut. Painted green tee signs with cream lettering, and a scorecard with a pencil.

## Two surfaces
- **Tee signs (green):** title, every menu panel, the vehicle/map/set-up screens, the HUD panels.
- **The scorecard (cream):** results, pause, questions, championship results.
- **Lime** (`#c8f03c`, the brand colour) is the flag on the pin: the one button to press on a screen, and what is chosen. Nothing else is lime.

## Colour (`:root` in `styles.css`)
| Name | Hex | Job |
|---|---|---|
| turf | `#c8f03c` | Primary action, current choice |
| tee | `#173f2a` | Menu panels |
| tee2 | `#225238` | Tiles, idle controls, inputs |
| deep | `#0d2618` | Title scrim, loader, full-screen pickers |
| card | `#f4f0e2` | Scorecard paper |
| ink | `#10241a` | Text on the card and on lime |
| pin | `#d8332a` | Damage, penalties, slower splits, quitting |

## Type
- **Big Shoulders Display** 800, upper case: the logo, screen titles, stage and vehicle names, big numbers. It's tall and narrow like routed sign lettering, and long stage names fit.
- **Archivo** 500/700: everything you read, in sentence case.
- **Chivo Mono** 500: times, splits, prices and credits, so columns line up like a printed card.

## The signature: the stage scorecard
On the results screen, splits run across like holes, with your record as par, this run below it, and the difference under that. Splits faster than the record are boxed (a golfer rings a birdie; here the ring is square), and slower ones are red.

## Rules to keep
- Square corners everywhere.
- One lime button per screen.
- Sliders, tick boxes and drop-downs are drawn in CSS, not left to the browser.
- No emoji on buttons, tabs or medals. Weather and vehicle-class icons in data stay.
- Animate only to show a change. Reduced motion turns it off.
- The rally-kit screens are restyled from `styles.css` only; `../rally-kit/kit.js` is unchanged, so the other rally games are unaffected.
