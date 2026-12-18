/* KEPT — loads three.js (local vendor copy first, then CDNs) and starts the game. */
(function () {
  'use strict';
  const SOURCES = ['vendor/three.min.js', '../vendor/three.min.js', '../vendor/three.min.js'];
  const status = document.getElementById('loadmsg');
  function tryLoad(i) {
    if (window.THREE) return go();
    if (i >= SOURCES.length) { status.textContent = 'Could not load three.js. Check your internet connection, or put three.min.js (r128) in the vendor folder.'; return; }
    const s = document.createElement('script');
    s.src = SOURCES[i];
    s.onload = () => (window.THREE ? go() : tryLoad(i + 1));
    s.onerror = () => tryLoad(i + 1);
    document.head.appendChild(s);
  }
  function go() {
    status.textContent = 'Building the house…';
    setTimeout(() => {
      try { window.K.main.start(); }
      catch (e) { console.error(e); status.textContent = 'Startup error: ' + e.message; document.getElementById('loading').style.display = 'flex'; }
    }, 30);
  }
  tryLoad(0);
})();
