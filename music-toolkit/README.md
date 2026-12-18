# Music Toolkit

157 music tools in one page: drum machine, synths, ear trainers, theory explorers, practice tools and more. Everything runs in the browser; nothing is uploaded anywhere.

## Put it on GitHub Pages

1. Create a new repository on GitHub (for example `music-toolkit` under your account).
2. Upload everything in this folder to the root of the repository: `index.html`, `favicon.svg`, `.nojekyll` and this `README.md`.
   - On the GitHub website: **Add file → Upload files**, drag the files in, then **Commit changes**.
   - `.nojekyll` is a hidden file; if your computer hides it, it's optional, so you can skip it.
3. Go to **Settings → Pages**. Under **Build and deployment**, set **Source** to **Deploy from a branch**, choose the `main` branch and the `/ (root)` folder, then **Save**.
4. After a minute or two the site is live at `https://<your-username>.github.io/<repository-name>/`, for example `https://JORJ1989G.github.io/music-toolkit/`.

## Good to know

- Because GitHub Pages uses HTTPS, the microphone tools (tuner, recorder, vocal range, sight-singing and others) and MIDI keyboards work there. The browser asks permission the first time.
- Your saved work (patterns, settings, practice log, scores) is stored in your browser on each device. Use **Export & Backup** in the toolkit to move it between devices.
- MP3 export and PDF saving download a small library from cdnjs the first time you use them, so they need an internet connection.
- Fonts load from Google Fonts; without a connection the page falls back to system fonts.
- To update the site, replace `index.html` in the repository with a new version.
