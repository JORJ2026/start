// Joins three.js and the game, then shrinks the result into dist/turfburner.js.   npm install esbuild && node build.mjs
// Also writes fonts.css (the fonts, inlined so they load even from a copy on disk) and stamps "Last updated" into index.html.
import fs from 'fs'; import esbuild from 'esbuild';
const R = (f) => fs.readFileSync(new URL('src/' + f, import.meta.url), 'utf8');
const out = await esbuild.transform(R('three-part.js') + R('game.js') + R('end.js'), { minify: true, legalComments: 'none', target: 'es2021', charset: 'utf8' });
fs.writeFileSync(new URL('dist/turfburner.js', import.meta.url), '/* OffCourseRally - Produced by Jack Orville Rose Jr. Uses three.js, Copyright 2010-2024 Three.js Authors, SPDX-License-Identifier: MIT */\n' + out.code); console.log((out.code.length / 1024).toFixed(0) + ' KB');
const FONTS = [['Big Shoulders Display', 800, 'big-shoulders-display-latin-800-normal'], ['Archivo', 500, 'archivo-latin-500-normal'], ['Archivo', 700, 'archivo-latin-700-normal'], ['Chivo Mono', 500, 'chivo-mono-latin-500-normal']];
fs.writeFileSync(new URL('fonts.css', import.meta.url), '/* OffCourseRally fonts (SIL Open Font License, see fonts/) */\n' + FONTS.map(([f, w, file]) => `@font-face{font-family:"${f}";font-weight:${w};font-style:normal;font-display:swap;src:url(data:font/woff2;base64,${fs.readFileSync(new URL('fonts/' + file + '.woff2', import.meta.url)).toString('base64')}) format("woff2")}`).join('\n') + '\n');
const stamp = new Date().toLocaleString('en-US', { timeZone: 'America/New_York', month: 'short', day: 'numeric', year: 'numeric', hour: 'numeric', minute: '2-digit' }) + ' ET';
const ix = new URL('index.html', import.meta.url); fs.writeFileSync(ix, fs.readFileSync(ix, 'utf8').replace(/<div id="updated">[^<]*<\/div>/, `<div id="updated">Last updated ${stamp}</div>`)); console.log('stamp', stamp);
