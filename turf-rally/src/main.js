// Turf Rally Championship — entry. Produced by Jack Orville Rose Jr
import { Game, Input } from './game.js';
import { initUI } from './ui.js';
const settings = { quality: 'auto', autoTier: 'medium', units: 'mph', voice: true, rumble: true, volume: 0.8, vol_engine: 0.6, vol_road: 0.8, vol_ambient: 0.8, vol_effects: 0.8, vol_menu: 0.6, voiceVol: 1, scale: 1, shadows: true, glow: 'auto', brightness: 1, fovAdd: 0, shake: 1, fpsCap: 0, showFps: false, tc: true, abs: true, stab: true, autoLights: true };
const input = new Input(); const q = new URLSearchParams(location.search);
const game = new Game(document.getElementById('c'), input, settings); if (q.get('manual')) game.manual = true;
window.__game = game; initUI(game, input, settings, q);
