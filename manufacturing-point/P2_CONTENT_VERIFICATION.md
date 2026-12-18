# P2 Flange Plant — content verification record
Scope: the four P2 courses in `qu-data-p2.js` and the P2 station standards/hazards in `mp-data.js`. Checked December 2026.
Labels: **Verified** = read in a regulator, standards-body, medical-reference or specification text (some via copies of the spec on document sites). **Likely** = consistent secondary sources, primary text not read. **Unknown** = could not confirm.
Awareness training in a simulation, not a certification. A qualified professional must review before real use; the current edition of each standard and the purchase order control.

| Claim | Source | Status |
|---|---|---|
| A105: tensile 70 ksi min, yield 36 ksi, elongation 22 % (2 in gauge), reduction of area 30 % | ASTM A105 editions 2001–2023 | Verified |
| A105 max hardness 187 HBW in older editions, 197 HBW in 2021 and 2023 editions | ASTM A105 (2014, 2018, 2021, 2023 copies) | Verified (check the edition on the order) |
| A105 heat treatment mandatory for flanges above Class 300 and some larger components | ASTM A105 section 6 | Verified |
| A105 normally limited to −29 °C without supplementary impact testing; no mandatory impact test | Project Materials summary | Likely |
| A350 impact testing mandatory; LF2 tested at −46 °C; Class 1 avg 15 ft·lbf (20 J) / single 12 (16 J); Class 2 avg 20 (27) / single 15 (20) | ASTM A350 table (Wermac, ASTM-based copy) | Verified |
| A352 LCC −46 °C, avg 15 ft·lbf (20 J), single 12 (16 J) (confirms the P1 figure) | ASTM A352-18a table | Verified |
| ASTM E23: strike within 5 s of leaving the bath | ASTM E23 | Verified (earlier check) |
| OSHA 1910.218 forging machines: guard inspection programme with records (date, signature, machine id), training, scale guard at back of every press, overhead parts fastened | OSHA / eCFR / Cornell text | Verified |
| OSHA 1910.217 mechanical power presses excludes hydraulic presses and forging presses | OSHA 1910.217(a)(5) text | Verified |
| ISO 4413:2010 hydraulic fluid power, general rules and safety requirements | ISO catalogue page | Verified |
| Injection injury: small wound, delayed pain, emergency, often surgery; do not squeeze the wound or apply ice; serious cases above 100 bar, possible as low as ~7 bar (anecdotal); amputation risk rises if treatment delayed ~6 h | Merck Manual, HSE(NI) alert, Kaiser Permanente | Verified (pressure figure anecdotal per source) |
| NFPA 86 covers ovens and furnaces; purge and flame supervision | NFPA | Verified (scope) |
| Silica, noise, falls, exits, confined space, lockout, NFPA 660, STAR/ASHRAE 188 | as in P1_CONTENT_VERIFICATION.md | Verified (see P1 record) |
| Face finish 3.2–6.3 µm Ra (125–250 µin) for raised face | Project Materials; other sources give 125–500 µin stock finish; MSS SP-6 text not read | Likely: sources conflict, courses say "confirm" |
| MSS SP-25 marking; EN 10204 3.1; API RP 578 material verification | MSS, CEN, API | Likely (not re-read) |
| ISO 9001 clause numbers 8.5.4 Preservation, 8.5.6 Control of changes, 8.5.3 property belonging to customers or external providers | jorj2026.github.io/quality (headings only) | Verified (headings); requirement text not read |

Changes to P2 station data: F2 hazard (burner bypass), F3 standards (OSHA 1910.218, ISO 4413) and hazards (scale guard, fluid injection), F6 standard (MSS SP-6 replaces ASME B16.20, a gasket standard), F10 (MSS SP-6, OSHA 1910.95), route step F5 hardness note.

Not done: review by a qualified professional; real learners; real-device check. Second stairs, course play-throughs and screen checks were done in r25 (see TASK_LOG.txt).

Produced by Jack Orville Rose Jr.
