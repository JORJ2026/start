/* FreePlay - ArcadeSim: RetroArch on the televisions. The cores in retroarch/ are RetroArch 1.22.2's own
   browser builds (libretro/RetroArch, GPL version 3). You bring the game files. Produced by Jack Orville Rose Jr */
'use strict';
const CORES = [ // which consoles, core, core's full name, file types, start-up files the machine needs [file, what it is, needed?]
  [/^(Nintendo Famicom \/ NES|NES front|Sharp Twin|NES top|AV Famicom|Dendy|NES Classic|Analogue Nt)/, 'fceumm', 'FCEUmm', 'nes unf unif zip'],
  [/^Famicom Disk System/, 'fceumm', 'FCEUmm', 'fds zip', [['disksys.rom', 'Famicom Disk System start-up file', 1]]],
  [/^(Super Famicom|Super NES|New-Style Super|Nintendo Satellaview|Analogue Super Nt)/, 'snes9x', 'Snes9x', 'sfc smc swc fig bs zip', [['BS-X.bin', 'Satellaview start-up file, for .bs files', 0]]],
  [/^(Sega CD|Wondermega|Sega CDX|Pioneer LaserActive)/, 'genesis_plus_gx', 'Genesis Plus GX', 'cue bin iso chd', [['bios_CD_U.bin', 'US Sega CD start-up file', 0], ['bios_CD_E.bin', 'European Mega-CD start-up file', 0], ['bios_CD_J.bin', 'Japanese Mega-CD start-up file', 0]], 'multi'],
  [/^Sega 32X/, 'picodrive', 'PicoDrive', '32x bin zip'],
  [/^(Sega Mega Drive|Sega Genesis|Sega Nomad|Analogue Mega Sg|Sega Pico)/, 'genesis_plus_gx', 'Genesis Plus GX', 'md gen smd bin zip'],
  [/^(Sega Mark III|Sega Master|Sega SG-1000|Sega Game Gear)/, 'genesis_plus_gx', 'Genesis Plus GX', 'sms gg sg bin zip'],
  [/^(Nintendo Game Boy$|Game Boy Pocket|Game Boy Light|Nintendo Game Boy Color|ModRetro Chromatic)/, 'gambatte', 'Gambatte', 'gb gbc zip'],
  [/^(Nintendo Game Boy Advance|Game Boy Advance|Game Boy Micro|Analogue Pocket)/, 'mgba', 'mGBA', 'gba gb gbc zip'],
  [/^(Sony PlayStation$|Net Yaroze|PS one|PlayStation Classic|SuperStation One)/, 'pcsx_rearmed', 'PCSX ReARMed', 'cue bin img chd pbp exe', [['scph5501.bin', 'US PlayStation start-up file. Works without it, but some games need it', 0], ['scph5500.bin', 'Japanese PlayStation start-up file', 0], ['scph5502.bin', 'European PlayStation start-up file', 0]], 'multi'],
  [/^NEC PC Engine SuperGrafx/, 'geargrafx', 'Geargrafx', 'sgx pce zip'],
  [/^(PC Engine CD|PC Engine Duo|Analogue Duo)/, 'mednafen_pce_fast', 'Beetle PCE Fast', 'cue bin chd pce', [['syscard3.pce', 'CD-ROM² System Card 3 file', 1]], 'multi'],
  [/^(NEC PC Engine|TurboGrafx-16|PC Engine|NEC Turbo)/, 'mednafen_pce_fast', 'Beetle PCE Fast', 'pce zip'],
  [/^(SNK Neo Geo Pocket|Neo Geo Pocket)/, 'mednafen_ngp', 'Beetle NeoPop', 'ngp ngc zip'],
  [/^(Bandai WonderSwan|SwanCrystal)/, 'mednafen_wswan', 'Beetle Cygne', 'ws wsc zip'],
  [/^Virtual Boy/, 'mednafen_vb', 'Beetle VB', 'vb vboy bin zip'],
  [/^Atari Lynx/, 'handy', 'Handy', 'lnx o zip', [['lynxboot.img', 'Lynx start-up file. Some games need it', 0]]],
  [/^(ColecoVision)/, 'gearcoleco', 'Gearcoleco', 'col cv bin rom zip', [['colecovision.rom', 'ColecoVision start-up file', 1]]],
  [/^(Magnavox Odyssey 2|Philips Videopac)/, 'o2em', 'O2EM', 'bin zip', [['o2rom.bin', 'Odyssey 2 start-up file', 1], ['g7400.bin', 'Videopac+ G7400 start-up file', 0]]],
  [/^Fairchild Channel F/, 'freechaf', 'FreeChaF', 'bin chf zip', [['sl31253.bin', 'Channel F start-up file, part 1', 1], ['sl31254.bin', 'Channel F start-up file, part 2', 1]]],
  [/^Vectrex/, 'vecx', 'vecx', 'vec bin zip'],
  [/^(3DO|GoldStar 3DO|Panasonic 3DO)/, 'opera', 'Opera', 'iso chd cue bin', [['panafz10.bin', 'Panasonic FZ-10 start-up file', 1]], 'multi'],
  [/^(Neo Geo CD)/, 'neocd', 'NeoCD', 'cue bin chd', [['neocd.bin', 'Neo Geo CD start-up file', 1], ['000-lo.lo', 'Neo Geo CD zoom table file', 1]], 'multi'],
  [/^(SNK Neo Geo AES|Neo Geo X|Neo Geo mini)/, 'fbalpha2012_neogeo', 'FB Alpha 2012 Neo Geo', 'zip', [['neogeo.zip', 'Neo Geo system set', 1]]],
  [/^Nintendo Game & Watch/, 'gw', 'Game & Watch', 'mgw'],
  [/^(Commodore 64|C64 Direct|THEC64)/, 'vice_x64', 'VICE x64', 'd64 t64 tap prg crt zip'],
  [/^Bandai Tamagotchi/, 'tamalibretro', 'TamaLIBretro', 'b bin'],
  [/^(Atari Home Pong|Atari Super Pong|Atari Video Pinball|Atari Stunt)/, 'dice', 'DICE', 'zip'],
];
const NATIVE = [ // cores that exist for desktop RetroArch only
  [/^(Atari 2600|Atari Flashback|Atari 10-in-1|Atari VCS)/, 'stella', 'Stella'], [/^Atari 7800/, 'prosystem', 'ProSystem'], [/^(Atari 5200|Atari XEGS|THE400)/, 'atari800', 'Atari800'], [/^Atari Jaguar/, 'virtualjaguar', 'Virtual Jaguar'], [/^(Mattel Intellivision|Intellivision)/, 'freeintv', 'FreeIntv'], [/^(Nintendo 64|iQue|Analogue 3D|ModRetro M64)/, 'mupen64plus_next', 'Mupen64Plus-Next'], [/^Sega Saturn/, 'mednafen_saturn', 'Beetle Saturn'], [/^Sega Dreamcast/, 'flycast', 'Flycast'], [/^(PlayStation Portable|PSP)/, 'ppsspp', 'PPSSPP'], [/^(Nintendo DS|Nintendo DSi)/, 'melondsds', 'melonDS DS'], [/^(Nintendo GameCube|Panasonic Q|Nintendo Wii$|Wii Family|Wii mini)/, 'dolphin', 'Dolphin'], [/^(PlayStation 2|Sony PSX)/, 'pcsx2', 'LRPS2'], [/^(Nintendo 3DS|Nintendo 2DS|New Nintendo)/, 'citra', 'Citra'], [/^NEC PC-FX/, 'mednafen_pcfx', 'Beetle PC-FX'], [/^Watara Supervision/, 'potator', 'Potator'], [/^Nintendo Pokémon mini/, 'pokemini', 'PokeMini'], [/^Philips CD-i/, 'same_cdi', 'SAME CDi'], [/^(Commodore Amiga CD32|Commodore CDTV|THEA500|THEA1200)/, 'puae', 'PUAE'], [/^(Amstrad GX4000)/, 'cap32', 'Caprice32'], [/^Daewoo Zemmix/, 'bluemsx', 'blueMSX'], [/^Arduboy/, 'arduous', 'Arduous'], [/^THE SPECTRUM/, 'fuse', 'Fuse'], [/^Zuiki X68000/, 'px68k', 'PX68k'], [/^Nintendo 64DD/, 'mupen64plus_next', 'Mupen64Plus-Next'], [/^(Bally Astrocade|Epoch|Emerson|VTech Cre|Casio PV|RCA|Interton|APF-MP)/, 'mame', 'MAME'],
];
const raWeb = d => { if (!d || d.isGame) return null; if (d.ra !== undefined) return d.ra; if (d.arc) return d.ra = { core: 'mame2003_plus', name: 'MAME 2003-Plus', ext: ['zip'], bios: [], multi: 'multi' }; const c = !d.pin && CORES.find(q => q[0].test(d.name)); return d.ra = c ? { core: c[1], name: c[2], ext: c[3].split(' '), bios: c[4] || [], multi: c[5] } : null; };
const raNative = d => { if (!d || d.isGame || d.pin) return null; const n = NATIVE.find(q => q[0].test(d.name)); return n ? { core: n[1], name: n[2] } : null; };

