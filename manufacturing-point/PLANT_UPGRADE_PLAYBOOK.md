# Plant upgrade playbook (learned from P1 Valve Manufacturing Plant)

Order of work for each plant. Each step must leave the game working.

1. REVIEW (report only). Read the plant in mp-data.js: stations, ROUTE, size, hazards. List what a real plant of this type has that is missing (processes, QC, utilities, safety, storage). Say what is out of scope. Do not invent figures; mark unknowns.
2. LEVELS (data only, `up:1` on the plant).
   - `levels:[{id,n,y,sub,rects}]` (y in metres: basement -4.5, L1 0, L2 5.5, L3 13.4 as in P1). `rects` = walkable areas `[x0,z0,x1,z1]` relative to the plant centre.
   - `stairs:[{id,a:'x',x0,x1,z0,z1,ya,yb,hole?}]`. Down-stairs need a `hole:[x0,z0,x1,z1]` so the ground and hall floor are cut. Keep each stair at least 1.6 m wide and about 1:2 rise to run.
   - Stations on upper/lower levels: `lvS(bs(...),'B1'|'L2'|'L3',y)`; the station footprint must sit inside that level's rects.
3. STATIONS. Add with `add(plantId, ST(...), routeAt, op)`. Give each: tags (T()), std, hazards, PPE, a `seq` list of 5-6 real process steps (this drives the demo), and a model name `m:'...'`. Put new inspection steps into the ROUTE so courses and manuals pick them up.
4. MODELS. One builder per new station in mp-models.js, registered as `K.<name>` and selected by `m:`. Return `{h, anim(ph,k,t,dt)}`; animate real motion (rotation, travel, lamp on exposure, level, pressure needle). Use shared materials from X, no per-frame allocation.
5. SOUND. mp-sound.js maps a station kind to a sound recipe (REC/KIND tables). Add the new kind there if it has no recipe. Sound is off until the player presses the button.
6. GRIME. Automatic for `up:1` plants (oil, scale, scuffs, rust streaks, deterministic per plant id). Nothing to do unless a plant needs a special stain colour in `kindCol`.
7. MODES. Plant course gets a levels slide and level quiz automatically. Add Lessons Learned props for cases at the plant (ll.js, as `valveProp`). Check Quality University, safety and ops manuals list the new stations.
8. MARK. The star is added automatically to the name when `up:1`.
9. TEST (headless Chrome + local server): Setup run passes; no page errors; walk each stair both ways; each new station present in WS.st with children; open the plant course and one manual. Anything not checked is written as "not verified".
10. RELEASE. Bump script ?v= and build stamp in index.html, `python3 /home/claude/tools/mkrelease.py <dir> <build>`, add TASK_LOG entry, commit, push to main, confirm the Pages deploy.

Known limits: headless software GL cannot take screenshots here (font fetch blocks), so visuals need a look on a real device.

Produced by Jack Orville Rose Jr.
