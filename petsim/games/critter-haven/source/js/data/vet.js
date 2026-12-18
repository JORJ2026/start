/* Vet clinic: conditions, exam tools, treatments. */
(function (PS) {
  'use strict';
  const MAM = ['cat', 'dog', 'raccoon', 'weasel', 'possum', 'deer', 'squirrel', 'mouse', 'rat', 'hamster', 'chinchilla'];
  const TOOLS = [
    { id: 'temp', name: 'Thermometer', icon: '🌡️' }, { id: 'heart', name: 'Stethoscope', icon: '🩺' }, { id: 'eyes', name: 'Eye exam', icon: '👁️' },
    { id: 'ears', name: 'Otoscope (ears)', icon: '👂' }, { id: 'mouth', name: 'Mouth & teeth', icon: '🦷' }, { id: 'skin', name: 'Skin & coat', icon: '🔍' },
    { id: 'belly', name: 'Palpate abdomen', icon: '🤲' }, { id: 'weight', name: 'Weigh', icon: '⚖️' }, { id: 'xray', name: 'X-ray', icon: '☢️' },
    { id: 'blood', name: 'Blood test', icon: '🩸' }, { id: 'fecal', name: 'Fecal test', icon: '🧫' }, { id: 'water', name: 'Water test', icon: '💧' }
  ];
  const TREAT = {
    antiparasitic: 'Topical antiparasitic (flea/mite)', antibiotics: 'Antibiotics', eardrops: 'Ear cleaning + medicated drops', dental: 'Dental cleaning / teeth trim',
    fluids: 'IV/SubQ fluids + bland diet', diet: 'Weight-loss diet plan', catheter: 'Emergency urinary catheter', cough: 'Rest + cough medicine',
    hospital: 'Hospitalize: isolation, IV fluids', laxative: 'Hairball paste + fibre', bandage: 'Clean, bandage + antibiotics', enrich: 'Enrichment + diet review',
    calcium: 'Calcium + warmth + supportive care', fast_peas: 'Fast 2 days, then shelled peas', ich: 'Raise temp slowly + ich medication', water: 'Water changes + antibacterial',
    soak: 'Humid soak + raise humidity', dry: 'Dry substrate + topical antiseptic', heat_ab: 'Raise enclosure temp + antibiotics', cool: 'Cool down gradually + fluids',
    implant: 'Hormone implant (deslorelin)', pred: 'Prednisolone + frequent meals', surgery: 'Surgical removal', uvb: 'Calcium + UVB light + diet fix', dewormer: 'Dewormer', eyewash: 'Eye flush + antibiotic drops'
  };
  const C = (id, name, sp, symptoms, findings, tx) => ({ id, name, species: sp, symptoms, findings, tx });
  const CONDITIONS = [
    C('earmites', 'Ear mites', ['cat', 'dog', 'weasel', 'rat', 'raccoon'], ['Shaking head', 'Scratching ears'], { ears: 'Dark, coffee-ground debris in both ears; tiny moving white specks.', skin: 'Scratches behind the ears.' }, 'antiparasitic'),
    C('fleas', 'Flea infestation', ['cat', 'dog', 'weasel', 'raccoon', 'possum', 'squirrel', 'rat'], ['Constant scratching', 'Bald patches near tail'], { skin: 'Black "flea dirt" that turns red on wet paper; a flea scurries past.', blood: 'Mildly low red cells (flea anaemia).' }, 'antiparasitic'),
    C('uri', 'Upper respiratory infection', ['cat', 'rat', 'bird', 'mouse', 'chinchilla'], ['Sneezing', 'Runny eyes', 'Off food'], { temp: 'Fever: elevated temperature.', eyes: 'Thick discharge from both eyes.', heart: 'Snuffly upper airway sounds; heart normal.' }, 'antibiotics'),
    C('dental', 'Dental disease', ['dog', 'cat', 'weasel'], ['Bad breath', 'Dropping food'], { mouth: 'Heavy tartar, red inflamed gums, one loose tooth.', weight: 'Slight weight loss.' }, 'dental'),
    C('malocclusion', 'Overgrown teeth (malocclusion)', ['chinchilla', 'hamster', 'rat', 'mouse', 'squirrel'], ['Drooling', 'Weight loss', 'Wet chin'], { mouth: 'Incisors overgrown and curling; cheek teeth have sharp spurs.', weight: 'Below normal weight.' }, 'dental'),
    C('obesity', 'Obesity', ['dog', 'cat', 'hamster', 'rat'], ['Tires quickly', 'Can\'t groom back'], { weight: 'Well above ideal weight.', belly: 'Thick fat layer; ribs hard to feel.', heart: 'Normal.' }, 'diet'),
    C('gastro', 'Gastroenteritis', ['dog', 'cat', 'weasel', 'raccoon'], ['Vomiting', 'Diarrhoea'], { belly: 'Gurgling, mildly tender gut.', blood: 'Mild dehydration markers.', fecal: 'Loose stool, no parasites seen.' }, 'fluids'),
    C('flutd', 'Urinary blockage', ['cat'], ['Straining in litter box', 'Crying'], { belly: 'Hard, painful, very large bladder!', blood: 'High potassium and kidney values.' }, 'catheter'),
    C('otitis', 'Ear infection', ['dog'], ['Head tilt', 'Smelly ears'], { ears: 'Red, swollen canal with yeasty brown discharge (floppy ears trap moisture).' }, 'eardrops'),
    C('kennelcough', 'Kennel cough', ['dog'], ['Honking cough'], { heart: 'Harsh tracheal cough when throat pressed; lungs clear.', temp: 'Normal temperature.' }, 'cough'),
    C('parvo', 'Parvovirus', ['dog'], ['Bloody diarrhoea', 'Lethargy'], { temp: 'High fever.', blood: 'Very low white blood cells.', fecal: 'Positive parvo antigen test.' }, 'hospital'),
    C('hairball', 'Hairball', ['cat'], ['Retching', 'Constipation'], { belly: 'Firm doughy mass in stomach area.', xray: 'Soft tissue mass in stomach, no foreign object.' }, 'laxative'),
    C('wettail', 'Wet tail', ['hamster'], ['Wet, dirty tail', 'Hunched posture'], { skin: 'Matted wet fur around tail.', fecal: 'Watery diarrhoea with bacteria.', temp: 'Slightly low temperature.' }, 'fluids'),
    C('bumblefoot', 'Bumblefoot', ['rat', 'bird', 'mouse'], ['Limping'], { skin: 'Swollen red sore on the bottom of the foot.', xray: 'Soft tissue swelling, no bone damage.' }, 'bandage'),
    C('plucking', 'Feather plucking', ['bird'], ['Bald patches', 'Screaming'], { skin: 'Chewed feather shafts on chest; skin healthy.', blood: 'Normal.' }, 'enrich'),
    C('eggbinding', 'Egg binding', ['bird'], ['Straining', 'Sitting fluffed on floor'], { belly: 'Firm round mass near the vent.', xray: 'A fully formed egg stuck in the oviduct.', blood: 'Low calcium.' }, 'calcium'),
    C('swimbladder', 'Swim bladder disorder', ['fish'], ['Floating sideways'], { belly: 'Swollen belly.', water: 'Water quality acceptable.' }, 'fast_peas'),
    C('ich', 'Ich (white spot)', ['fish'], ['White salt-grain spots', 'Rubbing on rocks'], { skin: 'Dozens of tiny white spots on fins and body.', water: 'Temperature recently dropped.' }, 'ich'),
    C('finrot', 'Fin rot', ['fish'], ['Ragged fins'], { skin: 'Frayed fin edges with white margins.', water: 'High ammonia and nitrite!' }, 'water'),
    C('stuckshed', 'Stuck shed', ['snake'], ['Patchy old skin', 'Retained eye caps'], { skin: 'Dry patches of old skin, retained eye caps.', eyes: 'Dull, wrinkled eye caps.' }, 'soak'),
    C('scalerot', 'Scale rot', ['snake'], ['Blisters on belly'], { skin: 'Red, blistered belly scales.', belly: 'Enclosure substrate was wet.' }, 'dry'),
    C('snake_ri', 'Respiratory infection', ['snake'], ['Wheezing', 'Mouth bubbles'], { mouth: 'Bubbly mucus in the mouth.', heart: 'Wheezing lung sounds.', temp: 'Enclosure too cold.' }, 'heat_ab'),
    C('heatstroke', 'Heat stroke', ['chinchilla', 'dog', 'rat'], ['Panting', 'Weakness'], { temp: 'Very high body temperature.', heart: 'Rapid heart rate.', eyes: 'Red gums and eyes.' }, 'cool'),
    C('adrenal', 'Adrenal disease', ['weasel'], ['Hair loss on tail', 'Itchy skin'], { skin: 'Symmetrical hair loss starting at the tail.', blood: 'High sex hormones.' }, 'implant'),
    C('insulinoma', 'Insulinoma', ['weasel'], ['Weak back legs', 'Staring spells'], { blood: 'Very low blood glucose.', belly: 'Nothing abnormal palpated.' }, 'pred'),
    C('mange', 'Mange', ['raccoon', 'squirrel', 'possum', 'dog'], ['Hair loss', 'Crusty skin'], { skin: 'Thick crusts, hair loss; mites on skin scrape.' }, 'antiparasitic'),
    C('mbd', 'Metabolic bone disease', ['squirrel', 'possum', 'snake', 'bird'], ['Weak grip', 'Bowed legs'], { xray: 'Thin, poorly mineralised bones.', blood: 'Low calcium, high phosphorus.' }, 'uvb'),
    C('worms', 'Intestinal worms', MAM, ['Pot belly', 'Scooting'], { fecal: 'Roundworm eggs seen under the microscope.', belly: 'Bloated abdomen.' }, 'dewormer'),
    C('laceration', 'Leg laceration', ['deer', 'dog', 'raccoon'], ['Limping', 'Bleeding leg'], { skin: 'Deep cut on the lower leg.', xray: 'No fracture.' }, 'bandage'),
    C('conjunctivitis', 'Conjunctivitis', ['cat', 'dog', 'rat', 'chinchilla', 'hamster', 'deer'], ['Red, squinting eye'], { eyes: 'Red, inflamed conjunctiva with clear discharge.', temp: 'Normal.' }, 'eyewash'),
    C('tumor', 'Mammary tumour', ['rat', 'mouse'], ['Lump under belly'], { belly: 'Firm, movable lump near the armpit.', xray: 'Soft tissue mass; lungs clear.' }, 'surgery')
  ];
  const NORMAL = { temp: 'Normal temperature.', heart: 'Heart and lungs sound normal.', eyes: 'Eyes bright and clear.', ears: 'Ears clean.', mouth: 'Teeth and gums look healthy.', skin: 'Healthy skin and coat.',
    belly: 'Abdomen soft, not painful.', weight: 'Weight within normal range.', xray: 'No abnormalities on X-ray.', blood: 'Bloodwork within normal limits.', fecal: 'No parasites seen.', water: 'Water parameters normal.' };
  const OWNERS = ['Mrs. Patel', 'Jordan', 'Grandpa Joe', 'The Nguyens', 'Ms. Okafor', 'Sam & Riley', 'Dr. Lee (rehab centre)', 'Wildlife hotline', 'Mia (age 9)', 'Mr. García', 'Aisha', 'Coach Brennan'];
  TREAT.none = 'No treatment needed — vaccines, nail trim & advice';
  PS.Vet = {
    HEALTHY: { id: 'healthy', name: 'Healthy (routine check-up)', species: [], symptoms: ['Just here for a routine check-up'], findings: {}, tx: 'none' },
    TOOLS, TREAT, CONDITIONS, NORMAL, OWNERS,
    forSpecies(sp) { return CONDITIONS.filter(c => c.species.includes(sp)); },
    randomCondition(sp) { const l = this.forSpecies(sp); return l.length ? l[(Math.random() * l.length) | 0] : null; },
    finding(cond, tool) { return (cond.findings[tool]) || NORMAL[tool]; },
    byId(id) { return CONDITIONS.find(c => c.id === id); }
  };
})(window.PS);
