// Controller map for Living Rough, used by ../hub/pad.js. The game object is window.__LR.
(() => {
  const g = () => window.__LR, busy = () => g().ride || g().sim.s.activity;
  const key = code => { for (const type of ['keydown', 'keyup']) document.body.dispatchEvent(new KeyboardEvent(type, { code, bubbles: true, cancelable: true })); };
  window.PAD_GAME = {
    state: () => !g() || g().mode !== 'play' || g().ui.blocking() ? (g() && g().ui.kind === 'citymap' ? 'pointer' : 'menus') : 'play',
    keys: () => busy()
      ? { 0: 'KeyE', 2: 'Space', 7: 'Space', 1: 'Escape', 3: 'Tab', 4: 'KeyJ', 5: 'KeyM', 14: 'KeyB', 12: 'KeyH', 9: 'KeyP' }
      : { 0: 'KeyE', 7: 'ShiftLeft', 6: 'ShiftLeft', 10: 'ShiftLeft', 1: 'KeyX', 2: 'KeyG', 3: 'Tab', 4: 'KeyJ', 5: 'KeyM', 14: 'KeyB', 12: 'KeyH', 13: () => g().player.zoom = (g().player.zoom + 1) % 3, 11: 'KeyC', 9: 'Escape' },
    look(x, y, dt) { const G = g(); if ((x || y) && !G.ride) G.player.look(x * Math.abs(x) * 1150 * dt, y * Math.abs(y) * 700 * dt, G.settings); },
    release() { g().keys.clear(); g().ff = false; if (g().ride) g().ride.ff = false; },
    menu: () => {
      const u = g() && g().ui; if (!u) return {};
      if (u.cardOn) return { 0: () => key('Space'), 1: () => key('Space'), 2: () => key('Space') };            // story cards
      if (u.kind === 'busk') return { 0: () => key('Space'), 2: () => key('Space') };                            // playing for change: A on the beat
      if (u.kind === 'mini') return { 2: () => key('Space') };                                                   // washing up: X scrubs
      return { 4: () => { if (u.kind === 'journal') { key('KeyJ'); return; } return false; }, 5: () => { if (u.kind === 'map') { key('KeyM'); return; } return false; }, 3: () => { if (u.kind === 'inv') { key('Tab'); return; } return false; } };
    },
    help: [['Left stick', 'Walk'], ['Right stick', 'Look around'], ['A', 'Use, talk, open, pull the bus cord'], ['B', 'Walk slowly, or stop what you are doing'], ['X', 'Do something here (rest, beg, busk). Hold to speed up time'], ['Y', 'Inventory'], ['RT or LT', 'Run'], ['LB', 'Journal'], ['RB', 'Map'], ['D-pad up', 'Hint'], ['D-pad left', 'Bus times'], ['D-pad down', 'Camera distance'], ['Press right stick', 'First person on or off'], ['Menu', 'Pause'], ['Busking', 'A on the beat'], ['Washing up', 'X to scrub']],
    actions: [['Inventory', 'Tab'], ['Journal', 'KeyJ'], ['Map', 'KeyM'], ['Bus times', 'KeyB'], ['Do something here', 'KeyG'], ['Hint', 'KeyH'], ['First person', 'KeyC'], ['Walk slowly', 'KeyX'], ['Pause', 'Escape']],
  };
})();