/* ---------- your game files stay on this device ---------- */
const DBN = 'console-museum-retroarch'; let dbP = null;
const raDB = () => dbP || (dbP = new Promise((ok, no) => { const q = indexedDB.open(DBN, 1); q.onupgradeneeded = () => { q.result.createObjectStore('games', { keyPath: 'id' }); q.result.createObjectStore('bios', { keyPath: 'id' }); q.result.createObjectStore('saves', { keyPath: 'id' }); }; q.onsuccess = () => ok(q.result); q.onerror = () => no(q.error); }));
const raTx = async (s, f, w) => { const db = await raDB(); return new Promise((ok, no) => { const t = db.transaction(s, w ? 'readwrite' : 'readonly'), q = f(t.objectStore(s)); t.oncomplete = () => ok(q && q.result); t.onerror = t.onabort = () => no(t.error); }); };
const raAll = async s => { try { return await raTx(s, o => o.getAll()); } catch (e) { return []; } };
const raPut = async (s, v) => { try { await raTx(s, o => o.put(v), 1); return true; } catch (e) { return false; } };
const raDel = async (s, k) => { try { await raTx(s, o => o.delete(k), 1); } catch (e) {} };

/* ---------- the panel ---------- */
const extOf = n => n.split('.').pop().toLowerCase();
async function raPanel(d, msg) {
  d = d || S.focus; if (!d || d.isGame) return; const w = raWeb(d), n = raNative(d), p = $('#rapanel'), box = $('#rabox'); p.d = d; p.style.setProperty('--c', d.h.c); $('#raname').textContent = 'RetroArch: ' + d.name; const K = [];
  if (msg) K.push(el('p', msg, 'msg'));
  if (w) {
    const games = (await raAll('games')).filter(g => g.core === w.core && (!g.sys || g.sys === d.name || w.core !== 'genesis_plus_gx')), bios = (await raAll('bios')).map(b => b.id), miss = w.bios.filter(b => b[2] && !bios.includes(b[0]));
    K.push(el('p', d.arc ? `Choose a game file you own for this machine. It plays on its screen, using RetroArch with the ${w.name} core.` : `Choose a game file you own. It plays on this TV, using RetroArch with the ${w.name} core.`));
    if (w.bios.length) { K.push(el('h3', 'Start-up files')); for (const [f, t, need] of w.bios) { const r = el('div', null, 'birow'), l = el('label', bios.includes(f) ? 'Replace' : 'Choose', 'pickb'), i = el('input'); i.type = 'file'; i.className = 'vh'; i.onchange = async () => { const q = i.files[0]; if (!q) return; const ok = await raPut('bios', { id: f, data: await q.arrayBuffer() }); raPanel(d, ok ? `${f} is ready.` : 'This browser would not keep that file.'); }; l.append(i); const s = el('div'); s.append(el('b', f), el('span', `${t}${need ? '. Needed' : ''}${bios.includes(f) ? '. Ready' : ''}`)); r.append(s, l); K.push(r); } }
    const l = el('label', miss.length ? 'Choose a game file anyway' : 'Choose a game file', 'pickb go'), i = el('input'); i.type = 'file'; i.className = 'vh'; i.multiple = !!w.multi; i.accept = w.ext.map(e => '.' + e).join(','); i.onchange = () => raTake(d, [...i.files]); l.append(i); K.push(el('h3', 'Game'), l, el('p', `Works with ${w.ext.map(e => '.' + e).join(', ')} files.${w.multi && !d.arc ? ' For a disc, choose the .cue and all its .bin files together.' : ''}${d.arc ? ` The file keeps its MAME name${d.rom ? `, which is ${d.rom}.zip for this machine` : ''}, in the 0.78 or MAME 2003-Plus version.` : ''}`, 'note'));
    if (games.length) { K.push(el('h3', 'Played here before')); for (const g of games) { const r = el('div', null, 'birow'), a = el('button', g.main), x = el('button', 'Remove'); a.type = x.type = 'button'; a.onclick = () => raPlay(d, g); x.onclick = async () => { await raDel('games', g.id); { const i = RAG.findIndex(q => q.id === g.id); if (i >= 0) RAG.splice(i, 1); } raPanel(d, g.main + ' is removed from this device.'); }; r.append(a, x); K.push(r); } }
    K.push(el('h3', 'Buttons'), el('p', 'Arrows move. Z and X are the main buttons, A and S the next two, Q and W the shoulders, Enter is Start and right Shift is Select. F1 opens the RetroArch menu. Esc walks away. A game controller works too: hold View and Menu together to walk away.', 'note'));
  } else if (n) K.push(el('p', `RetroArch supports this console with its ${n.name} core, but that core does not run in a browser. It needs the desktop RetroArch.`), el('p', `In the museum’s Windows version, set the red button to your retroarch.exe, and put this in the extra text box: -L cores\\${n.core}_libretro.dll "C:\\path\\to\\your game file"`));
  else K.push(el('p', 'RetroArch has no core for this one that I know of. The Play button still runs the museum’s own game on it.'));
  const s = el('p', 'The museum holds a local copy of RetroArch, but no commercial games and no start-up files. Your files stay on this device. RetroArch is free software under the ', 'note'), a = el('a', 'GNU GPL version 3'); a.href = 'https://github.com/libretro/RetroArch'; a.target = '_blank'; a.rel = 'noopener'; s.append(a, '.'); K.push(s); box.replaceChildren(...K); open('#rapanel'); if (!msg) box.scrollTop = 0;
}
async function raTake(d, files) {
  if (!files.length) return; const w = raWeb(d), bi = w.bios.map(b => b[0].toLowerCase()), keep = []; for (const f of files) { const k = bi.indexOf(f.name.toLowerCase()); if (k >= 0) await raPut('bios', { id: w.bios[k][0], data: await f.arrayBuffer() }); else keep.push(f); } if (!keep.length) return raPanel(d, 'Start-up file saved. Now choose a game file.');
  const good = keep.filter(f => w.ext.includes(extOf(f.name))); if (!good.length) return raPanel(d, `${keep[0].name} is not a type this console uses. It works with ${w.ext.map(e => '.' + e).join(', ')}.`); const main = (good.find(f => /\.(cue|m3u)$/i.test(f.name)) || good[0]).name, data = []; for (const f of keep) data.push({ name: f.name, data: await f.arrayBuffer() });
  const g = { id: w.core + '|' + main, core: w.core, sys: d.name, main, files: data }, size = data.reduce((a, f) => a + f.data.byteLength, 0); if (size < 8e7 && await raPut('games', g)) RAG.push({ id: g.id, core: g.core, sys: g.sys, main: g.main }); raPlay(d, g);
}

