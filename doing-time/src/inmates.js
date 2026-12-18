/* rows our menus add to LockDown's: build.py makes podMenu read them */
function dtAddRows(m, f) { (m.xtra = m.xtra || []).push(f); m.rows = f(m.rows.slice()); }
function dtStrip(ctx, s, y, px) { const x0 = 266, x1 = 652; setFont(ctx, px); const w0 = ctx.measureText(s).width, k = Math.min(1, (x1 - x0 - 22) / w0), w = w0 * k + 22, x = (x0 + x1) / 2 - w / 2; ctx.fillStyle = 'rgba(40,32,10,0.88)'; ctx.fillRect(x, y, w, 18); ctx.fillStyle = '#d9b44a'; ctx.fillRect(x, y, 3, 18); txt(ctx, s, (x0 + x1) / 2, y + 13, px * k, '#f0dfa8', 'center', { outline: false, fixed: true }); }
function dtFit(ctx, s, px, w) { setFont(ctx, px, { normal: true }); if (ctx.measureText(s).width <= w) return s; while (s.length > 3 && ctx.measureText(s + '…').width > w) s = s.slice(0, -1); return s.trim() + '…'; }
function dtRows(m, r) { for (const f of m.xtra || []) r = f(r.slice()); return r; }
/* ==========================================================================
   THE HUNDRED - every inmate in DoingTime. You play one; the rest are in there
   with you. Produced by Jack Orville Rose Jr

   short | full name | age | trade | in for | temper 0 calm .. 3 short fuse |
   type | strength | speed | skin tone | hair | hair lightness | extras
   (b beard, g glasses, t tattoos) | build | height | something they say
   The first five run the pod: card table, store, collectors, chapel, old-timer.
   ========================================================================== */
