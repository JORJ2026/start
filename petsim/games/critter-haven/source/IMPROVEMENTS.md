# Critter Haven 3D — Improvement Log

Every item below is implemented in the codebase.

## Bug fixes found in testing
1. Removed stray "null" text that appeared in the pet stats panel.
2. Fixed belly countershading being far too strong on round animals (chinchillas/hamsters looked white).
3. Vet clinic lighting was blown-out white — re-lit with softer indoor light and tinted walls/floor.
4. Vet camera now frames small and large patients properly.
5. Pet Parade camera was too far away — closer, angled framing that shows the grass tops.
6. Pet Parade hint box no longer covers the skill bar.
7. Cooking counted twice toward story goals — fixed.
8. Main-menu "Sandbox" subtitle was unreadable on the orange button — contrast fixed.

## Rendering
9. Parade terrain blocks now have bevelled, shaded edges so individual blocks read clearly.
10. Eyes get a camera-facing catchlight so they look alive and glossy.
11. Fur tips are subtly lighter than roots (more realistic shell fur).
12. Deeper root ambient occlusion in fur for more depth.
13. Moon disc and moon glow in the night sky.
14. Lighter, more natural distance fog.
15. Warmer, richer golden-hour sunlight at dawn and dusk.
16. Supersampling is capped at ~14 MP so "Super Computer" can't exhaust GPU memory on 4K screens.
17. Porch lamp that glows at night.
18. Fireflies drift and blink over the yard at night.
19. Butterflies flutter around the garden in the daytime.
20. Air bubbles rise continuously in the aquarium.
21. Soft blob shadows under pets when shadow maps are off (Potato/Low).
22. Distance-based fur LOD: far-away pets render fewer fur shells, big FPS win with many pets.
23. Glossier, wetter-looking noses.

## Animation & behaviour
24. Pets turn their heads to look at the camera when you're close and they're idle.
25. Dogs wag faster the happier they are.
26. Ears flatten and tails droop when a pet is unhappy.
27. "💤" floats while pets sleep.
28. Pets yawn when they settle down to sleep.
29. Pets do a full-body shake-off after a shampoo bath.
30. Pets stretch (play-bow) when they wake up.
31. Cats knead with their front paws while being petted.
32. Happy, energetic dogs get the "zoomies" and sprint around the yard.
33. Birds bob their heads while hopping.
34. Snakes flick their tongues more often when moving.
35. Pets push apart instead of walking through each other.
36. Pets walk around the aquarium stand, trees and lamp post instead of through them.
37. Idle sniffing — pets periodically lower their heads to sniff the ground.
38. Pets scratch an itch with a back leg when their hygiene is low.
39. Sick pets look lethargic: head low, ears back, no wagging, lie down more.
40. Birds now fly to and perch on the play perch during flight time.
41. Squirrels flick their tails.
42. Chinchillas roll around during dust baths.
43. The running wheel spins while a hamster or mouse is using it.

## Gameplay systems
44. Achievements: 20 achievements with rewards (and an achievements panel).
45. Daily tasks: three random tasks every in-game day, each paying 25 coins.
46. Care XP & levels per pet — every care action builds XP; level-ups pay coins.
47. Babies grow up over the days and their 3D model rebuilds as they age.
48. Each pet has a secret favourite food; serving it (or any home-cooked meal) gives a happiness bonus 😍.
49. Overfeeding a full pet now costs health with an obesity warning.
50. Pets leave messes in the yard; messes drag down hygiene until scooped.
51. Click a mess to scoop it (+coins), or use the new "Scoop all" action.
52. Weather system: clear, cloudy and rain spells change through the day.
53. Rain: falling rain streaks, greyer sky, heavier fog and dimmer sun.
54. Pets left out in the rain get visibly wet and glossy (shelter under the porch keeps them dry).
55. Real fetch: the ball is thrown in an arc and bounces; dogs chase it and carry it back in their mouth.
56. Clicking the ground to call your pet plays a whistle.
57. Stroke-to-pet: drag across a pet to pet it continuously.
58. Glowing selection ring under the selected pet.
59. Same-species pets keep each other company (social need decays half as fast).
60. Play-dates: two playful pets near each other will play-bow and romp together.
61. Critical-need warnings pop up once when any need drops below 15%.
62. Water slowly evaporates from the bowl over time.
63. New store item: Automatic Water Fountain keeps the bowl full.
64. New store item: Smart Auto-Feeder fills the bowl from your inventory when it's empty.
65. New store item: Pet Insurance halves all vet fees.
66. Medicines are now checked for species safety before use.
67. Trained pets sometimes perform a learned trick (spins and roll-overs animate).
68. Happy-pets daily bonus coins based on the average mood of your pets.
69. Pet journal that records level-ups, growth and recoveries.

