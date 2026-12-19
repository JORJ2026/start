EasyMix Studio - browser edition
========================================
Produced by Jack Orville Rose Jr

The real EasyMix Studio 2.12 program (the same Python code as the desktop version) running in the browser:
Python runs in WebAssembly (Pyodide), the windows are drawn by the page.  Everything stays on your computer.

Put it online (GitHub Pages)
  1. Create a repository (for example EasyMixStudio) and upload everything in this zip to it (keep the folders).
  2. Settings > Pages > Deploy from a branch > main / (root) > Save.
  3. Open https://<your-name>.github.io/EasyMixStudio/  - the first visit reloads itself once (that turns on the
     shared memory the program needs) and downloads about 75 MB once; later visits start in a few seconds.

Run it from your own computer
  It needs to be served over http (not opened as a file).  In this folder:  python -m http.server 8000
  then open http://localhost:8000/

Browsers: Chrome, Edge, Firefox and Safari 16+.  Video export uses the browser's video encoder (Chrome / Edge best).

Differences from the desktop program
  - Files you open are copied into the page; files you save or export are handed to your Downloads folder.
  - Videos are made as MP4, MOV, MKV or WebM (no FLV / AVI / WMV).  OGG files are saved with Opus sound.
  - LocalTube plays videos the browser can play (MP4 / WebM / MOV are best).
  - Your settings, playlists and recent work are kept in the browser's storage for this site.
  - Ctrl+S hands the finished song to your Downloads folder.
  - Fixed here: reopening the Player after closing it no longer leaves its picture frozen.

Third-party parts: Archivo typeface (SIL Open Font License, fonts/Archivo-OFL.txt), Pyodide (MPL-2.0), NumPy / SciPy (BSD), lamejs (LGPL), mp4-muxer and webm-muxer (MIT) - see vendor/ and pyodide/.
