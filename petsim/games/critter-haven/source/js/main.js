/* Entry point: splash screen, then boot the 3D engine. */
(function (PS) {
  'use strict';
  function boot() {
    PS.Splash.show(); PS.Splash.progress(0.15);
    setTimeout(() => {
      try {
        PS.Splash.progress(0.45);
        const game = new PS.Game(document.getElementById('game'));
        PS.Splash.progress(0.8);
        const ui = new PS.UI(game);
        window.GAME = game;
        game.start();
        PS.Splash.ready(() => { game.sfx && game.sfx('coin'); });
      } catch (e) {
        console.error(e);
        const el = document.getElementById('splash');
        if (el) el.querySelector('.sub').innerHTML = '😿 Could not start the 3D engine.<br><small>' + (e && e.message ? e.message : e) + '<br>This game needs WebGL2 (Chrome, Edge, Firefox, Safari 15+).</small>';
      }
    }, 60);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})(window.PS);