## Vet Clinic
70. Streak bonus coins for consecutive perfect diagnoses (with best-streak tracking).
71. Case timer, plus a ⚡ speed bonus for solving a case in under 60 seconds.
72. 💡 Hint button points to the most telling exam tool (costs 10 score).
73. Patients flinch and wince (😣) when you examine a painful area.
74. 📘 Vet Handbook: every condition by species with symptoms, findings and best treatment.
75. The scale shows a real weight in g/kg based on the animal's body mass.
76. The thermometer shows realistic temperatures per species (fever and hypothermia show up); reptiles/fish report enclosure temperature.
77. The stethoscope reports a heart rate in bpm scaled to body size.

## Pet Parade (Lemmings-style)
78. Release-rate control (buttons, or +/− keys).
79. 📣 Recall button to end a level early.
80. Countdown timer on every level.
81. 1–3 star rating per level, saved and shown on level cards.
82. Levels unlock in order (Creative mode unlocks all).
83. Hover marker shows which pet you'll target and the selected skill.
84. New level 6: "Stairway to Kibble".
85. New level 7: "Tunnel Vision" (steel roofs force bashing before digging).
86. "Mixed-breed troupe" option: a parade of different breeds and coats of the same species.
87. Clear feedback when a skill can't be assigned (❌) or has run out.

## Story Mode
88. A toast pops when each individual story goal is completed.
89. Story select cards show a progress bar.
90. Finishing a chapter also gifts a species-appropriate treat or toy.
91. Parade steel blocks are now dark riveted metal; dirt is a richer brown.

## Store, Kitchen & Bag
92. Store-wide search box that searches every item and ingredient.
93. "⭐ for <pet>" badge on items suitable for your selected pet.
94. Buy ×5 now gets a 10% bulk discount.
95. Adopt list sorting (A–Z, easiest, hardest).
96. Adopt list difficulty filter.
97. "🎲 Surprise me" picks a random breed and coat.
98. Choose your pet's sex when adopting.
99. Adopt card shows expected adult weight (and height for dogs).
100. Species tabs show how many breeds/variants each has.
101. Kitchen filter chips by species.
102. Cooking now has a sizzling animation before the meal is ready.
103. 🎒 Bag screen shows everything you own, grouped by category.

