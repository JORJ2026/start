// Vehicle physics (pure JS). Produced by Jack Orville Rose Jr
import { SURF, TIRES } from './data.js';
import { clamp, wrapA, DS } from './track.js';

export const DEFAULT_SETUP = () => ({ engine: 0, suspension: 0, brakes: 0, weight: 0, nitro: 0, diff: 0, cooling: 0, armor: 0, tire: 'turf', gear: 0, steerQ: 0, ride: 0, bias: 0, cos: [], paint: 0, accent: 7, wheel: 8, num: 7, livery: 0, finish: 0 });

export function effParams(veh, setup, crew, assist) {
  setup = Object.assign(DEFAULT_SETUP(), setup || {}); const perk = crew ? crew.perk : ''; assist = assist || {};
  const e = setup.engine || 0, w = setup.weight || 0, g = setup.gear || 0, sus = setup.suspension || 0, ride = setup.ride || 0, sq = setup.steerQ || 0, arm = setup.armor || 0;
  const tire = TIRES.find(t => t.id === setup.tire) || TIRES[0]; const cos = setup.cos || [];
  const P = {
    veh, vtop: veh.vtop * (1 + 0.06 * e) * (1 + 0.06 * g) * (perk === 'speed' ? 1.04 : 1),
    accel: veh.accel * (1 + 0.10 * e) * (1 + 0.04 * w) * (1 - 0.09 * g) * (perk === 'accel' ? 1.06 : 1),
    brake: veh.brake * (1 + 0.12 * (setup.brakes || 0)), grip: veh.grip * (1 + 0.02 * w + 0.015 * sus - 0.02 * ride),
    steer: veh.steer * (1 + 0.1 * sq), steerRate: 4.5 * (1 + 0.3 * sq), steerV: 12 + sus,
    off: Math.min(0.95, Math.max(0, veh.off + 0.12 * sus + 0.07 * ride + (perk === 'offroad' ? 0.3 * (1 - veh.off) : 0))),
    tough: veh.tough * (cos.includes('bullbar') ? 1.25 : 1) * (perk === 'tough' ? 1.43 : 1) * (1 + 0.18 * arm), landK: 1 - 0.28 * sus,
    L: veh.L, W: veh.W, wr: veh.wr, radius: veh.radius, nitroCap: [0, 3, 5, 7][setup.nitro || 0], nitroRate: perk === 'boost' ? 1.4 : 1, tire,
    drive: veh.drive || 'rwd', mass: (veh.mass || 400) * (1 - 0.05 * w), cog: (veh.cog || 1) * (1 + 0.12 * ride - 0.05 * sus), pivot: !!veh.pivot, electric: !!veh.electric, mows: !!veh.mows,
    diff: setup.diff || 0, cool: setup.cooling || 0, bias: setup.bias || 0, ride, spare: cos.includes('spare'), snorkel: cos.includes('snorkel'), gears: veh.gears || (veh.electric ? 1 : 4), engine: e, hover: !!veh.hover,
    sus, wide: setup.wide ? 1 : 0, big: setup.wsize ? 1 : 0, cd: 0.0012 * (0.85 + 0.15 * (veh.cog || 1)) * (setup.wide ? 1.03 : 1), side: veh.cog || 1, yawK: 9 * clamp(Math.sqrt(1.9 / veh.L), 0.8, 1.25), tipW: clamp(veh.W / 1.2, 0.95, 1.15), turbo: e >= 3, brakeLv: setup.brakes || 0, massK: (veh.mass || 400) / 420,
    tc: assist.tc !== false, abs: assist.abs !== false, stab: assist.stab !== false,
    tireMul(surf, wet, k = 1) {
      const d = tire.mul[surf] !== undefined ? tire.mul[surf] : tire.base; let m = d;
      if (wet === 1) m *= (tire.wet || 0.92) * (perk === 'wet' ? 1.08 : 1);
      else if (wet === 2) m *= (surf === 'tarmac' ? 0.82 : 0.96) * (perk === 'wet' ? 1.08 : 1);
      m = d + (m - d) * Math.min(1.3, k);
      if (perk === 'grass' && (surf === 'fairway' || surf === 'grass')) m *= 1.07;
      return m;
    },
  };
  const tp = setup.press || 0, spr = setup.spring || 0, aero = setup.aero || 0, thr = setup.throttle || 0; P.vtop *= 1 + 0.008 * tp - 0.012 * aero; P.grip *= 1 + 0.018 * aero - 0.006 * Math.abs(tp); P.off = clamp(P.off - 0.06 * tp - 0.03 * spr, 0, 0.95); P.looseK = 1 - 0.02 * tp; P.cog *= 1 - 0.05 * spr; P.landK *= 1 + 0.07 * spr; P.thrK = 1 + 0.35 * thr; P.soft = -spr; P.noDamage = !!assist.practice;
  if (P.big) { P.vtop *= 1.02; P.accel *= 0.98; } P.mudT = tire.id === 'mud' || tire.id === 'at'; P.aquaV = 17 - (P.wide ? 1.5 : 0) - (tire.id === 'slick' ? 2 : 0) + (P.mudT ? 1 : 0);
  P.rating = Math.round(clamp((P.vtop - 17) * 3.2 + (P.accel - 5) * 6 + (P.grip - 0.9) * 60 + P.off * 12 + P.nitroCap * 1.5 + P.diff * 1.5, 1, 99));
  return P;
}

