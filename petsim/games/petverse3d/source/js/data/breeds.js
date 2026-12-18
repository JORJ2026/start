/* PetVerse 3D — breed & variant catalogue
 * Cats/dogs use compact strings:  Name|fur|pattern|palette|size|ears|...|difficulty
 * Every breed turns into an object with colours + body modifiers consumed by the model builder.
 */
window.PS = window.PS || {};
PS.data = PS.data || {};

/* ---------- colour palettes: a = main, b = secondary/pattern, c = tertiary/white, eye, nose ---------- */
PS.data.PAL = {
  brownTabby: { a: '#9a6b3f', b: '#2e2216', c: '#e8dcc6', eye: '#b8a032', nose: '#c46f6f' },
  silverTabby:{ a: '#b9b9b4', b: '#262626', c: '#f2f2ee', eye: '#7fae4e', nose: '#b56a6a' },
  redTabby:   { a: '#d98b3f', b: '#a14e19', c: '#f4e2c4', eye: '#c89a2d', nose: '#d77d73' },
  black:      { a: '#141312', b: '#2a2724', c: '#1c1b1a', eye: '#d0a52a', nose: '#1a1a1a' },
  white:      { a: '#f3f1ec', b: '#e2ddd2', c: '#ffffff', eye: '#5d9ad6', nose: '#e7a3a3' },
  blue:       { a: '#7f8791', b: '#5e656d', c: '#a1a7ae', eye: '#d7a531', nose: '#5c6168' },
  cream:      { a: '#ead1a8', b: '#d1aa76', c: '#faf1e0', eye: '#c08a2c', nose: '#e2a39a' },
  seal:       { a: '#efe4d0', b: '#3b2a1e', c: '#faf5ec', eye: '#3e8de0', nose: '#3b2a1e' },
  bluePoint:  { a: '#eceae6', b: '#6d7684', c: '#ffffff', eye: '#4a96e6', nose: '#6d7684' },
  lilac:      { a: '#d9ccc9', b: '#a3929a', c: '#f2ebe9', eye: '#9b8b52', nose: '#b9959b' },
  calico:     { a: '#f6f2ea', b: '#d6812f', c: '#191512', eye: '#b8941f', nose: '#e8a7a0' },
  tortie:     { a: '#1d1612', b: '#c3712c', c: '#5a3518', eye: '#c79a2b', nose: '#2a1d16' },
  ruddy:      { a: '#b0703d', b: '#5d361a', c: '#e4b98a', eye: '#a8932d', nose: '#b4675d' },
  cinnamon:   { a: '#9a5b33', b: '#6d3c1d', c: '#c9946a', eye: '#a7893b', nose: '#a4635a' },
  chocolate:  { a: '#5a3423', b: '#3a1f14', c: '#7a4d38', eye: '#b78c2c', nose: '#6e4434' },
  spottedGold:{ a: '#d7a05a', b: '#2c1d10', c: '#f3e2c5', eye: '#8d9f3c', nose: '#b06a52' },
  snow:       { a: '#f0ece3', b: '#9b8f80', c: '#ffffff', eye: '#58a8d8', nose: '#d99f9f' },
  bwTux:      { a: '#151413', b: '#151413', c: '#f7f6f2', eye: '#a8b43a', nose: '#1a1a1a' },
  redWhite:   { a: '#d6813a', b: '#b45f24', c: '#fbf6ee', eye: '#c39a2f', nose: '#e1938a' },
  greyWhite:  { a: '#7c8189', b: '#5c6168', c: '#faf8f4', eye: '#c79b2a', nose: '#9a7f80' },
  pinkSkin:   { a: '#e7c3b5', b: '#c99a8b', c: '#f1d6cb', eye: '#7bb35b', nose: '#d3968a' },
  greySkin:   { a: '#b8a9a3', b: '#8c7b75', c: '#d6c8c2', eye: '#5fa0d8', nose: '#8e7670' },
  lynx:       { a: '#a88a66', b: '#3c2d1e', c: '#eadbc4', eye: '#c29a33', nose: '#9c6b57' },
  wolfGrey:   { a: '#8c8a86', b: '#3b3a38', c: '#d9d6d0', eye: '#d2a42c', nose: '#2a2a2a' },
  gold:       { a: '#d7a462', b: '#b8813e', c: '#f1d9ae', eye: '#6b4422', nose: '#2b211c' },
  yellowLab:  { a: '#e2c08c', b: '#c9a06a', c: '#f1dfbe', eye: '#5a3a20', nose: '#3a2c26' },
  blackDog:   { a: '#15130f', b: '#26221d', c: '#2b2721', eye: '#4a2f18', nose: '#111111' },
  chocLab:    { a: '#4e3020', b: '#3a2216', c: '#6a4430', eye: '#7a5a2c', nose: '#3a241a' },
  blackTan:   { a: '#141210', b: '#a8642b', c: '#efe7da', eye: '#4a2f18', nose: '#111111' },
  gsd:        { a: '#1b1611', b: '#b9813f', c: '#d6ad70', eye: '#5a3a1a', nose: '#111111' },
  tricolor:   { a: '#1a1713', b: '#b56e33', c: '#f7f3ec', eye: '#4b2e17', nose: '#111111' },
  fawn:       { a: '#d1a774', b: '#211b16', c: '#f0dfc4', eye: '#3d2717', nose: '#1b1612' },
  brindle:    { a: '#8a6040', b: '#24180f', c: '#efe6da', eye: '#4a2c16', nose: '#151210' },
  merle:      { a: '#9ea4ab', b: '#191919', c: '#f6f3ee', eye: '#6aa7da', nose: '#171717' },
  redMerle:   { a: '#d8b49a', b: '#8c4a2a', c: '#f8f2ea', eye: '#9a7a3a', nose: '#7a4a33' },
  husky:      { a: '#5a5c60', b: '#2a2b2d', c: '#f7f6f3', eye: '#6fb6f2', nose: '#1a1a1a' },
  redSable:   { a: '#c7782f', b: '#4a2c15', c: '#f2e2c8', eye: '#4a2c16', nose: '#1a1612' },
  creamDog:   { a: '#eddcbd', b: '#d6bb8c', c: '#fbf4e7', eye: '#3f2a18', nose: '#1d1814' },
  whiteDog:   { a: '#f4f2ee', b: '#e3dfd6', c: '#ffffff', eye: '#2f2015', nose: '#151515' },
  dalmatian:  { a: '#f6f4ef', b: '#151413', c: '#ffffff', eye: '#4b2f18', nose: '#1a1a1a' },
  liverWhite: { a: '#f2efe8', b: '#5a3020', c: '#ffffff', eye: '#7a4a24', nose: '#5a3020' },
  blackWhite: { a: '#171513', b: '#171513', c: '#f7f5f0', eye: '#4b2f18', nose: '#111111' },
  redDog:     { a: '#a8441f', b: '#7a2d12', c: '#c4643a', eye: '#4b2a14', nose: '#3a1f12' },
  greyDog:    { a: '#8f9399', b: '#6a6e73', c: '#c9ccd0', eye: '#b78a3a', nose: '#3a3a3c' },
  blueMerleH: { a: '#f2f1ee', b: '#161616', c: '#ffffff', eye: '#4a7ab0', nose: '#151515' },
  wheaten:    { a: '#e5cfa0', b: '#cdb27c', c: '#f4e6c8', eye: '#3a2614', nose: '#161210' },
  redTick:    { a: '#f1ece4', b: '#1b2a46', c: '#a8642b', eye: '#4a2c16', nose: '#111111' },
  sesame:     { a: '#c8803c', b: '#3a2615', c: '#f4e8d4', eye: '#3a2412', nose: '#161210' },
  hairlessDog:{ a: '#4e4646', b: '#3a3333', c: '#706767', eye: '#4a2f1b', nose: '#1f1a1a' },
  apricot:    { a: '#e6b17c', b: '#cf9258', c: '#f6dcbc', eye: '#3a2512', nose: '#2c1f16' },
  rust:       { a: '#b5602c', b: '#7c3a17', c: '#f1e4d0', eye: '#7a5626', nose: '#a85a45' },
  silverDog:  { a: '#b4b7bc', b: '#4f5257', c: '#ececec', eye: '#3a2a1a', nose: '#141414' },
  catahoula:  { a: '#9aa0a8', b: '#2a2a2a', c: '#c9a274', eye: '#8ec6ee', nose: '#2a2a2a' }
};

