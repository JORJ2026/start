/* Hollow Paws — veterinary conditions, tests and treatments */
(function (HP) {
  HP.TESTS = {
    exam: { name: 'Physical Exam', icon: '🖐️', cost: 0, time: 6, normal: 'Alert, eyes glowing normally. Body condition fair.' },
    temp: { name: 'Thermometer', icon: '🌡️', cost: 5, time: 4, normal: 'Temperature normal for the species.' },
    steth: { name: 'Stethoscope', icon: '🩺', cost: 0, time: 5, normal: 'Heart and lungs sound clear. (Mostly.)' },
    blood: { name: 'Bloodwork', icon: '🩸', cost: 30, time: 12, normal: 'All values within range.' },
    xray: { name: 'X-Ray', icon: '☢️', cost: 45, time: 10, normal: 'No fractures, masses or blockages.' },
    scrape: { name: 'Skin Scrape', icon: '🔬', cost: 15, time: 8, normal: 'Negative — no mites, fungus or rot.' },
    otoscope: { name: 'Otoscope', icon: '👂', cost: 5, time: 4, normal: 'Ear canals clean.' },
    oral: { name: 'Oral Exam', icon: '🦷', cost: 5, time: 5, normal: 'Teeth and fangs intact. Gums healthy.' },
    fecal: { name: 'Fecal Float', icon: '🧫', cost: 12, time: 8, normal: 'No parasite eggs found.' },
    emf: { name: 'EMF Spirit Scan', icon: '📡', cost: 20, time: 6, normal: 'Background paranormal readings only.' }
  };
  HP.TREATMENTS = {
    rest: { name: 'Healthy — send home', cost: 0 }, antiparasitic: { name: 'Antiparasitic', cost: 25 }, antibiotics: { name: 'Antibiotics', cost: 35 },
    fluids: { name: 'IV Fluids', cost: 30 }, splint: { name: 'Splint & Cage Rest', cost: 60 }, dental: { name: 'Dental Extraction', cost: 70 },
    sutures: { name: 'Clean & Suture', cost: 45 }, nebulizer: { name: 'Nebulizer Therapy', cost: 40 }, eardrops: { name: 'Medicated Ear Drops', cost: 20 },
    antiseptic: { name: 'Antiseptic Soak', cost: 25 }, fast: { name: 'Fast + Pea Diet', cost: 10 }, soak: { name: 'Humidity Soak', cost: 15 },
    footcare: { name: 'Foot Soak & Bandage', cost: 25 }, trim: { name: 'Tooth Trim', cost: 30 }, exorcism: { name: 'Salt Circle Exorcism', cost: 66 },
    charcoal: { name: 'Activated Charcoal', cost: 30 }, dewormer: { name: 'Dewormer', cost: 20 }
  };
  // for: species tags/ids an illness can affect ('all' = any)
  HP.CONDITIONS = [
    { id: 'mites', name: 'Grave Mites', for: ['fur'], sev: 1, treat: 'antiparasitic', sym: 'Scratching constantly and losing fur in patches.',
      res: { exam: 'Crusty, flaking skin. Tiny specks crawl in the fur.', scrape: 'POSITIVE: mites seen under the microscope.' } },
    { id: 'moonrot', name: 'Moonrot Fever', for: ['mammal', 'bird', 'reptile', 'fish'], sev: 2, treat: 'antibiotics', sym: 'Lethargic and burning hot. Won’t eat.',
      res: { exam: 'Dull eyes — the glow is faint. Lymph nodes swollen.', temp: 'HIGH fever.', blood: 'White cells very high: bacterial infection.' } },
    { id: 'colic', name: 'Shadow Colic', for: ['mammal', 'bird'], sev: 2, treat: 'fluids', sym: 'Bloated belly. Hasn’t pooped in two days.',
      res: { exam: 'Painful, swollen abdomen.', xray: 'Gas-filled intestines; no foreign object.', steth: 'Gut sounds very quiet.' } },
    { id: 'fracture', name: 'Bone Splinter', for: ['mammal', 'bird'], sev: 2, treat: 'splint', sym: 'Limping and yelping. Fell off the crypt roof.',
      res: { exam: 'Pain on handling one limb.', xray: 'FRACTURE visible in a leg bone.' } },
    { id: 'tooth', name: 'Hollow Tooth', for: ['cat', 'dog', 'wolf', 'hyena', 'raccoon', 'weasel', 'possum', 'bat'], sev: 1, treat: 'dental', sym: 'Drooling, pawing at the face, smells like a tomb.',
      res: { oral: 'Abscessed fang with pus around the root.', exam: 'Swelling under one eye.' } },
    { id: 'dehydration', name: 'Veil Thirst', for: ['all'], sev: 1, treat: 'fluids', sym: 'Weak. Sunken eyes. Barely drinking.',
      res: { exam: 'Skin tent stays up; gums tacky and dry.', blood: 'Blood concentrated: dehydration.' } },
    { id: 'laceration', name: 'Hex Gash', for: ['mammal', 'bird', 'reptile'], sev: 1, treat: 'sutures', sym: 'Came home bleeding after a fight with something.',
      res: { exam: 'Deep wound with jagged edges.' } },
    { id: 'uri', name: 'Wraith Lung', for: ['mammal', 'bird', 'reptile'], sev: 2, treat: 'nebulizer', sym: 'Sneezing, wheezing, and breathing with its mouth open.',
      res: { steth: 'CRACKLES and wheezes in the lungs.', temp: 'Mildly raised.', xray: 'Hazy lung fields.' } },
    { id: 'ear', name: 'Whispering Ear', for: ['cat', 'dog', 'wolf', 'hyena', 'raccoon', 'rat', 'mouse', 'chinchilla', 'deer'], sev: 1, treat: 'eardrops', sym: 'Shaking its head and tilting it as if listening to voices.',
      res: { otoscope: 'Red, inflamed canal full of dark debris.' } },
    { id: 'scalerot', name: 'Scale Rot', for: ['fish', 'reptile'], sev: 2, treat: 'antiseptic', sym: 'Scales look discoloured and soft.',
      res: { exam: 'Red-brown lesions under the scales.', scrape: 'Bacteria and fungus present.' } },
    { id: 'swimbladder', name: 'Sinking Curse', for: ['fish'], sev: 1, treat: 'fast', sym: 'Swims upside-down and keeps sinking.',
      res: { exam: 'Bloated, cannot hold buoyancy.', xray: 'Swim bladder compressed by a full gut.' } },
    { id: 'stuckshed', name: 'Clinging Skin', for: ['reptile', 'arachnid'], sev: 2, treat: 'soak', sym: 'Old skin stuck to its body like a shroud.',
      res: { exam: 'Retained shed / exoskeleton around limbs and eyes.' } },
    { id: 'bumblefoot', name: 'Bumblefoot', for: ['bird', 'rat', 'mouse', 'hamster', 'chinchilla'], sev: 1, treat: 'footcare', sym: 'Swollen feet, won’t perch or climb.',
      res: { exam: 'Red, swollen pads on the feet.' } },
    { id: 'overgrown', name: 'Overgrown Fangs', for: ['rodent'], sev: 2, treat: 'trim', sym: 'Drooling and dropping food.',
      res: { oral: 'Incisors overgrown and curling into the gums.', xray: 'Tooth roots elongated.' } },
    { id: 'possession', name: 'Possession', for: ['all'], sev: 2, treat: 'exorcism', sym: 'Eyes brighter than usual. Speaks backwards at night.',
      res: { emf: 'OFF THE CHARTS. Something else is in there.', exam: 'Physically perfect. Unsettlingly perfect.', temp: 'Ice cold.' } },
    { id: 'poison', name: 'Nightshade Poisoning', for: ['mammal', 'bird'], sev: 2, treat: 'charcoal', sym: 'Vomiting and trembling after eating something in the garden.',
      res: { exam: 'Dilated pupils, trembling.', blood: 'Liver enzymes elevated: toxin exposure.' } },
    { id: 'worms', name: 'Crypt Worms', for: ['mammal', 'bird', 'reptile', 'fish'], sev: 1, treat: 'dewormer', sym: 'Eating plenty but getting thinner.',
      res: { fecal: 'POSITIVE: worm eggs present.', exam: 'Ribs showing. Coat dull.' } },
    { id: 'wingtear', name: 'Membrane Tear', for: ['bat'], sev: 2, treat: 'sutures', sym: 'Can’t fly. Holds one wing strangely.',
      res: { exam: 'Torn wing membrane.', xray: 'Wing bones intact.' } },
    { id: 'molt', name: 'Bad Molt', for: ['arachnid'], sev: 2, treat: 'soak', sym: 'On its back for days, struggling.',
      res: { exam: 'Stuck mid-molt; new exoskeleton drying out.' } }
  ];
  HP.conditionsFor = function (sp) {
    const S = HP.SPECIES[sp];
    const tags = S.tags.concat([sp]);
    return HP.CONDITIONS.filter((c) => c.for.includes('all') || c.for.some((t) => tags.includes(t)));
  };
  HP.OWNERS = ['A tall figure in a black veil', 'Mrs. Ravenscroft from the crypt next door', 'A child who will not blink', 'The gravedigger, muddy to the knees',
    'A man who smells of formaldehyde', 'Twin sisters who speak in unison', 'A priest, sweating', 'Someone who left before you saw their face',
    'The lighthouse keeper', 'A very old woman with a very young voice', 'The undertaker’s apprentice', 'A soaked stranger from the lake'];
})(window.HP);