## Interface & controls
104. Keyboard shortcuts 1–0 for the ten care actions.
105. Descriptive tooltips on every action button.
106. Actions that don't apply (e.g. Train for a snake, Water for fish, Meds when healthy) are dimmed.
107. The Special button shows the current species' own icon.
108. Need bars pulse red when critical.
109. Collapsible pet panel (▾).
110. Floating name tag above the selected pet (with ❗/🤒 alerts).
111. 📍 Locate button re-centres the camera on your pet.
112. Pet list shows an icon for each pet's most urgent need.
113. Daily tasks widget in the sandbox side panel.
114. 🧹 Scoop-all button.
115. 🌅 "Sleep until morning" button at night (pets sleep, needs simulate, new day starts).
116. Weather icon in the top bar.
117. Pet panel shows weight, care level and how long you've had the pet.
118. 🌙 Nocturnal badge on night-active species.
119. 📗 Species care guide (real-world tips for all 14 animal types) — also linked from the pet panel.
120. 🏅 Achievements screen.
121. 📓 Pet journal screen.
122. ❓ How-to-play help (H key).
123. ℹ️ About screen with content counts.
124. "⋯ More" menu collecting bag, guides, photo mode, fullscreen, mute, save tools.
125. 📷 Photo mode (P): hides all UI and saves a PNG screenshot.
126. Camera modes (C): follow, free and overhead.
127. Reset camera (R).
128. WASD / arrow-key camera panning.
129. Double-click a pet to zoom in close.
130. ⛶ Fullscreen toggle.
131. 🔇 Mute toggle.
132. 💾 Export save to a JSON file.
133. 📂 Import save from a JSON file.
134. Simulation auto-pauses when the browser tab is hidden.
135. Leaving a parade mid-level asks for confirmation.
136. Main menu "▶ Continue" button resumes your last story or sandbox.
137. Main menu shows achievements and day count, plus Help/About.
138. Loading screen shows a random gameplay tip.
139. Mobile: the action bar scrolls horizontally instead of wrapping off-screen.

## Settings & accessibility
140. Dynamic resolution: render scale adapts automatically to hold a smooth frame rate.
141. Dynamic fur: shell count drops automatically when FPS is low.
142. Startup performance check suggests a lower preset if FPS is poor.
143. Field-of-view slider.
144. Day-length slider (2–30 real minutes per in-game day).
145. UI scale slider.
146. Reduced-motion option (no auto-orbit, no drifting pop-ups, no UI animation).
147. High-contrast UI option.
148. Settings show your GPU name and its maximum MSAA level.

## Personality
149. Talking parrots: budgies, cockatiels, greys, macaws, cockatoos, conures and eclectus "say" words when petted once bonded.
150. Synthesized species voices when petting: cats purr, dogs give a happy "boof", birds chirp, small mammals squeak.

---
# Round 2 — improvements 151–250
(The 100 new animals are listed separately in README.md → "Expansion animals".)

