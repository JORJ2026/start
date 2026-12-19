// AllTurfRally bridge, part 1: runs before anything else in an engine page. Produced by Jack Orville Rose Jr
(function (G) {
  'use strict';
  const embedded = G.parent !== G && /^atr:/.test(G.name || '');
  // an engine page opened on its own goes back to the front door, where the PIN is asked
  if (!embedded && !/^(127\.0\.0\.1|localhost)$/.test(location.hostname)) { let ok = false; try { ok = sessionStorage.getItem('atr.pin') === 'ok'; } catch (x) { /* ask */ } if (!ok) { location.replace('../../'); return; } }
  const A = G.ATR = { embedded, idle: embedded, engine: G.ATR_ENGINE, booted: false, frame: null, frameEnd: null };
  // While the game's own menus are on screen a waiting engine draws nothing at all, so it costs no graphics time.
  const raf0 = G.requestAnimationFrame.bind(G), caf0 = G.cancelAnimationFrame.bind(G), live = new Map(); let n = 1e6;
  G.requestAnimationFrame = (cb) => { const id = ++n, tick = (t) => { if (!live.has(id)) return; if (A.idle) { live.set(id, raf0(tick)); return; } live.delete(id); if (A.before) A.before(t); try { cb(t); } finally { if (A.after) A.after(t); } }; live.set(id, raf0(tick)); return id; };
  G.cancelAnimationFrame = (id) => { if (live.has(id)) { caf0(live.get(id)); live.delete(id); } else caf0(id); };
  A.raf0 = raf0;
  // where controllers are not allowed, the browser throws instead of saying there are none
  if (navigator.getGamepads) { const g0 = navigator.getGamepads.bind(navigator); try { Object.defineProperty(navigator, 'getGamepads', { value: () => { try { return g0(); } catch (e) { return []; } }, configurable: true }); } catch (e) { /* leave it */ } }
  const post = (m) => { if (embedded) G.parent.postMessage(Object.assign({ atr: 1, engine: A.engine }, m), '*'); }; A.post = post;
  G.addEventListener('error', (e) => post({ t: 'error', msg: String(e.message || e) }));
  // the engine calls this where it would have opened its own title screen; true means the combined menu has taken over
  A.home = (where) => { if (!embedded) return false; if (!A.booted) { A.booted = true; setTimeout(() => A.start && A.start(), 0); return true; } if (A.leaving) return true; A.leaving = true; A.sendHome(where || 'title'); return true; };
})(window);
