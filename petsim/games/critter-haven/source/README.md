# Critter Haven 3D — Browser Pet Simulator

**Release 1** — *Produced by Jack Orville Rose Jr.*

A fully self-contained 3D pet simulator that runs in any modern browser (WebGL2), on desktop or phone. No libraries, no downloads, no assets — the 3D engine, fur shader, animal models, world and sounds are all generated in code.

## Run it
- **Easiest:** open `dist/critter-haven-3d.html` (a single file with everything inlined).
- **From source:** open `index.html`, or serve the folder (`python3 -m http.server`) and visit `http://localhost:8000`.
- **Rebuild the single file:** `python3 build.py`

## What's inside
- **Animals:** 23 animal types and 394 breeds/species — 100 cat breeds, 100 dog breeds, raccoons, weasels & ferrets, possums, deer, birds, squirrels, mice, rats, fish, hamsters, snakes, chinchillas, plus 100 expansion animals (apes, monkeys, rabbits, guinea pigs, foxes, hedgehogs, lizards, turtles, farm animals, exotic mammals, new birds).
- **Hands-on care:** every action is played out in 3D — pour kibble, fill the water bowl, stroke the pet, throw a ball, scrub in the bath, brush, clip nails, hand over treats and pills, train tricks, scoop messes.
- **Laser pointer & 500 toys:** cats chase a red dot (stalk, chase, pounce, finale); toys have eight animated play styles and pets enjoy each according to personality.
- **500 beds:** 20 shapes, per-pet beds placed in 3D, preferred styles and sleep-quality bonuses.
- **500 costumes:** hats, glasses, bows, capes, wings and full outfits fitted to every animal; dress-up reactions.
- **20 personality attributes** per pet that change movement, learning, eating, play, sleep and reactions.
- **Animal encyclopedia:** a profile for every animal type (scientific name, family, origin, lifespan, diet, social life, activity, facts, real-world care) and a fact sheet for all 394 breeds/species (origin, weight, lifespan, group or conservation status, a fun fact), with a live 3D preview.
- **Care sim:** 7 needs + health + bond, species-specific special needs, difficulty 1–5 stars, sickness, nocturnal species, weather, messes, aging.
- **Modes:** Sandbox, Story (a different story per animal type, 23 storylines), Vet Clinic (hands-on exam tools, diagnosis and treatment), Pet Parade (Lemmings-style, 8 levels, 6 skills).
- **Pet Store & Kitchen:** food, treats, toys, care, medicine, habitat stations, ingredients; 30 home-made recipes with real-world safety notes.
- **Graphics presets:** Potato · Low · Medium · High · Ultra · Super Computer, plus full custom settings.
- **Phone mode:** detected automatically (or forced in Settings → Interface): touch controls, bottom-sheet pet panel, scrolling action dock, full-screen menus, haptics.
- **Zoom:** on-screen zoom bar (+ / − / slider / recenter / overview), mouse wheel, pinch, and +/− keys.

## Controls
**Desktop:** drag to orbit · wheel to zoom · right-drag or WASD to pan · click a pet to select · hold/stroke to pet · click the ground to call · keys 1–0 for actions · +/− zoom · F follow · C camera mode · R reset · P photo · H help.

**Phone:** one finger to orbit or interact · pinch to zoom · two fingers to pan · tap a pet to select · double-tap to focus · tap the pet card to expand it · ≡ for the menu.

## Expansion animals (100)
- **Primates (31):** Chimpanzee, Bonobo, Western Lowland Gorilla, Mountain Gorilla, Bornean Orangutan, Sumatran Orangutan, Lar Gibbon, Siamang, Common Squirrel Monkey, Black-capped Squirrel Monkey, Tufted Capuchin, White-faced Capuchin, Common Marmoset, Pygmy Marmoset, Cotton-top Tamarin, Golden Lion Tamarin, Emperor Tamarin, Spider Monkey, Black Howler Monkey, Japanese Macaque, Rhesus Macaque, Vervet Monkey, Mandrill, Hamadryas Baboon, Proboscis Monkey, Black-and-white Colobus, Ring-tailed Lemur, Ruffed Lemur, Slow Loris, Philippine Tarsier, Owl Monkey
- **Rabbits (10):** Holland Lop, Netherland Dwarf, Flemish Giant, Lionhead, Mini Rex, English Angora, Dutch, Californian, Harlequin, English Lop
- **Guinea Pigs (8):** American Guinea Pig, Abyssinian Guinea Pig, Peruvian Guinea Pig, Teddy Guinea Pig, Skinny Pig, Silkie Guinea Pig, Texel Guinea Pig, Rex Guinea Pig
- **Foxes (6):** Red Fox, Arctic Fox, Fennec Fox, Silver Fox, Gray Fox, Domesticated Fox
- **Hedgehogs (4):** African Pygmy Hedgehog, European Hedgehog, Long-eared Hedgehog, Algerian Hedgehog
- **Lizards (10):** Bearded Dragon, Leopard Gecko, Crested Gecko, Green Iguana, Veiled Chameleon, Blue-tongued Skink, Savannah Monitor, Uromastyx, Frilled Lizard, Argentine Tegu
- **Turtles & Tortoises (6):** Red-eared Slider, Eastern Box Turtle, Sulcata Tortoise, Russian Tortoise, Painted Turtle, Hermann's Tortoise
- **Farm Animals (10):** Pygmy Goat, Nigerian Dwarf Goat, Juliana Mini Pig, Kunekune Pig, Shetland Pony, Miniature Horse, Alpaca, Llama, Babydoll Southdown Sheep, Miniature Donkey
- **Exotic Mammals (8):** Capybara, Red Panda, Asian Small-clawed Otter, Striped Skunk, Bennett's Wallaby, Kinkajou, Coatimundi, Meerkat
- **New birds (7):** Barn Owl, Keel-billed Toucan, Indian Peafowl, Hyacinth Macaw, Rainbow Lorikeet, Mandarin Duck, Silkie Bantam Chicken

## Code layout
```
index.html, css/style.css, build.py
js/engine/   math.js scene.js geo.js renderer.js   (WebGL2 engine: fur shells, shadows, MSAA, bloom, FXAA, sky)
js/data/     looks.js cats.js dogs.js attrs.js species.js items.js stories.js vet.js animals2.js encyclopedia.js catalog.js
js/render/   animals.js (procedural rigs)  gear.js (toys, beds, costumes)  world.js (garden, clinic, props, time of day)
js/game/     pet.js (needs/AI/animation) game.js (modes & actions) extras.js parade.js interact.js (hands-on actions)  gear.js (wardrobe, beds, laser)
js/ui/       ui.js ui2.js ui3.js (splash, phone mode, zoom, encyclopedia)  ui4.js (store catalogues, wardrobe, beds, traits)
```
See `IMPROVEMENTS.md` for the full change log.

Note: the animals are procedurally modelled with shell-texture fur — detailed and lifelike in motion, but stylised rather than photographic.
