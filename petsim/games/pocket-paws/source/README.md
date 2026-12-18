# 🐾 Pocket Paws Island — 3D Pet Simulator

**Official Release 1.0 · Produced by Jack Orville Rose Jr**

A cozy, cartoon-style 3D pet life sim that runs in the browser (three.js, no build step).

## Run it
- **Easiest:** open `dist/pocket-paws.html` in any modern browser (single self-contained file).
- **From source:** serve the folder (e.g. `python3 -m http.server`) and open `index.html`.
- Rebuild the single-file version after editing: `python3 tools/build.py`

Needs an internet connection the first time to load three.js (cdnjs) and the Inter / Space Grotesk fonts (jsDelivr). Works on desktop, tablets and phones; add `?nosplash` to the URL to skip the splash screen.

## Features
- **Release 1.0:** a splash screen; smooth zoom (wheel, pinch, + / − rail, keyboard); a full phone mode with portrait and landscape layouts, a bottom-sheet pet card, ☰ More menu, two-finger pan and vibration feedback; the **Pet-o-pedia** with real-world facts on all 29 animal types and every one of the 396 breeds and kinds; and a complete redesign: flat, sharp-edged (no rounded corners), hairline borders, frosted glass, line icons.
- **v3.2 — Waiting Room:** vet visits start in a clinic waiting room full of pets and their owners. Take a patient back, examine with tools that show glowing circles exactly where to use them, treat, then send them to pay at the desk.
- **v3.1 — Paws-on:** a pause menu (Esc) with **walk around as your pet** (WASD, jump, dig, climb, shake trees, nuzzle friends), and every care action is hands-on and animated: pour food, throw and fetch, scrub-rinse-shake baths, brushing, nail trims, trick timing, vet tools placed on the patient, and cooking by stirring.
- **v3.0 — 29 animal types, 396 breeds & kinds.** New: chimpanzees, 16 small monkeys (squirrel monkeys, capuchins, marmosets, tamarins…), gorillas, orangutans, gibbons, lemurs & lorises, rabbits, guinea pigs, hedgehogs, foxes, turtles, lizards, frogs, axolotls, ponies, mini pigs and otters. See CHANGELOG.md.
- **14 animal types:** cats (100 breeds), dogs (100 breeds), raccoons, weasels/ferrets/stoats, opossums, deer, birds (12 species), squirrels, mice, rats, fish (12 species), hamsters, snakes (10 species), chinchillas. That's 296 variants in total.
- **Procedural cartoon models:** every breed is generated from its traits (coat, ears, face shape, tail, size, leg length and coat pattern: tabby, point, calico, merle, tuxedo, raccoon mask, fawn spots…). Toon shading, ink outlines and shell-fur on high presets. Idle, walk, eat, sleep and happy animations, plus blinking, tail wags and flying birds.
- **Care difficulty 1–5** per species and breed (grooming needs, brachycephalic faces, giant breeds, high-energy breeds, wild animals). Difficulty changes how fast needs drop, sickness risk and training success.
- **Needs:** food, water, fun, energy, cleanliness, health and bond. Pets can get sick, and they faint if neglected.
- **Pet store:** adopt, food, groceries, toys, care items, fashion (hats) and island decor.
- **Kitchen:** 20 real homemade recipes with ingredients and steps (no toxic foods). Cook meals and feed them to your pets.
- **Modes**
  - 📖 **Story:** a different 3-chapter story for every animal type. Wild animals get rehab-and-release stories.
  - 🧪 **Sandbox:** unlimited bells, spawn tools, freeze needs, make pets sick, party mode.
  - 🏥 **Vet:** run the clinic. Examine with 10 tools, diagnose from 19 conditions and treat patients. Your score, streak and clinic level rise as harder cases arrive. Sick pets from the other modes visit the vet too.
- **Graphics presets:** Potato 🥔 → Low → Medium → High → Ultra → Super Computer 🚀 (resolution, MSAA, shadow-map size, grass and flower density, outlines, fur shell layers, particles, water waves, FPS cap).
- Day/night cycle, auto-save per mode (localStorage), and touch + mouse controls.
- **New in v2.0 (see CHANGELOG.md for all 150 changes):**
  - Pet life: personalities, favorites, life stages and nocturnal species.
  - The island: daily weather, night sky, shells, treasure and fruit trees, lighthouse, dock and campfire.
  - Progression: achievements, daily tasks, login streak, Pet Show and the Journal.
  - Style and tools: three-slot wardrobe and collar colours, photo mode, keyboard shortcuts.
  - Sound: synthesized sound effects and music.
  - Comfort and saves: accessibility settings, save export/import.
  - Performance: adaptive graphics quality.

## Controls
Drag to orbit · right-drag or Shift-drag to pan · scroll or pinch to zoom · tap a pet to select it (tap again to pet it) · double-click a pet to zoom in · tap the ground to walk there · tap trees, shells, treasure and decor to interact.

Keys: `Tab` next pet · `F` feed · `W` water · `P` play · `C` clean · `S` store · `K` kitchen · `B` bag · `J` journal · `T` name tags · `Z` zoom to pet · `R` reset camera · `H` photo mode · `M` music · `?` help · `Esc` close.

## Code map
```
index.html            shell + script order
css/style.css         cozy UI theme
js/core.js            namespace, utils, event bus
js/data/              breeds (100 cats/100 dogs), species + species2 (v3 animals), items, recipes, stories, vet conditions
js/engine/settings.js graphics presets
js/engine/models.js   procedural animal builder + animation
js/engine/world.js    renderer, island, clinic, camera, particles, day/night
js/engine/weather.js  weather, sky, ambient critters, island interactions
js/engine/audio.js    WebAudio sound effects, pet voices, music
js/game/pet.js        pet AI, needs, name tags
js/game/game.js       state, economy, actions, simulation, saving
js/game/progression.js achievements, daily tasks, login streak, Pet Show
js/game/anim.js       pet poses (roll over, play dead, shake-off…), 3D particles, props
js/game/activities.js hands-on activities: pour, fetch, bath, brush, trims, tricks, vet tools, cooking
js/engine/people.js   owners and vets (simple cartoon people)
js/data/encyclopedia.js Pet-o-pedia facts for every animal type and breed
js/ui/shell.js        splash, zoom rail, phone mode, More sheet, fullscreen, credits
js/modes/             story.js, vet.js (waiting room + exam), walk.js (walk around as your pet)
js/ui/                ui.js (HUD/modals/store/kitchen…), preview.js (3D adoption turntable)
js/main.js            boot + main loop
tools/build.py        bundles everything into dist/pocket-paws.html
```

*Recipes are educational. Check with a vet before changing a pet's diet. Wild animals belong in the wild; in real life, contact a licensed wildlife rehabilitator.*

---
Pocket Paws Island · Official Release 1.0 · Produced by Jack Orville Rose Jr
