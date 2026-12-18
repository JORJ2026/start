/* 100 cat breeds.
   name ; size ; coat(h hairless,s short,m medium,l long,c curly rex,w wire) ; looks ; ears(n,L large,f fold,c curl,s small,t tufted)
   ; tail(n,b bob,x none,p plume) ; head(r round,w wedge,f flat,m medium) ; legs(n,s short,l long) ; difficulty 1-5 ; eyes(g,b,a,c,o,h) ; traits */
(function (PS) {
  'use strict';
  const RAW = `Abyssinian;1;s;ruddyTicked,sorrelTicked,blueTicked;L;n;w;l;2;a;active, curious, acrobatic
Aegean;1;m;calico,bicolorRed,bicolorBlack;n;n;m;n;1;g;social, loves water and fishing
American Bobtail;1.1;m;brownTabby,silverTabby,redTabby;n;b;m;n;2;a;dog-like, loves games of fetch
American Curl;0.95;m;creamTabby,sealPoint,black;c;p;m;n;2;g;friendly, keeps kitten-like energy
American Shorthair;1;s;silverTabby,brownTabby,redTabby;n;n;r;n;1;g;easygoing, healthy and hardy
American Wirehair;1;w;redTabby,white,calico;n;n;r;n;2;a;crimped wiry coat, gentle
Arabian Mau;1;s;brownTabby,black,white;L;n;w;l;1;g;desert-hardy, loyal
Australian Mist;0.95;s;spottedBronze,spottedSilver;n;n;m;n;1;g;calm, happy indoors
Asian Smoke;1;s;black,blue;n;n;m;n;2;g;sociable, silver undercoat
Balinese;0.95;l;sealPoint,bluePoint,lilacPoint;L;p;w;n;3;b;chatty, needs company
Bambino;0.85;h;sphynx,greySkin;L;n;w;s;4;g;hairless with short legs; needs warmth and baths
Bengal;1.1;s;bengal,snowBengal;n;n;w;l;3;g;high-energy, needs lots of play
Birman;1.05;l;mittedSeal,mittedBlue;n;p;r;n;3;b;gentle, white-gloved paws
Bombay;1;s;black;n;n;r;n;1;c;mini-panther, affectionate
Brazilian Shorthair;1;s;brownTabby,tuxedo,calico;n;n;m;n;1;g;street-smart, adaptable
British Longhair;1.1;l;blue,cream,silverTabby;s;p;r;n;3;c;plush, placid
British Shorthair;1.1;s;blue,lilac,black,silverTabby;s;n;r;n;2;c;teddy-bear calm
Burmese;0.95;s;sable,champagne,blue;n;n;r;n;2;a;people-oriented, heavy for size
Burmilla;1;m;silverShaded;n;n;r;n;2;g;sweet, mascara-lined eyes
California Spangled;1.05;s;spottedSilver,spottedBronze;n;n;w;l;2;a;wild-looking, gentle
Chantilly-Tiffany;1;l;chocolate,cinnamon;n;p;r;n;2;a;soft-voiced, loyal
Chartreux;1.1;s;chartreux;n;n;r;n;1;c;quiet, smiling expression
Chausie;1.3;s;ruddyTicked,black;L;n;w;l;4;a;jungle-cat hybrid, very athletic
Colorpoint Shorthair;0.95;s;flamePoint,lynxPoint;L;n;w;n;3;b;vocal, needs attention
Cornish Rex;0.95;c;white,calico,black;L;n;w;l;3;g;wavy coat, gets cold easily
Cymric;1.05;l;brownTabby,calico;n;x;r;n;3;c;tailless longhair, bunny-hop gait
Cyprus;1;m;brownTabby,silverTabby;n;n;m;n;1;g;ancient island cat, hardy
Devon Rex;0.9;c;creamTabby,blue,tortie;L;n;w;n;3;g;pixie face, mischievous
Donskoy;1;h;sphynx,greySkin;L;n;w;n;4;g;hairless, needs skin care
Dragon Li;1;s;brownTabby;n;n;m;n;1;g;Chinese native, independent
Dwelf;0.8;h;sphynx;c;n;w;s;5;g;hairless, curled ears, short legs; delicate
Egyptian Mau;1;s;spottedSilver,spottedBronze;n;n;m;l;2;g;fastest domestic cat
European Shorthair;1;s;brownTabby,redTabby,blue;n;n;r;n;1;g;robust, independent
Exotic Shorthair;1;m;cream,blue,redTabby;s;n;f;n;3;c;flat face; watch breathing & eyes
Foldex;1;s;brownTabby,blue;f;n;r;n;3;c;folded ears, sweet
German Rex;1;c;black,redTabby;n;n;r;n;2;g;curly, lively
Havana Brown;0.95;s;havana;L;n;w;n;2;g;chocolate coat, playful
Highlander;1.2;m;spottedBrown;c;b;m;l;3;a;curled ears, bobtail, energetic
Himalayan;1.05;l;sealPoint,flamePoint,bluePoint;s;p;f;n;5;b;daily grooming essential, flat face
Japanese Bobtail;0.95;s;calico,bicolorRed,tuxedo;n;b;w;n;2;o;lucky cat, chatty
Javanese;0.95;l;lynxPoint,sealPoint;L;p;w;n;3;b;intelligent, devoted
Kanaani;1.05;s;spottedBronze;L;n;w;l;2;g;desert-wildcat look
Khao Manee;0.95;s;white;n;n;m;n;2;o;diamond eye, rare
Kinkalow;0.85;s;calico,tuxedo;c;n;m;s;3;g;short legs, curled ears
Korat;0.95;s;korat;n;n;w;n;2;g;silver-tipped blue, good luck cat
Korean Bobtail;1;s;calico,brownTabby;n;b;m;n;2;a;short kinked tail
Korn Ja;0.9;s;black;n;n;m;n;1;a;Thai black cat, vocal
Kurilian Bobtail;1.15;m;brownTabby,redTabby;n;b;m;n;2;a;pom-pom tail, hunter
LaPerm;1;c;calico,redTabby,cinnamon;n;p;w;n;2;a;loose curls, hypoallergenic-ish
Lambkin;0.85;c;white,cream;n;n;r;s;4;b;curly coat, short legs
Lykoi;0.95;s;lykoi;L;n;w;n;4;a;werewolf look, patchy coat
Maine Coon;1.4;l;brownTabby,redTabby,silverTabby,black;t;p;m;l;3;a;gentle giant, needs space & brushing
Manx;1;s;black,red,tortie;n;x;r;n;3;c;tailless, check spine health
Mekong Bobtail;0.95;s;sealPoint;n;b;w;n;2;b;Thai pointed bobtail
Minskin;0.8;h;pointSkin;L;n;r;s;4;g;tiny, fuzzy points
Minuet;0.85;l;cream,calico,blue;s;p;f;s;4;c;short legs & doll face
Munchkin;0.85;m;brownTabby,calico,tuxedo;n;n;m;s;3;g;short legs, very curious
Nebelung;1.05;l;blue;L;p;w;n;2;g;misty blue, shy at first
Norwegian Forest Cat;1.3;l;brownTabby,tuxedo,silverTabby,white;t;p;w;l;3;g;waterproof coat, climber
Ocicat;1.1;s;ocicat,spottedSilver;n;n;w;l;2;a;spotted, trainable
Ojos Azules;1;s;calico,tortie;n;n;m;n;3;b;deep-blue eyes on any coat
Oregon Rex;0.95;c;blue,black;L;n;w;n;3;g;rare curly breed
Oriental Bicolor;0.95;s;bicolorPoint,tuxedo;L;n;w;l;3;b;elegant, talkative
Oriental Longhair;0.95;l;cinnamon,ebony,lilac;L;p;w;l;3;g;silky, social
Oriental Shorthair;0.95;s;havana,ebony,lilac,redTabby;L;n;w;l;3;g;all ears, very vocal
Persian;1.05;l;white,blue,cream,red,calico;s;p;f;n;5;c;daily brushing, eye cleaning, calm
Peterbald;0.95;h;sphynx,greySkin;L;n;w;l;4;g;sleek, needs sun protection
Pixie-bob;1.2;s;spottedBrown;t;b;m;n;2;g;bobcat look, polydactyl paws
Ragamuffin;1.25;l;calico,blue,tuxedo;n;p;r;n;2;g;floppy, cuddly
Ragdoll;1.3;l;sealPoint,mittedBlue,bicolorPoint;n;p;r;n;2;b;goes limp when held
Raas;0.95;s;blue;n;n;m;n;2;g;Indonesian island cat
Russian Blue;1;s;russian;L;n;w;n;2;g;shimmering blue, shy
Russian White;1;s;white;L;n;w;n;2;g;silvery white
Sam Sawet;0.95;s;black;n;n;m;n;2;a;Thai lucky cat
Savannah;1.4;s;savannah;L;n;w;l;5;a;serval hybrid, huge energy, needs permits in places
Scottish Fold;1;s;silverTabby,blue,cream;f;n;r;n;4;c;folded ears; joint care needed
Selkirk Rex;1.1;c;blue,calico;n;p;r;n;3;c;sheep-like curls
Serengeti;1.1;s;spottedBrown,spottedSilver;L;n;w;l;3;a;long legs, big ears
Siamese;0.95;s;sealPoint,bluePoint,chocPoint,lilacPoint;L;n;w;l;3;b;loud, loving, needs company
Siberian;1.25;l;brownTabby,silverTabby,sealPoint;t;p;r;n;2;g;triple coat, dog-like
Singapura;0.8;s;sepiaTicked;L;n;r;n;2;h;smallest breed, huge eyes
Snowshoe;1;s;snowshoe;L;n;w;n;2;b;white feet, loves water
Sokoke;0.95;s;sokoke;L;n;w;l;2;a;marbled coat, very active
Somali;1;l;ruddyTicked,sorrelTicked;L;p;w;n;3;a;fox-tailed Abyssinian
Sphynx;1;h;sphynx,greySkin,pinkCalicoSkin;L;n;w;n;4;g;weekly baths, warm sweaters
Suphalak;1;s;copper;n;n;m;n;2;a;copper-brown Thai cat
Thai;0.95;s;sealPoint;L;n;w;n;2;b;old-style Siamese
Thai Lilac;0.95;s;lilac;n;n;m;n;2;g;pinkish-grey Korat cousin
Tonkinese;0.95;s;mink;n;n;m;n;2;b;aqua eyes, playful
Toybob;0.6;s;sealPoint,calico;n;b;r;n;2;b;tiny toy breed
Toyger;1.05;s;toyger;n;n;m;l;2;a;bred to look like a tiger
Turkish Angora;0.95;l;white,black,redTabby;L;p;w;l;3;o;silky, athletic
Turkish Van;1.15;m;van,vanBlack;n;p;w;n;3;a;swimming cat
Ukrainian Levkoy;1;h;greySkin;f;n;w;n;5;g;hairless with folded ears
York Chocolate;1.1;l;chocolate;n;p;m;n;2;a;rich brown, sociable
Domestic Shorthair;1;s;brownTabby,tuxedo,calico,black,redTabby,tortie;n;n;m;n;1;g;the classic moggy
Domestic Longhair;1.05;l;tortie,silverTabby,cream,black;n;p;m;n;2;g;fluffy moggy, brush weekly
Tiffanie;1;l;black,brownTabby;n;p;r;n;2;a;Asian semi-longhair
Mandalay;0.95;s;black,red;n;n;r;n;1;a;glossy Burmese cousin
Aphrodite Giant;1.3;m;bicolorRed,brownTabby;n;n;w;l;2;g;large Cypriot mountain cat`;
  PS.CAT_BREEDS = RAW.split('\n').map(line => {
    const f = line.split(';');
    return { name: f[0], size: +f[1], coat: f[2], looks: f[3].split(','), ears: f[4], tail: f[5], head: f[6], legs: f[7], diff: +f[8], eyes: f[9], traits: f[10] };
  });
})(window.PS);
