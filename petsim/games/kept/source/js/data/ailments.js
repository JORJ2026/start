/* KEPT — ailments used by home care and Vet Mode.
   findings keys: look, steth, temp, palp, blood, xray, skin.  med: store item that cures it at home.
   Educational flavour only; not veterinary advice. */
window.K = window.K || {};
(function (K) {
  'use strict';
  const D = (K.data = K.data || {});
  const MAM = ['cat', 'dog', 'raccoon', 'weasel', 'possum', 'deer', 'squirrel', 'mouse', 'rat', 'hamster', 'chinchilla'];
  const CARN = ['cat', 'dog', 'raccoon', 'weasel', 'possum'];
  const ROD = ['mouse', 'rat', 'hamster', 'chinchilla', 'squirrel'];

  D.NORMAL_TEMP = { cat: '38.6 C', dog: '38.7 C', raccoon: '38.2 C', weasel: '38.8 C', possum: '35.5 C', deer: '38.9 C', squirrel: '38.5 C', mouse: '37.0 C', rat: '37.5 C', hamster: '37.0 C', chinchilla: '37.8 C', bird: '41.0 C', fish: 'matches water (25 C)', snake: 'matches enclosure (29 C)' };

  const A = (id, name, groups, med, sev, report, f, tx) => ({ id, name, groups, med, sev, report, findings: f, tx });

  D.ailments = [
    A('fleas', 'Flea Infestation', CARN.concat(['squirrel', 'rat', 'mouse']), 'med_flea', 1, 'Scratching constantly, little dark specks on the bedding.',
      { look: 'Frantic scratching; hair thinning at the tail base.', skin: 'Comb sample: flea dirt turns red on damp paper. Live fleas seen.', blood: 'Mild eosinophilia.' }, 'Topical flea & tick treatment; wash bedding; treat the house'),
    A('earmites', 'Ear Mites', ['cat', 'dog', 'weasel', 'raccoon', 'rat'], 'med_ear', 1, 'Shaking head, scratching ears.',
      { look: 'Dark, coffee-grounds debris in both ear canals.', skin: 'Otoscope swab: moving white mites (Otodectes).', palp: 'Ears tender when rubbed.' }, 'Clean ears, ear-mite drops for 3 weeks'),
    A('uri', 'Upper Respiratory Infection', ['cat', 'rat', 'mouse', 'chinchilla', 'weasel', 'bird'], 'med_abx', 2, 'Sneezing, runny eyes, not eating much.',
      { look: 'Nasal discharge, crusty eyes, mouth breathing.', steth: 'Harsh upper-airway noise; lungs mostly clear.', temp: 'Fever: 1.2 C above normal.', blood: 'Neutrophilia (bacterial pattern).' }, 'Antibiotics, warm humidified air, appetite support'),
    A('gastro', 'Gastroenteritis', MAM.concat(['bird']), 'med_probiotic', 2, 'Vomiting and loose stools since yesterday.',
      { look: 'Dull, hunched, slightly sunken eyes.', palp: 'Gurgling, mildly painful abdomen; no masses.', temp: 'Slightly elevated.', blood: 'Mild dehydration (raised PCV and total protein).', xray: 'Gas-filled intestines, no obstruction.' }, 'Fluids, probiotics & electrolytes, bland diet'),
    A('dehydration', 'Dehydration', MAM.concat(['bird', 'snake']), 'med_probiotic', 1, 'Lethargic, barely drinking.',
      { look: 'Tacky gums, skin tent stays up for seconds.', blood: 'Raised PCV and urea.', temp: 'Normal.' }, 'Rehydration: oral or subcutaneous fluids, electrolytes'),
    A('dental', 'Dental Disease', ['cat', 'dog', 'weasel', 'raccoon'], 'vet_visit', 2, 'Bad breath, dropping food.',
      { look: 'Heavy tartar, red gum line, one loose molar.', xray: 'Root resorption on two teeth.', palp: 'Pain when the jaw is opened.' }, 'Dental cleaning & extractions under anaesthesia, pain relief'),
    A('malocclusion', 'Overgrown Teeth (Malocclusion)', ROD, 'vet_visit', 2, 'Drooling, wet chin, losing weight.',
      { look: 'Incisors curling past each other; wet fur on chin.', xray: 'Cheek teeth spurs cutting the tongue; root elongation.', palp: 'Lumps along the lower jaw (tooth roots).' }, 'Tooth trim/burr under sedation, unlimited hay or chews'),
    A('ringworm', 'Ringworm (Dermatophytosis)', MAM, 'med_fungal', 1, 'Round bald patches appearing.',
      { look: 'Circular, scaly, hairless patches on face and paws.', skin: 'Wood’s lamp: apple-green glow. Culture: Microsporum.' }, 'Antifungal wash/dips, clean environment; zoonotic - wash hands'),
    A('mange', 'Sarcoptic Mange', ['dog', 'raccoon', 'possum', 'squirrel', 'deer', 'weasel'], 'med_mite', 2, 'Intense itching, crusty skin, hair falling out.',
      { look: 'Crusting on ear tips and elbows; thick grey skin.', skin: 'Deep scrape: Sarcoptes mites and eggs.', blood: 'Eosinophilia.' }, 'Anti-parasitic (mite) treatment, soothing baths'),
    A('uti_block', 'Urinary Blockage', ['cat'], 'vet_visit', 3, 'Straining in the litter box, crying, nothing comes out.',
      { look: 'Repeated straining; licking genitals; distressed vocalising.', palp: 'Hard, painful, overfull bladder.', blood: 'High potassium, raised kidney values.', xray: 'Distended bladder, small urethral stones.' }, 'EMERGENCY: unblock with catheter under sedation, fluids, wet diet'),
    A('kidney', 'Chronic Kidney Disease', ['cat', 'dog'], 'vet_visit', 2, 'Drinking and urinating more, losing weight.',
      { look: 'Thin, unkempt coat; urine-smelling breath.', palp: 'Small, irregular kidneys.', blood: 'Raised creatinine & SDMA, low urine concentration.' }, 'Kidney diet, fluids, blood-pressure and phosphate control'),
    A('hyperthyroid', 'Hyperthyroidism', ['cat'], 'vet_visit', 2, 'Ravenous but getting thinner, restless at night.',
      { look: 'Thin, unkempt, hyperactive.', steth: 'Heart racing (240 bpm), soft murmur.', palp: 'Small lump on the neck (thyroid).', blood: 'High total T4.' }, 'Methimazole tablets or radioiodine therapy'),
    A('diabetes', 'Diabetes Mellitus', ['cat', 'dog'], 'vet_visit', 2, 'Drinking loads, peeing loads, always hungry.',
      { look: 'Weight loss despite appetite.', blood: 'Persistent high glucose and fructosamine; glucose in urine.' }, 'Insulin injections, diet change, monitoring'),
    A('hipdys', 'Hip Dysplasia', ['dog'], 'med_pain', 2, 'Stiff getting up, bunny-hopping when running.',
      { look: 'Swaying gait, weak hind muscles.', palp: 'Pain and laxity on hip extension (positive Ortolani).', xray: 'Shallow hip sockets, early arthritis.' }, 'Pain relief, weight control, physio; surgery if severe'),
    A('parvo', 'Canine Parvovirus', ['dog'], 'vet_visit', 3, 'Not vaccinated. Bloody diarrhoea, vomiting, very weak.',
      { look: 'Collapsed, severe dehydration, foul bloody stool.', temp: 'High fever.', blood: 'Very low white cell count. SNAP test positive.' }, 'ISOLATE. Intensive fluids, anti-nausea, antibiotics'),
    A('kennelcough', 'Kennel Cough', ['dog'], 'med_abx', 1, 'Honking cough after boarding.',
      { look: 'Bright and eating, but goose-honk cough.', steth: 'Cough elicited by pressing the trachea; lungs clear.', temp: 'Normal or mildly up.' }, 'Rest, cough suppressant; antibiotics if it progresses'),
    A('distemper', 'Distemper', ['raccoon', 'weasel', 'dog'], 'vet_visit', 3, 'Was coughing, now twitching and walking in circles.',
      { look: 'Crusty eyes and nose; thickened paw pads; muscle twitches.', temp: 'Fever.', blood: 'Lymphopenia. PCR positive for distemper virus.' }, 'Supportive care in isolation; vaccination prevents it'),
    A('adrenal', 'Adrenal Disease', ['weasel'], 'vet_visit', 2, 'Losing fur from the tail upward, itchy.',
      { look: 'Symmetrical hair loss from tail base and flanks.', palp: 'Enlarged left adrenal felt cranial to kidney.', blood: 'High sex hormones on adrenal panel.' }, 'Deslorelin implant or surgery'),
    A('mbd', 'Metabolic Bone Disease', ['snake', 'squirrel', 'possum', 'bird'], 'med_calcium', 2, 'Weak, trembling, soft jaw.',
      { look: 'Tremors, bowed limbs or a kinked spine.', palp: 'Rubbery, soft jaw.', xray: 'Thin cortices, poor bone density, healing folding fractures.', blood: 'Low ionised calcium.' }, 'Calcium + vitamin D3, correct UVB and diet'),
    A('wettail', 'Wet Tail', ['hamster'], 'med_abx', 3, 'Very wet, smelly bottom; hunched in the corner.',
      { look: 'Soaked tail area, hunched, squinting.', palp: 'Tender abdomen.', temp: 'Low.' }, 'Antibiotics, fluids, warmth, strict hygiene'),
    A('furslip', 'Fur Slip & Barbering', ['chinchilla'], 'dust_bath', 1, 'Patches of fur missing after handling.',
      { look: 'Clean, smooth patches with fur clumps left in the cage; no inflammation.', skin: 'No mites, no fungus.' }, 'Gentle handling, enrichment, dust baths, reduce stress'),
    A('heatstroke', 'Heatstroke', ['chinchilla', 'rat', 'hamster', 'dog'], 'vet_visit', 3, 'Found flat out and panting; the room was hot.',
      { look: 'Lying on side, red ears, drooling.', temp: 'Very high body temperature.', steth: 'Rapid heart and breathing.' }, 'Cool gradually (no ice), fluids, oxygen'),
    A('myco', 'Mycoplasma Respiratory Disease', ['rat', 'mouse'], 'med_abx', 2, 'Sneezing, red discharge around the eyes.',
      { look: 'Porphyrin (red) staining around eyes and nose; ruffled coat.', steth: 'Crackles over the lungs.', xray: 'Patchy lung opacities.' }, 'Long course of antibiotics, clean bedding, low ammonia'),
    A('ich', 'Ich (White Spot)', ['fish'], 'med_ich', 2, 'White salt-grain dots on the fish, flicking against decor.',
      { look: 'Fine white spots across body and fins; clamped fins.', skin: 'Gill/skin scrape: Ichthyophthirius trophonts.' }, 'Ich treatment, raise temperature slightly, water changes'),
    A('swimbladder', 'Swim Bladder Disorder', ['fish'], 'med_probiotic', 1, 'Floating sideways or stuck at the bottom.',
      { look: 'Cannot hold buoyancy; belly slightly swollen.', palp: 'Mild abdominal distension.', xray: 'Displaced swim bladder.' }, 'Fast 2-3 days, then blanched peas; keep water clean'),
    A('finrot', 'Fin Rot', ['fish'], 'med_fungal', 1, 'Fins look ragged and white-edged.',
      { look: 'Frayed, receding fins with milky edges.', skin: 'Bacterial rods on smear.' }, 'Water changes, antibacterial/antifungal treatment'),
    A('stuckshed', 'Stuck Shed (Dysecdysis)', ['snake'], 'substrate', 1, 'Old skin stuck in patches, eye caps not coming off.',
      { look: 'Retained shed rings on the tail tip and retained eye caps.', skin: 'Dry, flaky retained skin; no mites seen.' }, 'Raise humidity, humid hide, gentle soak'),
    A('mouthrot', 'Mouth Rot (Infectious Stomatitis)', ['snake'], 'med_abx', 2, 'Swelling around the lips, not eating.',
      { look: 'Cottage-cheese pus along the gums, red mouth.', blood: 'Raised white cells.', xray: 'Early jaw bone involvement.' }, 'Clean mouth, antibiotics, correct temperatures'),
    A('scalemite', 'Snake Mites', ['snake'], 'med_mite', 1, 'Tiny black dots moving; soaking all day.',
      { look: 'Black specks around eyes and chin; constant soaking.', skin: 'Moving mites on white paper wipe.' }, 'Mite spray, replace substrate, treat enclosure'),
    A('plucking', 'Feather Plucking', ['bird'], 'toy_forage', 1, 'Pulling out chest feathers.',
      { look: 'Bare chest, chewed feather shafts, new feathers growing in.', skin: 'No mites; healthy follicles.', blood: 'Normal (behavioural).' }, 'Enrichment, foraging, sleep schedule, rule out disease'),
    A('psittacosis', 'Psittacosis', ['bird'], 'med_abx', 3, 'Fluffed up, green droppings, eye discharge.',
      { look: 'Fluffed, sleepy, lime-green urates.', blood: 'Raised white cells; PCR positive for Chlamydia psittaci.', xray: 'Enlarged liver and spleen.' }, 'Doxycycline for 45 days; ZOONOTIC - protect yourself'),
    A('eggbind', 'Egg Binding', ['bird', 'snake'], 'vet_visit', 3, 'Straining, sitting on the floor, tail bobbing.',
      { look: 'Fluffed on the floor, wide stance, tail bobbing.', palp: 'Hard egg felt near the vent.', xray: 'Retained, possibly misshapen egg.', blood: 'Low calcium.' }, 'Calcium, warmth & humidity; vet assistance to pass the egg'),
    A('cwd', 'Chronic Wasting Disease', ['deer'], 'vet_visit', 3, 'Thin, drooling, walks in the same loop all night.',
      { look: 'Emaciated, drooping ears, excessive drooling, blank stare.', blood: 'Normal.', palp: 'Muscle wasting along the spine.' }, 'No cure. Report to wildlife authorities; humane euthanasia'),
    A('hoof', 'Hoof Overgrowth', ['deer'], 'vet_visit', 1, 'Limping, toes too long.',
      { look: 'Long, curled hoof walls.', palp: 'Sore heels.', xray: 'Rotated pedal bone (early).' }, 'Hoof trim under sedation, better substrate'),
    A('lice', 'Lice', ['deer', 'bird', 'rat', 'mouse', 'chinchilla'], 'med_flea', 1, 'Restless, rough patches.',
      { look: 'Moth-eaten patches; nits glued to hairs/feathers.', skin: 'Lice seen on tape test.' }, 'Anti-parasitic treatment, clean bedding'),
    A('worms', 'Intestinal Worms', MAM.concat(['bird', 'snake']), 'med_worm', 1, 'Pot belly, rice-like bits in the droppings.',
      { look: 'Dull coat, pot-bellied.', palp: 'Doughy abdomen.', blood: 'Mild anaemia; faecal float full of eggs.' }, 'Dewormer, repeat in 2-3 weeks'),
    A('conjunct', 'Conjunctivitis', ['cat', 'dog', 'rat', 'mouse', 'bird', 'chinchilla', 'hamster', 'raccoon'], 'med_eye', 1, 'One eye squinting and weepy.',
      { look: 'Red, swollen conjunctiva, discharge.', skin: 'Fluorescein stain: no ulcer.' }, 'Antibiotic eye ointment, keep eye clean'),
    A('fracture', 'Leg Fracture', MAM.concat(['bird']), 'vet_visit', 3, 'Fell. Won’t put weight on a leg.',
      { look: 'Non-weight-bearing on one limb, swelling.', palp: 'Crepitus and pain mid-limb.', xray: 'Displaced mid-shaft fracture.' }, 'Pain relief, splint or surgical repair, cage rest'),
    A('foreign', 'Swallowed Foreign Object', ['dog', 'cat', 'weasel', 'raccoon'], 'vet_visit', 3, 'Vomiting everything. A sock is missing.',
      { look: 'Repeated vomiting, praying posture.', palp: 'Painful, firm mass in mid-abdomen.', xray: 'Gas pattern of obstruction; dense object in the intestine.' }, 'Surgery to remove the object'),
    A('obesity', 'Obesity', ['cat', 'dog', 'rat', 'hamster', 'bird', 'possum', 'raccoon'], 'toy_puzzle', 1, 'Getting round. Puffing on the stairs.',
      { look: 'No visible waist; ribs cannot be felt.', palp: 'Thick fat over ribs.', blood: 'Slightly high cholesterol.' }, 'Measured portions, fewer treats, more exercise')
  ];

  /* The Hollow: night-shift Vet Mode patient. Not a real disease. */
  D.HOLLOW = A('hollow', '[ UNKNOWN ]', [], null, 4, 'It was left on the doorstep. There was no owner.',
    { look: 'Eyes do not reflect the light. It has not blinked since it arrived.', steth: 'No heartbeat. It is breathing.', temp: 'Room temperature.', palp: 'Its ribs move under your hand. Counting. There are too many.', blood: 'The sample is cold. It is not blood.', xray: 'The film shows the exam room. You are standing behind yourself.', skin: 'The scrape grows back while you watch.' },
    'Do not treat. Return it to the doorstep before midnight.');

  D.ailmentById = {};
  D.ailments.forEach(a => { D.ailmentById[a.id] = a; });
  D.ailmentById.hollow = D.HOLLOW;
  D.ailmentsFor = sid => D.ailments.filter(a => a.groups.indexOf(sid) >= 0);
  D.TOOLS = [
    { id: 'look', name: 'Visual Exam', cost: 0, time: 1 }, { id: 'steth', name: 'Stethoscope', cost: 0, time: 1 },
    { id: 'temp', name: 'Thermometer', cost: 0, time: 1 }, { id: 'palp', name: 'Palpation', cost: 0, time: 1 },
    { id: 'skin', name: 'Skin Scrape / Swab', cost: 15, time: 2 }, { id: 'blood', name: 'Blood Panel', cost: 40, time: 3 },
    { id: 'xray', name: 'X-Ray', cost: 60, time: 3 }
  ];
})(window.K);