export function mkState(tr, P, i, lat = 0) {
  const x = tr.px[i] - tr.tz[i] * lat, z = tr.pz[i] + tr.tx[i] * lat;
  return { x, z, y: tr.h[i], yaw: tr.th[i], vx: 0, vz: 0, vy: 0, yawRate: 0, steer: 0, air: false, airT: 0, pitch: 0, roll: 0, hint: i, s: i * DS, lat, d: 0,
    surf: tr.surfNames[0], onRoad: true, damage: 0, dp: [0, 0, 0, 0], nitro: P.nitroCap, boosting: false, spin: 0, vf: 0, vl: 0, squash: 0, lastRoadI: i, needReset: false,
    accelG: 0, latG: 0, stuckT: 0, inWater: false, gear: 0, rpm: 0, shiftT: 0, temp: 0, hot: false, wear: 0, dirt: 0, heave: 0, heaveV: 0, wh: [0, 0, 0, 0], tip: 0, tipT: 0,
    tt: 0.2, bt: 0, wearF: 0, wearR: 0, flat: 0, pack: 0, wetT: 0, wetB: 0, spool: 0, fuel: 1, bogT: 0, nload: 1, pSlope: 0, slipA: 0, scrapeT: 0, lastSurf: '', limiter: false,
    brakeOn: false, reversing: false, draft: 0, launch: 1, spinning: false, locked: false, events: [] };
}
export function setDamage(st, d) { st.dp = [d, d, d, d]; st.damage = d; }
export function resetToRoad(st, tr) {
  const i = clamp(st.lastRoadI - 4, 2, tr.n - 3);
  st.inited = false; st.x = tr.px[i]; st.z = tr.pz[i]; st.y = tr.h[i] + 0.1; st.yaw = tr.th[i]; st.vx = st.vz = st.vy = 0; st.yawRate = 0; st.steer = 0; st.hint = i; st.air = false; st.needReset = false; st.stuckT = 0; st.pitch = st.roll = 0; st.gear = 0;
}
function hurt(st, P, amt, kind, dirF) {
  if (P.noDamage) return; if (kind !== 'land') { if (st.graceT > 0) return; st.graceT = 1.3; amt *= 0.5; }
  amt = amt * 2.2 / P.tough; const d = st.dp, sp = P.spare ? 0.6 : 1, before = d[3];
  if (kind === 'land') d[2] += amt * 1.6;
  else if (kind === 'rock') { d[3] += amt * 1.5 * sp; d[2] += amt * 0.5; }
  else if (dirF > 0.5) { d[0] += amt * 0.9; d[1] += amt * 0.5; }
  else { d[1] += amt * 0.7; d[3] += amt * 0.5 * sp; d[2] += amt * 0.3; }
  for (let i = 0; i < 4; i++) d[i] = Math.min(1, d[i]);
  if (before < 0.35 && d[3] >= 0.35) st.events.push({ t: 'puncture' });
  st.damage = (d[0] + d[1] + d[2] + d[3]) / 4;
}

