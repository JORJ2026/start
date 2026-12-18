#!/usr/bin/env python3
"""Bundle PetVerse 3D into one self-contained HTML file (three.js still loads from CDN).
Usage: python3 tools/build.py  ->  dist/PetVerse3D.html
"""
import os, re

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
src = open(os.path.join(ROOT, 'index.html'), encoding='utf-8').read()

def inline_css(m):
    path = os.path.join(ROOT, m.group(1))
    return '<style>\n' + open(path, encoding='utf-8').read() + '\n</style>'

def inline_js(m):
    path = os.path.join(ROOT, m.group(1))
    code = open(path, encoding='utf-8').read().replace('</script', '<\\/script')
    return '<script>/* ' + m.group(1) + ' */\n' + code + '\n</script>'

out = re.sub(r'<link rel="stylesheet" href="([^"]+)">', inline_css, src)
out = re.sub(r'<script src="(js/[^"]+)"></script>', inline_js, out)
os.makedirs(os.path.join(ROOT, 'dist'), exist_ok=True)
dst = os.path.join(ROOT, 'dist', 'PetVerse3D.html')
open(dst, 'w', encoding='utf-8').write(out)
print('wrote', dst, len(out) // 1024, 'KB')
