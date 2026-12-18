// Build: generates index.html (multi-file dev entry) and dist/zoogarden.html (single self-contained file)
// Usage: node tools/build.js
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..');
const ORDER = ['engine/math.js', 'engine/geometry.js', 'engine/shaders.js', 'engine/renderer.js', 'engine/textures.js', 'engine/models.js', 'engine/environments.js',
  'data/species.js', 'data/items.js', 'data/recipes.js', 'data/stories.js', 'data/vet.js', 'game/pet.js', 'game/game.js', 'data/extra_content.js', 'data/animal_pack.js','data/encyclopedia_species.js','data/encyclopedia_breeds.js','data/encyclopedia_catdog.js','data/catalog_v2.js', 'game/extras.js', 'game/v12.js', 'game/interact.js','game/v2.js', 'ui/ui.js', 'ui/ui_extras.js', 'ui/ui_v12.js','ui/ui_v13.js','ui/ui_v2.js', 'main.js'];
const tpl = fs.readFileSync(path.join(root, 'src/index.template.html'), 'utf8');
const dev = tpl.replace('<!--CSS-->', '<link rel="stylesheet" href="src/ui/style.css">').replace('<!--JS-->', ORDER.map(f => `<script src="src/${f}"></script>`).join('\n'));
fs.writeFileSync(path.join(root, 'index.html'), dev);
const css = fs.readFileSync(path.join(root, 'src/ui/style.css'), 'utf8');
const js = ORDER.map(f => `/* ---- ${f} ---- */\n` + fs.readFileSync(path.join(root, 'src', f), 'utf8').replace(/^'use strict';\n?/, '')).join('\n');
const single = tpl.replace('<!--CSS-->', `<style>\n${css}\n</style>`).replace('<!--JS-->', () => `<script>\n'use strict';\n${js.replace(/<\/script/gi, '<\\/script')}\n</script>`);
fs.mkdirSync(path.join(root, 'dist'), { recursive: true });
fs.writeFileSync(path.join(root, 'dist/zoogarden.html'), single);
console.log('built', (single.length / 1024).toFixed(0) + ' KB');
