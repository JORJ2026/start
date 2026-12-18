// Joins three.js and the game, then shrinks the result into dist/turfburner.js.   npm install esbuild && node build.mjs
import fs from 'fs'; import esbuild from 'esbuild';
const R = (f) => fs.readFileSync(new URL('src/' + f, import.meta.url), 'utf8');
const out = await esbuild.transform(R('three-part.js') + R('game.js') + R('end.js'), { minify: true, legalComments: 'none', target: 'es2021', charset: 'utf8' });
fs.writeFileSync(new URL('dist/turfburner.js', import.meta.url), '/* OffCourseRally - Produced by Jack Orville Rose Jr. Uses three.js, Copyright 2010-2024 Three.js Authors, SPDX-License-Identifier: MIT */\n' + out.code); console.log((out.code.length / 1024).toFixed(0) + ' KB');
