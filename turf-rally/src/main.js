// Turf Rally Championship — entry. Produced by Jack Orville Rose Jr
import { Game, Input } from './game.js';
import { initUI } from './ui.js';
const settings = { quality: 'auto', autoTier: 'medium', units: 'mph', voice: true, rumble: true, volume: 0.8, tc: true, abs: true, stab: true, autoLights: true };
const input = new Input(); const q = new URLSearchParams(location.search);
const game = new Game(document.getElementById('c'), input, settings); if (q.get('manual')) game.manual = true;
window.__game = game; initUI(game, input, settings, q);
