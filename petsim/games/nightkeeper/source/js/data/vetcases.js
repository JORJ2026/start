// Night Keeper — veterinary conditions for Vet Mode
(function (NK) {
  'use strict';
  // tests: exam, temp, listen, blood, xray, micro (fecal/skin/ear), scope (oral/ear)
  const C = [
    { id: 'dental', name: 'Dental Disease', sp: ['cat', 'dog', 'weasel', 'raccoon'], complaint: 'Bad breath and dropping food when eating.',
      find: { exam: 'Drooling slightly; reluctant to let you open the mouth.', scope: 'Heavy tartar, red inflamed gums, one loose molar.' }, tx: 'Dental cleaning under anaesthesia' },
    { id: 'otitis', name: 'Ear Infection (Otitis)', sp: ['dog', 'cat'], complaint: 'Shaking head and scratching one ear constantly.',
      find: { exam: 'Head tilt; painful when ear is touched; odour.', scope: 'Red swollen ear canal with brown discharge.', micro: 'Yeast and bacteria on ear cytology.' }, tx: 'Ear cleaning + medicated drops' },
    { id: 'fleas', name: 'Flea Infestation', sp: ['cat', 'dog', 'raccoon', 'opossum', 'squirrel', 'weasel'], complaint: 'Scratching all night, patchy hair loss near the tail.',
      find: { exam: 'Black specks in the coat that turn red on wet paper (flea dirt).', micro: 'Flea dirt confirmed; tapeworm segments possible.' }, tx: 'Antiparasitic treatment (pet + home)' },
    { id: 'uti_block', name: 'Urinary Blockage', sp: ['cat'], complaint: 'Straining in the litter box, crying, nothing coming out.',
      find: { exam: 'Hard, painful, enlarged bladder. EMERGENCY.', blood: 'High potassium and kidney values.', xray: 'Distended bladder; small stones in urethra.' }, tx: 'Emergency urinary catheter + fluids' },
    { id: 'gastro', name: 'Gastroenteritis', sp: ['dog', 'cat', 'raccoon', 'weasel', 'opossum'], complaint: 'Vomiting and diarrhoea since yesterday after getting into the bin.',
      find: { exam: 'Mild dehydration; tummy gurgling, slightly tender.', temp: 'Mild fever (39.6 °C).', xray: 'Gas-filled intestines, no obstruction.' }, tx: 'Fluids + bland diet + anti-nausea' },
    { id: 'foreign', name: 'Intestinal Foreign Body', sp: ['dog', 'weasel', 'cat'], complaint: 'Repeated vomiting; won’t eat. A sock went missing.',
      find: { exam: 'Painful abdomen, lethargic.', xray: 'Bunched-up intestine with an object lodged inside.' }, tx: 'Surgery to remove the object' },
    { id: 'diabetes', name: 'Diabetes Mellitus', sp: ['cat', 'dog'], complaint: 'Drinking and peeing far more than usual; losing weight.',
      find: { exam: 'Thin, unkempt coat.', blood: 'Very high blood glucose; glucose in urine.' }, tx: 'Insulin injections + diet change' },
    { id: 'kennelcough', name: 'Kennel Cough', sp: ['dog'], complaint: 'Honking cough, especially when pulling on the lead.',
      find: { listen: 'Harsh upper-airway sounds; lungs otherwise clear.', temp: 'Normal temperature.' }, tx: 'Rest + cough suppressant; antibiotics only if complicated' },
    { id: 'uri', name: 'Upper Respiratory Infection', sp: ['cat', 'rat', 'mouse'], complaint: 'Sneezing, runny eyes and nose.',
      find: { exam: 'Crusty discharge from eyes and nostrils.', temp: 'Fever (39.8 °C).', listen: 'Snuffly upper airway sounds; porphyrin (red) staining in rats.' }, tx: 'Supportive care + antibiotics for secondary infection' },
    { id: 'fracture', name: 'Fractured Leg', sp: ['cat', 'dog', 'deer', 'squirrel', 'raccoon', 'bird'], complaint: 'Won’t put weight on a leg after a fall.',
      find: { exam: 'Swelling and pain on the lower limb; crepitus.', xray: 'Clean break through the radius.' }, tx: 'Splint / surgical repair + pain relief' },
    { id: 'malocclusion', name: 'Overgrown Teeth (Malocclusion)', sp: ['chinchilla', 'rat', 'hamster', 'mouse', 'squirrel'], complaint: 'Drooling, wet chin, eating less.',
      find: { exam: 'Wet fur on chin and paws ("slobbers").', scope: 'Incisors overgrown and curling; molar spurs.', xray: 'Elongated tooth roots.' }, tx: 'Teeth trim/burr + more hay' },
    { id: 'wettail', name: 'Wet Tail (Proliferative Ileitis)', sp: ['hamster'], complaint: 'Wet, dirty fur under the tail; hunched.',
      find: { exam: 'Profuse diarrhoea, dehydration, hunched posture.', micro: 'Lawsonia bacteria suspected.' }, tx: 'Fluids + antibiotics + warmth' },
    { id: 'heatstroke', name: 'Heat Stress', sp: ['chinchilla', 'dog', 'rat'], complaint: 'Was in a warm room all afternoon; now lying flat and panting.',
      find: { exam: 'Red ears, lying stretched out, weak.', temp: 'High temperature (40.8 °C).' }, tx: 'Gradual cooling + fluids (no ice water)' },
    { id: 'featherplucking', name: 'Feather Plucking', sp: ['bird'], complaint: 'Pulling out its own chest feathers.',
      find: { exam: 'Bald patches on chest, healthy feathers on head (which it can’t reach).', blood: 'Bloodwork normal.' }, tx: 'Enrichment, diet improvement & routine changes' },
    { id: 'bumblefoot', name: 'Bumblefoot', sp: ['bird', 'rat'], complaint: 'Limping; swollen foot.',
      find: { exam: 'Red/ulcerated sore on the bottom of the foot.', micro: 'Staphylococcus cultured.' }, tx: 'Foot bandaging, softer perches/bedding + antibiotics' },
    { id: 'ich', name: 'Ich (White Spot Disease)', sp: ['fish'], complaint: 'Covered in tiny white spots; flashing against decorations.',
      find: { exam: 'Salt-grain white spots across body and fins.', micro: 'Ichthyophthirius parasites under the microscope.' }, tx: 'Ich medication + gradual temperature increase' },
    { id: 'swimbladder', name: 'Swim Bladder Disorder', sp: ['fish'], complaint: 'Floating sideways, struggling to stay level.',
      find: { exam: 'Bloated, floating head-down.', xray: 'Displaced swim bladder; gut full.' }, tx: 'Fast 2–3 days, then shelled peas; check water quality' },
    { id: 'dysecdysis', name: 'Stuck Shed (Dysecdysis)', sp: ['snake'], complaint: 'Shed came off in patches; eye caps still on.',
      find: { exam: 'Retained skin and eye caps; enclosure humidity too low.' }, tx: 'Humidity box + warm soak, correct enclosure humidity' },
    { id: 'snake_ri', name: 'Respiratory Infection (Reptile)', sp: ['snake'], complaint: 'Wheezing, mouth open, bubbles at the nostrils.',
      find: { exam: 'Open-mouth breathing, mucus.', listen: 'Wheezes and clicks.', xray: 'Lung changes.' }, tx: 'Antibiotics + raise enclosure temperature' },
    { id: 'mange', name: 'Mange (Mites)', sp: ['raccoon', 'squirrel', 'opossum', 'dog', 'hamster'], complaint: 'Crusty bald patches, intense itching.',
      find: { exam: 'Thickened crusty skin, hair loss on face and legs.', micro: 'Mites on skin scraping.' }, tx: 'Antiparasitic (ivermectin-class) treatment' },
    { id: 'worms', name: 'Intestinal Worms', sp: ['cat', 'dog', 'raccoon', 'opossum', 'deer', 'weasel'], complaint: 'Pot-bellied, scooting, poor coat.',
      find: { exam: 'Pot belly, dull coat.', micro: 'Roundworm eggs on fecal float.' }, tx: 'Dewormer appropriate to species' },
    { id: 'obesity', name: 'Obesity', sp: ['cat', 'dog', 'hamster', 'rat', 'bird'], complaint: 'Getting slower and can’t groom its back.',
      find: { exam: 'Ribs can’t be felt; body condition 8/9.', blood: 'Mildly high cholesterol.' }, tx: 'Weight-loss plan: measured food + exercise' },
    { id: 'cwd', name: '?????', sp: ['deer'], complaint: 'The owner left before you came in. The chart is blank. It is staring at you.', creepy: true,
      find: { exam: 'Its heart isn’t beating. It is still breathing.', temp: '14 °C. Room temperature. Like something that has been dead a while.', listen: 'Under the stethoscope you hear… whispering.', xray: 'The x-ray shows a human hand inside the ribcage.' }, tx: 'Do not treat. Open the back door and let it leave.' }
  ];
  const TESTS = [
    ['exam', 'Physical Exam', '🩺'], ['temp', 'Thermometer', '🌡️'], ['listen', 'Stethoscope', '👂'],
    ['blood', 'Bloodwork', '🧪'], ['xray', 'X-Ray', '☢️'], ['micro', 'Microscope / Cytology', '🔬'], ['scope', 'Otoscope / Oral Exam', '🔦']
  ];
  const NORMAL = {
    exam: 'Bright, alert, responsive. Nothing remarkable.', temp: 'Normal temperature for the species.', listen: 'Normal heart and lung sounds.',
    blood: 'Bloodwork within normal limits.', xray: 'No significant findings on x-ray.', micro: 'Nothing significant under the microscope.', scope: 'Ears and mouth look healthy.'
  };
  NK.VetCases = { CONDITIONS: C, TESTS, NORMAL };
})(window.NK);
