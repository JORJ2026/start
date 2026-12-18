# BioSim 3D: four interactive science labs in the browser

A single-page 3D simulator with 322 topics across four labs:

| Lab | Topics |
|---|---|
| **BioSim**: biology | 46 topics in 12 categories |
| **ChemSim**: chemistry | 200 topics in 20 categories |
| **PhysSim**: physics | 130 topics in 13 categories |
| **ElecSim**: electricity | 100 topics in 10 categories |

Each topic includes:
- a live 3D simulation with controls
- a TL;DR summary
- the key ideas, real-world uses, common mistakes and key numbers
- scenarios to try
- a 3-question quiz
- a step-by-step concept animation
- read-aloud on every section

Search covers all four labs, so you can type a word like *ribosome*, *capacitor* or *half-life* to find the topics that mention it.

## Run it

Open `index.html` in a modern browser. No build step or server is needed. Three.js r128 loads from cdnjs.

To host it on GitHub Pages, go to **Settings → Pages**, choose **Deploy from a branch**, then select `main` and `/ (root)`.

## Files

- `index.html`: the whole app
- `demo.mp4`, `demo.vtt` and `demo-poster.jpg`: the BioSim concept film with subtitles, opened from the header's demo button