## Hands-on, animated care actions
Every care action is now something you physically do in 3D, with tools, particles and pet reactions (toggle "Quick actions" in Settings to skip them).
151. **Feeding:** hold to tip a scoop and pour kibble (or seeds for birds/rodents/herbivores) into the bowl; the food level rises as you pour.
152. Overfilling the bowl spills food onto the floor with a warning.
153. Your pet waits nearby while you pour, then trots over to eat.
154. The food in the bowl visibly drains while the pet eats, with crumbs flying.
155. **Fish feeding:** click to shake flakes from a jar; they drift down slowly and the fish swim up to nibble.
156. **Water:** hold to tip a jug; a stream of droplets fills the bowl, and overfilling splashes.
157. The water level visibly drops while pets drink, with little splashes.
158. **Petting:** a 3D hand follows your cursor over the pet's body; stroke to fill an affection meter.
159. Pets lean into your hand, close their eyes and wag while stroked.
160. 3D hearts float up from the spot you're stroking (no more emoji pop-ups).
161. **Fetch:** slingshot-style throw — drag back and release, aim left/right.
162. Real ball physics: gravity, bounces with dust puffs, rolling and friction.
163. Dogs chase the ball, carry it back in their mouth, sit and drop it at your feet.
164. Cats, foxes and others chase the thrown ball and pounce on it.
165. **Feather wand:** dangle the lure in the grass; pets stalk, crouch and pounce when you wiggle it fast.
166. Hand play: with no toy, wiggle your hand in the grass to trigger pounces.
167. **Tug-of-war:** drag left and right on the rope; your dog leans back and shakes its head.
168. Toy play: click toys to roll or jingle them; pets chase, gnaw chew sticks (with wood crumbs) or ring bells.
169. Fish "tap the glass": click in the tank and fish swim to your fingertip.
170. **Brushing:** drag a brush along the coat; tufts of fur in the pet's own coat colour come out.
171. Towel wipe-down for a quick clean, with water droplets.
172. **Full bath:** a tub appears, the pet hops in, you scrub with a sponge and foam sticks to the coat.
173. Bath rinse: a shower head rinses the foam away, then the pet jumps out and shakes water everywhere.
174. Coats look visibly wet after a bath or misting and dry off over time.
175. **Chinchilla dust bath:** hold to pour dust, then the chinchilla rolls in clouds of dust.
176. **Bird misting:** click to spray a fine mist; the bird flutters its wings and shakes.
177. **Aquarium water change:** hold to siphon out old water (the level drops), then refill with conditioned water.
178. **Reptile soak:** a warm-water tub with ripples you can swirl.
179. **Nail trim:** clippers move paw by paw and snip with each click.
180. **Hoof care** for farm animals, flicking dirt out of each hoof.
181. **Tooth brushing:** drag back and forth at the mouth while foam bubbles appear.
182. **Treats from your hand:** move the treat to the pet's mouth; it tracks the treat with its head and snaps it up.
183. Hold a treat up high and dogs sit up and beg for it.
184. **Pills:** pets turn their heads away, so you wait for eye contact before popping the pill in.
185. Eye drops, spot-on flea treatment and bandages must be applied to the right body part (eye, neck, leg).
186. **Training:** pick a command and the pet performs a real animated trick: sit, paw, spin, roll over, speak, play dead, beg or wave.
187. Failed tricks show a confused head-tilt; successes earn a hand-fed treat with sparkles.
188. Per-trick learning progress (4 successes to learn each trick), shown on the command buttons.
189. **Scooping:** clicking a mess animates a pooper-scooper lifting it away.
190. **Adoption arrival:** new pets arrive in a carrier whose door swings open, then they walk out and say hello.
191. Pets turn in a circle before lying down to sleep.

## Station activities (special needs) now play out in 3D
192. Cats stand up at the scratching post and claw it.
193. Digging boxes, forage boxes and nut caches: pets dig with their front paws and dirt flies.
194. Hamsters, mice and hedgehogs run inside the wheel while it spins.
195. Ponds: otters, capybaras and turtles swim in circles, leaving ripples.
196. Climbers (primates, possums) climb up and down poles and the jungle gym.
197. Guinea pigs hide in their hideout and peek out.
198. Ferrets run through the play tunnel.
199. Dogs run agility laps and jump the hurdle.
200. Deer and farm animals graze, with bits of hay.
201. Reptiles bask under the heat lamp; chinchillas roll in the dust bath.

## Vet clinic, hands-on
202. Exam tools physically move to the right body part: stethoscope to the chest, penlight to the eye or ear, thermometer, palpating hands.
203. The blood-test syringe visibly fills with blood.
204. The X-ray triggers a flash.
205. The mouth exam opens the patient's jaw.
206. Submitting a treatment animates it (injection, bandage, drops) with sparkles when it's correct.
207. The 🏥 Vet button takes your own pet to the clinic for a hands-on exam, with a "Take home" button.
208. New routine check-up cases for healthy pets.

## Kitchen
209. Interactive cooking: click each ingredient to drop it into the pot, then stir in circles; steam rises and you serve the dish.

## Animation & visuals
210. 16 new pet poses: lean, chew, crouch, tug, bath, roll, bask, dig, climb, swim, scratching-post, play dead, roll over, speak, wave and paw.
211. Head stabilisation: eyes stay level when pets sit up or stand upright (fixes faces pointing at the sky).
212. Particle system with 20 effect types (kibble, seeds, water, foam, bubbles, dust, dirt, fur, sparkles, 3D hearts, mist, ripples, hay…).
213. Tools and props scale to the pet's size (a hand for a hamster is tiny, the tub for a horse is huge).
214. The camera automatically frames each activity, then returns to your pet.
215. Horse and pony neck proportions fixed.
216. Primate hands are coloured separately from their faces (no more blue mandrill hands).
217. Orangutan coats are less spiky.

