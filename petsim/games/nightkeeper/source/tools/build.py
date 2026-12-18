#!/usr/bin/env python3
"""Bundle Night Keeper into a single self-contained HTML file (three.js still loads from cdnjs).

Usage:  python3 tools/build.py            -> dist/NightKeeper.html
"""
import os, re, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

def main(out_path=None):
    src = open(os.path.join(ROOT, 'index.html'), encoding='utf-8').read()
    css = open(os.path.join(ROOT, 'css', 'style.css'), encoding='utf-8').read()
    src = src.replace('<link rel="stylesheet" href="css/style.css">', '')
    src = src.replace('<!--INLINE_CSS-->', '<style>\n' + css + '\n</style>')
    block = re.search(r'<!--SCRIPTS-->(.*?)<!--/SCRIPTS-->', src, re.S)
    files = re.findall(r'src="(js/[^"]+)"', block.group(1))
    js = []
    for f in files:
        code = open(os.path.join(ROOT, f), encoding='utf-8').read()
        js.append('/* ===== %s ===== */\n%s' % (f, code.replace('</script', '<\\/script')))
    src = src[:block.start()] + '<script>\n' + '\n'.join(js) + '\n</script>' + src[block.end():]
    out_path = out_path or os.path.join(ROOT, 'dist', 'NightKeeper.html')
    os.makedirs(os.path.dirname(out_path), exist_ok=True)
    open(out_path, 'w', encoding='utf-8').write(src)
    print('wrote', out_path, '%.1f KB' % (len(src) / 1024))

if __name__ == '__main__':
    main(sys.argv[1] if len(sys.argv) > 1 else None)
