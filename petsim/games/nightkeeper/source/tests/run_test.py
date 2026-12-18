# Headless smoke test: run from this folder after python3 ../tools/build.py  (needs: pip install playwright && playwright install chromium)
import sys, json, time, re
from playwright.sync_api import sync_playwright

src = open('../dist/NightKeeper.html').read()
mock = open('three-mock.js').read()
src = src.replace('<script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"></script>', '<script>' + mock + '</script>')
open('test.html', 'w').write(src)

SCENARIO = open('scenario.js').read()
errors = []
with sync_playwright() as p:
    b = p.chromium.launch(args=['--autoplay-policy=no-user-gesture-required'])
    pg = b.new_page(viewport={'width': 1280, 'height': 800})
    pg.on('pageerror', lambda e: errors.append('PAGEERROR: ' + str(e)))
    pg.on('console', lambda m: errors.append('CONSOLE ' + m.type + ': ' + m.text) if m.type in ('error', 'warning') else None)
    import os; pg.goto('file://' + os.path.abspath('test.html'))
    pg.wait_for_timeout(1500)
    res = pg.evaluate(SCENARIO)
    print(json.dumps(res, indent=1)[:6000])
    if len(sys.argv) > 1:
        pg.screenshot(path=sys.argv[1])
    b.close()
print('\n'.join(errors[:60]))
print('ERRORS:', len(errors))
