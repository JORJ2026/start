# Zoo Garden: Exotic Pet Simulator (Release 1)

A 3D pet simulator that runs entirely in the browser, with **no dependencies, no downloads and no build step required**. Every animal, fur coat, texture and habitat is generated procedurally at runtime by a custom WebGL2 engine.

## Run it
* **Easiest:** open `dist/zoogarden.html` in any modern browser. It's a single self-contained file.
* **Source version:** open `index.html` in the project root. It loads the modules from `src/`.
  Both work straight from `file://`. A local server (`npx serve .` or `python3 -m http.server`) also works.
* Requires WebGL2: Chrome, Edge, Firefox, Safari 15+, and most phones.

## Editions
* **Exotic Only Edition** (default): 36 exotic species with 301 breeds/morphs/species. Raccoons, weasels & ferrets, opossums, deer, 24 birds, squirrels, mice, rats, 26 fish, hamsters, 20 snakes, chinchillas, hedgehogs, fennec foxes, sugar gliders, axolotls, bearded dragons, capybaras, red pandas and skunks.
  * **New in Release 1:** laser pointer play, 500 new toys, 500 pet beds, 500 costumes and accessories, 20 behaviour attributes, and the rename to Zoo Garden. Produced by Jack Orville Rose Jr.
  * **New in v1.3:** zoom and pan controls, a phone mode with touch gestures, a splash screen, a full animal encyclopedia, and a square-edged redesigned UI.
  * **New in v1.2 (100 animals):** 11 great apes & gibbons (chimpanzees, bonobo, orangutans, gorillas, gibbons, siamang), 16 monkeys (squirrel monkeys, marmosets, tamarins, capuchins, spider, owl, titi, vervet, rhesus, Japanese macaque, patas), 9 lemurs, 10 rabbits, 8 guinea pigs, 10 lizards, 7 frogs, 6 tortoises, 4 foxes, 4 small wild cats, 4 gerbils, 3 otters, 3 wallabies, 2 kinkajous, 2 degus and a meerkat.
* **Complete Edition**: adds **100 cat breeds** and **100 dog breeds** (501 animals in total). Switch on the title screen or in Settings.

Each breed has a care difficulty from ★1 to ★5. Difficulty changes how fast needs drop, how narrow the habitat tolerances are, and how often illness strikes.

## Modes
* **Sandbox**: unlimited coins and any number of animals. Toggle decay, illness and weather, and control time, difficulty and scale.
* **Story**: a unique 5-chapter story for each of the 38 animal types, with objectives, a budget, daily allowances and bonus rewards.
* **Vet**: run a clinic. Examine random patients with 11 exam tools and a vitals monitor, then diagnose (56 conditions) and treat. Work 6-patient shifts, take emergencies, manage patient stress and a waiting room, pick a career level and specialty, buy upgrades and fill in your casebook.

## Hands-on care (v1.2)
Every care action is performed in the 3D scene rather than with a single button press. You pour kibble from a scoop and water from a jug, stroke the coat with your hand or a brush, sweep or sponge the enclosure, throw a ball for fetch, wiggle a feather wand or laser, lure tricks with a treat, lead your pet on a leash, scrub them in a tub (then they shake off), offer prey with tongs, mist terrariums, siphon and refill aquariums, sprinkle flakes, sprinkle dust baths and lift your pet up. Vet exam tools fly in and are used on the patient. A hint bar shows what to do, with Skip and Cancel buttons. You can turn this off under Settings → Hands-on interactive actions.

## Features
Pet store (food, groceries, toxic human snacks for learning, toys, habitat gear, health items, collars, adoption) · kitchen with 54 home-made recipes and toxic-food lists for each species · habitat control (thermostat, humidity, water quality, UVB, dust baths) · nocturnal behaviour · personalities, favourite foods, tricks, bonding, life stages · achievements, daily goals, journal · seasons, weather and random events · keeper levels · weekly pet show · decor · photo album and ID cards · procedural audio and ambient music.

## Graphics settings
Presets: **Potato · Low · Medium · High · Ultra · Super Computer**, plus Auto and fully Custom. Custom covers resolution scale, pixel ratio, shadows (off → 16-tap PCF, 512–4096 maps), fur shells (0–64, alpha-to-coverage with MSAA), MSAA 0–8×, FXAA, SSAO 0–24 samples, bloom, HDR post-processing, grass density, geometry detail, texture size, anisotropic filtering, exposure, saturation, colour temperature, vignette, film grain, FOV, FPS cap and dynamic resolution.

## Controls
Drag to orbit · scroll or pinch to zoom · click the animal to pet it · right-click to quick-feed · 1–9 actions · Tab next pet · Space pause · H hide UI · P screenshot · C cinematic · R reset camera · V free camera · L lights · B brush mode · N name labels · F FPS counter · ? shortcuts · Esc close or cancel an interaction.

## Project layout
```
index.html            dev entry (loads src/ files)
dist/zoogarden.html single-file build
src/engine/           math, geometry, shaders, renderer, textures, models, environments
src/data/             species & breeds, items, recipes, stories, vet conditions, v1.1 content, v1.2 animal pack, encyclopedia data (species, breeds, cats and dogs)
src/game/             pet simulation & AI, game state/modes, v1.1/v1.2 extensions, interact.js (hands-on actions)
src/ui/               DOM UI, v1.1-Release 1 UI extensions (ui_v2.js: catalogues, beds, wardrobe, personality) (ui_v13.js: splash, mobile, zoom, encyclopedia), stylesheet
tools/build.js        node tools/build.js → regenerates index.html and dist/
```

## Notes
* The models are procedural (parametric bodies, fur shells and pattern textures), not photo-scanned meshes. Super Computer gives the most realistic fur.
* Recipes, vet conditions and care information are simplified and for education and entertainment only. Real home-made diets and medical care should be planned with a veterinarian.
* Saves are stored in your browser's localStorage. Use Settings → Export save to back them up.