/* ---------- 100 cat breeds ----------
 * Name | fur(0 hairless,1 short,2 semi,3 long,r rex) | pattern | palette | size | ears(n,f fold,c curl,b big,t tufted) | tail(n,b bob,x none,p plume) | difficulty 1-5 */
PS.data.CAT_BREEDS_RAW = [
 'Abyssinian|1|ticked|ruddy|0.95|b|n|3','American Bobtail|2|tabby|brownTabby|1.1|n|b|2','American Curl|2|point|seal|0.95|c|p|2','American Shorthair|1|tabby|silverTabby|1.05|n|n|1','American Wirehair|r|bicolor|redWhite|1|n|n|2',
 'Balinese|2|point|bluePoint|0.9|b|p|3','Bengal|1|rosette|spottedGold|1.05|n|n|4','Birman|3|point|seal|1.05|n|p|3','Bombay|1|solid|black|0.95|n|n|2','British Shorthair|1|solid|blue|1.15|n|n|1',
 'British Longhair|3|solid|cream|1.15|n|p|3','Burmese|1|solid|chocolate|0.95|n|n|2','Burmilla|1|shaded|silverTabby|1|n|n|2','California Spangled|1|spotted|spottedGold|1.05|n|n|3','Chantilly-Tiffany|3|solid|chocolate|1|n|p|3',
 'Chartreux|1|solid|blue|1.15|n|n|1','Chausie|1|ticked|lynx|1.3|t|n|5','Colorpoint Shorthair|1|point|redWhite|0.9|b|n|3','Cornish Rex|r|solid|cream|0.9|b|n|3','Cymric|3|calico|calico|1.05|n|x|3',
 'Cyprus|1|tabby|brownTabby|1|n|n|1','Devon Rex|r|tortie|tortie|0.85|b|n|3','Donskoy|0|solid|greySkin|0.95|b|n|4','Dragon Li|1|tabby|brownTabby|1.05|n|n|2','Egyptian Mau|1|spotted|silverTabby|0.95|n|n|3',
 'European Shorthair|1|tabby|brownTabby|1.05|n|n|1','Exotic Shorthair|2|solid|redTabby|1.05|n|n|3','German Rex|r|solid|black|0.95|n|n|2','Havana Brown|1|solid|chocolate|0.95|b|n|3','Highlander|1|spotted|lynx|1.2|c|b|3',
 'Himalayan|3|point|seal|1.05|n|p|4','Japanese Bobtail|1|calico|calico|0.95|n|b|2','Javanese|2|point|lilac|0.9|b|p|3','Khao Manee|1|solid|white|0.9|n|n|2','Korat|1|solid|blue|0.9|b|n|2',
 'Kurilian Bobtail|2|tabby|redTabby|1.1|n|b|2','LaPerm|r|tabby|redTabby|0.95|n|p|2','Lykoi|1|roan|black|0.95|b|n|4','Maine Coon|3|tabby|brownTabby|1.35|t|p|3','Manx|1|tabby|silverTabby|1.05|n|x|3',
 'Minskin|0|point|pinkSkin|0.75|b|n|4','Munchkin|1|tortie|tortie|0.8|n|n|3','Nebelung|2|solid|blue|1|n|p|2','Norwegian Forest Cat|3|tabby|silverTabby|1.3|t|p|3','Ocicat|1|spotted|spottedGold|1.1|n|n|3',
 'Oriental Shorthair|1|solid|chocolate|0.9|b|n|3','Oriental Longhair|2|solid|cinnamon|0.9|b|p|3','Persian|3|solid|white|1.05|n|p|5','Peterbald|0|solid|greySkin|0.9|b|n|4','Pixie-bob|1|spotted|lynx|1.2|t|b|3',
 'Ragamuffin|3|bicolor|greyWhite|1.25|n|p|3','Ragdoll|3|point|bluePoint|1.25|n|p|3','Russian Blue|1|solid|blue|1|n|n|2','Savannah|1|spotted|spottedGold|1.4|b|n|5','Scottish Fold|1|tabby|silverTabby|1|f|n|3',
 'Selkirk Rex|r|calico|calico|1.1|n|p|3','Serengeti|1|spotted|spottedGold|1.1|b|n|3','Siamese|1|point|seal|0.9|b|n|3','Siberian|3|tabby|brownTabby|1.25|t|p|3','Singapura|1|ticked|ruddy|0.75|b|n|2',
 'Snowshoe|1|mitted|seal|1|n|n|2','Sokoke|1|tabby|chocolate|0.95|n|n|3','Somali|2|ticked|ruddy|0.95|b|p|3','Sphynx|0|solid|pinkSkin|0.95|b|n|5','Thai|1|point|seal|0.95|n|n|2',
 'Tonkinese|1|point|chocolate|0.95|n|n|2','Toyger|1|tabby|redTabby|1.05|n|n|3','Turkish Angora|2|solid|white|0.95|b|p|3','Turkish Van|2|van|redWhite|1.15|n|p|3','Ukrainian Levkoy|0|solid|greySkin|0.95|f|n|4',
 'York Chocolate|2|solid|chocolate|1.05|n|p|2','Aegean|2|bicolor|bwTux|1|n|n|1','Arabian Mau|1|solid|blue|1|b|n|1','Asian Semi-longhair|2|shaded|silverTabby|1|n|p|2','Australian Mist|1|spotted|brownTabby|1|n|n|2',
 'Bambino|0|bicolor|pinkSkin|0.75|b|n|4','Brazilian Shorthair|1|tabby|brownTabby|1|n|n|1','European Burmese|1|tortie|tortie|0.95|n|n|2','Ceylon Cat|1|ticked|cream|0.9|n|n|2','Cheetoh|1|spotted|spottedGold|1.3|n|n|4',
 'Domestic Shorthair Tabby|1|tabby|brownTabby|1|n|n|1','Domestic Longhair|3|solid|black|1.05|n|p|2','Elf Cat|0|solid|pinkSkin|0.95|c|n|5','Foldex|2|solid|cream|1|f|n|3','Kanaani|1|spotted|spottedGold|1.05|b|n|3',
 'Kinkalow|1|tabby|redTabby|0.75|c|n|3','Lambkin|r|solid|white|0.75|n|n|3','Mekong Bobtail|1|point|seal|0.95|n|b|2','Napoleon (Minuet)|3|solid|cream|0.8|n|p|3','Neva Masquerade|3|point|bluePoint|1.25|t|p|3',
 'Ojos Azules|1|tortie|tortie|0.95|n|n|2','Raas|1|solid|blue|0.95|n|n|2','Scottish Straight|1|solid|blue|1|n|n|2','Sam Sawet|1|solid|black|0.95|n|n|2','Skookum|r|solid|redTabby|0.75|n|p|3',
 'Suphalak|1|solid|cinnamon|0.95|n|n|2','Tennessee Rex|r|tabby|redTabby|1|n|n|2','Toybob|1|point|seal|0.7|n|b|2','Ural Rex|r|tabby|silverTabby|1|n|n|2','Tuxedo Domestic|1|tuxedo|bwTux|1|n|n|1'
];