/* ---------- playing on the television ---------- */
function raSize(d) { const s = d.big || { w: 4, h: 3 }, r = s.w / s.h, H = 720; return [Math.round(H * r / 2) * 2, H]; }
async function raPlay(d, g) {
  closeAll(); toast('Starting RetroArch', 1); if (S.focus !== d && !d.h) return; S.focus = d; startPlay(d); if (!S.play || !overlay) return; const me = S.ra = { d, g }; document.body.classList.add('ra'); $('#help2').textContent = ''; $('#score').textContent = '';
  const f = me.f = el('iframe'); f.id = 'raframe'; f.title = 'RetroArch'; f.allow = 'autoplay; gamepad'; const [fw, fh] = raSize(d); f.style.width = fw + 'px'; f.style.height = fh + 'px'; f.src = 'ra.html'; document.body.prepend(f);
  try { await new Promise((ok, no) => { const t = setTimeout(() => no(new Error('RetroArch took too long to open.')), 30000), m = e => { if (e.source === f.contentWindow && e.data === 'ra-ready') { clearTimeout(t); removeEventListener('message', m); ok(); } }; addEventListener('message', m); });
    const bios = (await raAll('bios')).filter(b => (raWeb(d) || { bios: [] }).bios.some(q => q[0] === b.id)).map(b => ({ name: b.id, data: b.data })), saves = (await raAll('saves')).find(s => s.id === g.id), [w, h] = raSize(d); if (S.ra !== me) return;
    await f.contentWindow.raStart({ core: g.core, files: g.files, main: g.main, bios, saves: saves && saves.files, w, h }); if (S.ra !== me) return;
    const t = new THREE.CanvasTexture(f.contentDocument.getElementById('canvas')); t.colorSpace = THREE.SRGBColorSpace; t.generateMipmaps = false; t.minFilter = THREE.LinearFilter; me.tex = t; me.t0 = S.t; f.contentWindow.focus(); f.contentDocument.getElementById('canvas').focus(); $('#toast').hidden = true; live('RetroArch is running. ' + (g.main || ''));
  } catch (e) { const L = f.contentWindow && f.contentWindow.raLog, b = raWeb(d), need = b && b.bios.filter(q => q[2]).map(q => q[0]); raEnd(); if (S.play) stopPlay(); raPanel(d, (e.message || 'RetroArch could not start.') + (need && need.length ? ` This console needs ${need.join(' and ')}.` : ' Check that the file is a game for this console.')); if (L) console.warn(L.slice(-30).join('\n')); }
}
function raEnd() { const r = S.ra; if (!r) return; S.ra = null; document.body.classList.remove('ra'); if (r.f) { try { if (r.tex && r.g.main) { const s = r.f.contentWindow.raSaves(); if (s.length) raPut('saves', { id: r.g.id, files: s }); } } catch (e) {} r.f.remove(); } if (r.tex) { r.tex.dispose(); if (overlay) tvShow(overlay, 'splash'); } $('#toast').hidden = true; }
/* called every frame while RetroArch is on. returns true when its picture is on the set */
function raFrame(o) { const r = S.ra; if (!r || !r.tex || !o) return false; const cv = r.tex.image; if (r.sz !== cv.width * 1e4 + cv.height) { r.sz = cv.width * 1e4 + cv.height; r.tex.dispose(); } r.tex.needsUpdate = true; if (o.mat.uniforms.map.value !== r.tex) { o.boot = 0; o.mat.uniforms.prev.value = o.card; o.mat.uniforms.mk.value = 1; o.mat.uniforms.map.value = r.tex; o.mat.uniforms.res.value = 224; } return true; }
function retroControls() {
  // the browser may not give RetroArch the keyboard by itself, so key presses are passed on to it
  const RK = /^(Arrow(Up|Down|Left|Right)|Key[ZXASQW]|Enter|ShiftRight|F1)$/; for (const t of ['keydown', 'keyup']) addEventListener(t, e => { if (!S.ra || !S.play) return; if (e.code === 'Escape') { if (t === 'keydown') stopPlay(); } else if (RK.test(e.code)) { e.preventDefault(); if (S.ra.tex && !e.repeat) S.ra.f.contentWindow.raKey(e.code, t === 'keydown'); } else return; e.stopImmediatePropagation(); }, true);
  $('#bra').onclick = () => raPanel(); addEventListener('message', e => { if (S.ra && S.ra.f && e.source === S.ra.f.contentWindow && e.data === 'ra-leave') stopPlay(); }); $('#view').addEventListener('pointerdown', () => { if (S.ra && S.ra.tex) setTimeout(() => S.ra && S.ra.f.contentWindow.focus(), 0); });
  const key = (c, d) => { if (S.ra && S.ra.tex) S.ra.f.contentWindow.raKey(c, d); }; for (const b of document.querySelectorAll('#rapad button')) { const c = b.dataset.k; b.onpointerdown = e => { e.preventDefault(); b.setPointerCapture(e.pointerId); key(c, 1); }; b.onpointerup = b.onpointercancel = () => key(c, 0); } $('#ramenu').onclick = () => S.ra && S.ra.tex && S.ra.f.contentWindow.raMenu();
}

