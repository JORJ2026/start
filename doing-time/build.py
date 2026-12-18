#!/usr/bin/env python3
"""Builds doing-time/index.html from LockDown's source (../lockdown/src) plus src/doingtime.js.
Run it again after changing either one:  python3 build.py   (needs node for the syntax check)"""
import glob, os, re, subprocess, tempfile, time
here = os.path.dirname(os.path.abspath(__file__)); L = os.path.join(here, '..', 'lockdown', 'src')
rd = lambda p: open(p, encoding='utf-8').read()
def swap(s, pairs):
    for a, b in pairs:
        if a not in s: raise SystemExit('Not found in LockDown source, check build.py: ' + a)
        s = s.replace(a, b)
    return s
parts = sorted(glob.glob(L + '/[0-9][0-9]_*.js'), key=lambda p: os.path.basename(p).encode())
jail_files = [p for p in parts if re.search(r'_ex[IJO-V]_', p)]
ids = []
for p in jail_files:
    for block in re.findall(r'Object\.assign\(FUN_FEATS, \{(.*?)\n?\}\);', rd(p), re.S): ids += re.findall(r'(?:^|[{,\s])(\w+): \{ n:', block)
ids = [i for i in ids if i not in ('matches', 'papers', 'hot')]
engine = [rd(p) for p in parts]; game = engine.pop()          # 15_game.js closes the script, so our part goes just before it
js = ''.join(engine) + 'const DT_FEAT_IDS = ' + repr(ids) + ';\n' + rd(here + '/src/doingtime.js') + game
js = swap(js, [
  ("'ashen-windows-v1'", "'doingtime-v1'"), ("'ashen-year-1'", "'doingtime-year-1'"), ("'ashen-windows-backup'", "'doingtime-backup'"), ("'ashen-windows-ghosts'", "'doingtime-ghosts'"),
  ("'ashen-windows'", "'doingtime'"), ('ashen-windows-save-', 'doingtime-save-'), ('ashen-windows-slot-', 'doingtime-slot-'), ('a LockDown save', 'a DoingTime save'), ("'LockDown v'", "'DoingTime v'"),
  ("txt(ctx, 'LOCKDOWN', cx", "txt(ctx, 'DoingTime', cx"), ("txt(ctx, 'a quiet winter in Greywater', cx", "txt(ctx, 'one year, five jails', cx"), ('if (ga > 0) { const b = SPLASH_GUIDE;', 'if (false) { const b = SPLASH_GUIDE;'), ('this.hov = overG && this.t > 1.6;', 'this.hov = false;'),
  ('Lighting the lamps...', 'Count is clear. Rolling the doors...'), (' The candle is still lit.', ''), ("const VERSION = '2.3.0';", "const VERSION = '1.0.0';"),
  ('LOCKDOWN - a single-file survival drama.', 'DOINGTIME - the jail from LockDown, as its own game. Produced by Jack Orville Rose Jr.'), ('hookArt(); Save.load();', 'hookArt(); hookDT(); Save.load();')])
js = js.replace("!this.pk && localStorage.getItem('doingtime-year-1')", "!this.pk && localStorage.getItem('ashen-year-1')")
head = re.sub(r'<title>.*?</title>', '<title>DoingTime</title>', rd(L + '/00_head.html'))
head = swap(head, [('<head>', '<head><script src="../hub/pad.js"></script><script src="../hub/back.js"></script>\n<!-- Produced by Jack Orville Rose Jr -->\n<meta name="author" content="Jack Orville Rose Jr">\n<meta name="producer" content="Produced by Jack Orville Rose Jr">'),
  ('LockDown: a quiet survival drama about neighbours sharing one landing through a long winter. Drawn and sounded entirely in code.', 'DoingTime: serve a one-year sentence across five jails. Jobs, classes, trades, crews, visits and the parole board. Drawn and sounded entirely in code.'),
  ('A quiet winter in Greywater. Keep the candle lit, keep each other warm.', 'One year, five jails, a hundred neighbours. Do your time.'), ('LockDown', 'DoingTime')])
icon = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' fill='%23111316'/%3E%3Cg stroke='%23e8e4da' stroke-width='5' stroke-linecap='round'%3E%3Cpath d='M14 14v36M26 14v36M38 14v36M50 14v36'/%3E%3C/g%3E%3Cpath d='M7 44L57 20' stroke='%23e39a45' stroke-width='6' stroke-linecap='round'/%3E%3C/svg%3E"
head = re.sub(r'\n*<div id="lastUpdateStamp".*?</div>\s*$', '\n', head, flags=re.S)   # a stray copy sits inside the script tag there
head = re.sub(r'(<link rel="icon" href=")[^"]*"', lambda m: m.group(1) + icon + '"', head)
tail = swap(rd(L + '/99_tail.html'), [("id: 'lockdown'", "id: 'doingtime'")])
tail = re.sub(r'Last updated: [^<]*', 'Last updated: ' + time.strftime('%Y-%m-%d'), tail)
with tempfile.NamedTemporaryFile('w', suffix='.js', delete=False, encoding='utf-8') as f: f.write(js)
subprocess.run(['node', '--check', f.name], check=True); os.unlink(f.name)
open(here + '/index.html', 'w', encoding='utf-8').write(head + js + tail); print('index.html', len(head + js + tail) // 1024, 'KB,', len(ids), 'feats')