/* ---------- 100 dog breeds ----------
 * Name | fur(0,1,2,3,w wire,c curly,d double/fluffy) | pattern | palette | size | ears(p prick,d drop,l long,s semi,b bat) | snout(s,m,l) | legs(s,n,l) | build(n,k stocky,t slim,g long) | tail(n,c curl,b bob,w whip,p plume,o otter) | diff */
PS.data.DOG_BREEDS_RAW = [
 'Labrador Retriever|1|solid|yellowLab|1|d|m|n|n|o|2','Golden Retriever|3|solid|gold|1|d|m|n|n|p|2','German Shepherd|2|saddle|gsd|1.08|p|l|n|n|p|3','French Bulldog|1|solid|fawn|0.55|b|s|s|k|b|3','English Bulldog|1|bicolor|brindle|0.65|s|s|s|k|b|4',
 'Standard Poodle|c|solid|whiteDog|0.95|l|l|l|t|n|3','Toy Poodle|c|solid|apricot|0.4|l|m|n|t|n|3','Beagle|1|tricolor|tricolor|0.65|l|m|s|n|n|2','Rottweiler|1|saddle|blackTan|1.1|d|m|n|k|b|4','German Shorthaired Pointer|1|roan|liverWhite|1|d|l|l|t|b|3',
 'Dachshund|1|solid|redDog|0.45|l|l|s|g|n|3','Pembroke Welsh Corgi|2|bicolor|redSable|0.55|p|m|s|g|b|3','Cardigan Welsh Corgi|2|merle|merle|0.58|p|m|s|g|p|3','Australian Shepherd|3|merle|merle|0.92|s|m|n|n|b|4','Yorkshire Terrier|3|saddle|silverDog|0.32|p|m|s|n|n|3',
 'Boxer|1|bicolor|fawn|1|s|s|n|n|b|3','Great Dane|1|harlequin|blueMerleH|1.55|s|l|l|n|w|4','Siberian Husky|d|husky|husky|1|p|m|n|n|p|4','Alaskan Malamute|d|husky|wolfGrey|1.15|p|m|n|k|p|4','Cavalier King Charles Spaniel|3|bicolor|redWhite|0.55|l|s|n|n|p|2',
 'Doberman Pinscher|1|saddle|blackTan|1.1|p|l|l|t|b|4','Miniature Schnauzer|w|solid|silverDog|0.55|s|m|n|n|b|2','Giant Schnauzer|w|solid|blackDog|1.1|s|m|n|n|b|4','Shih Tzu|3|parti|creamDog|0.42|l|s|s|n|c|3','Boston Terrier|1|tuxedo|blackWhite|0.55|b|s|n|n|b|2',
 'Bernese Mountain Dog|3|tricolor|tricolor|1.15|d|m|n|k|p|3','Pomeranian|d|solid|apricot|0.36|p|s|s|n|c|3','Havanese|3|solid|creamDog|0.45|l|m|s|n|c|2','Shetland Sheepdog|3|sable|redSable|0.65|s|l|n|n|p|3','Brittany|2|parti|rust|0.85|d|m|n|n|b|3',
 'English Springer Spaniel|2|parti|liverWhite|0.88|l|m|n|n|n|3','American Cocker Spaniel|3|solid|apricot|0.65|l|m|n|n|b|3','Border Collie|2|tuxedo|blackWhite|0.9|s|m|n|t|p|4','Rough Collie|3|sable|redSable|1|s|l|n|t|p|3',
 'English Mastiff|1|mask|fawn|1.45|d|s|n|k|n|4','Chihuahua|1|solid|fawn|0.3|b|s|n|n|c|2','Vizsla|1|solid|rust|0.98|d|l|l|t|n|4','Pug|1|mask|fawn|0.45|s|s|s|k|c|3','Basset Hound|1|tricolor|tricolor|0.6|l|l|s|g|n|3',
 'Belgian Malinois|1|mask|fawn|1.02|p|l|n|t|n|5','Maltese|3|solid|whiteDog|0.34|l|m|s|n|p|3','Weimaraner|1|solid|silverDog|1.05|d|l|l|t|b|4','Newfoundland|3|solid|blackDog|1.35|d|m|n|k|p|4','Rhodesian Ridgeback|1|solid|redDog|1.12|d|l|l|n|n|4',
 'Shiba Inu|d|sable|sesame|0.62|p|m|n|n|c|4','Akita|d|bicolor|redSable|1.15|p|m|n|k|c|5','West Highland White Terrier|w|solid|whiteDog|0.45|p|m|s|n|n|2','Bichon Frise|c|solid|whiteDog|0.42|l|m|s|n|c|2','Bloodhound|1|saddle|redDog|1.12|l|l|n|n|n|3',
 'Saint Bernard|3|bicolor|redWhite|1.4|d|m|n|k|p|4','Bullmastiff|1|mask|fawn|1.25|d|s|n|k|n|4','Whippet|1|solid|fawn|0.75|s|l|l|t|w|2','Greyhound|1|brindle|brindle|1.1|s|l|l|t|w|2','Italian Greyhound|1|solid|greyDog|0.5|s|l|l|t|w|3',
 'Dalmatian|1|dalmatian|dalmatian|1|d|m|n|t|w|4','Samoyed|d|solid|whiteDog|1|p|m|n|n|c|4','Chow Chow|d|solid|redSable|0.9|p|s|n|k|c|4','Shar-Pei|1|solid|fawn|0.85|s|s|n|k|c|4','Papillon|3|parti|redWhite|0.32|b|m|n|t|p|2',
 'Jack Russell Terrier|1|parti|tricolor|0.5|s|m|s|n|b|4','Bull Terrier|1|bicolor|brindle|0.9|p|l|n|k|n|4','Staffordshire Bull Terrier|1|bicolor|brindle|0.7|s|s|n|k|n|3','American Pit Bull Terrier|1|bicolor|greyDog|0.9|s|m|n|k|n|3','Airedale Terrier|w|saddle|blackTan|0.98|s|l|n|n|n|3',
 'Scottish Terrier|w|solid|blackDog|0.45|p|l|s|g|n|3','Cairn Terrier|w|solid|wheaten|0.45|p|m|s|n|n|2','Australian Cattle Dog|1|roan|silverDog|0.82|p|m|n|n|n|4','Old English Sheepdog|3|bicolor|greyDog|1.05|d|m|n|k|b|4','Great Pyrenees|d|solid|whiteDog|1.35|d|m|n|k|p|4',
 'Irish Setter|2|solid|redDog|1.05|l|l|l|t|p|3','Irish Wolfhound|w|solid|greyDog|1.6|s|l|l|t|w|4','Afghan Hound|3|mask|creamDog|1.1|l|l|l|t|c|5','Borzoi|3|parti|creamDog|1.2|s|l|l|t|p|4','Saluki|2|solid|creamDog|1.05|l|l|l|t|p|4',
 'Basenji|1|bicolor|redWhite|0.68|p|m|n|t|c|4','Lhasa Apso|3|solid|wheaten|0.42|l|s|s|n|c|3','Pekingese|3|mask|redSable|0.36|l|s|s|k|p|4',
 'Leonberger|3|mask|redSable|1.35|d|m|n|k|p|4','Portuguese Water Dog|c|solid|blackDog|0.85|l|m|n|n|n|3','Labradoodle|c|solid|apricot|0.95|l|m|n|n|n|2','Goldendoodle|c|solid|gold|0.95|l|m|n|n|p|2','Cockapoo|c|solid|creamDog|0.55|l|m|n|n|n|2',
 'Keeshond|d|husky|wolfGrey|0.8|p|m|n|n|c|3','Norwegian Elkhound|d|husky|wolfGrey|0.88|p|m|n|k|c|3','Alaskan Klee Kai|d|husky|husky|0.5|p|m|n|n|p|4','Miniature Pinscher|1|saddle|blackTan|0.4|p|m|n|t|b|3',
 'Soft Coated Wheaten Terrier|c|solid|wheaten|0.78|s|m|n|n|n|3','Bluetick Coonhound|1|roan|redTick|1.02|l|l|n|n|n|3','Treeing Walker Coonhound|1|tricolor|tricolor|1|l|l|n|n|n|3','Catahoula Leopard Dog|1|merle|catahoula|1|d|m|n|n|n|4',
 'Anatolian Shepherd|1|mask|fawn|1.35|d|m|n|k|c|5','Tibetan Mastiff|d|saddle|blackTan|1.3|d|m|n|k|c|5','Xoloitzcuintli|0|solid|hairlessDog|0.75|b|l|l|t|w|4','Chinese Crested|0|parti|pinkSkin|0.4|b|m|n|t|w|4','Komondor|c|solid|whiteDog|1.2|d|m|n|k|n|5',
 'Puli|c|solid|blackDog|0.65|d|m|n|n|c|4','Dogue de Bordeaux|1|mask|redDog|1.2|d|s|n|k|n|4','Cane Corso|1|solid|blackDog|1.2|s|m|n|k|b|5','Nova Scotia Duck Tolling Retriever|2|bicolor|rust|0.82|d|m|n|n|p|3','Mixed Breed (Mutt)|1|bicolor|brindle|0.85|s|m|n|n|n|1'
];