/* ---------- the badge beside a room's door, when RetroArch can run that console. Our own mark: a game pad inside a ring ---------- */
let raBT = null; function raBadgeTex() { if (raBT) return raBT; return raBT = [['Plays here', '#38e0f4', '#06222c'], ['Desktop app only', '#ffb84a', '#2a1c06']].map(([t, c, d]) => new THREE.MeshBasicMaterial({ toneMapped: false, map: tex(320, 400, (g, w, h) => { g.fillStyle = d; g.fillRect(0, 0, w, h); g.strokeStyle = c; g.lineWidth = 9; g.beginPath(); g.roundRect(9, 9, w - 18, h - 18, 34); g.stroke(); g.lineWidth = 13; g.beginPath(); g.arc(w / 2, 142, 100, Math.PI * .8, Math.PI * 2.2); g.stroke(); g.fillStyle = c; g.beginPath(); g.roundRect(w / 2 - 78, 106, 156, 84, 42); g.fill(); g.fillStyle = d; g.fillRect(w / 2 - 54, 140, 42, 15); g.fillRect(w / 2 - 40, 126, 15, 42); for (const [x, y] of [[26, 136], [52, 136], [39, 160]]) { g.beginPath(); g.arc(w / 2 + x, y, 9, 0, TAU); g.fill(); } g.fillStyle = '#ffffff'; g.textAlign = 'center'; g.textBaseline = 'alphabetic'; g.font = FONT(900, 56); g.fillText('RetroArch', w / 2, 300); g.fillStyle = c; g.font = FONT(700, 33); g.fillText(t, w / 2, 350); }) })); }
const raHas = rm => rm.items.some(raWeb) ? 0 : rm.items.some(raNative) ? 1 : -1;
function raBadge(b, h, rm, x, z, sg, p) { const k = raHas(rm); if (k < 0) return; const c = ['#38e0f4', '#ffb84a'][k], ry = sg > 0 ? Math.PI : 0, L = h.raB || (h.raB = [[], []]); b.push(x, 0, z, ry); const u = DW + .48; b.box('satin', '#14161c', .54, .67, .03, u, 1.33, .02, { c: .02 }); b.box('glow', c, .56, .015, .02, u, 2.01, .03, { c: .004 }); b.box('metal', '#3a3f48', .03, .03, .34, u - .2, 2.62, .17, { c: .006 }); b.box('satin', '#14161c', .03, .44, .36, u - .2, 2.17, .2, { c: .012 }); p.push(pool(b, u, 1.7, .012, 1.5, 1.6, c, .34)); const m = new THREE.Matrix4(); L[k].push(b.m.clone().multiply(m.clone().makeScale(.5, .625, 1).setPosition(u, 1.665, .037))); for (const s of [-1, 1]) L[k].push(b.m.clone().multiply(new THREE.Matrix4().makeRotationY(s * Math.PI / 2).multiply(m.clone().makeScale(.33, .412, 1)).setPosition(u - .2 + s * .0165, 2.39, .2))); b.pop(); rm.raK = k; }
function raBadges(h, g) { if (!h.raB) return; h.raB.forEach((L, k) => { if (!L.length) return; const I = new THREE.InstancedMesh(new THREE.PlaneGeometry(1, 1), raBadgeTex()[k], L.length); L.forEach((m, i) => I.setMatrixAt(i, m)); I.frustumCulled = false; g.add(I); }); }
/* the games you have played are on the menu of every set that can run them, in whichever room it stands */
const RAG = []; async function raLoad() { for (const g of await raAll('games')) if (!RAG.some(q => q.id === g.id)) RAG.push({ id: g.id, core: g.core, sys: g.sys, main: g.main }); }
const raMine = d => { const w = raWeb(d), N = new Set(); return w ? RAG.filter(g => g.core === w.core && (!g.sys || g.sys === d.name || w.core !== 'genesis_plus_gx') && !N.has(g.id) && N.add(g.id)).reverse() : []; };
/* click a badge beside a door, or drop a game file on the page while you stand at its console */
function raBadgeHit(ray) { const h = hallAt(S.x, S.z); if (!h || !h.rooms || S.inR) return null; let b = null, bd = 7; for (const rm of h.rooms) { if (rm.raK == null) continue; const ry = rm.sg > 0 ? Math.PI : 0, u = DW + .48, x = rm.x + rm.doors[0] + Math.cos(ry) * u, z = rm.z0 - rm.sg * .08, p = ray.intersectBox(new THREE.Box3(new THREE.Vector3(x - .3, 1.3, z - .16), new THREE.Vector3(x + .3, 2.65, z + .16)), V); if (p && p.distanceTo(ray.origin) < bd) { bd = p.distanceTo(ray.origin); b = rm; } } return b && (b.items.find(raWeb) || b.items.find(raNative)); }
function raDrop(files) { const d = S.focus, w = d && !d.isGame && raWeb(d); if (!w) return false; const L = [...files].filter(f => w.ext.includes(f.name.split('.').pop().toLowerCase()) || w.bios.some(b => b[0].toLowerCase() === f.name.toLowerCase())); if (!L.length) return false; raTake(d, L); return true; }
/* walk up to a console, and open its RetroArch panel once you are there */
function raGo(d) { go(d); let n = 0; const t = setInterval(() => { if (n++ > 60 || (!S.glide || S.glide.k >= 1) && S.inR && Math.hypot(S.x - d.x, S.z - d.z) < 2.4) { clearInterval(t); if (n <= 60) raPanel(d); } }, 120); }
