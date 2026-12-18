# 🐾 PetVerse 3D: Release 1 (v1.0.0)

*Produced by Jack Orville Rose Jr.*

**Release 1 adds:** zoom controls and an on-screen camera pad, full mobile mode with touch controls, a splash screen, an encyclopedia covering all 28 species and 418 breeds, and a complete sharp-edged redesign. See `CHANGELOG.md`.


**New in v2:** 14 new species (apes, monkeys, rabbits, horses, reptiles, farm animals…), 105 new breeds (418 total), hands-on 3D care for every action, and 100+ improvements — see `CHANGELOG.md`.

PetVerse 3D is a pet simulator that runs in the browser. It uses three.js, and every animal is generated in code, with no model files to download.

## Run it
* **Quickest:** open `dist/PetVerse3D.html`. Everything is inlined into that one file.
* **From source:** open `index.html` directly. It uses plain `<script>` tags with no modules or build step, so `file://` works. You can also serve the folder (`python3 -m http.server`) and go to `http://localhost:8000`.
* three.js **r149** loads from jsDelivr. If that fails it falls back to r128 on cdnjs, so the first load needs an internet connection.
* To rebuild the single-file version: `python3 tools/build.py`.

## Animals
| Species | Breeds / variants |
|---|---|
| Cats | **100** breeds |
| Dogs | **100** breeds |
| Birds | 20 (budgies, cockatiels, macaws, African grey, cockatoo, conures, finches, cardinal, jay, lorikeet…) |
| Fish | 16 (goldfish, betta, guppy, neon tetra, angelfish, clownfish, koi in a garden pond, oscar, discus, blue tang…) |
| Snakes | 11 (corn, ball python, king, milk, garter, hognose, boa, rosy boa, green tree python…) |
| Raccoons, weasels/ferrets, possums, deer, squirrels, mice, rats, hamsters, chinchillas | 6–10 variants each |
| **v2:** apes, monkeys, rabbits, guinea pigs, hedgehogs, tortoises, lizards, foxes, horses, goats, sheep, mini pigs, alpacas/llamas, chickens & ducks | 105 breeds |

**How the models are made.** Each animal is built from smooth lathe and sphere parts that follow the proportions of its species and breed: snout length, leg length, build, ear type (prick, drop, fold, curl, bat, round, tufted) and tail type (curl, plume, bob, whip, bushy, naked).

**Coat patterns.** Patterns are calculated for each vertex using 3D noise and Worley cells. Because of this, stripes, rosettes, merle, brindle, calico, tuxedo, colour-points, raccoon masks and fawn spots run continuously across the body, legs, head and tail. Each pet also gets its own random seed, so no two coats are identical.

**Fur.** Fur is drawn as instanced alpha-tested shells: 0 to 64 layers, set by the graphics preset. Fur length varies by body region, gravity makes it droop, and curly or wiry coats are handled separately. Fish and snakes use scale textures and bend with a vertex-shader wave as they swim or slither. Eyes use clearcoat materials and have slit, round or horizontal pupils.

**Difficulty.** Each breed has a care rating from 1 to 5 ★, which controls how fast its needs drop. Species also have their own quirks:
* Chinchillas must have dust baths and are harmed by water baths. They can also get heatstroke.
* Snakes need a heat lamp.
* Overfeeding fish fouls the tank water.
* Hamsters are nocturnal and get grumpy if woken.
* Wild animals get stressed if handled too much.
* The wildlife species show a legal notice about keeping them.

## Features
* **Needs:** hunger, thirst, energy, hygiene, fun, social, health and bond. Pets can also catch illnesses with visible symptoms.
* **Pet store:** adopt any breed (with a live 3D preview), plus food, ingredients, toys, care supplies, medicine and habitat upgrades. Upgrades include a heat lamp, a UVB lamp, a filter, an aviary, a cat tree, a cooling tile and an auto-feeder.
* **Kitchen:** 21 homemade recipes covering all 14 species, with real preparation steps and safety notes. Toxic ingredients are flagged, including grapes, onion, garlic, chocolate, avocado, salt and xylitol.
* **Sandbox mode:** unlimited coins, spawn any number of animals, switch need decay on or off, change the time of day, and set the game speed up to 60×.
* **Story mode:** a different five-chapter story for each of the 14 animal types, with goals, rewards, a daily allowance and work shifts.
* **Vet mode:** patients arrive at a 3D clinic. You run tests (exam, temperature, stethoscope, eyes/ears/mouth, skin scrape, fecal, bloodwork, X-ray, water test), then choose a diagnosis and a treatment. There are 39 conditions, and you earn fees and reputation.
* **Graphics presets:** 🥔 Potato → Low → Medium → High → Ultra → 🖥️ Super Computer, plus custom settings for resolution, fur layers, geometry detail, grass, shadows and anti-aliasing.
* **Saving:** progress saves automatically to localStorage.

## Controls
**Desktop**
* Camera: drag to orbit, right-drag or Shift-drag to pan, scroll or **＋/－** to zoom, arrow keys to rotate and tilt.
* **O** shows an overview of the whole yard, **F** follows the selected pet, and the on-screen pad on the right does the same.

**Phone and tablet** (mobile mode switches on automatically)
* One finger orbits the camera; two fingers pinch to zoom and pan.
* Tap a pet to select it; double-tap the ground to send it there.
* Swipe the pet strip to switch pets.
* Tap **Show needs** to expand the pet panel.

**Everyone**
Drag to orbit. Right-drag or Shift-drag to pan. Scroll or pinch to zoom. Click a pet to select it.

Keyboard: `Space` pause · `1–4` game speed · `Tab` next pet · `F` follow the selected pet · `Esc` close windows.

## Code layout
```
index.html           entry (plain scripts, works from file://)
css/style.css        UI
js/data/             breeds, species, items, recipes, stories, vet data
js/engine/           textures+noise+fur shaders, model builder, world/renderer/camera/particles
js/game/             pet AI + animation, game state/modes/economy/saving
js/ui/ui.js          HUD, panels, store, kitchen, story, vet, settings
js/ui/ui3.js         splash, mobile mode, camera/zoom pad, encyclopedia, about
js/data/encyclopedia.js  species profiles + breed origins/temperament/facts
css/r1.css           Release 1 design system (sharp, no rounded corners) + mobile layout
js/ui/ui2.js         interaction bar, cooking mini-game, progress, help, photo mode
js/game/interact.js  hands-on 3D interactions (tools follow your pointer)
js/game/game2.js     traits, tricks, quests, achievements, weather, seasons, economy extras
js/engine/world2.js  weather, clouds, moon, fireflies, props, messes, obstacles
js/engine/audio.js   synthesized animal voices & ambience
js/data/animals2.js  14 new species / 105 breeds
js/data/features.js  traits, tricks, achievements, quests, seasons
js/main.js           boot + main loop
tools/build.py       bundles everything into dist/PetVerse3D.html
```

*In-game recipes and vet content are for fun and learning only. They are not veterinary advice.*