/* ---------- other species: [name, colours a/b/c, pattern, size, difficulty, extra] ---------- */
PS.data.VARIANTS = {
  raccoon: [
    ['Common Raccoon', ['#7a756d','#1b1a18','#d8d3c9'], 'raccoon', 1, 5, {}],
    ['Cinnamon Phase Raccoon', ['#a07650','#4a2e1a','#e6d2b6'], 'raccoon', 1, 5, {}],
    ['Blonde Raccoon', ['#cdb98f','#6a5a40','#f3ead6'], 'raccoon', 0.95, 5, {}],
    ['Albino Raccoon', ['#f1ede6','#d9d1c6','#ffffff'], 'raccoon', 0.95, 5, { eye: '#d65a6a' }],
    ['Crab-eating Raccoon', ['#6a5f52','#1b1916','#c7bba9'], 'raccoon', 0.9, 5, {}],
    ['Cozumel Pygmy Raccoon', ['#9a8a70','#2a241c','#e2d6c0'], 'raccoon', 0.7, 5, {}]
  ],
  weasel: [
    ['Domestic Ferret (Sable)', ['#4a3424','#1d1510','#e8d8bc'], 'ferret', 1.25, 4, {}],
    ['Albino Ferret', ['#f6efdd','#e8dcc0','#ffffff'], 'solid', 1.25, 4, { eye: '#d0485a' }],
    ['Cinnamon Ferret', ['#a8693c','#6e3f20','#f1dcc0'], 'ferret', 1.25, 4, {}],
    ['Long-tailed Weasel', ['#8a5a32','#3a2414','#f2e1b8'], 'weasel', 1, 5, {}],
    ['Stoat (Summer)', ['#8f5d36','#1b1410','#f4ead2'], 'weasel', 0.9, 5, { blackTip: true }],
    ['Ermine (Winter Stoat)', ['#f7f5f0','#151311','#ffffff'], 'solid', 0.9, 5, { blackTip: true }],
    ['Least Weasel', ['#9a6a3e','#4a3018','#f4ecd8'], 'weasel', 0.6, 5, {}]
  ],
  possum: [
    ['Virginia Opossum', ['#a7a39b','#2a2826','#f2efe8'], 'opossum', 1, 4, {}],
    ['Dark Phase Opossum', ['#4c4945','#1c1b19','#d9d5cc'], 'opossum', 1, 4, {}],
    ['Leucistic Opossum', ['#f4f1ea','#d9d3c8','#ffffff'], 'opossum', 1, 4, {}],
    ['Common Brushtail Possum', ['#6f6c68','#2b2a28','#d8cdb7'], 'brushtail', 0.95, 4, { bushy: true }],
    ['Sugar Glider', ['#a5a3a0','#1f1f1f','#f3efe6'], 'glider', 0.35, 4, { bushy: true }],
    ['Ringtail Possum', ['#7a5a40','#3a2a1c','#e8d6be'], 'solid', 0.75, 4, {}]
  ],
  deer: [
    ['White-tailed Deer (Doe)', ['#a4774b','#5a3a22','#f5efe6'], 'deer', 1, 5, {}],
    ['White-tailed Deer (Buck)', ['#9a6c42','#4e321d','#f5efe6'], 'deer', 1.1, 5, { antlers: 4 }],
    ['White-tailed Fawn', ['#b9824e','#6a4224','#fbf6ee'], 'fawn', 0.55, 5, { spots: true }],
    ['Fallow Deer', ['#b37a45','#3a2414','#f8f2e6'], 'fallow', 0.95, 5, { spots: true }],
    ['Sika Deer', ['#8a5a36','#2a1a0e','#f0e6d4'], 'fallow', 0.85, 5, { spots: true, antlers: 3 }],
    ['Reindeer', ['#8b7b68','#3e342a','#ece6dc'], 'reindeer', 1.1, 5, { antlers: 6 }],
    ['Reeves\'s Muntjac', ['#a65e2c','#5a2c12','#e8c9a5'], 'deer', 0.5, 5, {}],
    ['Axis Deer (Chital)', ['#c07a3a','#3a2414','#fbf4e8'], 'fallow', 0.95, 5, { spots: true, antlers: 3 }],
    ['Red Deer Stag', ['#8a4f2a','#3a2210','#d8b48a'], 'deer', 1.3, 5, { antlers: 6 }],
    ['Key Deer', ['#9a7250','#4e3420','#f5efe6'], 'deer', 0.6, 5, {}]
  ],
  bird: [
    ['Budgerigar (Green)', { body: '#62c445', belly: '#7bd65a', head: '#f2e23e', wing: '#5aa03c', bars: '#151515', tail: '#2a4fa8', beak: '#e0c9a6', cere: '#3d6ccf' }, 'budgie', 0.18, 2, {}],
    ['Budgerigar (Blue)', { body: '#4f8fe0', belly: '#6aa6f0', head: '#f4f4f2', wing: '#5a7fb8', bars: '#151515', tail: '#1e3f8f', beak: '#e0c9a6', cere: '#3d6ccf' }, 'budgie', 0.18, 2, {}],
    ['Cockatiel (Grey)', { body: '#8c8c8c', belly: '#9a9a9a', head: '#f3dc3e', cheek: '#ef7d2a', wing: '#7a7a7a', wingPatch: '#f4f4f0', tail: '#6a6a6a', beak: '#a9a39a', crest: '#f3dc3e' }, 'cockatiel', 0.3, 2, { crest: 1 }],
    ['Cockatiel (Lutino)', { body: '#f8f2d6', belly: '#faf6e2', head: '#f6e04a', cheek: '#f08a36', wing: '#f3ecd0', tail: '#f3ecd0', beak: '#e6d9c0', crest: '#f6e04a' }, 'cockatiel', 0.3, 2, { crest: 1 }],
    ['Peach-faced Lovebird', { body: '#58b84a', belly: '#7acb5e', head: '#f2876a', face: '#f05a4a', wing: '#3f9a3a', tail: '#3b6fd0', beak: '#efe3c8' }, 'lovebird', 0.16, 3, {}],
    ['African Grey Parrot', { body: '#8b8f94', belly: '#a2a6ab', head: '#9da1a6', face: '#e8e8e8', wing: '#74787d', tail: '#c4202a', beak: '#1b1b1b' }, 'grey', 0.38, 5, {}],
    ['Scarlet Macaw', { body: '#d31f22', belly: '#c81a1e', head: '#da2a26', face: '#f4efe8', wing: '#f2c21a', wing2: '#2161c9', tail: '#c41b1f', beak: '#efe5d1' }, 'macaw', 0.6, 5, {}],
    ['Blue-and-gold Macaw', { body: '#1d7fd0', belly: '#f4b82a', head: '#2ea84a', face: '#f4efe8', wing: '#1a6fc0', tail: '#1a5fb0', beak: '#151515' }, 'macaw', 0.6, 5, {}],
    ['Sulphur-crested Cockatoo', { body: '#f6f5f0', belly: '#f8f7f2', head: '#f6f5f0', wing: '#efeee8', tail: '#f0ece0', beak: '#262626', crest: '#f3d42a' }, 'cockatoo', 0.45, 5, { crest: 2 }],
    ['Sun Conure', { body: '#f6a81e', belly: '#f88a1a', head: '#fbc32a', face: '#f86a1e', wing: '#4cae3a', tail: '#3a8f4a', beak: '#2a2a2a' }, 'conure', 0.26, 4, {}],
    ['Green-cheeked Conure', { body: '#3f9a3e', belly: '#a03f32', head: '#3a3a3a', face: '#4aa84a', wing: '#2f8a3a', tail: '#9a2e2a', beak: '#3a3a3a' }, 'conure', 0.22, 3, {}],
    ['Pacific Parrotlet', { body: '#7cc46a', belly: '#9ad280', head: '#8ed07a', wing: '#6aab5a', wing2: '#3a6ad0', tail: '#6aab5a', beak: '#e0d2bc' }, 'plain', 0.13, 3, {}],
    ['Canary', { body: '#f8dc2a', belly: '#fbe64e', head: '#f8dc2a', wing: '#e9c71c', tail: '#e2bf18', beak: '#f0d8b4' }, 'plain', 0.13, 2, {}],
    ['Zebra Finch', { body: '#8e8e8e', belly: '#f2e6d8', head: '#8a8a8a', cheek: '#f08a3a', wing: '#8a7f78', bars: '#151515', tail: '#2a2a2a', beak: '#e84a2a' }, 'finch', 0.11, 2, {}],
    ['Gouldian Finch', { body: '#5ac24a', belly: '#f2d43a', head: '#d8352a', face: '#151515', wing: '#4ab03e', chest: '#9a4ad0', tail: '#2a2a2a', beak: '#f0d0c0' }, 'gouldian', 0.12, 4, {}],
    ['Rock Pigeon', { body: '#8a8e98', belly: '#9aa0aa', head: '#6c7280', neck: '#5aa070', wing: '#9aa0aa', bars: '#2a2a2a', tail: '#5a5e68', beak: '#2a2a2a' }, 'pigeon', 0.33, 2, {}],
    ['American Robin', { body: '#5a514a', belly: '#d6642a', head: '#2a2725', wing: '#5a514a', tail: '#2f2b28', beak: '#e0b82a' }, 'robin', 0.24, 3, {}],
    ['Northern Cardinal', { body: '#d0202a', belly: '#d82a2e', head: '#d0202a', face: '#151515', wing: '#b01a22', tail: '#a8161e', beak: '#f07a3a', crest: '#d0202a' }, 'plain', 0.22, 4, { crest: 1 }],
    ['Blue Jay', { body: '#4a7fd0', belly: '#e8eaee', head: '#4a7fd0', face: '#f2f2f2', wing: '#3a70c8', bars: '#151515', tail: '#3a6ac8', beak: '#1b1b1b', crest: '#4a7fd0' }, 'jay', 0.28, 4, { crest: 1 }],
    ['Rainbow Lorikeet', { body: '#2f9a3a', belly: '#f26a1e', head: '#2a3fb0', wing: '#2a9a3a', chest: '#f24a2a', tail: '#3aa04a', beak: '#e8402a' }, 'lorikeet', 0.28, 4, {}]
  ],
  fish: [
    ['Common Goldfish', { a: '#f28a1e', b: '#f6b24a', c: '#fbe2b0', fin: '#f6a640' }, 'solid', 0.12, 2, { shape: 'gold' }],
    ['Fancy Fantail Goldfish', { a: '#f26a1e', b: '#ffffff', c: '#fbe2b0', fin: '#f78a4a' }, 'patchy', 0.11, 3, { shape: 'fancy' }],
    ['Betta (Royal Blue)', { a: '#2a4fd0', b: '#d02a4a', c: '#5a7af0', fin: '#2a3fc8' }, 'gradient', 0.07, 3, { shape: 'betta' }],
    ['Betta (Red Veiltail)', { a: '#c81a2a', b: '#3a0a12', c: '#f04a5a', fin: '#d81a2a' }, 'gradient', 0.07, 3, { shape: 'betta' }],
    ['Fancy Guppy', { a: '#b8c0c8', b: '#f26a1e', c: '#2a8af0', fin: '#f2802a' }, 'guppy', 0.045, 1, { shape: 'guppy' }],
    ['Neon Tetra', { a: '#c8ccd2', b: '#1ec8f0', c: '#e8202a', fin: '#e8eef2' }, 'neon', 0.035, 2, { shape: 'tetra' }],
    ['Freshwater Angelfish', { a: '#e8e6dc', b: '#1b1b1b', c: '#f2e0a8', fin: '#d8d6ca' }, 'angel', 0.12, 3, { shape: 'angel' }],
    ['Clownfish', { a: '#f2721e', b: '#ffffff', c: '#151515', fin: '#f2721e' }, 'clown', 0.08, 4, { shape: 'clown', salt: true }],
    ['Koi (Kohaku)', { a: '#f8f6f0', b: '#d8281e', c: '#fbfaf6', fin: '#f4f2ea' }, 'patchy', 0.45, 3, { shape: 'koi' }],
    ['Koi (Showa)', { a: '#151515', b: '#d8281e', c: '#f8f6f0', fin: '#2a2a2a' }, 'tri', 0.45, 3, { shape: 'koi' }],
    ['Oscar', { a: '#2a2a28', b: '#f2801e', c: '#3a3a38', fin: '#2a2a28' }, 'oscar', 0.3, 4, { shape: 'cichlid' }],
    ['Discus', { a: '#d84a2a', b: '#2a8ad8', c: '#f2c24a', fin: '#d84a2a' }, 'discus', 0.15, 5, { shape: 'discus' }],
    ['Molly (Black)', { a: '#151515', b: '#2a2a2a', c: '#3a3a3a', fin: '#151515' }, 'solid', 0.08, 1, { shape: 'tetra' }],
    ['Platy (Red Wag)', { a: '#e8401e', b: '#151515', c: '#f86a3a', fin: '#151515' }, 'solid', 0.06, 1, { shape: 'tetra' }],
    ['Blue Tang', { a: '#1e4fd8', b: '#151515', c: '#f2d21e', fin: '#1e3fb0' }, 'tang', 0.2, 5, { shape: 'discus', salt: true }],
    ['Corydoras Catfish', { a: '#b8a98a', b: '#3a3226', c: '#e8dcc0', fin: '#c8bca2' }, 'spotted', 0.06, 2, { shape: 'tetra' }]
  ],
  snake: [
    ['Corn Snake', { a: '#e8722a', b: '#b8281e', c: '#151515', belly: '#f2e8d8' }, 'saddles', 1.3, 3, {}],
    ['Ball Python', { a: '#2a2016', b: '#a8824a', c: '#151210', belly: '#efe6d2' }, 'ball', 1.3, 3, { thick: 1.6 }],
    ['Banana Ball Python', { a: '#f2d6a0', b: '#f8c25a', c: '#c8a070', belly: '#fbf4e8' }, 'ball', 1.3, 3, { thick: 1.6 }],
    ['California King Snake', { a: '#151515', b: '#f4f0e0', c: '#151515', belly: '#f4f0e0' }, 'bands', 1.2, 3, {}],
    ['Honduran Milk Snake', { a: '#d82a1e', b: '#151515', c: '#f2d23a', belly: '#f2e6d0' }, 'milk', 1.5, 3, {}],
    ['Eastern Garter Snake', { a: '#2a3a2a', b: '#e8d84a', c: '#151515', belly: '#d8e0b8' }, 'stripes', 0.8, 2, { thin: 0.7 }],
    ['Western Hognose', { a: '#b8986a', b: '#5a4026', c: '#2a2016', belly: '#151515' }, 'blotch', 0.6, 3, { thick: 1.2 }],
    ['Boa Constrictor', { a: '#c8b08a', b: '#6a3a22', c: '#2a1a12', belly: '#efe6d2' }, 'saddles', 2.6, 5, { thick: 2.2 }],
    ['Rosy Boa', { a: '#c8c0b4', b: '#c87a5a', c: '#a85a3a', belly: '#f0e8e0' }, 'stripes', 0.8, 2, { thick: 1.3 }],
    ['Green Tree Python', { a: '#2aa83a', b: '#f2f4e8', c: '#1a7a2a', belly: '#e8e84a' }, 'dots', 1.5, 5, { thick: 1.3 }],
    ['Kenyan Sand Boa', { a: '#e8a84a', b: '#5a3a1e', c: '#f2c870', belly: '#f8eedc' }, 'blotch', 0.5, 2, { thick: 1.4 }]
  ],
  squirrel: [
    ['Eastern Grey Squirrel', ['#8c8a86','#5a4a38','#f2efe8'], 'squirrel', 1, 4, {}],
    ['Red Squirrel', ['#b8582a','#7a3416','#f4ead8'], 'squirrel', 0.85, 4, { tufts: true }],
    ['Fox Squirrel', ['#b07a48','#5a3a20','#e8b880'], 'squirrel', 1.15, 4, {}],
    ['Black Squirrel', ['#1d1b19','#151413','#2d2a27'], 'solid', 1, 4, {}],
    ['Albino Squirrel', ['#f4f1ec','#e2dcd2','#ffffff'], 'solid', 1, 4, { eye: '#d0485a' }],
    ['Southern Flying Squirrel', ['#9a8270','#4a3a2e','#f6f2ea'], 'squirrel', 0.55, 5, { flying: true }],
    ['Eastern Chipmunk', ['#b8783e','#151210','#f4e8d0'], 'chipmunk', 0.6, 3, {}],
    ['Abert\'s Squirrel', ['#6c6c70','#7a3a1e','#f4f2ee'], 'squirrel', 1.05, 4, { tufts: true }]
  ],
  mouse: [
    ['Fancy Mouse (White)', ['#f6f3ee','#e8e2d8','#ffffff'], 'solid', 1, 1, { eye: '#d0485a' }],
    ['Fancy Mouse (Agouti)', ['#8a6a48','#4a3624','#d8c8b0'], 'ticked', 1, 1, {}],
    ['Fancy Mouse (Black)', ['#1b1a19','#2a2826','#3a3734'], 'solid', 1, 1, {}],
    ['Fancy Mouse (Pied)', ['#f6f3ee','#3a3028','#ffffff'], 'pied', 1, 1, {}],
    ['Fancy Mouse (Siamese)', ['#e8dcc8','#4a3426','#f6efe4'], 'point', 1, 2, {}],
    ['Spiny Mouse', ['#a8784a','#6a4626','#f0e6d4'], 'solid', 1.1, 2, {}],
    ['Deer Mouse', ['#9a6a40','#5a3a20','#f8f4ee'], 'bicolor', 1, 3, {}]
  ],
  rat: [
    ['Fancy Rat (Hooded)', ['#f6f3ee','#2a2622','#ffffff'], 'hooded', 1, 2, {}],
    ['Dumbo Rat', ['#a8a098','#6a6058','#f2eee8'], 'bicolor', 1, 2, { dumbo: true }],
    ['Rex Rat', ['#c8a888','#8a6a4a','#f2e8dc'], 'solid', 1, 2, {}],
    ['Hairless Rat', ['#efc4b4','#d8a898','#f8dcd0'], 'solid', 0.95, 3, { hairless: true }],
    ['Siamese Rat', ['#efe6d8','#4a3426','#f8f4ec'], 'point', 1, 2, {}],
    ['Black Berkshire Rat', ['#1b1a19','#151413','#f6f3ee'], 'bicolor', 1, 2, {}],
    ['Agouti Rat', ['#8a6a4a','#3a2a1a','#c8b49a'], 'ticked', 1.05, 2, {}],
    ['Blue Rat', ['#7a8494','#5a6474','#a8b0bc'], 'solid', 1, 2, {}]
  ],
  hamster: [
    ['Syrian Hamster (Golden)', ['#d8954a','#a8642a','#f8efe0'], 'hamster', 1.1, 2, {}],
    ['Teddy Bear Hamster', ['#e2b06a','#b8803a','#fbf2e2'], 'hamster', 1.15, 2, { long: true }],
    ['Black Bear Hamster', ['#1d1b19','#151413','#f2efe8'], 'hamster', 1.1, 2, {}],
    ['Winter White Dwarf', ['#9aa0a8','#3a3a3c','#f8f8f6'], 'dwarf', 0.75, 2, {}],
    ['Roborovski Dwarf', ['#d8b07a','#b88a50','#ffffff'], 'robo', 0.6, 3, {}],
    ['Campbell\'s Dwarf', ['#a8906a','#3a3026','#f2eee6'], 'dwarf', 0.75, 2, {}],
    ['Chinese Hamster', ['#7a6a58','#2a2420','#efe8dc'], 'dwarf', 0.8, 3, {}]
  ],
  chinchilla: [
    ['Standard Grey Chinchilla', ['#8e9298','#5a5e64','#f4f4f2'], 'chin', 1, 4, {}],
    ['White Mosaic Chinchilla', ['#f4f4f2','#9a9ea4','#ffffff'], 'mosaic', 1, 4, {}],
    ['Beige Chinchilla', ['#d8c4a8','#b8a080','#f6efe4'], 'chin', 1, 4, {}],
    ['Black Velvet Chinchilla', ['#2a2a2c','#151516','#f2f2f0'], 'chin', 1, 4, {}],
    ['Ebony Chinchilla', ['#1d1d1f','#151516','#2a2a2c'], 'solid', 1, 4, {}],
    ['Violet Chinchilla', ['#a49eb0','#7a7488','#f2f0f4'], 'chin', 1, 4, {}],
    ['Sapphire Chinchilla', ['#9aa6b8','#6a7688','#f2f4f8'], 'chin', 1, 4, {}]
  ]
};

