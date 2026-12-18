import { build } from 'esbuild'; import fs from 'fs';
const out = process.argv[2] || 'dist';
const r = await build({ entryPoints: ['src/main.js'], bundle: true, minify: true, format: 'iife', write: false, target: 'es2020', banner: { js: '/* Turf Rally Championship - Produced by Jack Orville Rose Jr */' } });
const js = r.outputFiles[0].text.replace(/<\/script/g, '<\\/script');
fs.mkdirSync(out, { recursive: true });
fs.writeFileSync(out + '/index.html', fs.readFileSync('template.html', 'utf8').replace('/*__BUNDLE__*/', () => js));
console.log('built', out, (js.length / 1024 | 0) + 'KB');