## Interaction UX
218. Activity HUD with a live progress bar, context hints, Done and Stop.
219. Hints pulse if you haven't moved for a few seconds.
220. Esc cancels the current activity.
221. Hold Space as an alternative to holding the mouse (pouring, scrubbing).
222. "Quick actions" setting to skip the mini-games (accessibility).
223. Activities cancel cleanly when you switch modes (bug fix).
224. 16 new sound effects for interactions (pour, splash, brush, clip, chomp, bounce, bell…).
225. Interactive medicine cures species-specific illnesses (vitamin C → scurvy, calcium → bone disease).

## Expansion-animal personality
226. Rabbits and guinea pigs do happy "binky"/popcorn jumps.
227. Turtles pull their heads and legs into their shells when touched or sleeping.
228. Hedgehogs curl into a ball when first touched and while sleeping.
229. Frilled lizards flare their frill when excited.
230. Chameleons slowly shift colour with their mood.
231. Peacocks fan their tail in a display.
232. Owls swivel their heads almost all the way round.
233. Meerkats stand sentry and scan the horizon.
234. Pigs root in the ground, throwing up dirt.
235. New voices: primate "ooh-ooh", goat/sheep bleat, fox yip, guinea pig wheek and a reptile/hedgehog hiss.

## Pet Parade
236. Diggers and bashers throw dirt particles.
237. Builder bricks pop with sparkles as they're placed.
238. Floater balloons inflate with a bounce.
239. Blockers wave a paw to stop traffic.
240. Pets reaching home release 3D hearts; lost pets vanish in a dust puff.
241. New parade troupes: squirrel monkeys, dwarf rabbits, guinea pigs, red foxes, hedgehogs, pygmy goats, mini pigs and meerkats.

## Content & meta
242. Nine new stories, one per new animal type (primate sanctuary, Easter bunny rescue, vitamin-C guinea pig, fox-kit rehab, hedgehog, bearded dragon, slider turtle, hobby farm, otter rescue).
243. 22 new store items: diets for every new species, treats, hoof care, vitamin C drops, calcium dust and 4 new habitat stations (jungle gym, digging box, hideout, splash pond).
244. 8 new recipes: primate forage platter, bunny salad, vitamin-C plate, fox hunter's mix, dusted crickets and greens, aquatic turtle feast, warm bran mash, riverbank platter.
245. 8 new vet conditions (GI stasis, scurvy, shell rot, vitamin A deficiency, wobbly hedgehog, laminitis, bloat, diabetes); 15 existing conditions extended to the new species.
246. Care guides for all 9 new animal types, with real-world legality and welfare notes.
247. Five new achievements: Fetch Champion, Spa Day, Trick Star, Primate Keeper, Old MacDonald.
248. "NEW" badges on expansion animals in the adopt list.
249. Purchases fly into your coin counter with an animation.
250. The main-menu demo now shows off new animals (chimpanzee, red panda, rabbit).

## Round 3 — zoom, phone mode, splash, encyclopedia, 2026 UI, realism

### Zoom
251. On-screen zoom bar: + and − buttons (hold to repeat), a log-scale slider, recenter-on-pet, and an overview button.
252. Zoom range widened (0.12–120 m) for wheel, pinch, slider and keyboard.
253. + / − keyboard shortcuts.
254. The zoom slider stays in sync with wheel and pinch zooming.
255. Camera button on the zoom bar cycles camera modes.

### Phone mode
256. Automatic phone mode (coarse pointer or narrow screen), with an Auto / Desktop / Phone override in Settings.
257. Two-finger pan alongside pinch-zoom.
258. Pet panel becomes a bottom sheet that expands or collapses with a tap.
259. Action dock scrolls horizontally with large touch targets.
260. Menus and drawers open full-screen on phones.
261. Header collapses into a ≡ menu (Store, Kitchen, Pets, Encyclopedia, Settings, More, Main menu).
262. Double-tap a pet to focus the camera on it.
263. Optional haptic feedback on actions (Settings).
264. Browser pinch, double-tap zoom and pull-to-refresh are blocked over the play area.
265. Safe-area insets respected on notched phones.
266. Portrait screens keep a constant horizontal field of view, so pets are no longer cropped.

