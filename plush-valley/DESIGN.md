# Plush Valley UI: design notes (v1.2 "Odd Jobs" UI pass)

## Brief (filled in from the game itself)
- **App:** a cozy farming game where you play a plushie who grows crops, ships produce and befriends villagers.
- **Who uses it:** players of the JORJ game hub, often kids and families, on a laptop keyboard, a phone held sideways (Mobile Mode) or a gamepad.
- **Should feel like:** the inside of a sewing tin on a farmhouse kitchen table: woven name tapes, pinked-edge fabric, a yellow cloth tape measure, a card of buttons.
- **Must not change:** every feature, key, pad mapping and save; the Plush Valley name and its tomato / butter / mint / cream / navy palette; the world, character and item art.

## Audit (what looked stock, before this pass)
| Pattern | Where (index.html) |
|---|---|
| Every surface the same rounded card: radius 14, same drop shadow, same dashed seam | `panel()`, used by HUD, menus, buttons, toasts |
| Menus as stacks of identical pill buttons that pop in one by one and wobble when focused | `drawButtons()` (title: 12 identical pills) |
| Animated rainbow quilt scrolling behind every menu | `drawQuiltBG()` |
| Default fonts: Trebuchet MS / Comic Sans with synthetic 900 bold | `FONT` |
| Coloured stripe down the left side of toasts | `UI.prototype.drawOverlays` |
| Tiny uppercase labels and pill badges: "FARM SCHOOL", "FLUFF", "Village Crier" pill, "calm" pill, quantity pills, bin pill | tutorial panel, fluff meter, crier, calendar, hotbar, wallet |
| Navy radial-gradient vignette behind menus; gradient day dial; glossy gradient fluff bar | `ListMenu.prototype.render`, `drawCalendar`, `drawFluffMeters` |
| Constant motion: spinning coin, bobbing selected slot, pulsing focus, elastic logo bounce, blinking prompt, falling leaves, drifting confetti | wallet, hotbar, lists, splash, title |
| Fake progress bar on the splash (it measured the auto-advance timer, not loading) | `SplashScene.render` |
| Buttons that don't say what they do: "Yes!" / "Not yet", "Let's farm!", "skip ✕" | `WorldUI.confirm`, character screen, tutorial |
| Emoji as decoration; stock dark system-UI panel | Mobile Mode chip/panel (📱), crop hint (💧) |

## Direction
**Colour (each has one job)**
- Cotton `#fff4dc`: every surface you read from.
- Card `#f6e3bf`: the hotbar's button card and inactive tabs.
- Ink `#4a3346`: text, edges and stitches. Soft `#6d5468` for secondary text.
- Tomato `#e8574a`: focus, selection and "now". Nothing decorative is tomato.
- Tape `#f7cf5a`: the tape measure and key caps only.
- Cloth `#2b2f5a`: the tablecloth behind menus and the page.

**Type**
- *Gluten 800* for the wordmark, screen and sheet titles and speaker names. Its letters look stuffed, which only suits a plush game.
- *Nunito 700/800* for everything you read. Its round terminals match the felt without being Comic Sans, and it stays legible at 12px in a scaled canvas.
- *Barlow Semi Condensed 600/700* for numbers: clock, money, counts, key caps and tape ticks. These are the condensed numerals printed on real tape measures, and they keep price columns tight.
- Scale (view px): 10 / 12 / 14 / 15 / 17 / 30 / 60.

**Layout**
- *Title:* the farm scene stays the hero. The menu is one cloth sheet in three groups: play (Quick Start, Continue, Story, Modes, Load), collection (Characters, Wardrobe, Profile), and help (Settings, How to Play, Guide, Credits). The help group is smaller.
- *HUD:* the time and the hotbar are the biggest readouts, because they're what you act on. Date, money and fluff are quiet woven tags.
- *Menus:* a pinked-edge cloth sheet. Rows sit on the sheet, separated by hairline seams. Focus is a white band ringed in tomato thread, with a needle pointing in. Tabs are cloth tabs sewn to the sheet's top edge.

**Signature:** the day is a cloth tape measure. A brass end cap sits at 6am and the tape runs to 2am. Hours past midnight are dyed red, because that's when you faint. A tomato-headed pin marks now (`drawTapeMeasure`).

**Treatment by job** (`panel(…, { kind })`)
- Default: a felt piece with a short hard shadow.
- `sheet`: pinked edges and one running stitch.
- `tag`: woven tape, radius 4, no shadow.
- Hotbar slots are sewn pockets. Key caps are square-ish tape-yellow keys.

**Motion:** only to show a change. Kept: menu fade-in (160ms), focus band sliding to the new row, money flash on change, pickup pulse, the low-fluff heartbeat and the bedtime clock pulse. Everything else that moved constantly is now still. With *prefers-reduced-motion*, UI entrances and those pulses are instant or still.

Tokens live in `UIK` and `FACES` near the top of the script.
