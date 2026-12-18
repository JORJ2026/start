# Build a Volume (Beta section `buildvol`)

Menu ▸ **Export & share** ▸ 🧱 **Build a Volume**. Composes a complete, brand-new volume of songs on your device and downloads it as zip files.
Produced by Jack Orville Rose Jr. with the same song engine that made the ManicRulesGuitar song library volumes.

## What every song gets

- A band line-up drawn from the genre (real instrument roles: lead, counter-melody, comping, keys, pads, arps, riffs, bass, drums).
- A form (intro, verses, choruses, pre-choruses, bridges, solos, outro) stretched to the length you ask for, with the genre's own chord progressions in a key and mode.
- Motif-based melodies: a phrase plan, sequenced motifs, a climax and cadences, with the tune handed between instruments across the song, harmonies in 3rds and 6ths on the last chorus, and counter-lines or fills from the other melodic voices.
- Solos that build in intensity, traded between soloists on long solos, in the genre's solo scale (mode, blues or pentatonic).
- Comping with guitar grips or voice-led keyboard voicings in the genre's patterns, bass lines (root, fifth, walking, boogie, funk, 808 and more) and drum grooves with variations, fills and crashes.
- A performance pass: phrase-shaped dynamics, slide-guitar glides, bends, vibrato, wind and string swells, fiddle grace notes, humanised timing and an optional ritardando at the end.

## Options

| Option | Choices |
| --- | --- |
| Volume name, your name, songs | 1–500 songs; your name goes in the composer credit (and the tags if you choose) |
| Genres | 571 genres and styles in 34 families (the 71 engine genres plus 500 built-in styles); All, None, Surprise me, a whole family, or Find a style |
| Spread | 27 choices: evenly in blocks, at random, round robin, even counts shuffled, pairs, triples, blocks of 5 or 10, first genre heavy, mostly one, mostly two, last genre heavy, pyramid, weighted random, one of each then random, no repeats, random blocks, slow to fast, fast to slow, wave, alphabetical, reverse, even across families, blocks by family, round robin across families, bookends, golden-ratio scatter |
| Song length | 30 choices: short, medium, long, game cue (15–30 s), short clip, about 1, 1½, 2, 2½, 3, 3½, 4, 4½, 5, 6, 7, 8, 10, 12, 15, 20 and 30 minutes, radio edit, extended mix, podcast/video bed, game loop, mixed 1–5 min, growing or shrinking through the volume, alternating short and long |
| Keys | the genre's own keys, guitar-friendly keys (E A G D C) or only the keys you tick |
| Major / minor | 31 choices: the genre's own modes, major-type, minor-type, Ionian, Aeolian, Dorian, Phrygian, Lydian, Mixolydian, harmonic minor, melodic minor, Phrygian dominant, blues, major and minor pentatonic, major blues, whole tone, diminished, Hirajoshi (and its 3rd and 5th modes), Iwato, In-sen, half major/half minor, mostly major, mostly minor, bright modes, dark modes, Japanese mix, exotic mix, all seven church modes in turn |
| Meter | 30 choices: the genre's own, 4/4, 3/4, 6/8, 12/8, 2/4, 2/2, 3/2, 5/4, 6/4, 7/4, 3/8, 5/8, 7/8, 9/8, 10/8, 11/8, 13/8, 15/8, and mixes: mostly 4/4, odd, compound, waltz feels, simple, Balkan, ballad feels, prog, folk dance, march, a different meter each song |
| Tempo | 32 choices: the genre's own, 7/15/30% slower or faster, half-time and double-time feels, your range, one fixed BPM, Largo to Presto, sleep, meditation, ballad, mid-tempo, hip-hop, walking, house, workout, jogging, running, drum and bass, speeding up or slowing down through the volume, anything 60–180 |
| Solos | 28 choices: where the genre has them, always, never, short or long solos, two or three per song, traded solos, everyone takes a turn, guitar/keys/horns/lead/bass solos only, blues, pentatonic or outside scales, bebop, rock, country or fusion licks, sparse, busy or shred, in about half the songs, early, middle or at the end |
| Melody | 33 choices: sparse, normal, busy, very sparse, relaxed, lively, very busy, singable, big leaps, chord tones, colourful, chromatic, catchy motifs, through-composed, always pentatonic, full mode, high, low, wide or narrow range, pickups, syncopated, flowing, classical, baroque, swing, bebop, ballad, pop-hook, R&B or fiddle-tune phrasing, melody in every intro or none |
| Backing tracks | 27 choices: full songs, no melody, no lead, no counter-melody, backing with solos kept, no bass, no drums, no guitar, guitar practice, no keyboards, keys practice, no horns, no strings, no pads, rhythm section only, drums only, chords and bass, chords only, minimal, power trio, duet, melody only, melody and drums, unplugged, minus one, quiet drums, jam track with open solo sections |
| Titles and tags | key at the start of each title ("E - …"), tempo in each title, band name or your name as the artist |
| Files to export | MIDI, Guitar Pro (.gp3), MP3 (128/192/256/320 kbps), WAV (16-bit), song sheet (.txt with chord charts), catalog (.csv) – only the ticked types are made |
| Zips | one zip, or a zip every 10/25/50/100 songs; folders by file type, or by genre then file type |
| Audio workers | automatic, or 1–4 background workers |
| Build code | blank makes a new volume every time; the code printed on the song sheet makes the same volume again with the same settings |

**▶ Preview a song** composes and plays one song with the current settings.

## A Jam DAW song as song 1 (3.0)

In the Jam DAW, **🧱 Export as Song volume** opens this section with the song in the DAW list (or the current jam) attached.
Song 1 is the DAW song itself, written in every file type you tick (MIDI, Guitar Pro, MP3, WAV, song sheet, catalog); the other songs are
new compositions in the genres you pick, on the song's chord progression (per section), key, tempo and meter. Untick either part, or
**Detach the song**, to go back to a normal volume.

## Sound beds

Styles such as Rainy Night, Ocean Waves, Campfire Strum or Lo-Fi Study Beats mix a bed under the music – rain, road hum, thunder, vinyl, ocean, wind, fire, crickets, birds, a stream, café room tone, sleigh bells or tape hiss – set a fixed number of decibels below the music and faded in and out.

## Audio

MP3 and WAV are rendered on the device: plucked strings (Karplus-Strong), piano (inharmonic partials), electric piano (FM), organ, bowed strings,
string section, brass, saxophone and reeds, flutes, mallets and bells, synth leads, pads, choir and a synthesised drum kit, mixed with an
automatic role-based balance, panning, an algorithmic hall reverb and a bus compressor, mastered to about −15 LUFS with a soft limiter, then
encoded (MPEG-1 Layer III, with ID3 tags) in Web Workers. Nothing is uploaded.

## Files

`beta/buildvol.js` holds the genre data, the song engine, the studio and the page; it loads the first time the section opens and is included in
single-file and Android copies of the Beta.
