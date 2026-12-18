// Menus, save data, championship, garage. Produced by Jack Orville Rose Jr
import { WORLDS, VEHICLES, CREWS, TITLE, PRODUCER, ALL_STAGES, FAMILIES, TIRES, PARTS, COSMETICS, PAINTS, POINTS, DIFFS, SURF, TOD, WX, WX_TIP, LIVERIES, FINISHES, CAMS } from './data.js';
import { DEFAULT_SETUP, effParams, setDamage } from './physics.js';
import { fmtTime, QUALITY } from './game.js';
import { rng, clamp, buildTrack } from './track.js';
import { Audio } from './audio.js';

const KEY = 'turfRally.v1';
const hex = (n) => '#' + n.toString(16).padStart(6, '0');
const cr = (n) => Math.round(n).toLocaleString('en-US') + ' cr';
const TODN = { day: 'Midday', dawn: 'Dawn', dusk: 'Sunset', overcast: 'Overcast', night: 'Night', morning: 'Morning', afternoon: 'Afternoon', golden: 'Golden hour', twilight: 'Twilight' }, WXN = new Proxy({}, { get: (o, k) => (WX[k] || WX.clear).name });
const MEDALS = ['', '🥉', '🥈', '🥇'];

export function initUI(game, input, settings, q) {
  const ui = document.getElementById('ui'), $ = (id) => document.getElementById(id);
  const audio = new Audio(settings); game.audio = audio;
  // ---------- save
  let mem = null; const store = { get() { try { return localStorage.getItem(KEY); } catch (e) { return mem; } }, set(v) { try { localStorage.setItem(KEY, v); } catch (e) { mem = v; } } };
  const fresh = () => ({ v: 1, crew: null, credits: 2500, current: 'golfcart', garage: {}, tires: ['turf'], best: {}, ghosts: {}, champ: null, titles: 0, settings: {}, stats: { races: 0, wins: 0 } });
  let save = fresh(); try { const s = JSON.parse(store.get() || 'null'); if (s && s.v === 1) save = Object.assign(fresh(), s); } catch (e) { /* fresh */ }
  Object.assign(settings, save.settings); if (!settings.perfV3) { settings.perfV3 = true; settings.quality = 'auto'; settings.autoTier = 'medium'; } input.rumbleOn = settings.rumble !== false; game.applyVideo();
  const persist = () => { save.settings = settings; try { store.set(JSON.stringify(save)); } catch (e) { save.ghosts = {}; try { store.set(JSON.stringify(save)); } catch (e2) { /* full */ } } };
  const gar = (id) => { let g = save.garage[id]; if (!g) { const v = VEHICLES.find(x => x.id === id); g = save.garage[id] = { owned: v.price === 0, setup: DEFAULT_SETUP(), lv: { engine: 0, suspension: 0, brakes: 0, weight: 0, nitro: 0 }, cos: [] }; const c = crew(); g.setup.paint = c ? Math.max(0, PAINTS.indexOf(c.c1)) : VEHICLES.indexOf(v) % PAINTS.length; g.setup.num = 1 + (VEHICLES.indexOf(v) * 7 + 6) % 99; if (v.pd !== undefined) { g.setup.paint = v.pd; g.setup.accent = (v.pd + 7) % PAINTS.length; } } return g; };
  const crew = () => CREWS.find(c => c.id === save.crew) || null;
  const veh = () => VEHICLES.find(v => v.id === save.current) || VEHICLES[0];
  const curP = () => effParams(veh(), gar(veh().id).setup, crew());
  const diffOf = (id) => DIFFS.find(d => d.id === id) || DIFFS[1];
  const dist = (m) => settings.units === 'kmh' ? (m / 1000).toFixed(1) + ' km' : (m / 1609.34).toFixed(1) + ' mi';
  const spd = (v) => settings.units === 'kmh' ? Math.round(v * 3.6) + ' km/h' : Math.round(v * 2.237) + ' mph';
  const cashK = () => (crew() && crew().perk === 'cash' ? 1.2 : 1);
  const surfList = (st) => [...new Set(st.surf.map(s => SURF[s[1]].label))].join(' / ');
  const stageInfo = (st) => `${dist(st.len)} · ${surfList(st)} · ${TODN[st.tod]} · ${WXN[st.wx]}`;
  const bestTire = (st) => { const cnt = {}; st.surf.forEach((s, i) => { const end = st.surf[i + 1] ? st.surf[i + 1][0] : 1; cnt[s[1]] = (cnt[s[1]] || 0) + end - s[0]; }); let bt = TIRES[0], bv = -1; for (const t of TIRES) { let v = 0; for (const k in cnt) v += cnt[k] * (t.mul[k] !== undefined ? t.mul[k] : t.base) * (st.wx === 'rain' ? (t.wet || 0.92) : 1); if (v > bv) { bv = v; bt = t; } } return bt; };
  const bookC = new Map(), roadBook = (st) => { const k = st.id + st.wx + (st.rev ? 'r' : ''); if (!bookC.has(k)) { try { const tr = buildTrack(st, WORLDS[st.world]), c = tr.corners.filter(x => x.apex < tr.finishI), n = (kd) => tr.feats.filter(f => f.kind === kd).length, parts = [c.length + ' corners', c.filter(x => x.sev <= 2).length + ' tight', tr.jumps.length + ' jumps']; if (tr.fords.length) parts.push(tr.fords.length + ' water'); if (n('bridge')) parts.push(n('bridge') + ' bridge'); if (n('narrow')) parts.push(n('narrow') + ' narrows'); if (n('rail')) parts.push('level crossing'); if (n('grid')) parts.push('cattle grid'); if (tr.frost) parts.push('frost'); bookC.set(k, parts.join(' · ')); } catch (e) { bookC.set(k, ''); } } return bookC.get(k); };
  const medalOf = (t, par) => t <= par * 0.95 ? 3 : t <= par * 1.01 ? 2 : t <= par * 1.09 ? 1 : 0;

  // ---------- screen plumbing
  let acts = {}, toastT = 0;
  const show = (html, cls = '', a = {}) => { ui.innerHTML = `<div class="screen ${cls}">${html}</div>`; acts = a; input.menuMode = true; const f = ui.querySelector('.btn.pri:not([disabled])') || ui.querySelector('.btn,.card'); setFocus(f); };
  const hide = () => { ui.innerHTML = ''; acts = {}; input.menuMode = false; };
  const toast = (t) => { let e = $('toast'); if (!e) { e = document.createElement('div'); e.id = 'toast'; e.style.cssText = 'position:fixed;left:50%;bottom:26px;transform:translateX(-50%);background:#ffd400;color:#111;font-weight:700;padding:8px 18px;border-radius:8px;z-index:9;transition:opacity .3s;pointer-events:none'; document.body.appendChild(e); } e.textContent = t; e.style.opacity = 1; clearTimeout(toastT); toastT = setTimeout(() => e.style.opacity = 0, 2200); };
  ui.addEventListener('click', (e) => { const b = e.target.closest('[data-a]'); if (!b || b.disabled) return; audio.init(); audio.click(); const f = acts[b.dataset.a]; if (f) f(b.dataset.v, b); });
  ui.addEventListener('mousemove', (e) => { const b = e.target.closest('.btn,.card,.pal button'); if (b && b !== focusEl) setFocus(b, true); });
  let focusEl = null;
  function setFocus(el, noScroll) { if (focusEl) focusEl.classList.remove('focus'); focusEl = el; if (el) { el.classList.add('focus'); if (!noScroll && el.scrollIntoView) el.scrollIntoView({ block: 'nearest' }); } }
  function moveFocus(dx, dy) {
    const els = [...ui.querySelectorAll('.btn:not([disabled]),.card,.pal button')].filter(e => e.offsetParent); if (!els.length) return;
    if (!focusEl || !document.body.contains(focusEl)) return setFocus(els[0]);
    const r = focusEl.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2; let best = null, bs = 1e9;
    for (const e of els) { if (e === focusEl) continue; const q = e.getBoundingClientRect(), ex = clamp(cx, q.left, q.right), ey = clamp(cy, q.top, q.bottom); const px = (ex - cx) * dx + (ey - cy) * dy, sx = Math.abs((ex - cx) * dy) + Math.abs((ey - cy) * dx); const mx = (q.left + q.width / 2 - cx) * dx + (q.top + q.height / 2 - cy) * dy; if (mx < 6) continue; const sc = Math.max(px, 0) + sx * 2.2 + mx * 0.05; if (sc < bs) { bs = sc; best = e; } }
    if (best) { setFocus(best); audio.click(); }
  }
  const press = () => { if (focusEl && document.body.contains(focusEl)) focusEl.click(); };
  const back = () => { if (acts.back) { audio.click(); acts.back(); } };
  addEventListener('keydown', (e) => { if (!input.menuMode) return; const k = e.code; if (k === 'ArrowLeft' || k === 'KeyA') moveFocus(-1, 0); else if (k === 'ArrowRight' || k === 'KeyD') moveFocus(1, 0); else if (k === 'ArrowUp' || k === 'KeyW') moveFocus(0, -1); else if (k === 'ArrowDown' || k === 'KeyS') moveFocus(0, 1); else if (k === 'Enter' || k === 'Space') press(); else if (k === 'Escape' || k === 'Backspace') back(); else return; e.preventDefault(); });
  let navHold = 0, navDir = '';
  (function navLoop() { requestAnimationFrame(navLoop); if (!input.menuMode) { navDir = ''; return; } const pe = input.pollPad(), g = pe.g; if (!g) return;
    const ax = g.axes[0] || 0, ay = g.axes[1] || 0, b = (i) => g.buttons[i] && g.buttons[i].pressed; let d = '';
    if (b(14) || ax < -0.55) d = 'l'; else if (b(15) || ax > 0.55) d = 'r'; else if (b(12) || ay < -0.55) d = 'u'; else if (b(13) || ay > 0.55) d = 'd';
    const now = performance.now(); if (d && (d !== navDir || now > navHold)) { navHold = now + (d !== navDir ? 380 : 140); moveFocus(d === 'l' ? -1 : d === 'r' ? 1 : 0, d === 'u' ? -1 : d === 'd' ? 1 : 0); } navDir = d;
    if (pe[0]) { audio.init(); press(); } else if (pe[1]) back(); else if (pe[9] && acts.start) acts.start(); })();
  input.onPad = () => toast('Controller connected');
  game.onTier = () => { persist(); toast('Graphics stepped down to ' + settings.autoTier + ' for a smoother frame rate'); };
  game.onSlow = () => { if (settings.quality !== 'low') toast('Running slowly? Lower Graphics quality in Options (Esc)'); };
  const loading = (on, st) => { const l = $('load'); l.style.display = on ? 'flex' : 'none'; if (on && st) { const w = WORLDS[st.world]; $('loadS').textContent = w.country + ' · ' + w.name; $('loadT').textContent = st.name; $('loadP').textContent = stageInfo(st) + ' — ' + w.blurb; l.style.background = `linear-gradient(135deg, ${hex(w.ground.dirt)}55, #0b0d0f 55%), linear-gradient(315deg, ${hex(w.ground.a)}44, #0b0d0f 60%)`; $('loadTip').textContent = 'TIP · ' + TIPS[Math.floor(Math.random() * TIPS.length)]; } };
  const TIPS = ['Hit the gas the instant the lights go green for a perfect start.', 'The lower the corner number, the slower the corner.', 'Sliding recharges boost. So does lifting off in an electric vehicle.', 'Fit tyres for the surface. Slicks on gravel is a bad afternoon.', 'Press C and V to cycle through 20 camera views.', 'Tall vehicles go up on two wheels. Low ride height helps.', 'Rocks cause punctures. Carry a spare wheel.', 'Too much boost overheats the engine. Watch the temperature bar.', 'Pause and choose Photo mode to frame a screenshot.', 'L cycles headlights: off, low beam, high beam.'];
  const backdrop = (side = -1) => { if (game.state === 'idle' || game.state === 'showroom' || game.state === 'paused') game.showroom(veh(), gar(veh().id).setup, crew(), side); };
  const stat = (label, f) => `<div class="stat">${label}<i><u style="width:${clamp(f, 0.03, 1) * 100}%"></u></i></div>`;

  // ---------- AI entries
  const MODELS = ['golfcart', 'mower', 'zeroturn', 'tug', 'tractor', 'scooter', 'utv', 'golfcart'];
  function aiEntry(c, level, diff, stage) {
    const model = VEHICLES.find(v => v.id === MODELS[CREWS.indexOf(c)]);
    const v = Object.assign({}, model, { vtop: 21.6 * (1 + 0.02 * level), accel: 6.6 * (1 + 0.027 * level), brake: 11 + 0.3 * level, grip: 1.05 + 0.012 * level, off: 0.4 });
    const setup = DEFAULT_SETUP(); setup.tire = bestTire(stage).id; setup.paint = Math.max(0, PAINTS.indexOf(c.c1)); setup.accent = Math.max(0, PAINTS.indexOf(c.c2)); setup.num = 2 + CREWS.indexOf(c) * 11;
    return { crew: c, veh: v, setup, pace: diff.pace * c.skill };
  }
  const playerLevel = () => { const P = curP(); return clamp(((P.vtop / 21.6 - 1) / 0.02 + (P.accel / 6.6 - 1) / 0.027 + (P.grip - 1.05) / 0.012 * 0.5) / 2.5, 0, 16); };

  // ---------- race launch
  function startRace(ctx) {
    loading(true, ctx.stage); hide(); input.menuMode = true;
    setTimeout(() => {
      const v = veh(), g = gar(v.id), c = crew(), diff = diffOf(ctx.diff), champ = ctx.kind === 'champ';
      const level = champ ? save.champ.round * (save.champ.len === 20 ? 0.62 : 1.15) + ctx.stage.idx * 0.15 : playerLevel();
      let others = CREWS.filter(x => x.id !== c.id); if (ctx.mode === 'h2h') others = others.slice(0, 5);
      game.load({ stage: ctx.stage, veh: v, setup: g.setup, crew: c, mode: ctx.mode, rivals: others.map(x => aiEntry(x, level, diff, ctx.stage)), ghost: ctx.mode === 'tt' ? save.ghosts[ctx.stage.id] : null, pb: ctx.mode === 'tt' ? save.best[ctx.stage.id] : null,
        runSeed: champ ? save.champ.round * 3 + ctx.stage.idx + 11 : Math.floor(Math.random() * 1e6), onFinish: (r) => onResult(r, ctx), onPause: () => pauseMenu(ctx) });
      if (champ) setDamage(game.st, save.champ.damage || 0);
      loading(false); input.menuMode = false;
    }, 80);
  }
  function pauseMenu(ctx) {
    show(`<h2>Paused</h2><p class="sub">${ctx.stage.name}</p><button class="btn pri big" data-a="resume">Resume</button><button class="btn big" data-a="restart">Restart stage</button><button class="btn big" data-a="photo">Photo mode</button><button class="btn big" data-a="opts">Options</button><button class="btn big" data-a="quit">${ctx.kind === 'champ' ? 'Quit to menu (stage not saved)' : 'Quit to menu'}</button>`, 'narrow',
      { resume: () => { hide(); game.resume(); }, back: () => { hide(); game.resume(); }, start: () => { hide(); game.resume(); }, restart: () => startRace(ctx), photo: () => { hide(); game.photo(); }, opts: () => options(() => pauseMenu(ctx)), quit: () => { game.unload(); title(); } });
  }

  // ---------- results
  function onResult(r, ctx) {
    const diff = diffOf(ctx.diff), st = ctx.stage, tt = ctx.mode === 'tt'; save.stats.races++; game.hud.style.display = 'none'; if (r.pos === 1) save.stats.wins++;
    let earned = 0, notes = [];
    const med = medalOf(r.time, r.par), prev = save.best[st.id];
    if (tt && !st.random && !st.custom) { if (!prev || r.time < prev.time) { save.best[st.id] = { time: r.time, splits: r.splits, veh: veh().id, medal: Math.max(med, prev ? prev.medal || 0 : 0) }; if (!st.daily) save.ghosts[st.id] = r.ghost; if (prev) notes.push(`New personal best (−${(prev.time - r.time).toFixed(2)}s)`); else notes.push('First time set'); }
      if (med > (prev ? prev.medal || 0 : 0)) { const b = [0, 250, 500, 900][med]; earned += b; notes.push(`${MEDALS[med]} medal bonus +${cr(b)}`); if (save.best[st.id]) save.best[st.id].medal = med; } }
    if (ctx.kind === 'champ') {
      const ch = save.champ; r.rows.forEach(x => { ch.rally[x.crew.id] = (ch.rally[x.crew.id] || 0) + x.time; }); ch.damage = r.damage; ch.lastStage = r.rows.map(x => x.crew.id);
      earned += Math.round((200 + (9 - r.pos) * 50) * diff.prize);
    } else earned += Math.round((tt ? 250 + (9 - r.pos) * 70 : [900, 600, 400, 250, 150, 100][r.pos - 1] || 100) * diff.prize * (st.daily && !prev ? 2 : 1));
    earned = Math.round(earned * cashK()); save.credits += earned; persist();
    const lead = r.rows[0].time;
    const rows = r.rows.map((x, i) => `<tr class="${x.player ? 'me' : ''}"><td>${i + 1}</td><td><span class="sw" style="background:${hex(x.crew.c1)}"></span>${x.crew.team}</td><td>${x.crew.driver} / ${x.crew.co}</td><td>${x.veh.kind}</td><td class="n">${fmtTime(x.time)}${x.est ? '*' : ''}</td><td class="n">${i ? '+' + (x.time - lead).toFixed(2) : ''}</td></tr>`).join('');
    const champ = ctx.kind === 'champ';
    show(`<div class="top"><div><div class="sub">${WORLDS[st.world].country} · ${tt ? 'Rally stage' : 'Head-to-head'} · ${diff.name}</div><h2>${st.name} — P${r.pos} <span class="medal">${tt ? MEDALS[med] : ''}</span></h2></div><div class="cash">+${cr(earned)}</div></div>
      <table><tr><th>Pos</th><th>Team</th><th>Crew</th><th>Vehicle</th><th class="n">Time</th><th class="n">Gap</th></tr>${rows}</table>
      <p style="margin-top:10px">Top speed ${spd(r.topSpeed)} · Best air ${r.air.toFixed(2)}s · Recoveries ${r.resets}${r.pen ? ' (+' + r.pen + 's)' : ''} · Damage ${(r.damage * 100).toFixed(0)}%${tt ? ' · Gold ' + fmtTime(r.par * 0.95) + ' · Silver ' + fmtTime(r.par * 1.01) + ' · Bronze ' + fmtTime(r.par * 1.09) : ''}</p>
      ${notes.map(n => `<h3>${n}</h3>`).join('')}
      <div style="margin-top:12px">${champ ? '<button class="btn pri" data-a="next">Continue</button>' : '<button class="btn pri" data-a="retry">Retry</button><button class="btn" data-a="pick">Stage select</button><button class="btn" data-a="garage">Garage</button><button class="btn" data-a="menu">Main menu</button>'}</div>`, '',
      { retry: () => startRace(ctx), pick: () => { game.unload(); quick(); }, garage: () => { game.unload(); garage('veh', quick); }, menu: () => { game.unload(); title(); }, back: () => { if (!champ) { game.unload(); title(); } }, next: () => { game.unload(); champAdvance(r); } });
  }

  // ---------- title
  function title() {
    if (!save.crew) return crewSelect(title);
    backdrop(-1); const c = crew(), ch = save.champ;
    show(`<div class="sub">Golf carts · riding mowers · proper rallying</div><h1>TURF <em>RALLY</em><br>CHAMPIONSHIP</h1>
      <p><span class="sw" style="background:${hex(c.c1)}"></span><b style="color:#fff">${c.team}</b> — ${c.driver} &amp; ${c.co} · <span class="cash">${cr(save.credits)}</span>${save.titles ? ' · 🏆×' + save.titles : ''} · ${Object.values(save.best).filter(b => b.medal === 3).length}🥇 ${Object.values(save.best).filter(b => b.medal === 2).length}🥈 ${Object.values(save.best).filter(b => b.medal === 1).length}🥉 · ${save.stats.races} starts</p>
      <div><button class="btn pri big" data-a="champ">${ch ? `Continue championship — round ${ch.round + 1}/${ch.len || 10}` : 'Championship'}</button><button class="btn big" data-a="quick">Quick race</button><button class="btn big" data-a="daily">Daily stage</button><button class="btn big" data-a="garage">Garage &amp; mods</button><button class="btn big" data-a="crew">Change crew</button><button class="btn big" data-a="opts">Options</button><button class="btn big" data-a="help">How to play</button></div>
      <p class="foot">${PRODUCER}</p>`, 'clear',
      { champ: champHome, quick, daily, garage: () => garage('veh', title), crew: () => crewSelect(title), opts: () => options(title), help });
  }
  function help() {
    show(`<h2>How to play</h2><p>Every rally stage is a point-to-point sprint against the clock. Your co-driver calls each corner before you reach it: the number is how fast it is, <b style="color:#ff3b30">1 / hairpin</b> is slowest and <b>6</b> is nearly flat-out. Stay on the road: the rough costs you speed and trees cost you damage.</p>
      <div class="row"><div><h3>Keyboard</h3><p><kbd>W</kbd>/<kbd>↑</kbd> accelerate<br><kbd>S</kbd>/<kbd>↓</kbd> brake, then reverse<br><kbd>A</kbd> <kbd>D</kbd>/<kbd>←</kbd> <kbd>→</kbd> steer<br><kbd>Space</kbd> handbrake slide<br><kbd>Shift</kbd> boost (if fitted)<br><kbd>R</kbd> recover to road (+5s)<br><kbd>C</kbd> / <kbd>V</kbd> next / previous view (20 views)<br><kbd>Q</kbd> <kbd>E</kbd> look left / right<br><kbd>L</kbd> headlights · <kbd>H</kbd> horn · <kbd>Esc</kbd> pause</p></div>
      <div><h3>Controller</h3><p>Left stick or D-pad: steer<br>RT accelerate · LT brake / reverse<br>A handbrake slide<br>X, B or RB: boost<br>Y recover · LB next view · View previous view<br>Right stick: look around · D-pad up: headlights<br>Start pause · stick click: horn<br>Menus: stick or D-pad, A select, B back</p></div>
      <div><h3>Getting faster</h3><p>Fit the right tyres for the surface before each stage. Spend prize credits on engine, suspension, brakes, weight and boost in the garage. Sliding recharges boost. Beat your ghost in Quick race to earn medals.</p></div></div>
      <button class="btn pri" data-a="back">Back</button><p class="foot">${TITLE} — ${PRODUCER}</p>`, '', { back: title });
  }
  function crewSelect(next) {
    backdrop(-1);
    show(`<h2>Pick your crew</h2><p>A driver, a co-driver and one team perk. You can change crew any time; your garage stays with you.</p><div class="grid g4">${CREWS.map(c => `<button class="card ${save.crew === c.id ? 'sel' : ''}" data-a="pick" data-v="${c.id}"><span class="sw" style="background:${hex(c.c1)}"></span><span class="sw" style="background:${hex(c.c2)}"></span><b>${c.team}</b>${c.driver}<br>co-driver ${c.co}<br><span style="color:var(--y)">${c.perkText}</span></button>`).join('')}</div>${save.crew ? '<button class="btn" data-a="back" style="margin-top:12px">Back</button>' : ''}`, '',
      { pick: (id) => { const first = !save.crew; save.crew = id; const c = crew(); if (first) for (const v of VEHICLES) { if (v.base) continue; const g = gar(v.id); g.setup.paint = Math.max(0, PAINTS.indexOf(c.c1)); g.setup.accent = Math.max(0, PAINTS.indexOf(c.c2)); } persist(); next(); }, back: save.crew ? next : null });
  }

  // ---------- quick race
  let qs = { world: 0, mode: 'tt', diff: 'pro', wx: 'default', tod: 'default', rev: false };
  const wxPool = (w) => w.ground.snowAll ? ['clear', 'cloudy', 'snow', 'snow', 'blizzard', 'dynamic', 'flurries', 'lightsnow', 'heavysnow', 'whiteout', 'icefog', 'thundersnow', 'blackice', 'sleet'] : w.off === 'scrub' || w.off === 'dune' ? ['clear', 'clear', 'cloudy', 'dust', 'rain', 'storm', 'dynamic', 'haze', 'sandstorm', 'blowdust', 'gale', 'drystorm', 'smoke', 'cloudburst'] : ['clear', 'clear', 'cloudy', 'drizzle', 'rain', 'storm', 'mist', 'fog', 'dynamic', 'showers', 'downpour', 'squall', 'thundery', 'mizzle', 'hail', 'groundfog', 'fogbanks', 'gale', 'overcast', 'intervals', 'aftermath', 'seafret'];
  const variant = (s) => { const o = Object.assign({}, s); if (qs.rev) { o.rev = true; o.id = s.id + 'R'; o.name = s.name + ' (Reverse)'; } if (qs.wx !== 'default') { o.wx = qs.wx; o.custom = true; } if (qs.tod !== 'default') { o.tod = qs.tod; o.custom = true; } return o; };
  function tirePicker(st) { const g = gar(veh().id), bt = bestTire(st); return `<h3>Tyres <span style="color:var(--mu);letter-spacing:0;text-transform:none">— suggested: ${bt.name}</span></h3><div class="tabs">${TIRES.filter(t => save.tires.includes(t.id)).map(t => `<button class="btn sm ${g.setup.tire === t.id ? 'on' : ''}" data-a="tire" data-v="${t.id}">${t.name}</button>`).join('')}</div>`; }
  function randomStage() { const seed = Math.floor(Math.random() * 1e6) + 5000, R = rng(seed), wi = qs.world, w = WORLDS[wi], src = w.stages[Math.floor(R() * w.stages.length)]; return { id: 'rnd', name: 'Uncharted Stage #' + seed, world: wi, idx: 0, seed, len: 1600 + Math.floor(R() * 1400), twist: 0.45 + R() * 0.55, tod: ['day', 'dusk', 'dawn', 'overcast', 'night', 'morning', 'afternoon', 'golden', 'twilight'][Math.floor(R() * 9)], wx: wxPool(w)[Math.floor(R() * wxPool(w).length)], surf: src.surf, hw: src.hw, random: true, rev: R() < 0.5 }; }
  function quick() {
    backdrop(1); const w = WORLDS[qs.world]; const v = veh(), P = curP();
    show(`<div class="top"><h2>Quick race</h2><div><span class="sub">${v.name} · rating ${P.rating}</span> <button class="btn sm" data-a="garage">Garage</button> <button class="btn sm" data-a="back">Back</button></div></div>
      <div class="tabs">${WORLDS.map((x, i) => `<button class="btn sm ${i === qs.world ? 'on' : ''}" data-a="world" data-v="${i}"><span class="sw" style="background:${hex(x.ground.a)}"></span>${x.country}</button>`).join('')}</div>
      <p><b style="color:#fff">${w.name}</b> — ${w.blurb}</p>
      <div class="row"><div><h3>Format</h3><div class="tabs"><button class="btn sm ${qs.mode === 'tt' ? 'on' : ''}" data-a="mode" data-v="tt">Rally stage (vs the clock)</button><button class="btn sm ${qs.mode === 'h2h' ? 'on' : ''}" data-a="mode" data-v="h2h">Head-to-head (5 rivals on track)</button></div></div>
      <div><h3>Difficulty</h3><div class="tabs">${DIFFS.map(d => `<button class="btn sm ${qs.diff === d.id ? 'on' : ''}" data-a="diff" data-v="${d.id}">${d.name}</button>`).join('')}</div></div></div>
      <div class="row"><div><h3>Weather</h3><p class="sub">${qs.wx === 'default' ? 'Each stage keeps its own weather.' : WX_TIP(WX[qs.wx])}</p><div class="tabs">${[['default', 'Stage default'], ['_rnd', 'Surprise me'], ...Object.entries(WX).map(([k, v]) => [k, v.name])].map(([k, n]) => `<button class="btn sm ${qs.wx === k ? 'on' : ''}" data-a="wx" data-v="${k}">${n}</button>`).join('')}</div></div>
      <div><h3>Time of day &amp; direction</h3><div class="tabs">${[['default', 'Stage default'], ['dawn', 'Dawn'], ['morning', 'Morning'], ['day', 'Midday'], ['afternoon', 'Afternoon'], ['overcast', 'Overcast'], ['golden', 'Golden hour'], ['dusk', 'Sunset'], ['twilight', 'Twilight'], ['night', 'Night']].map(([k, n]) => `<button class="btn sm ${qs.tod === k ? 'on' : ''}" data-a="tod" data-v="${k}">${n}</button>`).join('')}<button class="btn sm ${qs.rev ? 'on' : ''}" data-a="rev">Reverse</button></div></div></div>
      ${tirePicker(variant(w.stages[0]))}
      <h3>Stage</h3><div class="grid g4">${w.stages.map((s0, i) => { const s = variant(s0), b = save.best[s.id]; return `<button class="card" style="border-left:5px solid ${hex(SURF[s.surf[0][1]].dust[0])}" data-a="go" data-v="${i}"><span class="tag">SS${i + 1}</span><b>${s.name}</b>${stageInfo(s)}<br><span style="color:#d8dce0">${roadBook(s)}</span><br>${b ? `Best ${fmtTime(b.time)} ${MEDALS[b.medal || 0]}` : 'No time set'}</button>`; }).join('')}<button class="card" data-a="rnd"><span class="tag">∞</span><b>Uncharted stage</b>A brand-new stage generated in ${w.country} every time you press it.</button></div>`, '',
      { back: title, garage: () => garage('veh', quick), world: (i) => { qs.world = +i; quick(); }, mode: (m) => { qs.mode = m; quick(); }, diff: (d) => { qs.diff = d; quick(); }, tire: (t) => { gar(veh().id).setup.tire = t; persist(); quick(); },
        wx: (k) => { if (k === '_rnd') { const ks = Object.keys(WX); k = ks[Math.floor(Math.random() * ks.length)]; } qs.wx = k; quick(); }, tod: (k) => { qs.tod = k; quick(); }, rev: () => { qs.rev = !qs.rev; quick(); },
        go: (i) => startRace({ kind: 'quick', stage: variant(w.stages[+i]), mode: qs.mode, diff: qs.diff }), rnd: () => startRace({ kind: 'quick', stage: randomStage(), mode: qs.mode, diff: qs.diff }) });
  }
  function daily() {
    const d = new Date(), key = d.getFullYear() * 10000 + (d.getMonth() + 1) * 100 + d.getDate(), R = rng(key), wi = Math.floor(R() * WORLDS.length), w = WORLDS[wi], src = w.stages[Math.floor(R() * w.stages.length)];
    const st = { id: 'daily' + key, name: 'Daily Stage · ' + d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }), world: wi, idx: 0, seed: key, len: 1700 + Math.floor(R() * 1200), twist: 0.5 + R() * 0.5, tod: ['day', 'dusk', 'dawn', 'overcast', 'night'][Math.floor(R() * 5)], wx: wxPool(w)[Math.floor(R() * wxPool(w).length)], surf: src.surf, hw: src.hw, daily: true };
    const b = save.best[st.id]; backdrop(1);
    show(`<h2>Daily stage</h2><p class="sub">${w.country} · ${w.name}</p><p>A fresh stage every day, the same for everyone who plays it. First finish of the day pays double.</p><div class="card sel" style="cursor:default"><b>${st.name}</b>${stageInfo(st)}<br>${b ? 'Your best today ' + fmtTime(b.time) + ' ' + MEDALS[b.medal || 0] : 'Not driven yet'}</div>${tirePicker(st)}
      <button class="btn pri" data-a="go">Start</button><button class="btn" data-a="back">Back</button>`, 'narrow', { back: title, go: () => startRace({ kind: 'quick', stage: st, mode: 'tt', diff: 'pro' }), tire: (t) => { gar(veh().id).setup.tire = t; persist(); daily(); } });
  }

  // ---------- championship
  const standings = (ch) => CREWS.map(c => ({ c, p: ch.pts[c.id] || 0 })).sort((a, b) => b.p - a.p);
  const standTable = (ch) => `<table><tr><th>Pos</th><th>Team</th><th>Driver</th><th class="n">Pts</th></tr>${standings(ch).map((x, i) => `<tr class="${x.c.id === save.crew ? 'me' : ''}"><td>${i + 1}</td><td><span class="sw" style="background:${hex(x.c.c1)}"></span>${x.c.team}</td><td>${x.c.driver}</td><td class="n">${x.p}</td></tr>`).join('')}</table>`;
  function champHome() {
    backdrop(1); const ch = save.champ;
    if (!ch) return show(`<h2>World Turf Rally Championship</h2><p>Pick a season: the Classic (10 rallies of 3 stages) or the World Tour (20 countries; the newer ones run 5 stages each). The five US-state worlds are in Quick race. Times add up across a rally; the top eight score ${POINTS.join('-')}, and the last stage of each rally is a Power Stage worth 3-2-1 bonus points. Damage carries between stages, so pay for repairs or nurse it home. Rivals get quicker every round: reinvest your prize money.</p>
      <h3>Classic season · 10 rallies</h3><div class="grid g3">${DIFFS.map(d => `<button class="card" data-a="new" data-v="${d.id}:10"><b>${d.name}</b>Rival pace ${Math.round(d.pace * 100)}% · prize money ×${d.prize}</button>`).join('')}</div><h3>World Tour · 20 rallies</h3><div class="grid g3">${DIFFS.map(d => `<button class="card" data-a="new" data-v="${d.id}:20"><b>${d.name}</b>All 20 countries · prize money ×${d.prize}</button>`).join('')}</div><button class="btn" data-a="back" style="margin-top:12px">Back</button>`, '', { back: title, new: (v) => { const [d, n] = v.split(':'); save.champ = { diff: d, len: +n, round: 0, stage: 0, pts: {}, rally: {}, damage: 0 }; persist(); champHome(); } });
    const w = WORLDS[ch.round], cst = (s, i) => { const o = Object.assign({}, s); if (s.wx === 'clear') { const r = rng(s.seed * 3 + 17)(); if (r < 0.34) { const pl = wxPool(w).filter(x => x !== 'clear'); o.wx = pl[Math.floor(r / 0.34 * pl.length) % pl.length]; o.custom = true; } } return o; }, stages = w.stages.map(cst), st = stages[ch.stage], g = gar(veh().id), repair = Math.round(ch.damage * 1800);
    const rs = Object.keys(ch.rally).length ? CREWS.map(c => ({ c, t: ch.rally[c.id] })).sort((a, b) => a.t - b.t) : null;
    show(`<div class="top"><div><div class="sub">Round ${ch.round + 1} of ${ch.len || 10} · ${diffOf(ch.diff).name}</div><h2>Rally ${w.country} — ${w.name}</h2></div><div><span class="cash">${cr(save.credits)}</span> <button class="btn sm" data-a="garage">Garage</button> <button class="btn sm" data-a="back">Menu</button></div></div>
      <div class="row"><div><div class="grid g3">${stages.map((s, i) => `<div class="card ${i === ch.stage ? 'sel' : ''}" style="cursor:default;border-left:5px solid ${hex(SURF[s.surf[0][1]].dust[0])};${i < ch.stage ? 'opacity:.5' : ''}"><span class="tag">${i === stages.length - 1 ? 'Power stage' : 'SS' + (i + 1)}</span><b>${s.name}</b>${stageInfo(s)}</div>`).join('')}</div>
        ${tirePicker(st)}<h3>Service park</h3><p>${veh().name} · damage ${(ch.damage * 100).toFixed(0)}% ${ch.damage > 0.01 ? `<button class="btn sm" data-a="repair" ${save.credits < repair ? 'disabled' : ''}>Repair for ${cr(repair)}</button>` : '— all good'}</p>
        <button class="btn pri big" data-a="go">Start ${st.name}</button>
        ${rs ? `<h3>Rally so far</h3><table>${rs.map((x, i) => `<tr class="${x.c.id === save.crew ? 'me' : ''}"><td>${i + 1}</td><td>${x.c.team}</td><td class="n">${fmtTime(x.t)}</td><td class="n">${i ? '+' + (x.t - rs[0].t).toFixed(2) : ''}</td></tr>`).join('')}</table>` : ''}</div>
      <div><h3>Championship standings</h3>${standTable(ch)}<button class="btn sm" data-a="abandon" style="margin-top:10px">Abandon championship</button></div></div>`, '',
      { back: title, garage: () => garage('veh', champHome), tire: (t) => { g.setup.tire = t; persist(); champHome(); }, repair: () => { save.credits -= repair; ch.damage = 0; persist(); audio.buy(); champHome(); },
        go: () => startRace({ kind: 'champ', stage: st, mode: 'tt', diff: ch.diff }), abandon: (v, b) => { if (b.dataset.sure) { save.champ = null; persist(); title(); } else { b.dataset.sure = 1; b.textContent = 'Press again to confirm'; } } });
  }
  function champAdvance(r) {
    const ch = save.champ, diff = diffOf(ch.diff); ch.stage++;
    if (ch.stage < WORLDS[ch.round].stages.length) { persist(); return champHome(); }
    const w = WORLDS[ch.round], rs = CREWS.map(c => ({ c, t: ch.rally[c.id] })).sort((a, b) => a.t - b.t), bonus = {};
    (ch.lastStage || []).slice(0, 3).forEach((id, i) => { bonus[id] = 3 - i; });
    rs.forEach((x, i) => { ch.pts[x.c.id] = (ch.pts[x.c.id] || 0) + (POINTS[i] || 0) + (bonus[x.c.id] || 0); });
    const pos = rs.findIndex(x => x.c.id === save.crew) + 1, prize = Math.round(([4000, 3000, 2400, 1900, 1500, 1200, 900, 700][pos - 1] || 600) * diff.prize * cashK()); save.credits += prize;
    ch.round++; ch.stage = 0; ch.rally = {}; ch.damage = 0; const done = ch.round >= (ch.len || 10); let extra = '';
    if (done) { const fin = standings(ch), cp = fin.findIndex(x => x.c.id === save.crew) + 1, cprize = Math.round(([20000, 12000, 8000][cp - 1] || 3000) * diff.prize * cashK()); save.credits += cprize; if (cp === 1) save.titles++;
      extra = `<h2 style="margin-top:14px">${cp === 1 ? '🏆 WORLD CHAMPIONS!' : 'Season complete — P' + cp + ' overall'}</h2><p>${cp === 1 ? 'The mower world will never be the same.' : fin[0].c.team + ' take the title. There is always next season.'} Season prize <span class="cash">+${cr(cprize)}</span></p>`; }
    const table = standTable(ch); if (done) save.champ = null; persist(); if (pos === 1) audio.finish(1);
    show(`<div class="top"><div><div class="sub">Rally result</div><h2>Rally ${w.country} — you finished P${pos}</h2></div><div class="cash">+${cr(prize)}</div></div>
      <div class="row"><div><h3>Rally classification</h3><table><tr><th>Pos</th><th>Team</th><th class="n">Total</th><th class="n">Gap</th><th class="n">Pts</th></tr>${rs.map((x, i) => `<tr class="${x.c.id === save.crew ? 'me' : ''}"><td>${i + 1}</td><td><span class="sw" style="background:${hex(x.c.c1)}"></span>${x.c.team}</td><td class="n">${fmtTime(x.t)}</td><td class="n">${i ? '+' + (x.t - rs[0].t).toFixed(2) : ''}</td><td class="n">${POINTS[i] || 0}${bonus[x.c.id] ? '+' + bonus[x.c.id] : ''}</td></tr>`).join('')}</table></div>
      <div><h3>Championship standings</h3>${table}</div></div>${extra}<button class="btn pri" data-a="next" style="margin-top:12px">${done ? 'Main menu' : 'Next rally: ' + WORLDS[ch.round].country}</button>`, '', { next: done ? title : champHome });
  }

  // ---------- garage
  let gv = null, gfam = null;
  function garage(tab, ret) {
    if (!gv || !VEHICLES.find(v => v.id === gv)) gv = save.current; const v = VEHICLES.find(x => x.id === gv), g = gar(v.id), P = effParams(v, g.setup, crew()), re = () => garage(tab, ret);
    game.showroom(v, g.setup, crew(), 1);
    const tabs = [['veh', 'Vehicles'], ['perf', 'Performance'], ['tire', 'Tyres'], ['paint', 'Paint'], ['cos', 'Extras']];
    let body = '';
    const fam = (x) => x.base || x.id; if (!gfam) gfam = fam(v);
    if (tab === 'veh') body = `<div class="tabs">${FAMILIES.map(([k, n]) => `<button class="btn sm ${gfam === k ? 'on' : ''}" data-a="fam" data-v="${k}">${n} (${VEHICLES.filter(x => fam(x) === k).length})</button>`).join('')}</div><div class="grid g2">${VEHICLES.filter(x => fam(x) === gfam).map(x => { const o = gar(x.id).owned; return `<button class="card ${x.id === gv ? 'sel' : ''} ${o ? '' : 'lock'}" data-a="view" data-v="${x.id}"><span class="tag">${x.id === save.current ? 'In use' : o ? 'Owned' : cr(x.price)}</span><b>${x.name}</b>${x.kind}</button>`; }).join('')}</div>
      <p style="margin-top:10px">${v.desc}</p>${stat('Top speed', (P.vtop - 15) / 20)}${stat('Accel', (P.accel - 4) / 8)}${stat('Grip', (P.grip - 0.8) / 0.6)}${stat('Off-road', P.off)}${stat('Toughness', P.tough / 3)}
      <p>Top speed about ${spd(P.vtop * 0.93)} · rating ${P.rating} · ${P.drive.toUpperCase()} · ${Math.round(P.mass)} kg${P.electric ? ' · electric (regen recharges boost)' : ''}${P.mows ? ' · mower deck' : ''}${P.pivot ? ' · pivots on the spot' : ''}</p>${g.owned ? (v.id === save.current ? '' : '<button class="btn pri" data-a="use">Use this vehicle</button>') : `<button class="btn pri" data-a="buyv" ${save.credits < v.price ? 'disabled' : ''}>Buy for ${cr(v.price)}</button>`}`;
    else if (!g.owned) body = `<p>Buy the ${v.name} first.</p>`;
    else if (tab === 'perf') body = Object.entries(PARTS).map(([k, p]) => { const have = g.lv[k] || 0, nx = p.levels[have + 1]; return `<h3>${p.name} — ${p.levels[have].name}</h3><div class="tabs">${p.levels.map((l, i) => `<span class="btn sm ${i <= have ? 'on' : ''}" style="cursor:default">${i}</span>`).join('')}${nx ? `<button class="btn sm pri" data-a="part" data-v="${k}" ${save.credits < nx.price ? 'disabled' : ''}>Fit ${nx.name} · ${cr(nx.price)}</button>` : '<span class="sub" style="padding:8px">Maxed</span>'}</div>`; }).join('')
      + [['gear', 'Gearing', ['Short · punchy', 'Standard', 'Long · fast']], ['steerQ', 'Steering', ['Calm', 'Standard', 'Quick']], ['ride', 'Ride height', ['Low · grip', 'Standard', 'High · off-road']], ['bias', 'Brake bias', ['Rear · rotates', 'Balanced', 'Front · stable']]].map(([k, n, o]) => `<h3>${n} (free tuning)</h3><div class="tabs">${o.map((t, i) => `<button class="btn sm ${(g.setup[k] || 0) === i - 1 ? 'on' : ''}" data-a="tune" data-v="${k}:${i - 1}">${t}</button>`).join('')}</div>`).join('') + `${stat('Top speed', (P.vtop - 15) / 20)}${stat('Accel', (P.accel - 4) / 8)}${stat('Grip', (P.grip - 0.8) / 0.6)}<p>Rating ${P.rating} · about ${spd(P.vtop * 0.93)}${P.nitroCap ? ' · ' + P.nitroCap + 's of boost' : ''}</p>`;
    else if (tab === 'tire') body = `<div class="grid g2">${TIRES.map(t => { const o = save.tires.includes(t.id); return `<button class="card ${g.setup.tire === t.id ? 'sel' : ''} ${o ? '' : 'lock'}" data-a="tire" data-v="${t.id}"><span class="tag">${g.setup.tire === t.id ? 'Fitted' : o ? 'Owned' : cr(t.price)}</span><b>${t.name}</b>${t.desc}<br>Best on: ${Object.entries(t.mul).filter(e => e[1] > 1).map(e => SURF[e[0]].label).join(', ') || 'nothing in particular'}</button>`; }).join('')}</div><p>Tyres are shared by every vehicle you own. Click an unowned set to buy and fit it.</p>`;
    else if (tab === 'paint') body = [['paint', 'Body'], ['accent', 'Roof / trim'], ['wheel', 'Wheels']].map(([k, n]) => `<h3>${n}</h3><div class="pal">${PAINTS.map((c, i) => `<button class="${g.setup[k] === i ? 'sel' : ''}" style="background:${hex(c)}" data-a="col" data-v="${k}:${i}" aria-label="${n} colour ${i + 1}"></button>`).join('')}</div>`).join('') + `<h3>Livery</h3><div class="tabs">${LIVERIES.map((n, i) => `<button class="btn sm ${(g.setup.livery || 0) === i ? 'on' : ''}" data-a="liv" data-v="${i}">${n}</button>`).join('')}</div><h3>Paint finish</h3><div class="tabs">${FINISHES.map((n, i) => `<button class="btn sm ${(g.setup.finish || 0) === i ? 'on' : ''}" data-a="fin" data-v="${i}">${n}</button>`).join('')}</div>${[['rim', 'Wheel design', ['Steel', 'Five-spoke', 'Mesh', 'Solid disc', 'Beadlock']], ['rimFin', 'Wheel finish', ['Painted', 'Chrome', 'Matte']], ['wsize', 'Wheel size', ['Standard', 'Plus one']], ['wide', 'Tyre width', ['Standard', 'Wide']], ['frame', 'Frame colour', ['Black', 'Team colour', 'Bare metal']], ['wall', 'Tyre sidewall', ['Plain', 'White wall', 'Red line']], ['lug', 'Wheel nuts', ['Steel', 'Team colour']], ['flare', 'Wheel arches', ['Standard', 'Flared']], ['glow', 'Underglow', ['Off', 'Team', 'Ice', 'Pink']]].map(([k, n, o]) => `<h3>${n}</h3><div class="tabs">${o.map((t, i) => `<button class="btn sm ${(g.setup[k] || 0) === i ? 'on' : ''}" data-a="tune" data-v="${k}:${i}">${t}</button>`).join('')}</div>`).join('')}<h3>Race number</h3><div class="tabs"><button class="btn sm" data-a="num" data-v="-10">−10</button><button class="btn sm" data-a="num" data-v="-1">−1</button><span class="btn sm on" style="cursor:default;min-width:54px;text-align:center">${g.setup.num}</span><button class="btn sm" data-a="num" data-v="1">+1</button><button class="btn sm" data-a="num" data-v="10">+10</button></div>`;
    else body = `<div class="grid g2">${COSMETICS.map(c => { const o = g.cos.includes(c.id), on = g.setup.cos.includes(c.id); return `<button class="card ${on ? 'sel' : ''} ${o ? '' : 'lock'}" data-a="cos" data-v="${c.id}"><span class="tag">${on ? 'Fitted' : o ? 'Owned' : cr(c.price)}</span><b>${c.name}</b>${c.desc}</button>`; }).join('')}</div><p>Extras are bought per vehicle. Click to fit or remove.</p>`;
    show(`<div class="top"><div><div class="sub">Garage</div><h2>${v.name}</h2></div><div><span class="cash">${cr(save.credits)}</span> <button class="btn sm pri" data-a="back">Done</button></div></div><div class="tabs">${tabs.map(([k, n]) => `<button class="btn sm ${k === tab ? 'on' : ''}" data-a="tab" data-v="${k}">${n}</button>`).join('')}</div>${body}`, 'side',
      { back: () => { gv = null; gfam = null; ret(); }, tab: (k) => garage(k, ret), view: (id) => { gv = id; re(); }, fam: (k) => { gfam = k; re(); }, use: () => { save.current = v.id; persist(); re(); },
        buyv: () => { if (save.credits < v.price) return; save.credits -= v.price; g.owned = true; save.current = v.id; persist(); audio.buy(); toast(v.name + ' is yours'); re(); },
        part: (k) => { const nx = PARTS[k].levels[(g.lv[k] || 0) + 1]; if (!nx || save.credits < nx.price) return; save.credits -= nx.price; g.lv[k] = (g.lv[k] || 0) + 1; g.setup[k] = g.lv[k]; persist(); audio.buy(); re(); },
        tune: (s) => { const [k, n] = s.split(':'); g.setup[k] = +n; persist(); re(); }, liv: (i) => { g.setup.livery = +i; persist(); re(); }, fin: (i) => { g.setup.finish = +i; persist(); re(); },
        tire: (id) => { const t = TIRES.find(x => x.id === id); if (!save.tires.includes(id)) { if (save.credits < t.price) return toast('Not enough credits'); save.credits -= t.price; save.tires.push(id); audio.buy(); } g.setup.tire = id; persist(); re(); },
        col: (s) => { const [k, i] = s.split(':'); g.setup[k] = +i; persist(); re(); }, num: (d) => { g.setup.num = clamp(g.setup.num + +d, 1, 99); persist(); re(); },
        cos: (id) => { const c = COSMETICS.find(x => x.id === id); if (!g.cos.includes(id)) { if (save.credits < c.price) return toast('Not enough credits'); save.credits -= c.price; g.cos.push(id); g.setup.cos.push(id); audio.buy(); } else if (g.setup.cos.includes(id)) g.setup.cos = g.setup.cos.filter(x => x !== id); else g.setup.cos.push(id); persist(); re(); } });
    const keep = ui.querySelector(`[data-a="tab"][data-v="${tab}"]`); if (keep && tab !== 'veh') setFocus(keep);
  }

  // ---------- options
  let otab = 'sound';
  const VOL = [[0, 'Off'], [0.2, '20%'], [0.4, '40%'], [0.6, '60%'], [0.8, '80%'], [1, '100%']], ONOFF = [[true, 'On'], [false, 'Off']];
  function options(ret, refocus) {
    const row = (name, key, opts, hint = '') => `<h3>${name}</h3><div class="tabs">${opts.map(([v, t]) => `<button class="btn sm ${String(settings[key]) === String(v) ? 'on' : ''}" data-a="set" data-v="${key}:${v}">${t}</button>`).join('')}</div>${hint ? `<p class="hint">${hint}</p>` : ''}`;
    const racing = game.state === 'paused';
    const body = {
      sound: () => row('Everything', 'volume', VOL) + row('Vehicle engine', 'vol_engine', VOL, 'Plays a short rev as you change it.') + row('Tires, road and wind', 'vol_road', VOL) + row('Weather, birds and crowd', 'vol_ambient', VOL) + row('Crashes, horn and start lights', 'vol_effects', VOL) + row('Menu sounds', 'vol_menu', VOL) + row('Spoken co-driver', 'voice', ONOFF) + row('Co-driver volume', 'voiceVol', VOL.slice(1)),
      picture: () => row('Graphics quality', 'quality', [['auto', 'Auto'], ['low', 'Low'], ['medium', 'Medium'], ['high', 'High'], ['ultra', 'Cinematic']], (racing ? 'Applies from the next stage. The rest of this page changes right away. ' : '') + 'Auto holds the frame rate by lowering resolution, then detail.') + row('Resolution', 'scale', [[0.5, '50% · fastest'], [0.75, '75%'], [1, '100%'], [1.25, '125% · sharpest']]) + row('Shadows', 'shadows', ONOFF) + row('Glow and color effects', 'glow', [['auto', 'Match quality'], [true, 'On'], [false, 'Off']]) + row('Brightness', 'brightness', [[0.7, '70%'], [0.85, '85%'], [1, '100%'], [1.2, '120%'], [1.4, '140%']]) + row('Field of view', 'fovAdd', [[-8, 'Narrow'], [0, 'Normal'], [8, 'Wide'], [16, 'Extra wide']]) + row('Camera shake', 'shake', [[0, 'Off'], [0.5, 'Half'], [1, 'Full']]) + row('Frame rate limit', 'fpsCap', [[0, 'None'], [60, '60'], [30, '30 · saves battery']]) + row('Show the frame rate', 'showFps', ONOFF) + '<button class="btn sm" data-a="full">Full screen on or off</button>',
      driving: () => row('Speed units', 'units', [['mph', 'MPH'], ['kmh', 'KM/H']]) + row('Controller rumble', 'rumble', ONOFF) + row('Automatic headlights', 'autoLights', ONOFF) + row('Traction control', 'tc', [[true, 'On'], [false, 'Off · power slides']]) + row('Anti-lock brakes', 'abs', ONOFF) + row('Stability assist', 'stab', ONOFF, racing ? 'The three driving aids apply from the next stage or restart.' : '') + (racing ? '' : '<button class="btn sm" data-a="wipe">Erase all progress</button>'),
    }[otab]();
    const top = ui.querySelector('.screen')?.scrollTop || 0;
    show(`<h2>Options</h2><div class="tabs otabs">${[['sound', 'Sound'], ['picture', 'Picture'], ['driving', 'Driving']].map(([k, t]) => `<button class="btn ${k === otab ? 'on' : ''}" data-a="otab" data-v="${k}">${t}</button>`).join('')}</div>${body}
      <div class="odone"><button class="btn pri" data-a="back">Done</button></div>`, 'narrow',
      { back: () => { audio.stopPreview(); if (audio.ctx) audio.apply(); try { speechSynthesis.cancel(); } catch (e) { /* none */ } ret(); }, otab: (k) => { otab = k; options(ret, `[data-a=otab][data-v=${k}]`); },
        set: (s) => { const [k, v] = s.split(':'); settings[k] = v === 'true' ? true : v === 'false' ? false : isNaN(+v) ? v : +v; input.rumbleOn = settings.rumble !== false; if (k === 'rumble' && settings.rumble) input.rumble(0.6, 0.6, 200); persist(); audio.apply(); game.applyVideo();
          if (k === 'volume') audio.preview('engine', veh().sound); else if (k.startsWith('vol_')) audio.preview(k.slice(4), veh().sound); else if (k === 'voiceVol' && settings.voice) { try { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance('Left four over crest'); u.volume = settings.voiceVol * settings.volume; u.rate = 1.2; speechSynthesis.speak(u); } catch (e) { /* none */ } }
          options(ret, `[data-v="${s}"]`); },
        full: () => { try { document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen(); } catch (e) { toast('Fullscreen not available here'); } },
        wipe: (v, b) => { if (b.dataset.sure) { save = fresh(); persist(); title(); } else { b.dataset.sure = 1; b.textContent = 'Press again to erase everything'; } } });
    const s0 = ui.querySelector('.screen'); if (refocus) { if (s0) s0.scrollTop = top; const f = ui.querySelector(refocus); if (f) setFocus(f); } else { setFocus(ui.querySelector('.otabs .on')); if (s0) s0.scrollTop = 0; }
  }

  // ---------- boot
  if (q.get('stage')) { if (!save.crew) save.crew = CREWS[0].id; if (q.get('veh')) { save.current = q.get('veh'); gar(save.current).owned = true; } const st = Object.assign({}, ALL_STAGES.find(s => s.id === q.get('stage')) || ALL_STAGES[0], q.get('wx') ? { wx: q.get('wx') } : {}, q.get('tod') ? { tod: q.get('tod') } : {}, q.get('rev') ? { rev: true } : {}); startRace({ kind: 'quick', stage: st, mode: q.get('mode') || 'tt', diff: 'pro' }); }
  else title();
  window.__data = { VEHICLES, CREWS, WORLDS, ALL_STAGES, DEFAULT_SETUP };
  window.__ui = { title, quick, garage, champHome, options, help, daily, save: () => save, startRace };
}
