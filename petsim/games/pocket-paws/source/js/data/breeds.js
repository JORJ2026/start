// 100 cat breeds + 100 dog breeds.
// Cat format:  name|size|coat|ears|face|tail|pattern|base|accent
//   size S/M/L, coat s short m medium l long h hairless c curly/rex
//   ears n normal b big s small f folded c curled; face n normal f flat w wedge; tail n normal b bob x none
// Dog format:  name|size|coat|ears|snout|tail|pattern|base|accent
//   size XS/S/M/L/XL, coat s short l long c curly w wire f fluffy h hairless
//   ears f floppy p pointy s semi b bat; snout f flat s short m medium l long; tail c curl l long s short o otter
(function () {
  const PS = window.PS;

  const CATS = `Abyssinian|M|s|b|w|n|ticked|#c47a3a|#7a4520
American Bobtail|L|m|n|n|b|tabby|#9c8a72|#4a3a2a
American Curl|M|m|c|n|n|tabby|#c9b8a0|#6b5a48
American Shorthair|M|s|n|n|n|tabby|#b8b8b8|#3d3d3d
American Wirehair|M|c|n|n|n|bicolor|#d8a868|#ffffff
Aphrodite Giant|L|m|n|n|n|solid|#e8e2d8|#b8aea0
Arabian Mau|M|s|b|w|n|tabby|#a8a8a0|#444444
Australian Mist|M|s|n|n|n|spot|#c8a070|#7a5530
Asian Semi-longhair|M|l|n|n|n|solid|#5a5a5a|#333333
Balinese|M|l|b|w|n|point|#f0e6d6|#6a4a3a
Bambino|S|h|b|w|n|solid|#e8c4b8|#d8a8a0
Bengal|L|s|s|w|n|spot|#d9a24a|#3a2a1a
Birman|L|l|n|n|n|mitted|#f2ead8|#5a4030
Bombay|M|s|n|n|n|solid|#1c1c1e|#000000
Brazilian Shorthair|M|s|n|n|n|bicolor|#888888|#ffffff
British Longhair|L|l|s|f|n|solid|#8a94a3|#6a7483
British Shorthair|L|s|s|f|n|solid|#7d8796|#5d6776
Burmese|M|s|n|n|n|solid|#6b4a30|#4a3020
Burmilla|M|m|n|n|n|ticked|#e8e0d8|#8a8078
California Spangled|M|s|n|n|n|spot|#c8b8a0|#333333
Chantilly-Tiffany|M|l|n|n|n|solid|#6a4a35|#4a3020
Chartreux|L|s|n|n|n|solid|#8c96a5|#6c7685
Chausie|L|s|b|w|n|ticked|#9a8060|#3a3020
Colorpoint Shorthair|M|s|b|w|n|point|#f5ece0|#c0502a
Cornish Rex|S|c|b|w|n|solid|#e8e0d0|#a89880
Cymric|M|l|n|n|x|tabby|#c09060|#6a4020
Cyprus|M|s|n|n|n|tabby|#a89878|#3a3020
Devon Rex|S|c|b|w|n|tortie|#4a3a30|#c07a40
Donskoy|M|h|b|w|n|solid|#d8b0a0|#b89080
Dragon Li|M|s|n|n|n|tabby|#9c8c6a|#2a2418
Egyptian Mau|M|s|b|w|n|spot|#c0c0b8|#2a2a2a
European Shorthair|M|s|n|n|n|tabby|#a09080|#3a3028
Exotic Shorthair|M|s|s|f|n|solid|#e8c090|#c09060
Foldex|M|s|f|f|n|bicolor|#9a9aa8|#ffffff
German Rex|M|c|n|n|n|solid|#3a3a3a|#222222
Havana Brown|M|s|b|w|n|solid|#6a3a24|#4a2414
Highlander|L|s|c|n|b|spot|#c8a070|#4a3020
Himalayan|M|l|s|f|n|point|#f5eee0|#5a4030
Japanese Bobtail|M|s|n|w|b|calico|#ffffff|#e08a30
Javanese|M|l|b|w|n|point|#f2e8d8|#8a6a50
Kanaani|M|s|b|w|n|spot|#c8b890|#5a4a30
Khao Manee|M|s|n|n|n|solid|#ffffff|#f0f0f0
Kinkalow|S|s|c|n|n|tabby|#b09070|#4a3020
Korat|M|s|b|n|n|solid|#8a9aa8|#6a7a88
Korean Bobtail|M|s|n|n|b|bicolor|#d09040|#ffffff
Korn Ja|M|s|n|n|n|solid|#1c1c1e|#000000
Kurilian Bobtail|L|m|n|n|b|tabby|#a89070|#3a2a18
LaPerm|M|c|n|n|n|tabby|#c8a070|#6a4a28
Lykoi|M|s|b|w|n|ticked|#4a4a4a|#c8c8c8
Maine Coon|L|l|b|n|n|tabby|#8a6a48|#3a2818
Manx|M|s|n|n|x|tabby|#a88860|#4a3020
Mekong Bobtail|M|s|n|w|b|point|#f0e8dc|#4a3a30
Minskin|S|h|b|n|n|point|#e8d0c0|#7a5a48
Munchkin|S|s|n|n|n|tabby|#d09a58|#8a5828
Nebelung|M|l|b|n|n|solid|#8a95a8|#6a7588
Napoleon (Minuet)|S|l|s|f|n|solid|#e0c8a8|#b09878
Norwegian Forest Cat|L|l|n|n|n|bicolor|#6a5a48|#ffffff
Ocicat|L|s|n|n|n|spot|#d8b888|#5a3a20
Ojos Azules|M|s|n|n|n|tortie|#3a3030|#d08040
Oregon Rex|M|c|n|n|n|solid|#b0a090|#807060
Oriental Bicolor|M|s|b|w|n|bicolor|#5a4a40|#ffffff
Oriental Longhair|M|l|b|w|n|solid|#3a2a20|#2a1a10
Oriental Shorthair|M|s|b|w|n|solid|#6a6a70|#4a4a50
Persian|M|l|s|f|n|solid|#f4f0ea|#d8d0c8
Peterbald|M|h|b|w|n|solid|#c8a898|#a88878
Pixie-bob|L|s|n|n|b|spot|#a88860|#4a3020
Ragamuffin|L|l|n|n|n|bicolor|#b8a088|#ffffff
Ragdoll|L|l|n|n|n|mitted|#f5f0e6|#6a5a6a
Raas|M|s|n|n|n|solid|#7a8494|#5a6474
Russian Blue|M|s|b|n|n|solid|#7d8ca0|#5d6c80
Russian White|M|s|b|n|n|solid|#f4f4f4|#e4e4e4
Sam Sawet|M|s|n|w|n|solid|#2a2a2a|#1a1a1a
Savannah|L|s|b|w|n|spot|#d8b868|#2a2010
Scottish Fold|M|s|f|f|n|tabby|#b0b0b8|#505060
Selkirk Rex|L|c|n|f|n|bicolor|#c8b8a8|#ffffff
Serengeti|L|s|b|w|n|spot|#c8a050|#2a2010
Serrade Petit|S|s|n|n|n|solid|#c89858|#a87838
Siamese|M|s|b|w|n|point|#f5ece0|#4a3428
Siberian|L|l|n|n|n|tabby|#9a8068|#3a2a1a
Singapura|S|s|b|n|n|ticked|#c8a878|#6a5030
Snowshoe|M|s|n|n|n|mitted|#f2ead8|#5a4a40
Sokoke|M|s|b|w|n|tabby|#9a7a50|#2a1a08
Somali|M|l|b|w|n|ticked|#c06a30|#6a3010
Sphynx|M|h|b|w|n|solid|#e8c0b0|#c8a090
Suphalak|M|s|n|n|n|solid|#8a4a2a|#6a3a1a
Thai|M|s|b|w|n|point|#f0e6d6|#4a3428
Thai Lilac|M|s|b|n|n|solid|#b0a8b0|#908890
Tonkinese|M|s|n|n|n|point|#a07850|#5a3a20
Toyger|M|s|s|n|n|tabby|#d08838|#2a1808
Turkish Angora|M|l|b|w|n|solid|#ffffff|#f0f0f0
Turkish Van|L|m|n|n|n|van|#ffffff|#c07030
Turkish Vankedisi|L|l|n|n|n|solid|#ffffff|#f4f4f4
Ukrainian Levkoy|M|h|f|w|n|solid|#c8b0a8|#a89088
York Chocolate|L|l|n|n|n|solid|#6a4028|#4a2818
Domestic Shorthair|M|s|n|n|n|tabby|#9a9488|#3a3630
Domestic Longhair|M|l|n|n|n|bicolor|#3a3a3a|#ffffff
Tuxedo Domestic|M|s|n|n|n|tux|#1e1e22|#ffffff
Calico Domestic|M|s|n|n|n|calico|#ffffff|#d88030
Orange Tabby Domestic|M|s|n|n|n|tabby|#e8943a|#b0601a
Tortoiseshell Domestic|M|s|n|n|n|tortie|#2a2220|#c8702a`;

  const DOGS = `Labrador Retriever|L|s|f|m|o|solid|#e0b060|#c89040
Golden Retriever|L|l|f|m|l|solid|#d9a04a|#b88030
German Shepherd|L|s|p|l|l|saddle|#b07838|#2a2018
French Bulldog|S|s|b|f|s|solid|#e8d0a8|#c8a878
Bulldog|M|s|s|f|s|bicolor|#d0a070|#ffffff
Standard Poodle|L|c|f|l|s|solid|#f2ece0|#e0d8c8
Toy Poodle|XS|c|f|m|s|solid|#a0602a|#804010
Beagle|M|s|f|m|l|tricolor|#c88a40|#ffffff
Rottweiler|L|s|f|m|s|tan|#1e1a18|#a0562a
Dachshund|S|s|f|l|l|solid|#a0522d|#703010
German Shorthaired Pointer|L|s|f|l|s|spot|#5a3a28|#ffffff
Pembroke Welsh Corgi|S|f|p|m|s|bicolor|#e08a3a|#ffffff
Cardigan Welsh Corgi|S|f|p|m|l|merle|#8a8a98|#ffffff
Yorkshire Terrier|XS|l|p|s|s|tan|#3a4a5a|#c8965a
Australian Shepherd|M|l|s|m|s|merle|#8a96a8|#ffffff
Boxer|L|s|s|s|s|mask|#c8803a|#ffffff
Siberian Husky|L|f|p|m|c|bicolor|#6a7078|#ffffff
Alaskan Malamute|XL|f|p|m|c|bicolor|#5a5a60|#ffffff
Cavalier King Charles Spaniel|S|l|f|s|l|bicolor|#b8602a|#ffffff
Great Dane|XL|s|f|l|l|mask|#c8a060|#2a2018
Doberman Pinscher|L|s|p|l|s|tan|#1e1a18|#9a5228
Miniature Schnauzer|S|w|s|m|s|solid|#8a8a8a|#cfcfcf
Giant Schnauzer|L|w|s|m|s|solid|#1e1e1e|#3a3a3a
Shih Tzu|XS|l|f|f|c|bicolor|#d8b080|#ffffff
Boston Terrier|S|s|b|f|s|tux|#1e1a1a|#ffffff
Bernese Mountain Dog|XL|l|f|m|l|tricolor|#1e1a18|#ffffff
Pomeranian|XS|f|p|s|c|solid|#f0a040|#f8c070
Havanese|XS|l|f|s|c|solid|#f0e8dc|#d8c8b0
Shetland Sheepdog|S|f|s|l|l|bicolor|#c87a30|#ffffff
Brittany|M|s|f|m|s|bicolor|#c86a30|#ffffff
English Springer Spaniel|M|l|f|m|s|bicolor|#5a3020|#ffffff
Cocker Spaniel|S|l|f|m|s|solid|#d8a060|#c08040
Miniature American Shepherd|S|l|s|m|s|merle|#9a5a3a|#ffffff
Border Collie|M|l|s|m|l|bicolor|#1e1e1e|#ffffff
Rough Collie|L|f|s|l|l|bicolor|#c88a40|#ffffff
Basset Hound|M|s|f|l|l|tricolor|#b8742e|#ffffff
Bloodhound|L|s|f|l|l|tan|#3a2418|#a0602a
Chihuahua|XS|s|b|s|c|solid|#e0b878|#f0d8a8
Pug|XS|s|s|f|c|mask|#e0c898|#2a2420
Maltese|XS|l|f|s|c|solid|#ffffff|#f4f4f4
Weimaraner|L|s|f|l|s|solid|#9a9a98|#7a7a78
Vizsla|L|s|f|l|l|solid|#c0682e|#a0501e
Newfoundland|XL|l|f|m|l|solid|#1e1c1c|#2e2a2a
Saint Bernard|XL|l|f|m|l|bicolor|#b8602a|#ffffff
Bichon Frise|XS|c|f|s|c|solid|#ffffff|#f2f2f2
Shiba Inu|S|f|p|m|c|bicolor|#d8803a|#ffffff
Akita|L|f|p|m|c|bicolor|#c87838|#ffffff
Samoyed|L|f|p|m|c|solid|#ffffff|#f2f2f2
Chow Chow|M|f|s|s|c|solid|#c8782e|#a8601e
Shar-Pei|M|s|s|s|c|solid|#c89a60|#a87a40
Dalmatian|L|s|f|l|l|spot|#ffffff|#1e1e1e
Whippet|M|s|s|l|l|bicolor|#b8a090|#ffffff
Greyhound|L|s|s|l|l|solid|#8a8a90|#6a6a70
Italian Greyhound|S|s|s|l|l|solid|#a0a0a8|#ffffff
Afghan Hound|L|l|f|l|c|solid|#e0c090|#c0a070
Saluki|L|s|f|l|l|solid|#e0c8a0|#c0a880
Borzoi|L|l|s|l|l|patch|#f0e8e0|#c8a070
Irish Wolfhound|XL|w|s|l|l|solid|#9a9088|#7a7068
Scottish Deerhound|XL|w|s|l|l|solid|#7a8088|#5a6068
Great Pyrenees|XL|f|f|m|l|solid|#fafaf5|#eae6da
Leonberger|XL|l|f|m|l|mask|#c8903a|#2a2018
Mastiff|XL|s|f|s|l|mask|#d8b880|#2a2018
Bullmastiff|L|s|f|s|l|mask|#c8904a|#2a2018
Cane Corso|L|s|f|s|l|solid|#3a3a40|#2a2a30
Rhodesian Ridgeback|L|s|f|m|l|solid|#c8843a|#a86a28
Basenji|S|s|p|m|c|bicolor|#b8642a|#ffffff
Papillon|XS|l|b|s|c|patch|#ffffff|#8a4a20
Pekingese|XS|l|f|f|c|mask|#d8a868|#2a2018
Lhasa Apso|XS|l|f|s|c|solid|#e0c8a0|#c0a880
Japanese Chin|XS|l|f|f|c|patch|#ffffff|#1e1e1e
West Highland White Terrier|S|w|p|s|s|solid|#ffffff|#f2f2f2
Scottish Terrier|S|w|p|m|s|solid|#1e1e22|#2e2e32
Jack Russell Terrier|S|s|s|m|s|patch|#ffffff|#b8702a
Airedale Terrier|M|w|s|l|s|saddle|#b8763a|#1e1e1e
Bull Terrier|M|s|p|l|l|solid|#ffffff|#f2f2f2
Staffordshire Bull Terrier|M|s|s|s|l|bicolor|#6a4a3a|#ffffff
American Pit Bull Terrier|M|s|s|s|l|bicolor|#8a8a90|#ffffff
Cairn Terrier|S|w|p|s|s|solid|#b89a70|#8a6a48
Border Terrier|S|w|s|s|s|solid|#9a7048|#6a4a28
Wire Fox Terrier|S|w|s|l|s|patch|#ffffff|#b8702a
Soft Coated Wheaten Terrier|M|l|s|m|s|solid|#e8d0a0|#d0b880
Bedlington Terrier|M|c|f|l|l|solid|#e0dcd8|#c8c4c0
Australian Cattle Dog|M|s|p|m|l|merle|#5a6a80|#a0602a
Belgian Malinois|L|s|p|l|l|mask|#c8903a|#1e1a18
Old English Sheepdog|L|l|f|s|s|bicolor|#9aa0a8|#ffffff
Puli|M|c|f|s|c|solid|#1e1e1e|#2a2a2a
Komondor|XL|c|f|s|l|solid|#f2ece0|#e0d8c8
Portuguese Water Dog|M|c|f|m|l|bicolor|#1e1e1e|#ffffff
Irish Setter|L|l|f|l|l|solid|#a03a18|#802a10
English Setter|L|l|f|l|l|spot|#ffffff|#5a3a28
Chesapeake Bay Retriever|L|w|f|m|l|solid|#7a5030|#5a3820
Nova Scotia Duck Tolling Retriever|M|l|f|m|l|bicolor|#d0702a|#ffffff
Flat-Coated Retriever|L|l|f|l|l|solid|#1e1a18|#2a2622
Keeshond|M|f|p|m|c|mask|#9a9a98|#2a2a2a
Norwegian Elkhound|M|f|p|m|c|saddle|#9a9a98|#3a3a3a
Schipperke|S|f|p|m|s|solid|#1a1a1c|#2a2a2c
Xoloitzcuintli|M|h|b|l|l|solid|#3a3434|#5a4a48
Chinese Crested|XS|h|b|l|l|patch|#e8c8b8|#ffffff
Miniature Pinscher|XS|s|p|m|s|tan|#1e1a18|#a0562a
Affenpinscher|XS|w|p|f|s|solid|#1e1e20|#2e2e30`;

  const SHORT_LEGS = ['Munchkin', 'Kinkalow', 'Minskin', 'Napoleon (Minuet)', 'Bambino', 'Dachshund', 'Pembroke Welsh Corgi',
    'Cardigan Welsh Corgi', 'Basset Hound', 'Scottish Terrier', 'Shih Tzu', 'Pekingese', 'Lhasa Apso'];
  const LONG_BODY = ['Dachshund', 'Basset Hound', 'Pembroke Welsh Corgi', 'Cardigan Welsh Corgi'];
  const CAT_SIZE = { S: 0.85, M: 1, L: 1.18 };
  const DOG_SIZE = { XS: 0.6, S: 0.8, M: 1, L: 1.22, XL: 1.45 };

  function parse(text, kind) {
    return text.trim().split('\n').map(line => {
      const [name, size, coat, ears, face, tail, pattern, base, accent] = line.split('|');
      const v = { name, coat, ears, face, tail, pattern, base, accent };
      v.size = kind === 'cat' ? CAT_SIZE[size] : DOG_SIZE[size];
      v.sizeCode = size;
      v.shortLegs = SHORT_LEGS.includes(name);
      v.longBody = LONG_BODY.includes(name);
      // difficulty modifiers grounded in real care needs
      let d = 0;
      if (coat === 'l' || coat === 'f') d += 1;           // grooming
      if (coat === 'h') d += 1;                            // skin care / temperature
      if (face === 'f') d += 1;                            // brachycephalic breathing issues
      if (kind === 'dog' && (size === 'XL')) d += 1;       // space, food, joint care
      if (/Husky|Malamute|Border Collie|Malinois|Savannah|Bengal|Chausie|Weimaraner|Vizsla|Australian/.test(name)) d += 1; // high energy
      if (/Domestic|Labrador|Golden|Ragdoll|Cavalier|American Shorthair|British/.test(name)) d -= 1;
      v.diffMod = d;
      return v;
    });
  }

  PS.BREEDS = { cat: parse(CATS, 'cat'), dog: parse(DOGS, 'dog') };
})();
