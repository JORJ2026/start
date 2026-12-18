// Controller map for Deep Signal, used by ../hub/pad.js.
window.PAD_GAME = {
  state: () => document.querySelector('#hud').classList.contains('hidden') || document.querySelector('#screen').innerHTML.trim() ? 'menus' : 'play',
  keys: () => ({ 0: 'Space', 7: 'Space', 2: 'KeyF', 6: 'KeyF', 9: 'Escape', 1: 'Escape', 12: 'KeyW', 13: 'KeyS', 14: 'KeyA', 15: 'KeyD' }),
  help: [['Left stick', 'Swim'], ['A or RT', 'Sonar ping'], ['X or LT', 'Flare'], ['B or Menu', 'Pause'], ['View', 'This list']], actions: [],
};
