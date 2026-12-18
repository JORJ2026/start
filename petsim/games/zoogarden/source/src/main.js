'use strict';
/* ===== Boot ===== */
(function boot() {
  const canvas = document.getElementById('gl');
  let R;
  try { R = new Renderer(canvas); }
  catch (e) { document.getElementById('title').innerHTML = `<div class="title-card glass"><div class="logo">ZOO GARDEN</div><p>Sorry — this game needs WebGL2, which isn't available here.<br><small>${esc(e.message)}</small></p></div>`; return; }
  const game = new Game(R, canvas); const ui = new UI(game);
  window.MENAGERIE = window.ZOOGARDEN = { game, ui, R };
  const params = new URLSearchParams(location.search);
  if (params.get('preset')) { game.data.settings.preset = params.get('preset'); game.applyQuality(); }
  if (game.data.settings.fps) document.getElementById('fps').classList.remove('hidden');
  game.migrate(); ui.applyPrefs();
  canvas.addEventListener('dblclick', () => ui.A.camReset.call(ui));
  canvas.addEventListener('pointermove', e => { if (e.buttons || !game.scene) return; const r = R.ray(e.clientX, e.clientY); const fy = game.scene.env.floorY || 0; if (Math.abs(r.d[1]) > 1e-4) { const t = (fy - r.o[1]) / r.d[1]; if (t > 0) { game.pointer = [r.o[0] + r.d[0] * t, fy, r.o[2] + r.d[2] * t]; game.pointerT = game.scene.actor.t; } } });
  ui.showTitle();
  let last = performance.now(); let errs = 0;
  let fpsAcc = 0, fpsN = 0;
  function loop(now) {
    requestAnimationFrame(loop);
    const cap = game.data.settings.fpsCap || 0; if (cap && now - last < 1000 / cap - 1) return;
    if (document.hidden) { last = now; return; }
    const dt = Math.min(0.1, Math.max(0, (now - last) / 1000)); last = now;
    fpsAcc += dt; fpsN++; if (fpsAcc > 2) { const fps = fpsN / fpsAcc; fpsAcc = 0; fpsN = 0; if (game.data.settings.dynRes) { const target = cap || 60; R.dynScale = clamp((R.dynScale || 1) * (fps < target * 0.85 ? 0.9 : fps > target * 0.97 ? 1.05 : 1), 0.5, 1); } else R.dynScale = 1; }
    try { game.update(dt); ui.frame(dt); }
    catch (e) { errs++; console.error(e); if (errs < 3) ui.toast('⚠️ ' + e.message, 'bad'); }
  }
  requestAnimationFrame(loop);
  canvas.addEventListener('webglcontextlost', e => { e.preventDefault(); ui.toast('Graphics context lost — trying to restore…', 'bad'); });
  canvas.addEventListener('webglcontextrestored', () => { try { R.reinit(); game.applyQuality(true); ui.toast('Graphics restored ✅', 'good'); } catch (e) { ui.toast('Please reload the page.', 'bad'); } });
  window.addEventListener('blur', () => { if (game.data.settings.autoPause && game.state && !game.paused) { game.paused = true; game._autoPaused = true; ui.renderTop(); } });
  window.addEventListener('focus', () => { if (game._autoPaused) { game.paused = false; game._autoPaused = false; ui.renderTop(); } });
  window.addEventListener('beforeunload', () => game.save());
  document.addEventListener('visibilitychange', () => { if (document.hidden) game.save(); });
})();