### Splash screen & credit
267. Animated splash screen with a load bar and a random tip.
268. Tapping during loading is remembered, so the game continues as soon as it's ready.
269. "Produced by Jack Orville Rose Jr" credit on the splash, the main menu and the About page.

### Animal encyclopedia
270. New encyclopedia covering all 23 animal types: scientific name, family, origin, lifespan, diet, social life, activity pattern, facts and real-world care.
271. A fact sheet for all 394 breeds/species: origin, weight, lifespan, breed group or conservation status, and a fun fact.
272. Live 3D preview of the selected breed while browsing in Sandbox and Story.
273. Searchable breed list with difficulty stars.
274. Adopt directly from an encyclopedia entry.
275. 📚 Learn button in the header and on the pet panel opens the current pet's entry.
276. Adoption cards show the fact grid with a "Learn everything" link.
277. Encyclopedia opens as a wide drawer, so the 3D scene stays visible.

### 2026 interface revamp
278. Complete restyle: sharp corners everywhere, hairline grid separators, a flush header, dock and side rails.
279. New type scale and monospace status readouts.
280. Amber accent with teal confirm actions; status colours for conservation status.
281. Main menu rebuilt as a hero plus a mode grid.
282. Modals with an accent underline and consistent headers.
283. Card grids with hairline dividers in place of floating boxes.
284. Interaction HUD restyled as a bottom command bar.
285. High-contrast and reduced-motion support carried over to the new design.

### Realism: behaviour, animation & models
286. Combed fur: shells lie along the body (down the legs, back along the torso, up the ears) rather than standing straight out.
287. Gait blending with a true gallop at speed, plus body sway and banking into turns.
288. Idle weight shifts, eye saccades and glances toward nearby things.
289. Occasional sneezes, ear flicks and a cat-style tail flick.
290. The tail counter-swings against the body's motion.
291. Head stabilisation while walking.
292. Dogs and cats circle before lying down to sleep.
293. Herding, flocking and schooling for groups of the same species.
294. Prey animals startle at sudden movements.
295. Species behaviours: rabbit binkies, turtles retract, hedgehogs curl up, frilled lizards flare, chameleons shift colour, owls swivel their heads, meerkats stand sentry, pigs root, peacocks display.
296. New poses: dig, scratch-post, climb, swim, tug, crouch, bask, roll, play dead, roll over, wave, speak.

### Fixes from this round's testing
297. Feeding, treating or medicating without choosing an item now picks a suitable one from the bag, or sends you to the Store (it used to throw an error).
298. Changing the graphics preset during a hands-on action no longer freezes it.
299. Starting a parade level before opening the level picker no longer crashes.
300. Grass near a low close-up camera flattens, so it no longer blocks the view of small pets.

## Release 1 — laser pointer, 500 toys, 500 beds, 500 costumes, 20 personality attributes

### Laser pointer & toys
301. Laser pointer for cats (also dogs, ferrets, foxes, raccoons): move the red dot, watch the stalk, chase, pounce and miss.
302. Cats are free to play with the laser by default — it is in every save, and the Play button starts it for cats.
303. The dot always slips away after a pounce; after enough pounces the pet gets a final "catch" so the session ends well.
304. Attention meter: a still dot bores the pet, quick zig-zags wake it up again.
305. Pro Laser with an auto-wander mode (the dot moves on its own when you stop).
306. Handheld pointer prop with a visible beam, bright glowing dot, camera framed wide for the chase.
307. 500 new toys across 10 groups (cat, dog, small mammal, bird, wild mammal, primate, farm, fish, reptile, universal).
308. Eight play styles: chase, fetch, tug, chew, pounce, puzzle, sound, cuddle — each uses the matching animated session.
309. Fifteen procedurally modelled toy shapes in many colours; glow variants for higher tiers.
310. Toys scale to the pet's size.
311. Personality decides how much a pet enjoys each toy style (hunters love chase, thinkers love puzzles…).
312. Each pet has deterministic favourite toys, and a novelty bonus for curious pets.
313. Destructive pets can shred soft toys.
314. Store tabs have search, filters (style, tier, fits my pet) and paging.

