# KEPT — a first-person horror pet simulator

You live in an old house on Hollow Lane, and you care for animals there. You get 100 cat breeds, 100 dog breeds, and 159 variants of raccoons, weasels and ferrets, possums, deer, birds, squirrels, mice, rats, fish, hamsters, snakes and chinchillas. Neglected animals change at night.

## Run it
- **Single file:** open `dist/KEPT.html` in a desktop browser (Chrome, Edge or Firefox).
- **Source:** open `index.html`, or serve the folder with `python3 -m http.server`.
- three.js r128 loads from a CDN, so you need an internet connection. To play offline, put `three.min.js` (r128) in `vendor/`. The game tries that file first.
- To rebuild the single file and the zip: `python3 build.py`

## Modes
- **Story:** a different five-chapter story for each of the 14 animal types.
- **Sandbox:** everything is free. Press P for the god panel: time, decay, death, weather, events and teleport.
- **Vet:** night shifts at the clinic. Examine each patient, run tests, then diagnose and treat it. Some patients are not animals.

## Systems
- **Needs:** food, water, cleanliness, fun, rest, health and bond. Breed difficulty from 1 to 5 scales how fast needs drop and how much the animal trusts you.
- **Animal life:** illness, home medicine, a vet hotline, death and ghosts.
- **Personality:** traits, favourite foods, age stages, tricks and collars.
- **Store and kitchen:** a pet store (laptop, or press B) and 40 home-made recipes, each with real-world quantities and safety notes.
- **Horror director:** dread, flickers, knocks, the figure, power cuts, the phone, weather and whispers. Horror can be set to Off, Mild or Full.

## Graphics
- **Presets:** Potato, Low, Medium, High, Ultra and Supercomputer, plus more than 30 individual settings.
- **Fur:** shell-textured fur with up to 64 layers.
- **Rendering:** PBR materials with wet clearcoat eyes and tapetum eyeshine, soft shadows, moonlight through the windows, and post-processing (ACES, grain, chromatic aberration, vignette, dread distortion).

## Code layout
- `js/data`: breeds, species, items, recipes, ailments and stories.
- `js/engine`: renderer and post-processing, procedural textures, synthesised audio.
- `js/models`: breed → parameter mapping and the procedural animal builder (quadrupeds, birds, fish, snakes).
- `js/world`: the house and the clinic.
- `js/game`: the player, pets, game manager, horror director, story, vet mode and the improvement pack (`extras.js`).
- `js/ui`: menus, HUD and the 3D preview.

## A note on the models
All animals are generated procedurally in code: geometry, fur, coat patterns and eyes. There are no scanned or sculpted assets. They aim for realism through materials and lighting, so they are not photoreal meshes.

Recipes and vet content are game content. For a real animal, check with a veterinarian.
