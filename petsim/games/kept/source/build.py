#!/usr/bin/env python3
"""Bundle KEPT into one self-contained HTML file (three.js still loads from a CDN) and zip the source."""
import os, re, zipfile, sys

ROOT = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(ROOT, 'dist')


def build_single():
    html = open(os.path.join(ROOT, 'index.html'), encoding='utf-8').read()

    def css(m):
        return '<style>\n' + open(os.path.join(ROOT, m.group(1)), encoding='utf-8').read() + '\n</style>'

    def js(m):
        src = open(os.path.join(ROOT, m.group(1)), encoding='utf-8').read()
        if '</script' in src.lower():
            sys.exit('refusing to inline ' + m.group(1) + ': contains a closing script tag')
        return '<script>\n/* ' + m.group(1) + ' */\n' + src + '\n</script>'

    html = re.sub(r'<link rel="stylesheet" href="([^"]+)">', css, html)
    html = re.sub(r'<script src="(js/[^"]+)"></script>', js, html)
    os.makedirs(OUT, exist_ok=True)
    path = os.path.join(OUT, 'KEPT.html')
    open(path, 'w', encoding='utf-8').write(html)
    return path


def build_zip():
    path = os.path.join(OUT, 'KEPT-pet-sim-source.zip')
    with zipfile.ZipFile(path, 'w', zipfile.ZIP_DEFLATED) as z:
        for base, dirs, files in os.walk(ROOT):
            rel = os.path.relpath(base, ROOT)
            if rel.startswith(('dist', 'test', '.')) and rel != '.':
                continue
            for f in files:
                full = os.path.join(base, f)
                arc = os.path.join('KEPT', os.path.relpath(full, ROOT))
                z.write(full, arc)
        z.write(os.path.join(OUT, 'KEPT.html'), 'KEPT/dist/KEPT.html')
    return path


if __name__ == '__main__':
    print(build_single())
    print(build_zip())
