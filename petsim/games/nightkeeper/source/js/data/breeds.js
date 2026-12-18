// Night Keeper — species & breed catalogue
(function (NK) {
  'use strict';

  // ---------- CATS ----------  name:coat:pattern:base:sec:size:difficulty:flags
  const CAT_SPECS = `Abyssinian:short:ticked:ruddy:brown:m:2:ears
American Bobtail:short:tabby:brown:black:l:2:bob
American Curl:long:tabby:silver:black:m:2:curl
American Shorthair:short:tabby:silver:black:m:1:
American Wirehair:rex:solid:white:white:m:2:
Aphrodite Giant:long:bicolor:black:white:l:2:
Arabian Mau:short:solid:black:black:m:1:ears
Asian:short:solid:chocolate:chocolate:m:2:
Asian Semi-longhair:long:solid:lilac:lilac:m:2:
Australian Mist:short:spotted:brown:sepia:m:1:
Balinese:long:point:cream:seal:m:3:ears
Bambino:hairless:solid:pink:pink:s:4:short,ears
Bengal:short:spotted:golden:brown:m:4:rosette
Birman:long:point:cream:seal:m:2:mittens
Bombay:short:solid:black:black:m:2:
Brazilian Shorthair:short:tabby:gray:black:m:1:
British Longhair:long:solid:blue:blue:l:2:round
British Shorthair:short:solid:blue:blue:l:1:round
Burmese:short:solid:sable:sable:m:2:round
Burmilla:short:ticked:silver:black:m:2:
California Spangled:short:spotted:silver:black:m:3:
Chantilly-Tiffany:long:solid:chocolate:chocolate:m:2:
Chartreux:short:solid:blue:blue:l:1:round
Chausie:short:ticked:brown:black:l:5:ears
Colorpoint Shorthair:short:point:cream:red:m:3:ears
Cornish Rex:rex:solid:cream:cream:s:3:ears
Cymric:long:tabby:brown:black:m:3:manx
Cyprus:short:tabby:brown:black:m:1:
Devon Rex:rex:solid:gray:gray:s:3:ears
Donskoy:hairless:solid:pink:gray:m:4:ears
Dragon Li:short:tabby:brown:black:m:2:
Egyptian Mau:short:spotted:silver:black:m:3:
European Shorthair:short:tabby:gray:black:m:1:
Exotic Shorthair:short:solid:cream:cream:m:3:flat,round
Foldex:short:bicolor:orange:white:m:3:fold
German Rex:rex:solid:black:black:m:2:
Havana Brown:short:solid:chocolate:chocolate:m:2:
Highlander:short:spotted:tan:brown:l:3:curl,bob,tufts
Himalayan:long:point:cream:seal:m:4:flat
Japanese Bobtail:short:calico:white:orange:m:2:bob
Javanese:long:point:white:chocolate:m:3:ears
Khao Manee:short:solid:white:white:m:2:oddeye
Korat:short:solid:blue:silver:m:2:
Korean Bobtail:short:bicolor:gray:white:m:2:bob
Kurilian Bobtail:long:tabby:gray:black:m:2:bob
LaPerm:rex:tabby:red:cream:m:2:
Lykoi:short:roan:gray:black:m:3:
Maine Coon:long:tabby:brown:black:xl:2:tufts
Manx:short:tabby:orange:cream:m:3:manx
Mekong Bobtail:short:point:cream:seal:m:2:bob
Minskin:hairless:point:cream:brown:s:4:short
Munchkin:short:tabby:gray:black:s:3:short
Napoleon:long:solid:cream:cream:s:3:short,round
Nebelung:long:solid:blue:silver:m:2:
Norwegian Forest Cat:long:tabby:brown:white:xl:2:tufts
Ocicat:short:spotted:tan:chocolate:m:3:
Ojos Azules:short:tortie:black:orange:m:2:blueeye
Oriental Bicolor:short:bicolor:black:white:m:3:ears
Oriental Longhair:long:solid:chocolate:chocolate:m:3:ears
Oriental Shorthair:short:solid:cinnamon:cinnamon:m:3:ears
Persian:long:solid:white:white:m:5:flat,round
Peterbald:hairless:solid:gray:pink:m:4:ears
Pixie-bob:short:spotted:tan:brown:l:2:bob,tufts
Ragamuffin:long:bicolor:cream:white:l:2:
Ragdoll:long:point:white:seal:l:2:mittens
Raas:short:solid:blue:blue:m:2:
Russian Blue:short:solid:blue:silver:m:1:
Russian White:short:solid:white:white:m:1:
Sam Sawet:short:solid:black:black:m:2:
Savannah:short:spotted:golden:black:xl:5:ears
Scottish Fold:short:solid:blue:blue:m:3:fold,round
Selkirk Rex:rex:tabby:cream:red:l:3:
Serengeti:short:spotted:golden:black:m:3:ears
Siamese:short:point:cream:seal:m:3:ears
Siberian:long:tabby:gray:black:l:2:
Singapura:short:ticked:sepia:brown:s:2:ears
Snowshoe:short:point:white:seal:m:2:mittens
Sokoke:short:marbled:tan:black:m:3:
Somali:long:ticked:red:brown:m:3:
Sphynx:hairless:solid:pink:pink:m:4:ears
Suphalak:short:solid:copper:copper:m:2:
Thai:short:point:cream:seal:m:2:
Thai Lilac:short:solid:lilac:lilac:m:2:
Tonkinese:short:point:mink:chocolate:m:2:
Toyger:short:tabby:orange:black:m:3:
Turkish Angora:long:solid:white:white:m:3:oddeye
Turkish Van:long:van:white:red:l:3:
Ukrainian Levkoy:hairless:solid:gray:gray:m:4:fold
York Chocolate:long:solid:chocolate:chocolate:m:2:
Aegean:short:bicolor:black:white:m:1:
Kinkalow:short:tabby:gray:black:s:3:short,curl
Lambkin:rex:solid:white:white:s:4:short
Mojave Spotted:short:spotted:tan:black:m:3:
Scottish Straight:short:tabby:silver:black:m:2:round
Skookum:rex:solid:cream:cream:s:4:short
Tennessee Rex:rex:tabby:red:cream:m:3:
Cheetoh:short:spotted:golden:black:l:4:rosette
Domestic Shorthair:short:tabby:orange:cream:m:1:
Domestic Longhair:long:tortie:black:orange:m:1:
European Burmese:short:solid:red:cream:m:2:round`;

  // ---------- DOGS ----------  name:size:coat:ears:snout:tail:pattern:base:sec:difficulty:flags
  const DOG_SPECS = `Labrador Retriever:l:short:floppy:med:straight:solid:golden:golden:1:
German Shepherd:l:double:erect:long:feather:saddle:tan:black:3:
Golden Retriever:l:long:floppy:med:feather:solid:golden:golden:2:
French Bulldog:s:short:bat:flat:bob:solid:fawn:fawn:3:
English Bulldog:m:short:rose:flat:bob:bicolor:fawn:white:4:short
Standard Poodle:l:curly:floppy:long:straight:solid:white:white:3:
Beagle:m:short:floppy:med:straight:tricolor:tan:white:2:
Rottweiler:l:short:floppy:med:bob:tanpoint:black:tan:3:
Dachshund:s:short:floppy:long:straight:solid:red:red:2:short
Pembroke Welsh Corgi:s:double:erect:med:bob:bicolor:red:white:2:short
Australian Shepherd:m:long:semi:med:bob:merle:blue:white:4:
Yorkshire Terrier:t:long:erect:short:straight:saddle:tan:blue:3:
Boxer:l:short:floppy:flat:bob:mask:fawn:black:2:
Cavalier King Charles Spaniel:s:long:floppy:short:feather:bicolor:red:white:2:
Doberman Pinscher:l:short:erect:long:bob:tanpoint:black:tan:3:
Great Dane:g:short:floppy:long:straight:harlequin:white:black:3:
Miniature Schnauzer:s:wire:floppy:med:bob:solid:silver:gray:2:beard
Siberian Husky:l:double:erect:med:curl:bicolor:gray:white:4:blueeye
Bernese Mountain Dog:g:long:floppy:med:feather:tricolor:black:white:3:
Shih Tzu:t:long:floppy:flat:curl:bicolor:golden:white:3:
Pomeranian:t:double:erect:short:curl:solid:orange:orange:3:
Boston Terrier:s:short:bat:flat:bob:bicolor:black:white:2:
Havanese:t:long:floppy:short:curl:solid:cream:cream:2:
Shetland Sheepdog:s:long:semi:long:feather:bicolor:golden:white:3:
Brittany:m:short:floppy:med:bob:bicolor:orange:white:3:
English Springer Spaniel:m:long:floppy:med:feather:bicolor:chocolate:white:2:
Cocker Spaniel:m:long:floppy:med:straight:solid:golden:golden:3:
Border Collie:m:long:semi:med:feather:bicolor:black:white:4:
English Mastiff:g:short:floppy:flat:straight:mask:fawn:black:3:
Chihuahua:t:short:erect:short:curl:solid:fawn:fawn:2:
Pug:s:short:floppy:flat:curl:mask:fawn:black:3:
Basset Hound:m:short:longfloppy:long:straight:tricolor:tan:white:3:short
Belgian Malinois:l:short:erect:long:straight:mask:fawn:black:5:
Shiba Inu:s:double:erect:med:curl:bicolor:red:cream:4:
Weimaraner:l:short:floppy:long:bob:solid:silver:silver:4:
Rough Collie:l:long:semi:long:feather:bicolor:golden:white:3:
Newfoundland:g:long:floppy:med:feather:solid:black:black:3:
Rhodesian Ridgeback:l:short:floppy:long:straight:solid:red:red:3:
West Highland White Terrier:s:wire:erect:short:straight:solid:white:white:2:
Bichon Frise:t:curly:floppy:short:curl:solid:white:white:3:
Akita:l:double:erect:med:curl:bicolor:red:white:4:
Saint Bernard:g:long:floppy:med:feather:bicolor:red:white:3:
Bloodhound:l:short:longfloppy:long:straight:saddle:red:black:4:
Vizsla:l:short:floppy:long:straight:solid:red:red:4:
Bullmastiff:g:short:floppy:flat:straight:mask:fawn:black:3:
Alaskan Malamute:g:double:erect:med:curl:bicolor:gray:white:4:
Cane Corso:g:short:floppy:med:bob:solid:black:black:4:
Whippet:m:short:rose:long:straight:solid:fawn:white:2:
Chinese Shar-Pei:m:short:small:flat:curl:solid:fawn:fawn:4:
Maltese:t:long:floppy:short:curl:solid:white:white:3:
Papillon:t:long:butterfly:short:feather:bicolor:red:white:2:
Samoyed:l:double:erect:med:curl:solid:white:white:3:
Great Pyrenees:g:long:floppy:med:feather:solid:white:white:3:
Dalmatian:l:short:floppy:long:straight:spotted:white:black:3:
Jack Russell Terrier:s:short:semi:med:bob:bicolor:tan:white:3:
Greyhound:l:short:rose:long:straight:solid:gray:gray:2:
Italian Greyhound:s:short:rose:long:straight:solid:gray:gray:3:
Basenji:s:short:erect:med:curl:bicolor:red:white:4:
Bull Terrier:m:short:erect:long:straight:solid:white:white:3:
Airedale Terrier:l:wire:semi:long:straight:saddle:tan:black:3:beard
Chow Chow:m:double:small:flat:curl:solid:red:red:4:
Soft Coated Wheaten Terrier:m:long:floppy:med:straight:solid:wheat:wheat:3:
Irish Setter:l:long:floppy:long:feather:solid:red:red:3:
Scottish Terrier:s:wire:erect:long:straight:solid:black:black:3:short,beard
Leonberger:g:long:floppy:med:feather:mask:golden:black:3:
Old English Sheepdog:l:long:floppy:med:bob:bicolor:gray:white:4:
Portuguese Water Dog:m:curly:floppy:med:straight:solid:black:white:3:
Lhasa Apso:s:long:floppy:short:curl:solid:golden:golden:3:
Cairn Terrier:s:wire:erect:short:straight:solid:wheat:wheat:2:
Australian Cattle Dog:m:short:erect:med:straight:roan:blue:tan:4:
English Pointer:l:short:floppy:long:straight:spotted:white:chocolate:3:
German Shorthaired Pointer:l:short:floppy:long:bob:roan:chocolate:white:4:
Miniature Pinscher:t:short:erect:med:bob:tanpoint:black:tan:3:
Norwegian Elkhound:m:double:erect:med:curl:saddle:gray:black:3:
Afghan Hound:l:long:floppy:long:curl:solid:cream:cream:5:
Borzoi:l:long:rose:long:feather:bicolor:golden:white:4:
Saluki:l:short:floppy:long:feather:solid:cream:cream:4:
Irish Wolfhound:g:wire:rose:long:straight:solid:gray:gray:3:
Scottish Deerhound:g:wire:rose:long:straight:solid:gray:gray:3:
Dogue de Bordeaux:g:short:floppy:flat:straight:solid:red:red:4:
Neapolitan Mastiff:g:short:floppy:flat:straight:solid:blue:blue:4:
Tibetan Mastiff:g:double:floppy:med:curl:tanpoint:black:tan:5:
Anatolian Shepherd:g:short:floppy:med:curl:mask:fawn:black:4:
Belgian Tervuren:l:long:erect:long:feather:mask:red:black:4:
Keeshond:m:double:erect:short:curl:saddle:silver:black:3:
Schipperke:s:double:erect:med:bob:solid:black:black:3:
Xoloitzcuintli:m:hairless:erect:long:straight:solid:charcoal:gray:3:
Chinese Crested:t:hairless:erect:med:feather:bicolor:pink:white:3:
Peruvian Inca Orchid:m:hairless:erect:long:straight:solid:chocolate:pink:3:
American Staffordshire Terrier:m:short:semi:med:straight:bicolor:blue:white:3:
Staffordshire Bull Terrier:m:short:rose:med:straight:brindle:brindle:white:3:
Bedlington Terrier:s:curly:floppy:long:straight:solid:blue:blue:3:
Dandie Dinmont Terrier:s:long:floppy:med:straight:solid:silver:gray:3:short
Skye Terrier:s:long:erect:med:feather:solid:gray:gray:3:short
Coton de Tulear:t:long:floppy:short:curl:solid:white:white:2:
Pekingese:t:long:floppy:flat:curl:solid:golden:golden:3:short
Japanese Chin:t:long:floppy:flat:curl:bicolor:black:white:3:
Affenpinscher:t:wire:erect:flat:straight:solid:black:black:3:beard
Brussels Griffon:t:wire:semi:flat:bob:solid:red:red:3:beard
Catahoula Leopard Dog:l:short:floppy:long:straight:merle:blue:gray:4:oddeye`;

  const CAT_EYES = ['#7fae3a', '#c9a227', '#d98c1c', '#9ab34a', '#b8861b'];
  const cats = CAT_SPECS.split('\n').map((line, i) => {
    const [name, coat, pattern, base, sec, size, diff, flags] = line.split(':');
    const f = (flags || '').split(',').filter(Boolean);
    let eye = CAT_EYES[i % CAT_EYES.length];
    if (pattern === 'point' || f.includes('blueeye')) eye = '#4d8fd6';
    if (/Russian|Korat|Nebelung|Havana|Egyptian/.test(name)) eye = '#5fa23a';
    if (/Bombay|Burmese|British|Chartreux|Sam Sawet|Suphalak/.test(name)) eye = '#d49a22';
    return {
      id: 'cat_' + name.toLowerCase().replace(/[^a-z0-9]+/g, '_'), species: 'cat', name, coat, pattern, base, sec,
      size: { s: 0.85, m: 1, l: 1.12, xl: 1.3 }[size] || 1, difficulty: +diff, flags: f, eye
    };
  });

  const dogs = DOG_SPECS.split('\n').map((line) => {
    const [name, size, coat, ears, snout, tail, pattern, base, sec, diff, flags] = line.split(':');
    const f = (flags || '').split(',').filter(Boolean);
    let eye = '#5a3a1e';
    if (f.includes('blueeye')) eye = '#6aa6e0';
    if (pattern === 'merle') eye = '#7ab0d8';
    if (name === 'Weimaraner' || name === 'Vizsla') eye = '#b38a3a';
    return {
      id: 'dog_' + name.toLowerCase().replace(/[^a-z0-9]+/g, '_'), species: 'dog', name, coat, ears, snout, tail, pattern, base, sec,
      size: { t: 0.38, s: 0.58, m: 0.82, l: 1.0, g: 1.25 }[size] || 1, sizeClass: size, difficulty: +diff, flags: f, eye
    };
  });

  // ---------- OTHER SPECIES ----------
  // v(name, coat, pattern, base, sec, difficulty, extra)
  function v(species, name, coat, pattern, base, sec, difficulty, extra) {
    return Object.assign({
      id: species + '_' + name.toLowerCase().replace(/[^a-z0-9]+/g, '_'), species, name, coat, pattern, base, sec,
      size: 1, difficulty, flags: [], eye: '#1a1410'
    }, extra || {});
  }
  const others = [
    v('raccoon', 'Common Raccoon', 'long', 'raccoon', 'gray', 'black', 4),
    v('raccoon', 'Blonde Raccoon', 'long', 'raccoon', 'cream', 'tan', 5),
    v('raccoon', 'Albino Raccoon', 'long', 'solid', 'albino', 'white', 5, { eye: '#d0525a' }),
    v('raccoon', 'Cinnamon Raccoon', 'long', 'raccoon', 'cinnamon', 'chocolate', 4),

    v('weasel', 'Domestic Ferret', 'short', 'mask', 'cream', 'sable', 3, { size: 1.15 }),
    v('weasel', 'Albino Ferret', 'short', 'solid', 'albino', 'cream', 3, { size: 1.15, eye: '#c9545e' }),
    v('weasel', 'Long-tailed Weasel', 'short', 'belly', 'brown', 'cream', 4),
    v('weasel', 'Least Weasel', 'short', 'belly', 'cinnamon', 'white', 4, { size: 0.7 }),
    v('weasel', 'Stoat (Winter Ermine)', 'short', 'solid', 'white', 'black', 5, { tailTip: 'black' }),

    v('opossum', 'Virginia Opossum', 'long', 'opossum', 'gray', 'white', 4),
    v('opossum', 'Short-tailed Opossum', 'short', 'belly', 'gray', 'tan', 3, { size: 0.45 }),
    v('opossum', 'Leucistic Opossum', 'long', 'solid', 'white', 'cream', 5, { eye: '#2a1a14' }),

    v('deer', 'White-tailed Fawn', 'short', 'fawn', 'tan', 'white', 5, { size: 0.75 }),
    v('deer', 'Reeves’s Muntjac', 'short', 'belly', 'rust', 'cream', 4, { size: 0.6, antlers: 'small' }),
    v('deer', 'Fallow Deer', 'short', 'fawn', 'ruddy', 'white', 5, { antlers: 'palmate' }),
    v('deer', 'Reindeer', 'long', 'belly', 'gray', 'white', 5, { size: 1.1, antlers: 'big' }),
    v('deer', 'Key Deer', 'short', 'belly', 'fawn', 'white', 4, { size: 0.65 }),

    v('bird', 'Budgerigar', 'feather', 'budgie', 'lime', 'yellow', 1, { beak: 'hook', bsize: 0.6, wing: 'black', head: 'yellow', beakCol: '#e0c08a' }),
    v('bird', 'Cockatiel', 'feather', 'bird', 'gray', 'white', 2, { beak: 'hook', bsize: 0.8, wing: 'gray', head: 'yellow', crest: true, cheek: '#e07030', beakCol: '#bdb0a0' }),
    v('bird', 'African Grey Parrot', 'feather', 'bird', 'gray', 'silver', 5, { beak: 'hook', bsize: 1.2, wing: 'charcoal', head: 'silver', tailCol: 'scarlet', beakCol: '#202020', eye: '#e8e2c8' }),
    v('bird', 'Blue-and-Gold Macaw', 'feather', 'bird', 'cobalt', 'gold', 5, { beak: 'hook', bsize: 1.8, wing: 'cobalt', head: 'lime', belly: 'gold', beakCol: '#202020', longTail: true }),
    v('bird', 'Canary', 'feather', 'bird', 'yellow', 'yellow', 1, { beak: 'finch', bsize: 0.55, wing: 'gold', head: 'yellow', beakCol: '#e8c8a0' }),
    v('bird', 'Common Raven', 'feather', 'bird', 'black', 'charcoal', 4, { beak: 'straight', bsize: 1.5, wing: 'black', head: 'black', beakCol: '#151515' }),
    v('bird', 'Barn Owl', 'feather', 'owl', 'golden', 'white', 5, { beak: 'hook', bsize: 1.4, wing: 'golden', head: 'white', owl: true, beakCol: '#d8c8b0' }),
    v('bird', 'Peach-faced Lovebird', 'feather', 'bird', 'green', 'coral', 2, { beak: 'hook', bsize: 0.65, wing: 'green', head: 'coral', rump: 'sky', beakCol: '#f0d8b0' }),

    v('squirrel', 'Eastern Gray Squirrel', 'short', 'belly', 'gray', 'white', 4),
    v('squirrel', 'Red Squirrel', 'short', 'belly', 'red', 'cream', 4, { tufts: true }),
    v('squirrel', 'Black Squirrel', 'short', 'solid', 'black', 'charcoal', 4),
    v('squirrel', 'Southern Flying Squirrel', 'short', 'belly', 'fawn', 'white', 3, { size: 0.6, eye: '#0a0806' }),

    v('mouse', 'White Fancy Mouse', 'short', 'solid', 'white', 'white', 1, { eye: '#c23a4a' }),
    v('mouse', 'Agouti Mouse', 'short', 'belly', 'brown', 'cream', 1),
    v('mouse', 'Black Fancy Mouse', 'short', 'solid', 'black', 'black', 1),
    v('mouse', 'Pied Mouse', 'short', 'pied', 'white', 'chocolate', 1),

    v('rat', 'Hooded Fancy Rat', 'short', 'hooded', 'white', 'black', 2),
    v('rat', 'Dumbo Rat', 'short', 'belly', 'fawn', 'white', 2, { dumbo: true }),
    v('rat', 'Hairless Rat', 'hairless', 'solid', 'pink', 'pink', 3),
    v('rat', 'Rex Rat', 'rex', 'solid', 'beige', 'beige', 2),
    v('rat', 'Russian Blue Rat', 'short', 'solid', 'blue', 'blue', 2),

    v('fish', 'Common Goldfish', 'scale', 'solid', 'orange', 'gold', 1, { fin: 'normal' }),
    v('fish', 'Betta (Siamese Fighting Fish)', 'scale', 'solid', 'cobalt', 'scarlet', 2, { fin: 'veil' }),
    v('fish', 'Kohaku Koi', 'scale', 'koi', 'white', 'scarlet', 3, { fin: 'normal', size: 1.6 }),
    v('fish', 'Clownfish', 'scale', 'clown', 'orange', 'white', 3, { fin: 'round' }),
    v('fish', 'Freshwater Angelfish', 'scale', 'bands', 'silver', 'black', 3, { fin: 'angel' }),
    v('fish', 'Neon Tetra', 'scale', 'neon', 'sky', 'scarlet', 2, { fin: 'normal', size: 0.5 }),
    v('fish', 'Oscar', 'scale', 'blotch', 'charcoal', 'orange', 4, { fin: 'round', size: 1.5 }),
    v('fish', 'Fancy Guppy', 'scale', 'solid', 'silver', 'violet', 1, { fin: 'fan', size: 0.6 }),

    v('hamster', 'Syrian Hamster', 'short', 'belly', 'golden', 'white', 1),
    v('hamster', 'Campbell’s Dwarf Hamster', 'short', 'belly', 'gray', 'white', 2, { size: 0.75 }),
    v('hamster', 'Roborovski Hamster', 'short', 'belly', 'sepia', 'white', 2, { size: 0.6 }),
    v('hamster', 'Winter White Hamster', 'short', 'solid', 'white', 'silver', 2, { size: 0.75 }),
    v('hamster', 'Long-haired Teddy Bear Hamster', 'long', 'solid', 'cream', 'cream', 2),

    v('snake', 'Ball Python', 'scale', 'ballpython', 'brown', 'tan', 3, { len: 1.3, girth: 1.2 }),
    v('snake', 'Corn Snake', 'scale', 'saddles', 'orange', 'red', 3, { len: 1.2, girth: 0.7 }),
    v('snake', 'California King Snake', 'scale', 'bands', 'black', 'white', 3, { len: 1.1, girth: 0.75 }),
    v('snake', 'Boa Constrictor', 'scale', 'saddles', 'beige', 'brown', 4, { len: 2.2, girth: 1.6 }),
    v('snake', 'Honduran Milk Snake', 'scale', 'triband', 'red', 'black', 3, { len: 1.2, girth: 0.8 }),
    v('snake', 'Albino Burmese Python', 'scale', 'saddles', 'ivory', 'yellow', 5, { len: 3.0, girth: 2.2, eye: '#c23a3a' }),

    v('chinchilla', 'Standard Gray Chinchilla', 'long', 'belly', 'gray', 'white', 3),
    v('chinchilla', 'Beige Chinchilla', 'long', 'belly', 'beige', 'cream', 3),
    v('chinchilla', 'White Wilson Chinchilla', 'long', 'solid', 'white', 'silver', 3),
    v('chinchilla', 'Black Velvet Chinchilla', 'long', 'belly', 'charcoal', 'white', 4),
    v('chinchilla', 'Violet Chinchilla', 'long', 'belly', 'lilac', 'white', 4)
  ];

  // Species meta: care profile, diet, sound, habitat
  const SPECIES = {
    cat: { label: 'Cats', single: 'Cat', diet: ['food_cat'], sound: 'meow', habitat: 'free', decay: 1.0, shine: '#7dff9a', icon: '🐈' },
    dog: { label: 'Dogs', single: 'Dog', diet: ['food_dog'], sound: 'bark', habitat: 'free', decay: 1.1, shine: '#ffe58a', icon: '🐕' },
    raccoon: { label: 'Raccoons', single: 'Raccoon', diet: ['food_omni'], sound: 'chitter', habitat: 'free', decay: 1.3, shine: '#ffd27a', icon: '🦝' },
    weasel: { label: 'Weasels & Ferrets', single: 'Weasel', diet: ['food_ferret'], sound: 'dook', habitat: 'free', decay: 1.3, shine: '#ff9a7a', icon: '🦡' },
    opossum: { label: 'Opossums', single: 'Opossum', diet: ['food_omni'], sound: 'hiss', habitat: 'free', decay: 1.2, shine: '#ffcf8a', icon: '🐀' },
    deer: { label: 'Deer', single: 'Deer', diet: ['food_deer'], sound: 'bleat', habitat: 'free', decay: 1.4, shine: '#d6ff8a', icon: '🦌' },
    bird: { label: 'Birds', single: 'Bird', diet: ['food_bird'], sound: 'chirp', habitat: 'air', decay: 1.1, shine: '#ffffff', icon: '🐦' },
    squirrel: { label: 'Squirrels', single: 'Squirrel', diet: ['food_rodent'], sound: 'chatter', habitat: 'free', decay: 1.3, shine: '#ffe0a0', icon: '🐿️' },
    mouse: { label: 'Mice', single: 'Mouse', diet: ['food_rodent'], sound: 'squeak', habitat: 'free', decay: 0.9, shine: '#ff8a8a', icon: '🐁' },
    rat: { label: 'Rats', single: 'Rat', diet: ['food_rodent'], sound: 'squeak', habitat: 'free', decay: 0.9, shine: '#ff8a8a', icon: '🐀' },
    fish: { label: 'Fish', single: 'Fish', diet: ['food_fish'], sound: 'bubble', habitat: 'tank', decay: 0.8, shine: '#a0e8ff', icon: '🐟' },
    hamster: { label: 'Hamsters', single: 'Hamster', diet: ['food_rodent'], sound: 'squeak', habitat: 'free', decay: 0.9, shine: '#ff9a9a', icon: '🐹' },
    snake: { label: 'Snakes', single: 'Snake', diet: ['food_frozen_mice'], sound: 'hiss', habitat: 'free', decay: 0.6, shine: '#ffd04a', icon: '🐍' },
    chinchilla: { label: 'Chinchillas', single: 'Chinchilla', diet: ['food_chin'], sound: 'squeak', habitat: 'free', decay: 1.0, shine: '#ffb0b0', icon: '🐭' }
  };

  const ALL = cats.concat(dogs, others);
  const BY_ID = {};
  ALL.forEach(b => {
    BY_ID[b.id] = b;
    // adoption price scales with difficulty / rarity
    b.price = Math.round(40 + b.difficulty * 55 + (U_hash(b.id) % 60));
  });
  function U_hash(s) { let h = 0; for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0; return Math.abs(h); }

  NK.Breeds = {
    SPECIES, ALL, BY_ID, cats, dogs, others,
    forSpecies(sp) { return ALL.filter(b => b.species === sp); },
    difficultyLabel(d) { return ['', 'Very Easy', 'Easy', 'Moderate', 'Hard', 'Expert'][d] || '?'; }
  };
})(window.NK);
