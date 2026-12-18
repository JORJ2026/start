# 🕯️ Hollow Paws — Scary Pet Simulator

**Release 1** · Produced by Jack Orville Rose Jr

A 3D browser pet simulator where every creature is a little bit cursed.

- **443 creatures**: 100 cat breeds, 100 dog breeds, plus chimpanzees, apes, little monkeys, squirrel monkeys, lemurs, foxes, skunks, hedgehogs, bears, owls, raccoons, weasels, possums, deer, birds, squirrels, mice, rats, fish, hamsters, snakes, chinchillas, bats, tarantulas, scorpions, wolves and hyenas.
- Every breed carries one of 10 **scary strains** (Hollow-Eyed, Gravebound, Nightshade, Bloodmoon, Ashen, Wraith, Abyssal, Feral, Hexed, Ghoul), with glowing eyes, fangs, spines, extra eyes, rot, scars or burning runes.
- **Modes**: Sandbox, Story (a five-chapter tale for each of the 29 animal types) and Vet Mode (run the midnight clinic).
- **Pet store**, **kitchen** with 40 home-made recipes, toys, medicine, accessories and habitat items.
- Care difficulty from 💀 to 💀💀💀💀💀, diets, illnesses, bites, ghosts, Blood Moons, levels, traits, tricks, achievements and more. See `CHANGELOG.md` for the 150 v1.1 and 100 v1.2 improvements.
- **Graphics presets** from 🥔 Potato to 🧠 Supercomputer, plus every individual setting (resolution, fur shells, shadows, grass, particles, fog, FOV, colour grading…).

- **Release 1 content**: 500 toys (14 laser pointers for cats with real chase-and-treat play), 500 beds your pets sleep in, 500 costumes/bows/accessories worn in 3D, and 20 personality attributes that change how each pet behaves. Plus a Field Guide, mobile mode and zoom/pan controls.

## Run it

- **Easiest:** open `dist/hollow-paws.html` in a modern browser (Chrome, Edge, Safari or Firefox). It's a single self-contained file.
- **From source:** serve this folder with any static server, for example `python3 -m http.server`, then open `http://localhost:8000/`.

The 3D engine, **three.js r128**, loads from a CDN (cdnjs, then jsdelivr, then unpkg). To play fully offline, download `three.min.js` r128 into `lib/three.min.js`; the source build (`index.html`) tries that file first.

## Build

```
python3 build.py      # writes dist/hollow-paws.html
```

Source files are concatenated in the order listed in `files.txt`.

## Project layout

```
src/core.js                 utilities, events, storage
src/data/                   species & breeds, items & recipes, stories, vet data, v1.1/v1.2 content
src/engine/gfx.js           renderer, presets, camera, adaptive quality
src/engine/textures.js      procedural coats, scales, environment textures
src/engine/builder.js       procedural animals with shell-rendered fur
src/engine/animate.js       procedural animation per body plan
src/engine/world*.js        Hollow Manor, graveyard, aquarium, clinic, sky
src/engine/audio.js         synthesized ambience, voices and music
src/game/                   pet sim, entities/AI, game state, story, vet, v1.1/v1.2 systems
src/ui/                     HUD, menus, modals, styles, v1.1/v1.2 UI
```

## Controls

Drag to orbit, scroll or pinch to zoom, tap a creature to select it, double-tap to zoom in. Press **H** in-game for keyboard shortcuts.

Saves are stored in your browser (localStorage). Use Settings → Export/Import to back them up.

*Recipes are inspired by common homemade-diet ingredients but are part of a game. Ask a vet before changing a real pet's diet.*
