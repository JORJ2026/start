// Controller map for Deep Current, used by ../hub/pad.js.
(() => {
  const open = () => !document.querySelector('#screen').classList.contains('hidden');
  window.PAD_GAME = {
    state: () => document.querySelector('#hud').classList.contains('hidden') || open() ? 'menus' : 'play',
    keys: () => ({ 0: 'Space', 2: 'Space', 7: 'Space', 9: 'Escape', 1: 'Escape', 12: 'KeyW', 13: 'KeyS', 14: 'KeyA', 15: 'KeyD' }),
    help: [['Left stick', 'Steer'], ['D-pad', 'Steer'], ['A, X or RT', 'Send a sonar ping'], ['B or Menu', 'Pause'], ['View', 'This list']], actions: [],
  };
})();