const DT_CAST = `
Big Roscoe|Roscoe Tibbs|49|card-room owner|running a card room without a licence|1|gambler|4|2|24,40,30|bald|12|bt|1.3|1.08|Cards do not care who your lawyer is.
Ledger|Simon Ledgerwood|44|bookkeeper|creative bookkeeping|0|trader|2|3|26,40,66|short|30|g|0.92|1|Everything has a price. I just write it down.
Brick|Bernard "Brick" Kowalczyk|38|demolition man|collecting debts the hard way|3|quiet|5|2|22,42,62|buzz|24|t|1.32|1.1|Rent is due.
Preacher|Isaiah Monroe|61|street preacher|preaching on the courthouse steps after closing|0|chatty|2|2|22,44,26|grey|80|b|1|1.02|Every door in here opens one day. Both ways.
Old Sully|Patrick Sullivan|72|retired safecracker|one last safe|0|joker|1|1|20,44,70|grey|86|bg|0.92|0.94|I have done more time than that clock.
Moose|Maurice Lafleur|33|lumberjack|borrowing a log truck|1|joker|5|1|22,44,64|long|34|b|1.34|1.12|I do not fit the bunk. The bunk knows it.
Twitch|Tyler Dunn|24|drag racer|racing on the interstate|3|chatty|2|5|24,46,68|mohawk|46|t|0.86|0.98|Can you hear that? That buzzing? It is the lights. It is always the lights.
Professor|Alan Whitcombe|57|chemistry teacher|a moonshine lab report|0|chatty|1|2|22,38,70|grey|70|bg|0.94|1|Technically, it was a distillation exercise.
Dice|Dante Rivers|29|street hustler|loaded dice|1|gambler|3|4|22,46,34|braids|10|t|0.98|1.02|Call it in the air.
Cornbread|Calvin Beecher|41|pitmaster|selling barbecue without a permit|1|homesick|4|2|22,44,30|cap|20|b|1.24|1|They call this beans. My grandmother would sue.
Ghost|Gavin Holt|27|burglar|walking into the wrong museum|0|quiet|2|5|20,24,78|beanie|70||0.86|1.02|You did not see me.
Sparky|Luis Ortega|35|electrician|free power for the whole block|1|joker|3|3|24,46,48|curly|12|g|1|0.98|I can fix that. I can also make it worse.
Bishop|Nathan Bishop|46|chess hustler|contempt of court, twice|1|quiet|3|2|22,42,28|bald|10|bg|1|1.06|You moved too fast. People do.
Rooster|Earl Haskins|53|farmer|a cockcrow noise complaint that got out of hand|3|joker|3|3|16,52,60|mohawk|40||0.96|0.96|I get up at four. So does everybody near me.
Tank|Terrell Boone|31|linebacker|a bar, a bet and a vending machine|2|joker|5|3|22,46,30|buzz|10|t|1.34|1.1|The machine started it.
Pockets|Finn Gallagher|22|pickpocket|four wallets and a watch|0|trader|1|5|20,44,74|short|44||0.84|0.92|Check your pockets. Kidding. Check them though.
Doc|Howard Pruitt|63|veterinarian|treating people|0|quiet|2|1|22,36,66|grey|76|g|0.98|1|I am good with bites.
Diesel|Dmitri Volkov|40|trucker|hauling without a licence|2|quiet|5|2|22,36,68|buzz|36|bt|1.26|1.08|Eighteen wheels. Now I walk in a circle.
Noodles|Kenji Mori|30|ramen cook|selling soup from a closed kitchen|0|trader|2|3|28,42,62|short|8|g|0.94|0.96|Two packs, half the powder, one egg. Trust me.
Hollywood|Brent Castellane|36|stuntman|jumping a police car on film|1|chatty|3|4|26,48,56|long|52||1|1.04|Do you want the story or the director's cut?
Crank|Walter Crandall|58|mechanic|odometers|3|quiet|3|2|18,46,62|cap|60|b|1.1|1|Do not touch my stool.
Smiley|Samuel Oduya|34|street musician|busking in a bank|0|chatty|2|3|22,46,24|locs|8||0.94|1.02|They can lock up the guitar. They cannot lock up the tune.
Razor|Ray Zimmerman|45|barber|cutting hair and corners|2|chatty|2|4|24,40,64|short|14|bt|0.94|1|Sit still. That is all I ask of anyone.
Peanut|Percy Nutt|26|ballpark vendor|throwing peanuts at an umpire|1|joker|2|4|22,46,36|cap|12||0.86|0.9|He was out. Everyone saw he was out.
Hawk|Henry Blackwood|50|game warden|poaching the poachers|1|quiet|3|3|20,44,48|long|14|t|1|1.06|I can see the car park from tier five. I counted the cars.
Tiny|Tobias Grunwald|37|piano mover|a piano, a staircase, a lawsuit|0|homesick|5|1|22,42,70|bald|40|b|1.36|1.14|Sorry. Was that your foot?
Flash|Marcus Bell|23|sprinter|outrunning a ticket inspector|2|chatty|2|5|22,48,28|buzz|8||0.9|1.02|They only caught me because I stopped for a sandwich.
Gravy|Gordon Avery|47|diner cook|a grease fire and a grudge|1|joker|4|1|20,46,62|beanie|40|b|1.28|0.98|Everything is better with gravy. Even court.
Static|Leon Marsh|39|radio pirate|broadcasting without a licence|1|chatty|2|3|24,40,52|curly|18|g|0.92|1|This is Static, live from tier whatever.
Wrench|Oscar Delgado|42|plumber|a pipe that was not his|2|quiet|4|2|24,46,46|short|10|bt|1.14|0.98|That tap has dripped for nine days. I count it.
Cricket|Elliot Vane|20|skateboarder|skating the courthouse rail|1|joker|1|5|22,42,72|long|50||0.82|0.92|I landed it. Nobody ever asks if I landed it.
Bulldog|Bruno Marchetti|48|bouncer|bouncing the wrong man|3|quiet|5|2|24,46,58|buzz|14|t|1.3|0.96|You are on the list. The other list.
Shakes|Wendell Price|55|bartender|watering the whisky|1|homesick|2|2|20,42,64|grey|62|g|0.94|1|Nerves. Always had them. Spill a little, pour a little.
Cobra|Corey Braddock|32|snake handler|a python on a bus|2|quiet|3|4|24,44,54|mohawk|8|t|0.96|1.02|She was asleep. The bus panicked, not her.
Buttons|Benjamin Ashe|67|tailor|counterfeit labels|0|trader|1|1|22,38,68|grey|82|g|0.88|0.92|That hem is a crime. I would know.
Mack|Mackenzie Stroud|44|dock foreman|a container that went for a walk|2|gambler|4|2|18,48,58|beanie|30|b|1.2|1.02|Nobody lost it. It was resting.
Jukebox|Jerome Tate|51|jingle writer|humming another man's song for money|0|chatty|2|2|22,44,30|short|34|bg|1.06|1|I have a song for that. I have a song for all of it.
Lucky|Lucas Byrne|28|gambler|a winning ticket he drew himself|1|gambler|2|3|20,46,70|short|38||0.92|0.98|Tomorrow. Tomorrow is my day.
Switch|Simon Wick|25|con artist|selling the same boat five times|1|trader|2|4|24,44,60|short|20||0.9|1|Lovely boat. Had one just like it.
Hammer|Hamish McRae|43|blacksmith|horseshoes through a windscreen|3|quiet|5|2|16,50,64|long|42|b|1.28|1.06|It was a warning horseshoe.
Beans|Bartholomew Finch|30|coffee roaster|smuggling beans in a tuba|2|chatty|2|4|22,44,66|curly|28|bg|0.92|1|Day twelve without real coffee. I can hear colours.
Saint|Santiago Cruz|36|roofer|unpaid fines, forty of them|0|homesick|3|3|24,46,44|short|8|bt|1|0.98|My boy turns six in March. I will be there in March.
Yardbird|Franklin Yardley|59|saxophone player|playing at three in the morning|1|chatty|2|1|22,42,28|cap|50|b|1|1|Three in the morning is when the note is right.
Frosty|Fabian Frost|33|ice cream man|an ice cream turf war|2|joker|3|3|20,36,76|short|74||1.04|1|He had the chimes on MY street.
Gator|Gabriel Thibodeaux|40|swamp guide|an alligator in a hotel pool|1|joker|4|3|20,48,54|long|22|bt|1.06|1.04|It was a nice pool. He liked it.
Domino|Darnell Minor|27|pizza courier|knocking over a whole scooter row|1|joker|2|5|22,46,32|curly|8||0.9|0.98|One. I bumped ONE.
Grumps|Gerald Umpleby|70|postmaster|steaming open a letter|3|quiet|1|1|20,40,68|grey|84|g|0.94|0.94|No.
Kicks|Kiran Desai|24|sneaker reseller|five hundred fake pairs|1|trader|2|4|24,44,40|short|8|g|0.9|0.96|Those slides are a size too big. I can help with that.
Anvil|Anders Lindgren|39|ironworker|a crane after hours|2|quiet|5|2|22,38,72|buzz|62|bt|1.3|1.1|View was good. Worth it.
Maps|Martin Aldous Peake|54|surveyor|moving a boundary by one metre|0|quiet|2|2|22,38,64|short|44|g|0.92|1.02|Forty-one steps to the phones. Thirty-nine if you cut the corner.
Socks|Sean O'Keefe|29|laundromat owner|it was never about the laundry|0|joker|2|3|18,48,72|short|34||0.94|0.96|Where do they go? I know where they go.
Torch|Theo Archer|31|fire juggler|juggling fire at a petrol station|2|chatty|3|4|22,46,60|mohawk|50|t|0.96|1|In hindsight, the location.
Biscuit|Barnaby Crisp|45|baker|short weight on a thousand loaves|0|homesick|3|1|20,44,70|cap|30||1.22|0.96|A dozen is thirteen. I learned that late.
Viper|Victor Pereira|34|motorcycle racer|two hundred in a school zone, empty, at night|2|quiet|3|5|24,46,46|short|6|t|0.92|1|Ask me about the bike. Do not ask me about the corner.
Pops|Otis Freeman|68|boxing trainer|a fight he did not start and did finish|1|chatty|3|2|22,42,26|grey|78|b|1|0.96|Hands up, chin down. Best advice there is, in or out.
Jinx|Jasper Inkley|22|apprentice magician|making a real car disappear|1|joker|1|4|22,42,74|long|16||0.84|0.96|The trick is I cannot tell you where it is. Really. I cannot.
Rhino|Ronan Hines|35|rugby prop|a doorway that was too narrow|3|joker|5|2|20,46,64|bald|30|b|1.36|1.02|I go forward. It is the only gear.
Whisper|Wesley Purdue|41|librarian|late returns, nineteen years of them|0|quiet|1|2|22,40,36|short|14|g|0.9|1|Shh.
Cash|Cassius Hale|38|pawnbroker|buying back his own stolen goods|1|trader|3|3|22,44,34|bald|10|b|1.06|1.02|I can give you two soups. Two and a half if you stop talking.
Pickles|Pascal Lemaire|49|deli owner|a vat of something that was not pickles|1|joker|3|2|24,42,62|short|26|b|1.16|0.96|They were mostly pickles.
Zip|Zachary Pryor|21|bike messenger|through a parade, not around it|2|chatty|1|5|22,46,52|cap|20||0.84|0.96|I was late. The parade was slow.
Boomer|Boris Meredith|46|fireworks seller|the eleventh of July|2|chatty|4|2|20,48,62|curly|48|b|1.2|1|WHAT? Speak up. Fireworks.
Cashew|Casimir Nowak|33|squirrel rehabilitator|a car full of squirrels|0|homesick|2|3|22,40,70|long|38|g|0.92|1|Somebody is feeding them. I hope somebody is feeding them.
Link|Lincoln Achebe|37|locksmith|showing people how easy it is|0|trader|2|3|22,46,26|short|8|g|0.96|1|That lock? Four seconds. I am only saying.
Bruiser|Bradley Usher|30|amateur wrestler|an unlicensed ring in a car park|3|joker|5|3|20,48,66|buzz|44|t|1.28|1.04|From the top rope! What top rope? Any top rope.
Sleepy|Stanley Pell|52|night watchman|sleeping through a robbery|0|quiet|3|1|22,42,50|grey|58||1.12|1|Hm? Is it count?
Ace|Asa Calloway|43|card dealer|a fifth ace|1|gambler|2|4|22,44,38|short|10|b|0.94|1.02|Nobody has ever proved which sleeve.
Taco|Tomas Quintero|28|food truck cook|parking in the mayor's space, daily|0|joker|3|3|24,46,46|cap|8||1.08|0.94|Best corner in the city. Worth every ticket.
Splinter|Spencer Lind|50|carpenter|a deck that fell on a wedding|1|quiet|3|2|20,42,66|short|48|b|1|1.02|Nobody was hurt. The cake was hurt.
Bolt|Blake Olten|26|electrics thief|copper, mostly|2|chatty|2|5|22,44,62|buzz|30|t|0.88|0.98|Do you know what is in that wall? I know what is in that wall.
Magpie|Mateo Pires|32|antiques dealer|a candlestick with a church's name on it|0|trader|1|4|24,44,54|long|10||0.88|0.96|Ooh. Where did you get that?
Coach|Curtis Oakley|56|basketball coach|throwing a chair, then the other chairs|2|chatty|3|2|22,44,30|bald|20|g|1.1|1.08|Box out! You have to box OUT!
Rusty|Russell Tyne|48|scrap dealer|a bronze statue, in pieces|2|trader|4|2|14,54,66|long|46|b|1.12|1|It was only a small statue.
Echo|Ezekiel Cole|24|beatboxer|noise after midnight|0|chatty|1|4|22,46,34|locs|8||0.86|0.98|Boots, cats. Boots, cats. Sorry. Habit.
Stretch|Solomon Reach|29|basketball player|a dunk that took the backboard home|0|joker|3|4|22,46,28|buzz|8||0.92|1.18|The ceiling in here is low. I have checked.
Mumbles|Murray Bledsoe|60|auctioneer|selling a bridge|1|quiet|2|1|20,42,64|grey|70|b|1.04|0.96|Mm hm mm hm two soups do I hear three.
Fuse|Felix Huseby|34|demolition engineer|the wrong building|3|quiet|3|3|22,40,70|short|64|g|0.94|1|Right street. Right number. Wrong city.
Chips|Charles Ippolito|41|casino host|a pocket full of hundreds|1|gambler|3|2|24,44,58|short|12|b|1.16|0.98|House always wins. I was not the house.
Muddy|Marvin Waters|57|harmonica player|missing a court date for a festival|0|homesick|2|2|22,42,26|cap|40|b|1|1|Low and slow. That is how you do a year.
Scooter|Scott Eversole|23|delivery rider|a golf cart on the motorway|1|joker|2|5|20,46,72|curly|46||0.88|0.94|It had indicators. I used them.
Granite|Graham Knight|45|quarryman|a load of kerbstones|2|quiet|5|1|20,40,60|bald|30|b|1.34|1.06|Mm.
Duke|Dukagjin Berisha|39|boxing promoter|selling tickets to a fight that never was|2|chatty|4|2|24,42,62|short|16|b|1.18|1.02|Picture it. You and him. Saturday. Twenty soups a seat.
Ziggy|Zbigniew Wrona|36|accordion player|an accordion full of cigarettes|0|joker|2|3|22,40,70|curly|36|g|0.96|1|It still played. Mostly.
Parsley|Peter Arsley|47|market gardener|not parsley|0|quiet|2|2|20,46,62|long|52|b|0.94|1.02|The yard gets six hours of sun. Such a waste.
Knuckles|Nicholas Ulm|33|bare-knuckle fighter|a purse with no taxes paid on it|3|quiet|5|4|22,42,64|buzz|20|t|1.16|1.02|I do not start. Ask anyone I finished.
Tick|Tariq Sabry|42|watchmaker|a very good copy|0|quiet|1|2|26,44,46|short|12|bg|0.9|0.98|That clock is four minutes slow. Four minutes, every day.
Bananas|Barrett Ansell|27|zoo keeper|letting the monkeys vote|1|joker|2|4|22,44,64|curly|30||0.94|0.98|They voted to leave. I respected it.
Judge|Julius Whitaker|64|paralegal|acting as a judge for three weeks|1|chatty|2|1|22,42,30|grey|80|g|1.04|1.04|Objection. No? Nobody? Fine.
Slim|Silas Limbaugh|35|rodeo rider|a bull in a car park|2|chatty|3|4|20,48,60|cap|34||0.84|1.1|Eight seconds. I can do anything for eight seconds.
Puddles|Paul Uddin|31|swimming instructor|a fountain, at noon, in full kit|0|homesick|3|3|26,44,44|short|8||1|1|It was thirty-six degrees. Look me in the eye.
Wolf|Wolfgang Reuter|52|long-haul sailor|a boat that came back with a different name|2|quiet|4|2|20,44,62|long|60|bt|1.12|1.06|The sea does not have a count.
Nickels|Nikolai Petrov|48|arcade owner|fixing the claw machine|1|gambler|3|2|22,40,68|short|40|g|1.1|0.98|One in forty. That is generous for a claw.
Trigger|Trevor Eggers|25|paintball champion|repainting a traffic warden|3|joker|2|5|20,48,70|mohawk|60||0.9|0.96|Washable. It was WASHABLE.
Sugar|Sullivan Garr|44|candy maker|a tax on sugar he did not mention|0|chatty|3|1|22,44,32|bald|12|b|1.3|1|Sweet dreams, tier. Somebody has to say it.
Compass|Conrad Passmore|66|tour guide|losing a tour group, twice|0|chatty|1|2|20,42,68|grey|86|b|0.92|1|If you look to your left, you will see a wall.
Fidget|Francis Idget|21|locksmith's apprentice|practising on the neighbours|2|chatty|1|5|22,42,70|short|26|g|0.82|0.92|What does this do? What does this one do?
Meatball|Marco Balestra|37|wedding singer|one wedding too many, all of them his|1|homesick|4|2|24,46,56|short|10|b|1.28|0.94|I loved them all. The law does not count that.
Rocket|Rohan Keane|26|parkour runner|the roof of the town hall|1|chatty|3|5|24,44,42|buzz|8||0.92|1|I could get up there. To the rail. I will not. I could.
Marbles|Magnus Arble|62|toy maker|a thousand marbles, one escalator|0|joker|2|1|22,40,66|curly|80|bg|1.02|0.96|Every one of them rolled the right way.
Iron Mike|Michael Ferro|50|powerlifter|lifting the wrong end of a car|2|joker|5|1|22,44,58|bald|30|bt|1.36|1|Spot me. No, really, stand there, it helps.
`.trim().split('\n').map((l, i) => {
  const [short, full, age, job, crime, temper, type, str, spd, skin, hair, hairL, x, bw, bh, quote] = l.split('|');
  return { cid: 'i' + String(i).padStart(2, '0'), short, full, age: +age, job, crime, temper: +temper, type, str: +str, spd: +spd, skin: skin.split(',').map(Number), style: hair, hairL: +hairL, beard: x.includes('b'), glasses: x.includes('g'), tat: x.includes('t'), bw: +bw, bh: +bh, quote };
});
const DT_BY = Object.fromEntries(DT_CAST.map(c => [c.cid, c]));
const DT_ROLE = { lou: 'i00', quill: 'i01', nails: 'i02', deacon: 'i03', pike: 'i04' };
const DT_TEMPER = ['Calm', 'Easy-going', 'Touchy', 'Short fuse'];

