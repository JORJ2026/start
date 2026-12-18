# StreetIllegalRally: how it looks, and why

**Feels like:** a rally service park. The road is dark, the paperwork is a time card on a clipboard, and the yellow is the control board where you stop.

## Two surfaces, one rule
- **The road (dark):** title screen, vehicle/map/set-up pickers, HUD. Yellow means *press this* or *this is chosen*.
- **The paperwork (card stock):** pause, results, championship, garage, options, help. Yellow is a *highlighter*: your row, your pick.

## Colour (all in `:root` in `template.html`)
| Name | Hex | Job |
|---|---|---|
| board | `#ffd400` | The one primary action per screen, the current choice, corner severity. Brand colour, unchanged. |
| tarmac | `#121416` | Full-screen pickers, HUD panels. |
| gravel | `#262a2f` | Tiles and idle buttons on the dark side. |
| card | `#ebe7dc` | Every paperwork panel. |
| ink | `#17191c` | Text and rules on the card; text on yellow. |
| stamp | `#c8261c` | Penalties, damage, Erase and Abandon. |

## Type
- **Barlow Condensed** 800 italic for the wordmark and stage names, 700 for big numbers (speed, clock, position). It was drawn from road signs and number plates, and the narrow width lets long stage names fit.
- **Barlow Semi Condensed** 500/700 for everything else, in sentence case with no letter-spacing.
- **IBM Plex Mono** 500 for stage times, gaps and credits, so the columns line up like a timing printout.
- Sizes: 12 / 14 / 16 / 20 / 26–32 / 40+ / 84 (wordmark) / 104 (speed).

## The signature: the time card
Every timing table (stage result, rally classification, standings) is a ruled grid with a heavy ink frame, mono times, and your row in highlighter yellow. It only makes sense in a rally game.

## Layout
- **Title:** wordmark, then the run you are about to do (vehicle, map, stats, one big *Quick race* board). Everything else is a quiet ruled index in three groups, showing your round, credits and team.
- **Pickers:** grid of pictures, the detail panel at the side, *Start race* bottom left. Back is top right, clear of the hub's "All apps" link.
- **HUD:** the clock top left, speed bottom right, gauges bottom left. On a phone held upright: one corner call under the clock, gauges below it, view buttons down the right edge.

## Rules to keep
- Square corners (`border-radius:0` everywhere).
- One yellow button per screen. Other actions get ink outlines; unaffordable ones are dashed.
- Animate only to show a change (countdown, position change, the Recover button when you're stuck). Reduced motion turns it off.
- Touch targets at least 44 px on touch screens.
- The kit screens are restyled from this game's `template.html` only. `../rally-kit/kit.js` is unchanged, so the other two rally games look as before.