/* ---------- parse helpers ---------- */
(function () {
  const P = PS.data.PAL;
  PS.data.CAT_BREEDS = PS.data.CAT_BREEDS_RAW.map((s, i) => {
    const [name, fur, pattern, pal, size, ears, tail, diff] = s.split('|');
    return { id: 'cat_' + i, species: 'cat', name, fur, pattern, pal: P[pal], size: +size, ears, tail, diff: +diff };
  });
  PS.data.DOG_BREEDS = PS.data.DOG_BREEDS_RAW.map((s, i) => {
    const [name, fur, pattern, pal, size, ears, snout, legs, build, tail, diff] = s.split('|');
    return { id: 'dog_' + i, species: 'dog', name, fur, pattern, pal: P[pal], size: +size, ears, snout, legs, build, tail, diff: +diff };
  });
  PS.data.BREEDS = { cat: PS.data.CAT_BREEDS, dog: PS.data.DOG_BREEDS };
  for (const sp in PS.data.VARIANTS) {
    PS.data.BREEDS[sp] = PS.data.VARIANTS[sp].map((v, i) => {
      const [name, cols, pattern, size, diff, extra] = v;
      let pal;
      if (Array.isArray(cols)) pal = { a: cols[0], b: cols[1], c: cols[2], eye: (extra && extra.eye) || '#1a1410', nose: '#2a2020' };
      else pal = Object.assign({ eye: '#151210' }, cols);
      return Object.assign({ id: sp + '_' + i, species: sp, name, pattern, pal, size, diff, fur: '1' }, extra || {});
    });
  }
})();
