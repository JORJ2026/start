import { build } from 'esbuild'; import fs from 'fs';
const out = process.argv[2] || 'dist';
const r = await build({ entryPoints: ['src/main.js'], bundle: true, minify: true, format: 'iife', write: false, target: 'es2020', banner: { js: '/* StreetIllegalRally - Produced by Jack Orville Rose Jr */' } });
const js = r.outputFiles[0].text.replace(/<\/script/g, '<\\/script');
// Fonts are inlined so index.html still works when opened straight from disk (file:// blocks separate font files).
const FONTS = [['Barlow Condensed', 700, 'normal', 'barlow-condensed-latin-700-normal'], ['Barlow Condensed', 800, 'italic', 'barlow-condensed-latin-800-italic'],
  ['Barlow Semi Condensed', 500, 'normal', 'barlow-semi-condensed-latin-500-normal'], ['Barlow Semi Condensed', 700, 'normal', 'barlow-semi-condensed-latin-700-normal'], ['IBM Plex Mono', 500, 'normal', 'ibm-plex-mono-latin-500-normal']];
const fonts = FONTS.map(([f, w, s, file]) => `@font-face{font-family:"${f}";font-weight:${w};font-style:${s};font-display:swap;src:url(data:font/woff2;base64,${fs.readFileSync('fonts/' + file + '.woff2').toString('base64')}) format("woff2")}`).join('');
// "Last updated" stamp, in Jack's time zone, shown bottom right on every screen.
const stamp = new Date().toLocaleString('en-US', { timeZone: 'America/New_York', month: 'short', day: 'numeric', year: 'numeric', hour: 'numeric', minute: '2-digit' }) + ' ET';
fs.mkdirSync(out, { recursive: true });
fs.writeFileSync(out + '/index.html', fs.readFileSync('template.html', 'utf8').replace('/*__FONTS__*/', () => fonts).replace('__UPDATED__', () => stamp).replace('/*__BUNDLE__*/', () => js));
console.log('built', out, (js.length / 1024 | 0) + 'KB', 'stamp', stamp);
