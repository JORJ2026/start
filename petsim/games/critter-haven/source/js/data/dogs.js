/* 100 dog breeds.
 name ; height(m) ; body length ratio ; legs(n,s short,l long) ; snout(s short,m,l long,x very long) ; ears(p prick,d drop,s semi,b bat,L long,r rose,f button)
 ; tail(c curl,l long,d docked,o otter,p plume,s sickle,b bob,w whip) ; coat(s,m,l,c curly,w wire,d double/fluffy,h hairless) ; looks ; difficulty ; eyes(b brown,u blue,a amber,o odd) ; traits */
(function (PS) {
  'use strict';
  const RAW = `Labrador Retriever;0.57;1.1;n;m;d;o;s;black,yellow,chocolate;1;b;friendly, food-motivated, loves water
German Shepherd;0.6;1.2;n;l;p;p;d;shepherd,sableShepherd,black;3;b;loyal, needs a job and training
Golden Retriever;0.58;1.1;n;m;d;p;m;golden,cream,redGold;1;b;gentle, eager to please
French Bulldog;0.3;1.0;s;s;b;b;s;fawnMask,brindle,cream;3;b;flat face; avoid heat
Bulldog;0.36;1.1;s;s;r;b;s;brindleWhite,redWhite,fawnMask;4;b;wrinkle care, overheats easily
Standard Poodle;0.55;1.0;l;l;d;d;c;black,white,apricot;3;b;brilliant, needs grooming
Miniature Poodle;0.33;1.0;n;l;d;d;c;apricot,black,silver;3;b;smart, playful
Toy Poodle;0.25;1.0;n;l;d;d;c;apricot,white,chocolate;3;b;tiny & clever
Beagle;0.36;1.1;n;m;L;s;s;tricolor,lemonWhite;2;b;nose-driven, howls
Rottweiler;0.63;1.1;n;m;f;d;s;blackTan;4;b;powerful guardian, needs training
German Shorthaired Pointer;0.6;1.1;l;l;d;d;s;liverWhite,liver;3;b;tireless hunter
Dachshund;0.22;1.9;s;l;d;l;s;red,blackTan,blueMerle;2;b;brave, protect its back
Pembroke Welsh Corgi;0.27;1.6;s;m;b;b;d;sableWhite,redWhite,tricolor;2;b;herding fluff, sheds a lot
Cardigan Welsh Corgi;0.29;1.7;s;m;b;p;d;blueMerle,brindleWhite,tricolor;2;b;long-tailed corgi
Australian Shepherd;0.53;1.1;n;m;s;b;l;blueMerle,redMerle,tricolor;4;o;very high energy herder
Yorkshire Terrier;0.2;1.1;n;m;p;l;l;grizzle;3;b;tiny terrier, silky coat
Boxer;0.59;1.0;n;s;f;d;s;fawnMask,brindle,white;3;b;bouncy clown
Cavalier King Charles Spaniel;0.32;1.1;n;m;L;p;l;blackTanWhite,redWhite,tricolor;2;b;affectionate lapdog
Doberman Pinscher;0.68;1.05;l;l;p;d;s;blackTan,liver;4;b;sleek and alert
Great Dane;0.8;1.05;l;l;d;w;s;fawnMask,harlequin,black;4;b;gentle giant, short lifespan
Miniature Schnauzer;0.33;1.0;n;m;f;d;w;silver,blackTan,black;2;b;bearded, vocal
Giant Schnauzer;0.65;1.0;n;m;f;d;w;black,silver;4;b;big, needs work
Siberian Husky;0.56;1.15;n;m;p;p;d;wolfGrey,redHusky,blackWhite;4;u;escape artist, needs running
Alaskan Malamute;0.62;1.15;n;m;p;p;d;wolfGrey,silver;4;b;freight dog, heavy shedder
Bernese Mountain Dog;0.66;1.15;n;m;d;p;l;bernese;3;b;tricolor gentle giant
Shih Tzu;0.25;1.3;s;s;L;c;l;redWhite,blackWhite,golden;3;b;lion dog, daily brushing
Boston Terrier;0.4;1.0;n;s;b;b;s;tuxedo,brindleWhite;2;b;American gentleman
Pomeranian;0.2;1.0;n;m;p;c;d;red,cream,black;3;b;fluffy, bold
Havanese;0.25;1.2;n;m;L;c;l;cream,white,blackWhite;2;b;cheerful companion
Shetland Sheepdog;0.37;1.1;n;l;s;p;l;sableWhite,tricolor,blueMerle;3;b;sensitive herder
Border Collie;0.53;1.15;n;l;s;p;m;blackWhite,redWhite,blueMerle;5;o;smartest breed, needs constant work
Rough Collie;0.6;1.15;n;x;s;p;l;sableWhite,tricolor,blueMerle;3;b;Lassie-type
Brittany;0.5;1.0;n;m;d;b;m;liverWhite,lemonWhite;3;a;bird dog
English Springer Spaniel;0.51;1.1;n;m;L;d;m;liverWhite,blackWhite;3;b;bouncy, loves water
American Cocker Spaniel;0.37;1.0;n;m;L;d;l;golden,black,redWhite;3;b;merry, ear care
English Cocker Spaniel;0.4;1.05;n;m;L;d;m;redGold,blueTick,black;3;b;busy tail, sweet
Mastiff;0.8;1.2;n;s;f;l;s;fawnMask,brindle;4;b;huge, drools
Cane Corso;0.66;1.1;n;s;f;d;s;black,blueGrey,fawnMask;5;b;serious guardian, experts only
Chihuahua;0.18;1.1;n;s;b;s;s;fawn,cream,blackTan;2;b;tiny, feisty, gets cold
Pug;0.3;1.0;n;s;r;c;s;fawnMask,black;3;b;snorer, watch weight & breathing
Maltese;0.22;1.2;n;m;L;p;l;white;3;b;silky white lapdog
Bichon Frise;0.27;1.1;n;m;d;p;c;white;3;b;powder puff, grooming
Weimaraner;0.65;1.1;l;l;d;d;s;silver;4;a;grey ghost, separation anxiety
Vizsla;0.6;1.05;l;l;d;d;s;irishRed,ridgeback;4;a;velcro dog, very energetic
Rhodesian Ridgeback;0.66;1.1;l;l;d;l;s;ridgeback,redGold;4;a;lion hunter, independent
Basset Hound;0.35;2.0;s;l;L;s;s;tricolor,lemonWhite;3;b;long ears, low rider
Bloodhound;0.65;1.15;n;l;L;l;s;liver,blackTan;4;b;best nose, drools
Newfoundland;0.7;1.15;n;m;d;l;l;black,chocolate;4;b;water rescue giant
Saint Bernard;0.75;1.15;n;m;d;l;m;stBernard;4;b;mountain rescue, drools
Great Pyrenees;0.75;1.1;n;m;d;p;l;white;4;b;livestock guardian
Akita;0.66;1.1;n;m;p;c;d;urajiro,brindle,white;4;b;dignified, strong-willed
Shiba Inu;0.39;1.05;n;m;p;c;d;urajiro,sesame,blackTan;4;b;cat-like, stubborn
Chow Chow;0.5;1.0;n;s;p;c;d;red,black,cream;4;b;lion mane, aloof
Shar-Pei;0.48;1.0;n;s;f;c;s;fawn,cream,black;4;b;wrinkles need cleaning
Samoyed;0.55;1.05;n;m;p;c;d;white,cream;3;b;smiling snowball
Dalmatian;0.58;1.05;n;l;d;l;s;dalmatian;3;b;firehouse dog, high energy
Whippet;0.5;1.05;l;x;r;w;s;brindle,blackWhite,fawn;2;b;sprinter, couch potato
Greyhound;0.73;1.05;l;x;r;w;s;brindle,black,blueGrey;2;b;45 mph, then naps
Italian Greyhound;0.36;1.05;l;x;r;w;s;blueGrey,fawn,red;3;b;delicate legs, chilly
Afghan Hound;0.7;1.05;l;x;L;s;l;cream,black,golden;4;b;glamorous, aloof
Borzoi;0.76;1.05;l;x;r;l;l;white,golden,redWhite;4;b;Russian wolfhound
Irish Wolfhound;0.86;1.15;l;l;r;l;w;grey,wheaten;4;b;tallest breed, gentle
Bull Terrier;0.55;1.05;n;l;p;l;s;white,brindleWhite;4;b;egg-shaped head, clown
Staffordshire Bull Terrier;0.38;1.0;n;s;r;l;s;brindle,blueGrey,redWhite;3;b;nanny dog, muscular
American Staffordshire Terrier;0.47;1.05;n;s;r;l;s;blueGrey,brindleWhite,fawn;3;b;confident, strong
Jack Russell Terrier;0.3;1.1;n;m;f;d;s;tricolor,lemonWhite;4;b;tireless, digs everything
West Highland White Terrier;0.28;1.1;s;m;p;s;w;white;2;b;Westie, sassy
Scottish Terrier;0.26;1.3;s;l;p;s;w;black,wheaten;3;b;dignified Scottie
Cairn Terrier;0.27;1.2;s;m;p;s;w;wheaten,grey;2;b;Toto from Oz
Airedale Terrier;0.58;1.0;l;l;f;d;w;blackTan;3;b;king of terriers
Wire Fox Terrier;0.39;1.0;n;l;f;d;w;tricolor;3;b;fearless, bouncy
Border Terrier;0.35;1.1;n;m;f;l;w;grizzle,red;2;b;otter-headed worker
Bedlington Terrier;0.41;1.05;l;l;L;l;c;silver;3;b;lamb-like look
Soft-coated Wheaten Terrier;0.47;1.0;n;m;f;d;l;wheaten;3;b;silky, bouncy greeting
Miniature Pinscher;0.29;1.0;n;m;p;d;s;blackTan,red;3;b;king of toys
Papillon;0.25;1.1;n;m;b;p;l;redWhite,blackTanWhite;2;b;butterfly ears
Pekingese;0.21;1.4;s;s;L;p;l;golden,fawnMask;4;b;flat face, regal
Lhasa Apso;0.26;1.3;s;s;L;c;l;golden,cream;3;b;temple sentinel
Japanese Chin;0.24;1.0;n;s;L;p;l;blackWhite,redWhite;3;b;cat-like toy dog
Basenji;0.42;1.0;n;m;p;c;s;redWhite,blackTanWhite,brindleWhite;3;b;barkless, yodels
Australian Cattle Dog;0.48;1.1;n;m;p;l;s;cattleBlue,redMerle;4;b;tough herder, nips heels
Old English Sheepdog;0.58;1.05;n;m;d;b;l;oes;4;b;shaggy, heavy grooming
Belgian Malinois;0.62;1.05;n;l;p;l;s;shepherd,fawnMask;5;b;working dog, extreme drive
Leonberger;0.75;1.15;n;m;d;l;l;golden,redGold;4;b;lion-like giant
Portuguese Water Dog;0.53;1.05;n;m;d;p;c;black,blackWhite;3;b;fisherman's dog
Labradoodle;0.55;1.1;n;m;d;l;c;cream,apricot,chocolate;2;b;friendly, low shedding
Goldendoodle;0.55;1.1;n;m;d;l;c;golden,apricot,cream;2;b;goofy, fluffy
Cockapoo;0.35;1.05;n;m;L;l;c;apricot,black,cream;2;b;cuddly, adaptable
Irish Setter;0.66;1.1;l;l;L;l;m;irishRed;3;b;red rocket
English Setter;0.63;1.1;l;l;L;l;m;beltonBlue,liverWhite;3;b;gentle bird dog
Nova Scotia Duck Tolling Retriever;0.49;1.1;n;m;d;p;m;redGold;3;a;fox-like lure dog
Flat-Coated Retriever;0.6;1.15;n;l;d;l;m;black,liver;3;b;Peter Pan retriever
Chesapeake Bay Retriever;0.6;1.1;n;m;d;o;w;chocolate,wheaten;3;a;waterproof wavy coat
Keeshond;0.45;1.0;n;m;p;c;d;wolfGrey;3;b;spectacled barge dog
Norwegian Elkhound;0.51;1.0;n;m;p;c;d;wolfGrey,silver;3;b;moose hunter
Xoloitzcuintli;0.5;1.05;n;l;b;w;h;xolo;3;a;hairless Aztec dog, skin care
Chinese Crested;0.3;1.1;n;l;b;w;h;crested;3;b;hairless with silky crest
Bluetick Coonhound;0.63;1.1;n;l;L;s;s;blueTick;3;b;baying scent hound
English Pointer;0.65;1.1;l;l;d;w;s;liverWhite,lemonWhite;3;b;classic point stance
Mixed Breed;0.5;1.1;n;m;s;l;s;golden,blackTan,brindle,blackWhite,redWhite;1;b;one of a kind, hardy`;
  PS.DOG_BREEDS = RAW.split('\n').map(line => {
    const f = line.split(';');
    return { name: f[0], height: +f[1], build: +f[2], legs: f[3], snout: f[4], ears: f[5], tail: f[6], coat: f[7], looks: f[8].split(','), diff: +f[9], eyes: f[10], traits: f[11] };
  });
})(window.PS);