/* LockDown's household leaves; the hundred move in. The engine keeps people in SURVIVORS, so they go there. */
(function () {
  for (const k of Object.keys(SURVIVORS)) delete SURVIVORS[k];
  const RIG = { bald: 'bald', buzz: 'bald', long: 'pony', locs: 'pony', braids: 'pony', cap: 'cap', beanie: 'beanie', grey: 'grey', curly: 'bob', mohawk: 'bald', short: 'cap' };
  for (const c of DT_CAST) SURVIVORS[c.cid] = {
    name: c.full, short: c.short, age: c.age, role: c.job, bio: 'In for ' + c.crime + '. "' + c.quote + '"', hue: [22, 80, 50], skin: c.skin, hair: c.hairL,
    skill: DT_TEMPER[c.temper], trait: '', flaw: '', tool: 'Nothing but his hands', st: { spd: c.spd, str: c.str, stl: c.spd > 3 ? 4 : 3, luck: 3, cook: 2, med: 2, res: 3, noise: c.bw > 1.2 ? 4 : 2 },
    b: { h: c.bh, w: c.bw, hair: RIG[c.style] || 'cap', acc: 'jacket' }
  };
  SURV_ORDER.splice(0, SURV_ORDER.length, ...DT_CAST.map(c => c.cid)); DEFAULT_GROUP.splice(0, DEFAULT_GROUP.length, 'i05');
})();

