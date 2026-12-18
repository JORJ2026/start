# Book Store (Beta section `bookstore`)

Menu ▸ **Export & share** ▸ 📚 **Book Store**. Makes a whole book from any fretboard setup and downloads it on the spot.
Added in 2.0, part of ManicRulesGuitar 3.0. Produced by Jack Orville Rose Jr.

## Choices

- **Keys**: one key or all twelve (one book per key).
- **Instrument and look**: any instrument, tuning, fret count and strings shown; finish, inlays, note shape, labels and note colors;
  color, grayscale or black and white print, with an ink saver and line weight.
- **Pages**: intervals, chord diagrams, chord voicing sheets, scales, progressions and piano diagrams – all of them or only the ones you tick;
  tab practice patterns per page; the scale descriptions (what it is, how to use it, its chords and five progressions).
- **Layout**: page size, margins, text size, diagrams per page, columns, where the text and captions go.
- **Book details**: title, subtitle, author, publisher, description, keywords, language, cover colors and copyright text.
- **File types**: PDF, EPUB, Word (.docx), MIDI, SVG, PNG, descriptions (.txt) and an accuracy report. Only the ticked types are made,
  in one zip or downloaded one by one.
- Starting points: color book, black and white print, grayscale, ink saver, scales only, chords only, piano only, quick sample.

## A book for a Jam DAW song (3.0)

In the Jam DAW, **📚 Export as Book** sets the Book Store up for the song in the DAW list (or the current jam when the list is empty):
the song's key, its scale and the chord types it uses. The book then starts with a **Your song** chapter – the chord chart and a diagram of
every chord in the song drawn at its own root, with the bars where it is played – and the zip gets the song's MIDI file and the chart as text.
**Detach the song** in the Book Store puts your earlier Book Store settings back.

## Files

`tools/theme/sec48a-bookdata.js` (scale teaching text), `sec48b-bookengine.js` (diagrams, facts, patterns), `sec48c-bookbuild.js`
(book model, cover, PDF, EPUB, Word, packing), `sec48d-bookstore.js` and `.css` (the page); `sec49a-songexports.js` adds the Jam DAW
buttons and the song chapter. `tools/apply-theme.py` puts them into the Beta.
