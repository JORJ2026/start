#!/usr/bin/env python3
"""Bundle Pocket Paws Island into one self-contained HTML file (dist/pocket-paws.html).

Local CSS and JS are inlined; three.js and the web font still load from their CDNs.
Usage:  python3 tools/build.py
"""
import os
import re

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


def read(rel):
    with open(os.path.join(ROOT, rel), encoding="utf-8") as f:
        return f.read()


def main():
    html = read("index.html")

    def css(m):
        href = m.group(1)
        if href.startswith("http"):
            return m.group(0)
        return "<style>\n" + read(href) + "\n</style>"

    def js(m):
        src = m.group(1)
        if src.startswith("http"):
            return m.group(0)
        code = read(src).replace("</script", "<\\/script")
        return f"<script>/* {src} */\n{code}\n</script>"

    html = re.sub(r'<link rel="stylesheet" href="([^"]+)">', css, html)
    html = re.sub(r'<script src="([^"]+)"></script>', js, html)
    os.makedirs(os.path.join(ROOT, "dist"), exist_ok=True)
    out = os.path.join(ROOT, "dist", "pocket-paws.html")
    with open(out, "w", encoding="utf-8") as f:
        f.write(html)
    print(f"Built {out} ({len(html) // 1024} KB)")


if __name__ == "__main__":
    main()