### Beds
315. 500 beds in 20 shapes: cushion, oval, bolster, donut, cave, hammock, basket, sofa, teepee, igloo, box, mat, heated pad, pillow, nest, hide, tree hut, canopy, straw, leaf.
316. Every pet has its own bed, laid out in the sleeping corner and sized to the pet.
317. Pets walk to their own bed and settle on it at the right height; fish get a resting leaf in the tank.
318. Four bed styles (soft, enclosed, elevated, warm); each pet prefers one based on its personality.
319. Sleep quality multiplier shows in the pet panel; better beds restore energy faster.
320. Buy once, select any time; "Show" frames the bed with the camera.
321. Species fit: beds only list for animals they suit.

### Costumes
322. 500 costume pieces in five slots (head, face, neck, body, back) plus 70 full themed costumes.
323. 60+ piece types: hats, crowns, glasses, bows, bandanas, scarves, sweaters, capes, tutus, armour, wings, backpacks and more.
324. Pieces are fitted to each animal's measured head, neck and body, so they suit everything from hamsters to horses.
325. Patterns (striped, dotted, checked, trimmed, starred) and glowing legendary trims.
326. Wings flap when the pet moves.
327. Dress-up reaction: sparkle burst, then a strut, a shrug or a grumpy shake depending on the pet.
328. Wardrobe screen with slot overview, filters, owned-only, and Buy & Wear.
329. Vain pets enjoy their outfits (fun and bond); others get cranky if dressed for long.
330. Outfits are saved and survive graphics-quality rebuilds.

### 20 personality attributes
331. Vigor, Curiosity, Boldness, Affection, Independence, Sociability, Playfulness, Intelligence, Obedience, Patience, Appetite, Pickiness, Neatness, Vocality, Prey Drive, Destructiveness, Vanity, Territoriality, Sleepiness, Resilience.
332. Each pet gets its own set, seeded from its identity and tendencies of its species.
333. Vigor changes walking speed, roaming and energy drain.
334. Curiosity sends pets to sniff bowls and loves new toys.
335. Boldness changes how easily prey animals are startled.
336. Affection scales petting rewards and makes cuddly pets come to you.
337. Independence slows the loss of the social need.
338. Sociability drives herding and company benefits.
339. Playfulness scales fun from play and fun decay.
340. Intelligence speeds up learning tricks.
341. Obedience changes trick success and whether the pet answers your call.
342. Patience affects how baths and grooming change the bond.
343. Appetite scales hunger rate and how much a meal fills.
344. Pickiness: favourite foods work better, others may be nibbled.
345. Neatness changes hygiene loss and how often messes happen.
346. Vocality makes chatty pets call out on their own.
347. Prey Drive powers the laser, wands and chase toys.
348. Destructiveness shreds toys and sometimes makes a mess.
349. Vanity decides how pets take to costumes.
350. Territoriality causes squabbles with housemates.
351. Sleepiness changes nap frequency and recovery.
352. Resilience changes illness risk and recovery.
353. Traits screen with bars for all 20 attributes; the pet panel shows the top three.
354. Traits drift slowly with the way you care for the pet.

### Release
355. Release 1 label on the splash screen, main menu and About page — "Produced by Jack Orville Rose Jr".
356. Fixes: portrait cameras, feeding without choosing an item, graphics change mid-action, grass hiding close-ups.
