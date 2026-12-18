#!/usr/bin/env python3
"""Bundle index.html + css + js into one self-contained HTML file (dist/critter-haven-3d.html)."""
import os, re
ROOT = os.path.dirname(os.path.abspath(__file__))
html = open(os.path.join(ROOT, 'index.html'), encoding='utf-8').read()
css = open(os.path.join(ROOT, 'css/style.css'), encoding='utf-8').read()
html = html.replace('<link rel="stylesheet" href="css/style.css">', '<style>\n' + css + '\n</style>')
block = re.search(r'<!-- BUILD:SCRIPTS -->(.*?)<!-- /BUILD:SCRIPTS -->', html, re.S)
srcs = re.findall(r'src="([^"]+)"', block.group(1))
js = '\n'.join('/* ---- %s ---- */\n' % s + open(os.path.join(ROOT, s), encoding='utf-8').read() for s in srcs)
js = js.replace('</script>', '<\\/script>')
html = html[:block.start()] + '<script>\n' + js + '\n</script>' + html[block.end():]
os.makedirs(os.path.join(ROOT, 'dist'), exist_ok=True)
out = os.path.join(ROOT, 'dist', 'critter-haven-3d.html')
open(out, 'w', encoding='utf-8').write(html)
print('wrote', out, len(html) // 1024, 'KB')
