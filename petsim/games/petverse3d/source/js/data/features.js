/* PetVerse 3D v2 — traits, tricks, trust levels, achievements, daily quests, seasons, weather */
PS.data.TRAITS = [
  { id: 'playful', name: 'Playful', icon: '🎈', desc: 'Loves games — fun drains faster, but play gives more.', decay: { fun: 1.3 }, playMul: 1.3 },
  { id: 'lazy', name: 'Couch Potato', icon: '🛋️', desc: 'Low energy use, less interested in games.', decay: { energy: .75, fun: .85 }, playMul: .85 },
  { id: 'foodie', name: 'Foodie', icon: '🍽️', desc: 'Always hungry — meals give extra happiness.', decay: { hunger: 1.3 }, foodFun: 10 },
  { id: 'social', name: 'Social Butterfly', icon: '🦋', desc: 'Needs lots of attention; pets mean a lot.', decay: { social: 1.4 }, petMul: 1.4 },
  { id: 'independent', name: 'Independent', icon: '🧭', desc: 'Happy on their own.', decay: { social: .6 } },
  { id: 'neat', name: 'Neat Freak', icon: '✨', desc: 'Stays clean longer.', decay: { hygiene: .7 } },
  { id: 'messy', name: 'Messy', icon: '🟤', desc: 'Gets dirty fast and makes more messes.', decay: { hygiene: 1.4 }, messMul: 2 },
  { id: 'hardy', name: 'Hardy', icon: '💪', desc: 'Rarely gets sick.', sickMul: .45 },
  { id: 'curious', name: 'Curious', icon: '🔍', desc: 'Explores constantly; learns tricks faster.', decay: { fun: 1.15 }, trainMul: 1.4 },
  { id: 'gentle', name: 'Gentle Soul', icon: '🌸', desc: 'Bonds faster with you.', bondMul: 1.5 }
];
PS.data.TRUST = [[0, 'Wary', '😶'], [15, 'Acquaintance', '🙂'], [35, 'Friend', '😊'], [55, 'Buddy', '🤗'], [75, 'Best Friend', '💖'], [92, 'Soulmate', '💞']];
PS.data.TRICKS = {
  dog: ['Sit', 'Paw', 'Spin', 'Roll Over', 'Play Dead'], fox: ['Sit', 'Spin', 'Jump'], cat: ['High-five', 'Spin', 'Come', 'Jump'],
  ape: ['Wave', 'Clap', 'Somersault', 'Sign "hello"'], monkey: ['Wave', 'Spin', 'Jump'], bird: ['Talk', 'Wave', 'Spin'], poultry: ['Come', 'Spin'],
  rat: ['Spin', 'Stand Up', 'Come'], mouse: ['Spin', 'Come'], hamster: ['Stand Up'], rabbit: ['Spin', 'Jump', 'Come'], guineapig: ['Come', 'Stand Up'],
  horse: ['Bow', 'Spanish Walk', 'Smile'], pig: ['Sit', 'Spin', 'Jump'], goat: ['Jump', 'Spin'], sheep: ['Come'], camelid: ['Come'],
  raccoon: ['Wave', 'Spin'], weasel: ['Spin', 'Jump'], squirrel: ['Jump', 'Stand Up'], chinchilla: ['Jump'], deer: ['Come'], possum: ['Play Dead'], fish: ['Follow finger'],
  snake: [], tortoise: ['Come'], lizard: [], hedgehog: ['Come']
};
PS.data.ACHIEVEMENTS = [
  ['first_pet', '🐾', 'First Friend', 'Adopt your first pet', s => s.adopted >= 1],
  ['ten_pets', '🏡', 'Full House', 'Have 10 pets at once', s => s.petCount >= 10],
  ['zoo', '🦁', 'Menagerie', 'Own 8 different species at once', s => s.speciesCount >= 8],
  ['fed50', '🍖', 'Chef de Kibble', 'Feed pets 50 times', s => s.fed >= 50],
  ['fed250', '🍽️', 'Feeding Machine', 'Feed pets 250 times', s => s.fed >= 250],
  ['play50', '🎾', 'Playmate', 'Play 50 times', s => s.played >= 50],
  ['pet100', '🤚', 'Cuddle Expert', 'Pet animals 100 times', s => s.petted >= 100],
  ['clean50', '🧼', 'Spotless', 'Clean 50 times', s => s.cleaned >= 50],
  ['cook1', '🍳', 'Home Cook', 'Cook your first recipe', s => s.cooked >= 1],
  ['cook20', '👨‍🍳', 'Pet Chef', 'Cook 20 recipes', s => s.cooked >= 20],
  ['trick1', '🎓', 'Good Student', 'Teach a trick', s => s.tricks >= 1],
  ['trick10', '🎪', 'Circus Master', 'Teach 10 tricks', s => s.tricks >= 10],
  ['bond100', '💞', 'Soulmates', 'Reach 92+ bond with a pet', s => s.maxBond >= 92],
  ['vet1', '🏥', 'Check-up', 'Take a pet to the vet', s => s.vets >= 1],
  ['cases10', '🩺', 'Junior Vet', 'Solve 10 clinic cases correctly', s => s.vetCorrect >= 10],
  ['cases50', '👩‍⚕️', 'Chief of Medicine', 'Solve 50 clinic cases correctly', s => s.vetCorrect >= 50],
  ['story1', '📖', 'Storyteller', 'Complete any story', s => s.storiesDone >= 1],
  ['story5', '📚', 'Saga Master', 'Complete 5 different stories', s => s.storiesDone >= 5],
  ['rich', '💰', 'Pet Tycoon', 'Hold 5,000 coins', s => s.coins >= 5000],
  ['quests10', '📋', 'Dutiful', 'Finish 10 daily quests', s => s.quests >= 10],
  ['day30', '📅', 'One Month', 'Reach day 30', s => s.day >= 30],
  ['primate', '🐒', 'Primate Pal', 'Adopt a monkey or ape', s => s.hasPrimate],
  ['horse', '🐎', 'Equestrian', 'Adopt a horse', s => s.hasHorse],
  ['clean_yard', '💩', 'Pooper Scooper', 'Clean up 25 messes', s => s.messes >= 25],
  ['birthday', '🎂', 'Many Happy Returns', 'Celebrate a pet birthday', s => s.birthdays >= 1],
  ['photo', '📷', 'Shutterbug', 'Take a photo in photo mode', s => s.photos >= 1],
  ['rain', '🌧️', 'Singing in the Rain', 'Play with a pet in the rain', s => s.rainPlay >= 1],
  ['walk', '🚶', 'Walkies!', 'Take pets on 10 walks', s => s.walks >= 10]
];
PS.data.QUEST_TEMPLATES = [
  ['feed', 'Feed pets {n} times', [4, 8]], ['play', 'Play with pets {n} times', [3, 6]], ['pet', 'Pet animals {n} times', [4, 10]],
  ['clean', 'Clean or groom {n} times', [2, 5]], ['drink', 'Give water {n} times', [3, 6]], ['cook', 'Cook {n} recipe(s)', [1, 2]],
  ['train', 'Train tricks {n} times', [2, 4]], ['treat', 'Give {n} treats', [2, 4]], ['walk', 'Go on {n} walk(s)', [1, 3]], ['mess', 'Clean up {n} messes', [2, 4]]
];
PS.data.SEASONS = [
  { name: 'Spring', icon: '🌸', grass: '#ffffff', weather: { sunny: 4, cloudy: 3, rain: 3, fog: 1 }, temp: 16 },
  { name: 'Summer', icon: '☀️', grass: '#f2f0c8', weather: { sunny: 7, cloudy: 2, rain: 1 }, temp: 29 },
  { name: 'Autumn', icon: '🍂', grass: '#e8c890', weather: { sunny: 3, cloudy: 4, rain: 3, fog: 2 }, temp: 12 },
  { name: 'Winter', icon: '❄️', grass: '#c8d0d8', weather: { sunny: 2, cloudy: 4, snow: 4, fog: 1 }, temp: -2 }
];
PS.data.WEATHER = { sunny: { icon: '☀️', name: 'Sunny' }, cloudy: { icon: '☁️', name: 'Cloudy' }, rain: { icon: '🌧️', name: 'Rain' }, snow: { icon: '🌨️', name: 'Snow' }, fog: { icon: '🌫️', name: 'Fog' } };
PS.data.CHANGELOG_V2 = 'v2.0';
