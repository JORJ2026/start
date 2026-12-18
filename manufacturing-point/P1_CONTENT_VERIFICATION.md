# P1 Valve Plant — content verification record

Scope: the four P1 courses in `qu-data-p1.js` and the P1 station standards/hazards corrected in `mp-data.js`.
Checked: December 2026, against the publisher or regulator's own text where it could be reached, otherwise a reputable secondary source.
Labels: **Verified** = read in an official/publisher source. **Likely** = consistent secondary sources, primary text not read. **Unknown** = could not confirm.

This is awareness training in a simulation. It is not an OSHA, ISO or third-party certification. A qualified quality or safety professional must review it, and the current edition of each standard and the customer's own specification control in real work.

| Claim used in the courses | Source | Status |
|---|---|---|
| Silica PEL 50 µg/m³ 8-h TWA, action level 25 µg/m³ | OSHA 29 CFR 1910.1053 | Verified |
| Noise PEL 90 dBA/8 h, 5 dB exchange rate, hearing conservation program from 85 dBA TWA, exposure computed without protector attenuation | OSHA 29 CFR 1910.95 | Verified |
| Hot work: 35 ft combustible clearance, fire watch, 30 min watch after work (OSHA); NFPA 51B asks 1 h | OSHA 1910.252; NFPA 51B | Verified (OSHA), Likely (NFPA 51B figure) |
| Fall protection at 4 ft; guardrail 42 in ±3; stair rise ≤ 9.5 in, tread ≥ 9.5 in; handrail 30–38 in | OSHA 1910.28, 1910.25, 1910.29 | Verified |
| Two exit routes; 7 ft 6 in ceiling height; unlocked side-hinged doors | OSHA 1910.36, 1910.37 | Verified |
| Permit-required confined space roles (entrant, attendant, entry supervisor) | OSHA 1910.146 | Verified |
| Lockout/tagout: written procedures, training, annual inspection, own lock, verify zero energy | OSHA 1910.147 | Verified |
| Radiation: 1.25 rem whole body per calendar quarter; monitoring above 25 % of limit | OSHA 1910.1096 | Verified |
| NFPA 660 replaced NFPA 652 and industry dust standards (Dec 2024); dust hazard analysis | NFPA | Verified |
| NFPA 86 covers ovens and furnaces; burner management, purge, flame supervision | NFPA | Verified (scope). Whether it governs induction melting is **Unknown**, so it was removed from V1 |
| Legionella: STAR factors (CDC); ASHRAE 188 / Guideline 12; 25 ft from air intakes | CDC; ASHRAE | Likely (25 ft figure) |
| Water-to-steam expansion about 1,600× | Foundry safety literature | Likely |
| A216 WCB tensile 70–95 ksi, yield 36 ksi min, elongation 22 %, reduction of area 35 %, C 0.30 % max, Mn 1.00 % max | ASTM A216 | Verified |
| A216: no peening, plugging or impregnating to stop leaks; heat treatment after large or test-defect repairs | ASTM A216 | Verified |
| A352 LCC impact test at −46 °C; 15 ft·lbf average / 12 single | ASTM A352-18a table | Verified (confirmed in the P2 check, December 2026; check the current edition) |
| Charpy: strike within 5 s of leaving bath | ASTM E23 | Verified |
| Radiographs: E446 up to 2 in, E186 2–4.5 in; ISO 17636-2 is for welds | ASTM E446/E186; ISO 17636-2 | Verified |
| MSS SP-55 surface irregularities by reference photographs; SP-53/93/94/54/112 supplementary | MSS | Verified |
| API 598 shell test 1.5× at 100 °F, seat 1.1×, 15 s minimum for NPS ≤ 2 | API 598 | Verified. Longer times for larger sizes: read the table |
| ISO 10360-2 CMM verification; 20 °C reference temperature | ISO 10360-2; ISO 1 | Verified |
| ASME B16.10 face-to-face; B16.34 Special Class | ASME | Verified |
| MSS SP-25 marking | MSS | Verified |
| ISO 9001 clauses 6.3, 7.1.5, 7.2, 8.5.2, 8.6, 8.7, 10.2 and 2026 quality-culture emphasis | jorj2026.github.io/quality (the project's ISO 9001:2026 guidance) | Verified against that site; ISO text itself not purchased/read |
| Paint dry film thickness | Customer specification | Example value only; labelled as such |

## Changes made to P1 station data
V1 NFPA 86 removed. V2 hot work added. V11 confined space added. V14 NFPA 660, fall protection added. V15/V20 egress added. V18 ISO 17636-2 replaced by MSS SP-54, ASTM E446/E186, OSHA 1910.1096. V21 ASHRAE 188 added.

## Not done
- Second stair per level was built in r25 (basement and mezzanine have two independent stairs; the two roof stairs share one landing, which the course teaches as an audit exercise).
- Review by a qualified quality/safety professional.
- Testing with real learners, a real GPU or a phone.

Produced by Jack Orville Rose Jr.