const N0 = {}, N1 = {}, HS = [0, 0, 0, 0];
const G = 9.81;
export function step(st, tr, P, inp, dt) {
  if (!(dt > 0)) return;
  let sy = Math.sin(st.yaw), cy = Math.cos(st.yaw);
  let vf = st.vx * sy + st.vz * cy, vl = -st.vx * cy + st.vz * sy;
  const nr = tr.nearest(st.x, st.z, st.hint, N0);
  if (nr) { st.hint = nr.i; st.s = nr.s; st.lat = nr.lat; st.d = nr.d; } else st.d = 99;
  const sname = tr.surfOf(nr), S = SURF[sname]; const onRoad = !!nr && nr.d < nr.hw + 0.7;
  st.onRoad = onRoad; st.surf = sname; if (onRoad && !st.air) st.lastRoadI = nr.i;
  if (!nr || nr.d > 55) st.needReset = true;
  const wk = tr.wetK === undefined ? 1 : tr.wetK, dp = st.dp;
  let mu = S.mu * P.grip * P.tireMul(sname, tr.wet, wk) * (1 - dp[3] * 0.22) * (1 - st.wear * 0.08); let edgeDrag = 0, aqua = 1;
  if (onRoad) { const rel = Math.abs(nr.lat) / nr.hw; // racing line, loose edges, frost, standing water
    if (sname === 'tarmac') mu *= (rel < 0.45 ? 1.03 : rel > 0.8 ? 0.95 : 1) * (tr.frost ? 0.93 : 1); else if (S.dust[1] > 0.8) mu *= Math.abs(rel - 0.3) < 0.12 ? 1.03 : rel > 0.82 ? 0.93 : rel < 0.1 ? 0.97 : 1;
    if (sname === 'puddle') { mu *= 1.08 - 0.16 * Math.min(1, wk); if (Math.abs(vf) > P.aquaV - Math.max(0, wk - 1) * 6) aqua = 0.6; } if (nr.d > nr.hw - 0.25) edgeDrag = 0.07; }
  { const tt = st.tt, soft0 = sname === 'mud' || sname === 'deepsnow'; // tyre temperature window, carried mud, wet tread, vertical load, load sensitivity
    mu *= tt < 0.25 ? 0.97 : tt > 0.9 ? 0.95 : tt > 0.4 && tt < 0.75 ? 1.02 : 1; if (!soft0) mu *= 1 - st.pack * 0.06;
    if (st.wetT > 0) { st.wetT -= dt; if (!tr.wet && sname !== 'puddle') mu *= 0.96; }
    mu *= st.nload * (1.01 - 0.025 * Math.min(1.2, Math.abs(st.latG) / G)); if (P.wide && sname === 'tarmac') mu *= 1.02; if (sname === 'ice' && Math.abs(vf) < 4) mu *= 1.1;
    if (st.lastSurf !== sname) { if (st.lastSurf && !st.air) { st.heaveV -= 0.25 * Math.min(1, Math.abs(vf) / 10); st.events.push({ t: 'surf', to: sname }); } st.lastSurf = sname; } }
  if (S.dust[1] > 0.8 && P.looseK) mu *= P.looseK; if (P.hover) mu = Math.max(mu, 0.86 * P.grip); st.mu = mu;
  // steering
  const av0 = Math.abs(vf); let sIn = inp.steer; if (dp[1] > 0.2 && Math.abs(sIn) < 0.06 * dp[1]) sIn = 0; if (st.air) sIn *= 0.6;
  const rate = Math.abs(sIn) < Math.abs(st.steer) ? 6 + Math.min(4, av0 * 0.2) : P.steerRate / (1 + av0 / 60);
  st.steer += clamp(sIn - st.steer, -rate * dt, rate * dt);
  const maxSteer = P.steer * (1 - dp[1] * 0.25) * aqua / (1 + Math.pow(Math.abs(vf) / P.steerV, 2));
  const delta = (st.steer + dp[1] * 0.14 * Math.sin(st.s * 0.06)) * maxSteer + (dp[3] > 0.2 ? 0.02 * dp[3] : 0) + dp[2] * 0.008 + clamp((st.wh[1] - st.wh[0]) * 0.15, -0.02, 0.02) * (1 + dp[2]);
  // wheel contact heights
  const hl = P.L / 2, hwd = P.W / 2; let hF = 0, hR = 0, hLt = 0, hRt = 0;
  for (let q = 0; q < 4; q++) {
    const fa = q < 2 ? hl : -hl, la = q % 2 ? hwd : -hwd; // la>0 = left
    const wx = st.x + sy * fa + cy * la, wz = st.z + cy * fa - sy * la;
    const h = tr.ground(wx, wz, tr.nearest(wx, wz, st.hint, N1)); HS[q] = h;
    if (q < 2) hF += h * 0.5; else hR += h * 0.5; if (q % 2) hLt += h * 0.5; else hRt += h * 0.5;
  }
  const hg = (hF + hR) * 0.5, slopeF = (hF - hR) / P.L, slopeR = (hRt - hLt) / P.W;
  for (let q = 0; q < 4; q++) st.wh[q] = clamp(HS[q] - (hg + (q < 2 ? hl : -hl) * slopeF - (q % 2 ? hwd : -hwd) * slopeR), -0.1, 0.1);
  if (!st.inited) { st.inited = true; st.y = hg; st.vy = 0; } // settle on the ground at the start and after a reset, no hop
  st.hg = hg; const depth = tr.waterLevel - hg, inWater = depth > 0.12; st.inWater = inWater;
  if (depth > 0.9) st.needReset = true;
  // vertical
  let bounce = 0; const yFree = st.y + st.vy * dt - 0.5 * G * dt * dt;
  if (yFree > hg + 0.004) {
    st.y = yFree; st.vy -= G * dt; if (!st.air) { st.air = true; st.airT = 0; } st.airT += dt;
  } else {
    const vyG = clamp((hg - st.y) / dt, -12, 12);
    if (st.air) {
      const impact = Math.max(0, -st.vy + Math.min(0, vyG));
      if (st.airT > 0.15) { const mis = Math.abs(st.pitch + Math.atan(slopeF)); // nose-heavy landings cost speed and hit harder
        st.events.push({ t: 'land', v: impact, air: st.airT, mis }); st.heaveV -= Math.min(2.2, impact * 0.3);
        if (mis > 0.3) { const kk = 1 - Math.min(0.15, (mis - 0.3) * 0.4); st.vx *= kk; st.vz *= kk; }
        if (impact > 5.5) hurt(st, P, (impact - 5.5) * (impact - 5.5) * 0.004 * P.landK * clamp(Math.pow(P.massK, 0.3), 0.85, 1.2) * (mis > 0.3 ? 1.25 : 1), 'land', 0);
        if (impact > 4) bounce = Math.min(1.2, (impact - 4) * 0.15) * (1 - 0.2 * P.sus); st.loadT = 0.25; }
      st.air = false;
    }
    st.vy = vyG > st.vy ? st.vy + (vyG - st.vy) * 0.5 : Math.max(vyG, st.vy - G * dt); st.y = hg; if (bounce) st.vy = bounce;
  }
  // body spring (visual)
  const av = Math.abs(vf);
  if (!st.air && av > 2) st.heaveV += ((Math.random() - 0.5) * (onRoad ? S.roll * 5 : 0.55) * (P.big ? 0.88 : 1) + st.flat * Math.sin(st.spin) * 0.25) * Math.min(av, 20) * dt * 5;
  st.heaveV += (-95 * (1 + 0.1 * P.ride) * st.heave - (10 + 1.5 * P.sus) * (1 - dp[2] * 0.65) * st.heaveV) * dt; st.heave = clamp(st.heave + st.heaveV * dt, -0.15, 0.1); st.squash = -st.heave;
  let scrape = false; if (st.scrapeT > 0) st.scrapeT -= dt; if (!st.air && st.heave < -0.14 - 0.02 * P.ride && av > 4) { scrape = true; if (st.scrapeT <= 0) { st.scrapeT = 0.8; st.events.push({ t: 'bottom' }); } }
  { const nl = st.air ? 1 : 1 + clamp(av * (slopeF - st.pSlope) / Math.max(dt, 1e-3) / G, -0.15, 0.1) * 0.8 + (st.loadT > 0 ? 0.05 : 0); st.nload += (nl - st.nload) * Math.min(1, dt * 6); st.pSlope = slopeF; if (st.loadT > 0) st.loadT -= dt; }
  // gears
  const top = P.vtop * (1 - 0.16 * dp[0]);
  if (P.gears > 1) {
    const x = clamp(av / P.vtop * P.gears, 0, P.gears - 0.001), gT = Math.floor(x);
    if (gT > st.gear || x < st.gear - 0.18) { st.gear = gT; st.shiftT = 0.11 * (1 - 0.12 * P.engine) * (1 + dp[0] * 0.8) * (dp[0] > 0.6 && (gT % 2) ? 2 : 1); st.events.push({ t: 'shift' }); }
    st.rpm = st.air ? 1 : st.gear === 0 ? 0.2 + 0.8 * x : 0.38 + 0.62 * clamp(x - st.gear, 0, 1);
  } else { st.gear = 0; st.rpm = clamp(av / P.vtop, 0, 1); }
  if (st.shiftT > 0) st.shiftT -= dt;
  // temperature
  st.boosting = false;
  if (st.temp >= 1 && !st.hot) { st.hot = true; st.events.push({ t: 'hot' }); } if (st.hot && st.temp < 0.55) st.hot = false;
  st.spinning = false; st.locked = false;
  if (!st.air) {
    let a = 0; let boost = 1, topB = top * (P.electric ? 0.97 + 0.03 * st.fuel : 1), dig = false; const loose = S.dust[1] > 0.8;
    if (inp.nitro && st.nitro > 0 && inp.throttle > 0.1 && !st.hot) { st.boosting = true; st.nitro = Math.max(0, st.nitro - dt); boost = 1.6; topB = top * 1.28; }
    const trac = mu * G * (P.drive === '4wd' ? 1 : 0.86 * (1 + clamp(slopeF * 0.5 + st.accelG * 0.004, -0.06, 0.1))) * (1 + 0.05 * P.diff);
    if (inp.throttle > 0 && vf > -1) {
      let pw = 1; // torque curve, turbo, altitude, fuel load, bogging, misfire, open diff, stability cut
      if (P.electric) pw *= 1 + 0.12 * Math.max(0, 1 - av / (P.vtop * 0.3)); else { pw *= 0.96 + 0.14 * (1 - Math.abs(st.rpm - 0.55) / 0.55); pw *= 1 - clamp((hg - 300) * 0.0001, 0, 0.12); pw *= 1 + 0.015 * (1 - st.fuel); }
      if (P.turbo) { const on = inp.throttle > 0.5; st.spool += ((on ? 1 : 0) - st.spool) * Math.min(1, dt * (on ? 1.6 : 4)); pw *= 0.96 + 0.09 * st.spool; }
      if (st.bogT > 0) { pw *= 0.6; st.bogT -= dt; } if (dp[0] > 0.5 && Math.sin(st.s * 0.9) > 0.86) pw *= 0.5;
      pw *= 1 - 0.06 * Math.min(1, Math.abs(st.latG) / G) * (1 - P.diff / 3); if (P.stab && Math.abs(vl) > 3.5) pw *= 0.75;
      st.fuel = Math.max(0, st.fuel - inp.throttle * dt * 0.0012); st.limiter = vf > topB * 0.97 && inp.throttle > 0.9;
      const f = Math.pow(inp.throttle, 1 / (P.thrK || 1)) * P.accel * boost * pw * Math.max(0, 1 - (vf / topB) * (vf / topB)) * (st.hot ? 0.7 : st.temp > 0.85 ? 1 - (st.temp - 0.85) * 1.2 : 1) * (st.shiftT > 0 ? 0.15 : 1) * st.launch;
      if (f > trac) { st.spinning = true; a += P.tc ? trac * 0.97 : trac * 0.8; if (sname === 'mud' || sname === 'sand' || sname === 'dune') dig = true; } else a += f;
    } else if (inp.throttle > 0) a += P.brake * 0.8;
    if (inp.throttle === 0 && vf > 1) { a -= P.electric ? 0.8 + 0.9 * Math.min(1, av / 12) : 0.6 + 0.25 * (P.gears - 1 - st.gear); if (P.electric) { st.fuel = Math.min(1, st.fuel + dt * 0.0006); if (st.nitro < P.nitroCap) st.nitro = Math.min(P.nitroCap, st.nitro + dt * 0.04 * P.nitroCap * Math.min(1.3, av / 10)); } }
    st.locked = inp.brake > 0.85 && !P.abs && vf > 3;
    if (inp.brake > 0) { // fade, wet discs, ABS on loose ground, wet grass
      if (vf > 0.8) { const bk = P.brake * (st.bt > 0.8 ? 1 - (st.bt - 0.8) * 1.25 : 1) * (st.wetB > 0 ? 0.8 : 1); let bl = mu * G * 1.05; if (P.abs && loose) bl *= 0.95; if (tr.wet && (sname === 'fairway' || sname === 'grass' || sname === 'leaves')) bl *= 0.92;
        a -= inp.brake * Math.min(bk, bl) * (st.locked ? (loose ? 0.95 : 0.85) : 1); st.bt = Math.min(1, st.bt + inp.brake * av * dt * 0.012 / (1 + 0.35 * P.brakeLv)); if (st.bt > 0.8 && !st.fadeOn) { st.fadeOn = true; st.events.push({ t: 'fade' }); } }
      else if (vf > -Math.max(4, P.vtop * 0.3)) a -= inp.brake * P.accel * 0.6; }
    st.bt = Math.max(0, st.bt - dt * (0.05 + av * 0.006) * (inWater ? 4 : tr.wet === 1 ? 1.3 : 1)); if (st.bt < 0.6) st.fadeOn = false; if (st.wetB > 0) st.wetB -= dt; if (inWater) { st.wetB = 2; st.wetT = 1.5; if (depth > 0.45 && !P.snorkel && !P.electric) { if (st.bogT <= 0) st.events.push({ t: 'bog' }); st.bogT = 1.5; } } else if (sname === 'puddle') st.wetT = 1.5;
    if (inp.hand) a -= Math.sign(vf) * Math.min(3.5, mu * G * 0.35);
    const offK = onRoad ? 1 : (1 - P.off);
    const roll = P.hover ? 0.012 : onRoad ? S.roll : S.roll * offK + 0.02, soft = sname === 'sand' || sname === 'mud' || sname === 'deepsnow' || sname === 'dune' || sname === 'snow', sandy = sname === 'sand' || sname === 'dune',
      drag = edgeDrag + S.drag * (onRoad ? 1 : offK) * (1 + dp[2] * 0.5) * (soft ? Math.pow(P.massK, 0.3) * (1 + av / 60) * (sandy && av < 5 && P.tire.id !== 'paddle' ? 1.5 : 1) : 1) + (inWater ? Math.min(2.4, depth * 2.5 * (1 + av * 0.03)) * (P.snorkel ? 0.6 : 1) : 0)
        + (sname === 'puddle' ? 0.1 * Math.min(1, wk) : 0) + (dig ? 0.15 : 0) + (sname === 'snow' && onRoad && Math.abs(nr.lat) / nr.hw > 0.6 ? 0.03 : 0) + (P.wide ? 0.004 : 0) + (tr.wet === 2 && onRoad ? 0.012 * Math.max(0, wk - 1) * 5 : 0) + (Math.abs(delta) > 0.3 && av < 6 && av > 1 ? 0.05 : 0) + (scrape ? 0.3 : 0);
    if (av > 0.05) a -= Math.sign(vf) * roll * G; { const va = vf + (tr.windAx ? -(tr.windAx * sy + tr.windAz * cy) * 2 : 0); a -= vf * drag + P.cd * (1 - 0.55 * st.draft) * va * Math.abs(va); }
    a -= G * slopeF;
    // lateral grip modifiers
    let muLat = mu * (inp.hand ? 0.5 : 1) * (P.stab ? 1.06 : 1) * (1 + 0.035 * P.bias * (inp.brake > 0.2 ? 1 : 0));
    if (st.locked) muLat *= 0.7; muLat *= 1.04 * Math.sqrt(1 - 0.12 * Math.pow(Math.min(1, Math.abs(a) / Math.max(1, mu * G)), 2)) * (1 - st.wearR * 0.05) * (depth > 0.4 ? 0.85 : 1);
    const powerOS = !P.tc && P.drive === 'rwd' && inp.throttle > 0.7 && Math.abs(st.steer) > 0.3 && S.mu < 0.9 && vf > 4;
    if (powerOS) muLat *= 0.84 + 0.04 * P.diff;
    const tipLim = 1.25 / P.cog * P.tipW * (1 + 0.04 * P.sus), lg = Math.abs(st.latG) / G + Math.abs(slopeR) * 0.1; st.tip = clamp((lg / tipLim - 0.8) * 5, 0, 1) * Math.sign(st.latG);
    if (lg > tipLim) { muLat *= 0.88; if (st.tipT <= 0) { st.events.push({ t: 'tip' }); st.tipT = 3; } } if (st.tipT > 0) st.tipT -= dt;
    // yaw
    let yawT = vf * Math.tan(delta) / P.L; let lim = muLat * G * 1.22 / Math.max(av, 2.5);
    yawT *= 1 + clamp(-st.accelG * 0.018, -0.1, 0.16) * (1 - 0.3 * P.bias);
    if (powerOS) yawT *= 1.12; yawT *= 1 - st.wearF * 0.04; if (P.drive === '4wd' && inp.throttle > 0.8) yawT *= 0.97;
    if (inp.throttle === 0 && inp.brake === 0 && Math.abs(st.steer) > 0.4 && vf > 8) lim *= 1.1;
    if (inp.hand && av > 3) { yawT *= 1.7; lim *= loose ? 2.4 : 2.0; }
    if (P.pivot && av < 4) yawT += st.steer * 1.5 * (1 - av / 4);
    yawT = clamp(yawT, -lim, lim);
    st.yawRate += (yawT - st.yawRate) * Math.min(1, dt * P.yawK); if (P.stab && Math.abs(vl) > 2.5) st.yawRate *= 1 - 0.6 * dt;
    if (tr.windAx) st.yawRate += (tr.windAx * cy - tr.windAz * sy) * 0.004 * P.side * Math.min(1, av / 8) * dt;
    st.yaw += st.yawRate * dt; sy = Math.sin(st.yaw); cy = Math.cos(st.yaw);
    vf = st.vx * sy + st.vz * cy; vl = -st.vx * cy + st.vz * sy;
    vl += -G * slopeR * dt * 0.6;
    const cap = muLat * G * dt; vl += clamp(-vl, -cap, cap);
    vf += a * dt; vf *= 1 - Math.min(0.6, Math.abs(vl) * (loose ? 0.018 : 0.03)) * dt; st.slipA = Math.atan2(vl, Math.max(1, av));
    if ((inp.throttle === 0 && inp.brake === 0 && Math.abs(vf) < 0.25 && Math.abs(slopeF) < 0.12) || (inp.hand && inp.throttle === 0 && Math.abs(vf) < 0.5)) vf = 0;
    st.vx = sy * vf - cy * vl; st.vz = cy * vf + sy * vl;
    st.accelG = a; st.latG = vf * st.yawRate;
    const k = Math.min(1, dt * 10); st.pitch += (-Math.atan(slopeF) - st.pitch) * k; st.roll += (Math.atan(-slopeR) - st.roll) * k;
    { const sl = Math.abs(vl) > 1.5 ? Math.abs(vl) * dt : 0; st.wearF = Math.min(1, st.wearF + sl * 0.001 + (Math.abs(st.steer) > 0.5 && av > 6 ? dt * 0.0015 : 0) + (st.locked ? dt * 0.01 : 0)); st.wearR = Math.min(1, st.wearR + sl * 0.0012 + (st.spinning ? dt * 0.004 : 0)); st.wear = (st.wearF + st.wearR) / 2; if (st.locked) st.flat = Math.min(1, st.flat + dt * 0.25);
      const cold = (tr.wet ? 0.15 : 0) + (sname === 'snow' || sname === 'ice' || sname === 'deepsnow' || inWater ? 0.1 : 0); st.tt += (0.35 + Math.min(0.3, av / 60) + Math.min(0.5, Math.abs(vl) * 0.12) + (st.spinning ? 0.25 : 0) + (st.locked ? 0.3 : 0) - cold - st.tt) * Math.min(1, dt * 0.25);
      if (sname === 'mud' || sname === 'deepsnow') st.pack = Math.min(1, st.pack + av * dt * 0.02); else st.pack = Math.max(0, st.pack - dt * (0.15 + av * 0.03) * (P.mudT ? 2 : 1)); }
    st.dirt = clamp(st.dirt + av * dt * S.dust[1] * 0.0007 * (tr.wet && wk > 0.3 ? 2 : 1) + (sname === 'mud' ? av * dt * 0.004 : 0) - (inWater ? dt * 0.6 : 0), 0, 1);
  } else {
    st.yawRate += inp.steer * 0.25 * dt; st.yaw += st.yawRate * dt; st.yawRate *= 1 - 0.5 * dt; st.pitch += (0.25 + (inp.brake - inp.throttle * 0.6) * 0.35) * dt; st.tt += (0.3 - st.tt) * Math.min(1, dt * 0.25); st.accelG = 0; st.latG = 0; st.tip = 0;
    st.vx *= 1 - 0.02 * dt; st.vz *= 1 - 0.02 * dt;
  }
  if (tr.windAx) { const k = Math.sqrt(clamp(420 / P.mass, 0.2, 2.5)) * (0.8 + 0.2 * P.side) * (st.air ? 1.5 : 1) * dt; st.vx += tr.windAx * k; st.vz += tr.windAz * k; }
  st.temp = clamp(st.temp + (st.boosting ? dt / (5 + 2.5 * P.cool) : -dt * 0.09 * (1 + 0.3 * P.cool) * (0.6 + 0.4 * Math.min(1, av / 12))) + (inp.throttle > 0.8 && av < P.vtop * 0.5 && slopeF > 0.06 ? 0.035 * dt / (1 + 0.5 * P.cool) : 0) - (inWater ? dt * 0.25 : 0) - (tr.wet === 1 ? dt * 0.01 * Math.min(1.3, wk) : 0), 0, 1.05);
  if (!st.boosting && st.nitro < P.nitroCap) st.nitro = Math.min(P.nitroCap, st.nitro + dt * 0.07 * P.nitroCap * P.nitroRate * (Math.abs(vl) > 2 ? 2.5 : 1));
  st.x += st.vx * dt; st.z += st.vz * dt;
  // prop collisions
  const vf0c = st.vx * sy + st.vz * cy; if (st.graceT > 0) st.graceT -= dt;
  tr.nearProps(st.x, st.z, p => {
    const dx = st.x - p.x, dz = st.z - p.z, d = Math.hypot(dx, dz), min = p.r + P.radius * 0.8;
    if (d >= min || d < 1e-4) return;
    if (st.y > p.y + (p.tall || 1.6)) return;
    if (p.soft) { if (!p.hit) { p.hit = true; const kk = p.t === 'bush' ? 0.8 : p.t === 'fence' || p.t === 'tyres' ? 0.88 : 0.96; const km = 1 - (1 - kk) * clamp(Math.sqrt(420 / P.mass), 0.5, 1.6); st.vx *= km; st.vz *= km; st.events.push({ t: 'soft', p }); } return; }
    const nx = dx / d, nz = dz / d, vn = st.vx * nx + st.vz * nz;
    if (vn < 0) {
      // a knock turns the vehicle round the obstacle and keeps part of its speed, so one tree no longer stops it dead
      { const v0 = Math.hypot(st.vx, st.vz), side = (st.vx * -nz + st.vz * nx) >= 0 ? 1 : -1, tg = Math.abs(st.vx * -nz + st.vz * nx), keep = Math.max(tg * 0.92, v0 * (p.r > 1.1 ? 0.3 : 0.52)); st.vx = -nz * side * keep + nx * Math.min(2.2, -vn * 0.2); st.vz = nx * side * keep + nz * Math.min(2.2, -vn * 0.2); } st.yawRate += (nx * cy - nz * sy) * vn * 0.15;
      const imp = -vn; if (imp > 2.5) hurt(st, P, (imp - 2.5) * (imp - 2.5) * 0.0035, p.t === 'rock' ? 'rock' : 'hit', -(nx * sy + nz * cy));
      if (imp > 1) st.events.push({ t: 'hit', v: imp, p });
      if (Math.abs(vf0c) < 1.5 && inp.throttle > 0.3) st.yaw += (Math.abs(st.steer) > 0.15 ? st.steer : (nx * cy - nz * sy) > 0 ? 0.6 : -0.6) * 1.2 * dt; // pinned against something: scrub the nose round
    }
    st.x = p.x + nx * min; st.z = p.z + nz * min;
  });
  st.vf = st.vx * sy + st.vz * cy; st.vl = -st.vx * cy + st.vz * sy; st.spin += st.vf / P.wr * dt;
  st.brakeOn = inp.brake > 0.1 && st.vf > 0.5; st.reversing = st.vf < -0.4;
  if (Math.abs(st.vf) < 0.6 && inp.throttle > 0.5) st.stuckT += dt; else st.stuckT = 0;
}

// Driver AI: pure-pursuit steering on the speed profile
export function autopilot(st, tr, P, prof, out, lat = 0, pace = 1) {
  const v = Math.hypot(st.vx, st.vz), look = 4.5 + v * 0.4;
  const ti = Math.min(tr.n - 1, st.hint + Math.round(look / DS));
  const txp = tr.px[ti] - tr.tz[ti] * lat, tzp = tr.pz[ti] + tr.tx[ti] * lat;
  const diff = wrapA(Math.atan2(txp - st.x, tzp - st.z) - st.yaw);
  const maxSteer = P.steer / (1 + Math.pow(v / P.steerV, 2));
  out.steer = clamp(Math.atan(P.L * 2 * Math.sin(diff) / look) / maxSteer, -1, 1);
  const vt = prof.v[Math.min(tr.n - 1, st.hint + 2)] * pace;
  out.throttle = st.vf < vt ? 1 : 0; out.brake = st.vf > vt + 0.8 ? clamp((st.vf - vt) / 3, 0, 1) : 0; out.hand = false; out.nitro = false;
  if (Math.abs(diff) > 1.6) { out.throttle = 0.5; out.brake = 0; }
  return out;
}
