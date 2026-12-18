#!/usr/bin/env python3
"""Build dist/hollow-paws.html — a single self-contained file (three.js loads from CDN)."""
import os, re
root = os.path.dirname(os.path.abspath(__file__))
files = [l.strip() for l in open(os.path.join(root, 'files.txt')) if l.strip()]
src = open(os.path.join(root, 'index.html')).read()
css = open(os.path.join(root, 'src/ui/styles.css')).read()
js = '\n'.join(open(os.path.join(root, f)).read() for f in files).replace('</script', '<\\/script')
out = src.replace('<link rel="stylesheet" href="src/ui/styles.css">', '<style>\n' + css + '\n</style>')
out = re.sub(r'<script>window\.HP_THREE_URLS[^<]*</script>\n', '', out)
out = re.sub(r'(<script src="src/[^"]+"></script>\n)+', lambda m: '<script>\n' + js + '\n</script>\n', out)
os.makedirs(os.path.join(root, 'dist'), exist_ok=True)
open(os.path.join(root, 'dist/hollow-paws.html'), 'w').write(out)
print('built dist/hollow-paws.html', len(out) // 1024, 'KB')
