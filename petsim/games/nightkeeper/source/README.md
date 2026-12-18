# Night Keeper — a first-person horror pet simulator

A 3D browser game built with three.js (r128, loaded from cdnjs). No build step, no asset files:
every animal, fur coat, eye, texture, room and sound is generated procedurally at runtime.

## Run it
- **Single file:** open `dist/NightKeeper.html` in any modern browser (needs internet once for three.js).
- **Source version:** serve the folder (`npx serve .` or `python3 -m http.server`) and open `index.html`.
- **Rebuild the single file** after editing the source: `python3 tools/build.py`.

## Content
| | |
|---|---|
| Cats | 100 breeds (coat type, pattern, colour-points, folds, curls, bobtails, hairless, munchkin legs…) |
| Dogs | 100 breeds (toy → giant, 7 ear types, 4 muzzle lengths, 7 tail types, merle/brindle/harlequin/tan-point…) |
| Others | Raccoons, weasels & ferrets, opossums, deer, birds (8), squirrels, mice, rats, fish (8), hamsters, snakes (6), chinchillas — 62 variants |
| Difficulty | 1–5 stars per breed: faster need decay, more illness, harder to earn trust |
| Modes | **Story** (14 campaigns, one per animal type) · **Sandbox** (any pets, decay/horror/money options) · **Vet Mode** (night clinic diagnosis shifts) |
| Store | Bedroom laptop: adoption of all 262 animals, food, supplies, medicine, recipe ingredients, emergency vet line |
| Recipes | 24 home-made meals & treats with real safety notes, cooked at the kitchen stove |
| Graphics | Potato · Low · Medium · High · Ultra · Super Computer, plus per-option overrides |

## Graphics presets
Presets scale render resolution (0.5× → supersampled), shadow maps (off → 4096), shell-texture fur layers (0 → 32),
texture resolution (128 → 2048), geometry detail, lamp shadows, film grain and dust particles.

## Controls
WASD move · Shift run · mouse look (click to lock; drag-to-look fallback) · E interact · F flashlight ·
I inventory · R recipes · C call pets · B store (sandbox) · P/Esc pause. Touch: left half moves, right half looks.

## Code map
```
js/core/      util, settings (presets), audio (WebAudio synth), textures (canvas generators), models (procedural animals)
js/data/      breeds, items, recipes, stories, vetcases
js/world/     house.js (rooms, furniture, lights, colliders, interactables)
js/game/      pet (needs/AI/animation), player, horror director, game (story/sandbox), vet, ui
js/main.js    renderer, preview viewer, menu scene, main loop
tools/        build.py (single-file bundler)
tests/        headless smoke test (three.js mock + Playwright scenario)
```

Recipes are supplemental meals/treats for a game; real long-term home-made diets should be balanced with a vet or
veterinary nutritionist. Keeping wild animals (raccoons, opossums, deer, squirrels, wild weasels) is illegal without
permits in most places.
