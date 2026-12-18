# P3 Fitting Plant — content verification record
Scope: the four P3 courses in `qu-data-p3.js`, the wrong-alloy Lessons Learned prop, and the P3 station standards/hazards in `mp-data.js`. Checked December 2026.
Labels: **Verified** = read in a regulator, standards-body, specification or recognised-authority text (some via copies of the specification on document sites). **Likely** = consistent secondary sources, primary text not read. **Unknown** = could not confirm.
Awareness training in a simulation, not a certification. A qualified professional must review before real use; the current edition of each standard and the purchase order control.

| Claim | Source | Status |
|---|---|---|
| A234 WPB: tensile 60 ksi (415 MPa) min, yield 35 ksi (240 MPa) min; elongation 22 % longitudinal and 14 % transverse (data sheet) | Three supplier data sheets quoting A234 and Total Materia (415 MPa) | Likely (ASTM table itself not read; four sources agree) |
| A234 WPB has no mandatory impact test unless ordered; usually paired with A106 Gr B pipe and A105 flanges | projectmaterials.com comparison | Likely |
| A420 WPL6 Charpy at −50 °F; full-size bar average of three 13 ft·lbf (18 J), single bar min 10 ft·lbf (14 J) | Copies of ASTM A420/A420M-22 Table 4 (ssmalloys) and older editions (two sources agree) | Verified (table text); check current edition |
| A420 test temperature in SI shown as −45 °C in the spec copy and −46 °C elsewhere; courses say "about −46 °C" | HT Pipe, sunnysteel copy | Likely (rounding differs) |
| One secondary site shows 20 J single / 27 J average for WPL6 | projectmaterials.com | **Conflicts** with the A420 table text; those are the A350 figures; not used |
| B16.9: at no point thinner than 87.5 % of the marked nominal thickness unless the purchaser specifies a different tolerance (Table 2 note 2; section 11) | Text of ASME B16.9-2003 (law.resource.org) and a 2024-edition excerpt | Verified |
| Weld-end bevel 37.5° ±2.5°; root face 0.06 in ±0.03 in (about 1.6 mm ±0.8 mm); the metric table in B16.9-2003 shows 1.5 mm ±1.0 mm | ASME B16.9-2003 Table 1; MSS SP-75-2008 figures 1 and 2 (bevel); B16.25 table copy (root face) | Verified (B16.9 Table 1); B16.25 itself not read. One secondary site shows +5°/−0°; not used |
| B16.49 covers induction bends for transportation and distribution pipelines (B31.4, B31.8, B31.11); process and power piping are outside it | ASME / ANSI webstore scope text | Verified (scope). B16.49 remains listed on T2 because it is the induction-bend standard; the course teaches B16.9 and MSS SP-75 values |
| NACE MR0175/ISO 15156: carbon steel max 22 HRC in sour (H2S) service; roughly 237–248 on other scales depending on table | TWI job knowledge; projectmaterials.com | Verified (22 HRC); equivalents differ between sources, so the course only asks for 22 HRC |
| OSHA 1910.94(a): blast-cleaning enclosures exhaust ventilated with continuous inward air flow at openings; blast off and exhaust run before opening; abrasive-blasting respirators inside blast rooms; nozzle bonded and grounded | OSHA / eCFR / govinfo text | Verified |
| Type CE is the only NIOSH-approved respirator type for abrasive blasting | OSHA fact sheet 3697; NC Labor topic page | Verified |
| ISO 8503-2 comparator method applies to Sa 2½ and Sa 3 of ISO 8501-1 | ISO catalogue abstract | Verified (not asked in a quiz; used on T6 standards list only) |
| Induction heating: RF shocks and burns deep and slow to heal; body heating above 100 kHz; medical-device risk | HSE information document 497/1; EU OSHA OSHwiki; worker guidance notes | Verified (HSE, OSHwiki); implant guidance Likely |
| EU worker-EMF directive 2013/35/EU sets exposure limits | EU OSHA OSHwiki; DGUV report | Verified |
| OSHA 1910.218 (forging machines) — whether it applies to a hot extrusion press is a judgement | OSHA text (see P2 record) | Verified (text); applicability stated as a question for a safety professional |
| ISO 4413, injection injury guidance, lockout 1910.147, NFPA 86 scope, 1910.252 hot work, 1910.95 noise, falls and exits, NFPA 660, STAR/ASHRAE 188, E23 5 s | as in P1_CONTENT_VERIFICATION.md and P2_CONTENT_VERIFICATION.md | Verified (see those records) |
| B16.9 section 4.1 marking: manufacturer name or trademark, material grade, schedule or nominal wall, NPS size, compliance statement; a heat number is NOT in the B16.9 list. MSS SP-75 section 17.1 lists a heat code among its marks. Earlier P3 text said heat number was a B16.9 mark: corrected | ASME B16.9-2003; MSS SP-75-2008 | Verified |
| MSS SP-25 marking system | MSS | Verified (P1 record) |
| ASTM A370 mechanical test methods; ISO 9712 NDT personnel certification; ASTM E709 MT guide | Known standards, not re-read | Likely |
| ISO 9001 clause headings 6.3, 7.1.5, 7.2, 8.5.2, 8.5.4, 8.6, 8.7, 10.2 | jorj2026.github.io/quality (headings only) | Verified (headings); requirement text not read |

Changes to P3 station data: T16 acceptance example 20 J → 18 J (A420 WPL6 full-size average), A420 and E23 named; T6 adds OSHA 1910.94 and static-charge hazard; T2 hazard now names RF burns and implants.

Not done: review by a qualified professional; real-device check; ASTM A234 and A420 tables read from ASTM itself (only copies and supplier sheets); B16.25 read from ASME itself. The courses, stairs and screen checks are covered in the release notes of r25 in TASK_LOG.txt.

Produced by Jack Orville Rose Jr.
