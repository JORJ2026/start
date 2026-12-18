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
def jail_text(p, s):   # the jail keeps its machinery; its people and its news are DoingTime's own
    if p not in jail_files: return s
    for a, b in [(r'\bBig Lou\b', 'Big Roscoe'), (r'\bLou\b', 'Roscoe'), (r'\bOld Pike\b', 'Old Sully'), (r'\bPike\b', 'Sully'), (r'\bQuill\b', 'Ledger'), (r'\bNails\b', 'Brick'), (r'\bDeacon\b', 'Preacher'),
                 (r'\bHarlan\b', 'Brandt'), (r'\bVance\b', 'Tully'), (r'\bRuiz\b', 'Marsh'), (r'\bOkafor\b', 'Ibsen'), (r'\bGrey Coat (Hale|Sorn)\b', r'Officer \1'), (r'const Z = 1\.25', 'const Z = DTZ()'), (r'\bZ = 1\.25\b', 'Z = DTZ()')]: s = re.sub(a, b, s)
    return s
engine = [jail_text(p, rd(p)) for p in parts]; game = engine.pop()          # 15_game.js closes the script, so our part goes just before it
js = ''.join(engine) + 'const DT_FEAT_IDS = ' + repr(ids) + ';\n' + ''.join(rd(here + '/src/' + f + '.js') for f in ('lawdata', 'inmates', 'render3d', 'tiers3d', 'fp', 'doingtime', 'fight', 'vice', 'law', 'extras', 'routine')) + game
js = swap(js, [
  ("'ashen-windows-v1'", "'doingtime-v1'"), ("'ashen-year-1'", "'doingtime-year-1'"), ("'ashen-windows-backup'", "'doingtime-backup'"), ("'ashen-windows-ghosts'", "'doingtime-ghosts'"),
  ("'ashen-windows'", "'doingtime'"), ('ashen-windows-save-', 'doingtime-save-'), ('ashen-windows-slot-', 'doingtime-slot-'), ('a LockDown save', 'a DoingTime save'), ("'LockDown v'", "'DoingTime v'"),
  ("txt(ctx, 'LOCKDOWN', cx", "txt(ctx, 'DoingTime', cx"), ("txt(ctx, 'a quiet winter in Greywater', cx", "txt(ctx, 'one year, five jails', cx"), ('if (ga > 0) { const b = SPLASH_GUIDE;', 'if (false) { const b = SPLASH_GUIDE;'), ('this.hov = overG && this.t > 1.6;', 'this.hov = false;'),
  ('Lighting the lamps...', 'Count is clear. Rolling the doors...'), (' The candle is still lit.', ''), ("const VERSION = '2.3.0';", "const VERSION = '2.0.0';"),
  ("'One year. The judge did not look up. County, Pod C, cell '", "'Sentenced. The judge did not look up, but did wave. County, Pod C, cell '"),
  ("'Shackled at the ankles, two to a seat, four hours with the windows painted over. '", "'Two to a seat, four hours, windows painted over, and a man named Gus doing the entire soundtrack. '"),
  ("' New faces, new crews, new rules. Your respect did not all make the trip.'", "' New faces, new crews, new rules. Your reputation missed the bus and is arriving separately.'"),
  ('LOCKDOWN - a single-file survival drama.', 'DOINGTIME - the jail from LockDown, as its own game. Produced by Jack Orville Rose Jr.'), ("this.t += dt; this.rows = list(); const I = Input.menu", "this.t += dt; this.rows = dtRows(this, list()); const I = Input.menu"),
  ("const u = m.update; let added = false; m.update = function (d) { u.call(this, d); if (!added) { added = true; } if (this.rows[0] && this.rows[0].label !== 'Pod politics') this.rows.unshift({ label: 'Pod politics', sub: 'Crews, bosses, feuds, and what the pod remembers.', act: () => { Game.pop(); self.politics(); } }); }; };", "dtAddRows(m, r => [{ label: 'Pod politics', sub: 'Crews, bosses, feuds, and what the pod remembers.', act: () => { Game.pop(); self.politics(); } }].concat(r)); };"),
  ('UI.bubble(ctx, n.bub.text, sx, sy - 22,', 'UI.bubble(ctx, n.bub.text, sx, sy - 22 - DTL(),'), ('ctx.fillRect(sx - 8, sy - 38, 16, 13)', 'ctx.fillRect(sx - 8, sy - 38 - DTL(), 16, 13)'), ('ctx.strokeRect(sx - 7.5, sy - 37.5, 15, 12)', 'ctx.strokeRect(sx - 7.5, sy - 37.5 - DTL(), 15, 12)'), ("sx, sy - 27.5, 9, col", "sx, sy - 27.5 - DTL(), 9, col"),
  ('UI.bubble(ctx, c.bub.text, sx, sy - 22,', 'UI.bubble(ctx, c.bub.text, sx, sy - 22 - DTL(),'), ('UI.bubble(ctx, this.myBub.text, sx, sy - 30,', 'UI.bubble(ctx, this.myBub.text, sx, sy - 30 - DTL(),'), ('ctx.fillRect(sx - 6, sy - 46 + b, 12, 12)', 'ctx.fillRect(sx - 6, sy - 46 - DTL() + b, 12, 12)'), ("sx, sy - 36 + b, 10, G.ink", "sx, sy - 36 - DTL() + b, 10, G.ink"),
  ('They picked me up for curfew. Curfew! I was walking the dog.', 'They picked me up for jaywalking. Jaywalking! I was walking the dog.'), ('They say the ceasefire is close.', 'They say it is going to rain all week.'), ('Grey Coats took my coat.', 'Intake took my coat.'), ('They say I am in for laughing at a Grey Coat.', 'They say I am in for laughing at a judge.'), ('You hear about the ceasefire?', 'You hear about the transfer bus?'),
  ('Back on the landing the candle stays lit until you are home.', 'Somebody at home is keeping the porch light on.'), (' The landing is holding the candle for you.', ' Somebody at home is keeping the porch light on.'), ('I fixed the door. It still sticks.', 'I fixed the porch door. It still sticks.'),
  ('Grey Coat Visit|', 'Inspector Visit|'), ('A Grey Coat officer is touring', 'A state inspector is touring'), ('The Grey Coat looks right through you.', 'The inspector looks right through you.'), ('A stone armoury the Grey Coats use for holding.', 'A stone armoury the state uses for holding.'),
  ('The ration lines are shorter this month.', 'Gas is cheaper this month.'), ('The Grey Coats moved their checkpoint to the bridge.', 'They closed the bridge again. Everyone is late for everything.'),
  ("txt(ctx, st.inv[k] + ' ' + PODI[k].n, 70 + i * 96, H - 15, 9,", "txt(ctx, dtFit(ctx, st.inv[k] + ' ' + PODI[k].n, 9, 90), 70 + i * 96, H - 15, 9,"),
  # the two strips at the top have to fit between the panels
  ('const w = Math.min(W - 340, ctx.measureText(s).width + 24); ctx.fillStyle = \'rgba(40,32,10,0.85)\'; ctx.fillRect(W / 2 - w / 2, 8, w, 18); ctx.fillStyle = \'#d9b44a\'; ctx.fillRect(W / 2 - w / 2, 8, 3, 18); txt(ctx, s, W / 2, 21, 9,', 'dtStrip(ctx, s, 8, 9); if (0) txt(ctx, s, W / 2, 21, 9,'),
  ("const w = ctx.measureText(s).width + 28; ctx.fillStyle = 'rgba(40,32,10,0.88)'; ctx.fillRect(W / 2 - w / 2, 32, w, 20); ctx.fillStyle = '#d9b44a'; ctx.fillRect(W / 2 - w / 2, 32, 3, 20); txt(ctx, s, W / 2, 46, 10,", "dtStrip(ctx, s, 30, 9.5); if (0) txt(ctx, s, W / 2, 46, 10,"),
  ('Grey Coat Lockup', 'County Lockup'), ('Break out of the Grey Coat lockup.', 'Break out of the county lockup.'), ('The Grey Coat lockup. Cold bars', 'The county lockup. Cold bars'), ('News: "Ceasefire talks continue."', 'News: "The bridge is closed again."'),
  ('hookArt(); Save.load();', 'hookArt(); hookDT(); Save.load();')])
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
head = head.replace('<script src="../hub/back.js"></script>', '<script src="../hub/back.js"></script><script src="three.min.js"></script>', 1)
with tempfile.NamedTemporaryFile('w', suffix='.js', delete=False, encoding='utf-8') as f: f.write(js)
subprocess.run(['node', '--check', f.name], check=True); os.unlink(f.name)
open(here + '/index.html', 'w', encoding='utf-8').write(head + js + tail); print('index.html', len(head + js + tail) // 1024, 'KB,', len(ids), 'feats')