function dtDress(p, c) { Object.assign(p, { cid: c.cid, name: c.short, type: c.type, skin: c.skin[2], hair: c.hairL, look: { style: c.style, beard: c.beard, glasses: c.glasses, tat: c.tat, bw: c.bw, bh: c.bh, hairL: c.hairL, skin: c.skin } }); return p; }
/* fill the hundred beds: whoever you are not */
function dtFill(people, meId, rng) {
  const bosses = Object.values(DT_ROLE), rest = rng.sh ? rng.sh(DT_CAST.slice()) : DT_CAST.slice(); for (let i = rest.length - 1; i > 0; i--) { const j = rng.i(0, i);[rest[i], rest[j]] = [rest[j], rest[i]]; }
  const pool = rest.filter(c => c.cid !== meId && bosses.indexOf(c.cid) < 0);
  for (const p of people) { const want = p.role && DT_ROLE[p.role]; const c = want && want !== meId ? DT_BY[want] : pool.pop(); if (c) dtDress(p, c); if (p.role === 'cellie' || !p.role) p.type = DT_BY[p.cid].type; }
  return people;
}
(function () {
  const base = podPeople; podPeople = function (st, rng) { return dtFill(base(st, rng), (st.me && DT_BY[st.me.id]) ? st.me.id : dtWho(), rng); };
  const P = PodScene.prototype;
  const lf = P.lookFor; P.lookFor = function (n) { const c = DT_BY[n && n.cid]; return c ? dtDress({}, c).look : lf.call(this, n); };
  // the first thing he says to you is his own
  const il = P.introLine; P.introLine = function (n) { const c = DT_BY[n.cid]; if (!c || (n.role && n.role !== 'cellie')) return il.call(this, n); return (n.role === 'cellie' ? 'Other bunk is mine. ' : '') + c.short + '. In for ' + c.crime + '. ' + c.quote; };
  const cl = P.chatLine; P.chatLine = function (n) { const c = DT_BY[n.cid]; return c && Math.random() < 0.3 ? c.quote : cl.call(this, n); };
  // people move about the jail instead of being replaced by strangers
  P.yearTurnover = function (d) {
    const st = this.st, pool = st.people.filter(p => !p.role && p.t <= 5 && !p.plot); if (pool.length < 2 || Math.random() > 0.35) return;
    const a = pool[Math.floor(Math.random() * pool.length)], b = pool[Math.floor(Math.random() * pool.length)]; if (a === b) return;
    for (const k of ['ht', 'c', 'b']) { const v = a[k]; a[k] = b[k]; b[k] = v; } a.path = []; b.path = [];
    if (a.met) st.year.log.push({ d: d || st.year.cur, t: a.name + ' got moved to tier ' + a.ht + '.' });
  };
  // a new jail, but the same hundred get moved around the same five places: they remember you
  const tr = P.transfer;
  P.transfer = function (f) {
    const st = this.st, mem = {}; for (const n of st.people) if (n.cid) mem[n.cid] = { met: n.met, resp: n.resp, anger: num(n.anger), fw: n.fw, fl: n.fl }; for (const n of st.people) n.resp = Math.min(n.resp, 0);
    tr.call(this, f); let k = 0; for (const n of st.people) { const m = mem[n.cid]; if (m && m.met) { Object.assign(n, { met: true, resp: m.resp * 0.7, anger: m.anger > 2 ? 1 : 0, fw: m.fw, fl: m.fl }); k++; } }
    st.stats.met = k; const o = Game.ov[Game.ov.length - 1]; if (k && o) Game.note(k + (k === 1 ? ' face you know was' : ' faces you know were') + ' moved here too.', 5);
  };
  // a year saved before the hundred arrived
  const un = Year.unpack; Year.unpack = function (s) {
    const st = un.call(this, s); if (!st || !st.people) return st;
    if (!DT_BY[st.me.id]) { st.me.id = dtWho(); st.me.name = DT_BY[st.me.id].short; }
    if (!st.people[0].cid) { dtFill(st.people, st.me.id, new RNG(st.seed || 7)); for (const n of st.people) { n.mate = null; n.friend = false; } for (const o of st.outside || []) o.sid = null; }
    st.me.look = P.lookOf(st.me.id); return st;
  };
})();
