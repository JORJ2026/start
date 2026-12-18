/* A small "All apps" link back to the hub. With a mouse it hides until the pointer nears the top-left corner
   (it shows for a few seconds at first, and on Esc); on touch screens it stays at the bottom left. */
(() => {
  if (window.__hubBack || window.top !== window.self) return; window.__hubBack = 1;
  const href = new URL('../', document.currentScript.src).href;
  const make = () => {
    const a = document.createElement('a'), s = document.createElement('style');
    a.id = 'hub-back'; a.href = href; a.textContent = 'All apps'; a.title = 'Back to Jack’s Guitar Projects';
    s.textContent = '#hub-back{position:fixed;left:8px;top:8px;z-index:2147483600;padding:7px 12px;background:#111a24;color:#fff;font:600 13px/1.2 system-ui,sans-serif;text-decoration:none;border:1px solid #3a5068;border-radius:3px;opacity:0;pointer-events:none;transition:opacity .2s}#hub-back.on,#hub-back:focus-visible{opacity:1;pointer-events:auto}@media(pointer:coarse){#hub-back{top:auto;bottom:8px;opacity:.6;pointer-events:auto;padding:5px 9px;font-size:11px}}@media print{#hub-back{display:none}}';
    document.head.append(s); document.body.append(a);
    let hold = 0; const show = ms => { hold = Date.now() + ms; a.classList.add('on'); setTimeout(() => { if (Date.now() >= hold) a.classList.remove('on'); }, ms + 20); };
    addEventListener('keydown', e => { if (e.key === 'Escape') show(5000); }, true);
    addEventListener('mousemove', e => { if (Date.now() >= hold) a.classList.toggle('on', e.clientX < 140 && e.clientY < 60); }, { passive: true });
    show(4000);
  };
  document.body ? make() : addEventListener('DOMContentLoaded', make);
})();
