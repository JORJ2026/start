/* Hollow Paws — procedural canvas textures: coats, scales, environment */
(function (HP) {
  const TX = HP.tex = {
    canvas(w, h) { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; },
    make(c, repeat, srgb = true) {
      const t = new THREE.CanvasTexture(c);
      if (srgb) t.encoding = THREE.sRGBEncoding;
      t.anisotropy = 4;
      if (repeat) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(repeat[0], repeat[1]); }
      return t;
    },
    _noise: null, _glow: null, _soft: null,
    noise() {
      if (this._noise) return this._noise;
      const c = this.canvas(128, 128), x = c.getContext('2d'), d = x.createImageData(128, 128);
      for (let i = 0; i < d.data.length; i += 4) { const v = Math.pow(Math.random(), 0.8) * 255; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = 255; }
      x.putImageData(d, 0, 0);
      const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping;
      return (this._noise = t);
    },
    glow() {
      if (this._glow) return this._glow;
      const c = this.canvas(64, 64), x = c.getContext('2d');
      const g = x.createRadialGradient(32, 32, 0, 32, 32, 32);
      g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.2, 'rgba(255,255,255,0.6)'); g.addColorStop(0.5, 'rgba(255,255,255,0.12)'); g.addColorStop(1, 'rgba(255,255,255,0)');
      x.fillStyle = g; x.fillRect(0, 0, 64, 64);
      return (this._glow = new THREE.CanvasTexture(c));
    },
    soft() { // soft cloud blob for mist
      if (this._soft) return this._soft;
      const c = this.canvas(256, 256), x = c.getContext('2d');
      for (let i = 0; i < 40; i++) {
        const px = 40 + Math.random() * 176, py = 40 + Math.random() * 176, r = 30 + Math.random() * 60;
        const g = x.createRadialGradient(px, py, 0, px, py, r);
        g.addColorStop(0, 'rgba(255,255,255,0.10)'); g.addColorStop(1, 'rgba(255,255,255,0)');
        x.fillStyle = g; x.fillRect(0, 0, 256, 256);
      }
      return (this._soft = new THREE.CanvasTexture(c));
    },

    /* ---------- coat painting ----------
       canvas x: belly at 0 and w, back (dorsal) at w/2.   canvas y: 0 = front/head end (or top of leg = h? see zone) */
    coat(v, zone, seed) {
      const w = 256, h = 128;
      const c = this.canvas(w, h), x = c.getContext('2d');
      const r = HP.rng(seed);
      const cols = v.colors.map((k) => k);
      let base = cols[0], sec = cols[1] || HP.shade(cols[0], 0.55), ter = cols[2] || sec;
      const st = v.strain || {};
      const dark = HP.shade(base, 0.45);
      const fillAll = (col) => { x.fillStyle = col; x.fillRect(0, 0, w, h); };
      const dorsal = (col, width, alpha) => { const g = x.createLinearGradient(0, 0, w, 0); const a = (width || 0.3); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(0.5 - a, 'rgba(0,0,0,0)'); g.addColorStop(0.5, col); g.addColorStop(0.5 + a, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,0)'); x.globalAlpha = alpha == null ? 1 : alpha; x.fillStyle = g; x.fillRect(0, 0, w, h); x.globalAlpha = 1; };
      const belly = (col, width, alpha) => { const a = width || 0.18; x.globalAlpha = alpha == null ? 0.85 : alpha; let g = x.createLinearGradient(0, 0, w * a * 1.6, 0); g.addColorStop(0, col); g.addColorStop(0.6, col); g.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = g; x.fillRect(0, 0, w * a * 1.6, h); g = x.createLinearGradient(w, 0, w - w * a * 1.6, 0); g.addColorStop(0, col); g.addColorStop(0.6, col); g.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = g; x.fillRect(w - w * a * 1.6, 0, w * a * 1.6, h); x.globalAlpha = 1; };
      const vgrad = (col, from, to) => { const g = x.createLinearGradient(0, from * h, 0, to * h); g.addColorStop(0, col); g.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = g; x.fillRect(0, Math.min(from, to) * h, w, Math.abs(to - from) * h); };
      // legs are built bottom→top so canvas bottom = paw
      const paw = (col, frac) => { vgrad(col, 1.0, 1 - frac); x.fillStyle = col; x.fillRect(0, h * (1 - frac * 0.55), w, h); };
      const blobs = (col, n, rmin, rmax, alpha, region) => {
        x.fillStyle = col; x.globalAlpha = alpha || 1;
        for (let i = 0; i < n; i++) {
          let px = r() * w; const py = r() * h;
          if (region === 'dorsal') px = w * 0.5 + (r() - 0.5) * w * 0.6;
          const rr = rmin + r() * (rmax - rmin);
          x.beginPath(); x.ellipse(px, py, rr * (0.7 + r() * 0.6), rr * (0.7 + r() * 0.6), r() * 3, 0, Math.PI * 2); x.fill();
        }
        x.globalAlpha = 1;
      };
      const stripes = (col, n, thick, wav, full) => {
        x.strokeStyle = col; x.lineCap = 'round';
        for (let i = 0; i < n; i++) {
          const y0 = (i + 0.5 + (r() - 0.5) * 0.4) * (h / n);
          x.lineWidth = thick * (0.6 + r() * 0.8);
          x.beginPath();
          const x0 = full ? 0 : w * (0.12 + r() * 0.08), x1 = full ? w : w * (0.88 - r() * 0.08);
          for (let px = x0; px <= x1; px += 6) { const yy = y0 + Math.sin(px * 0.05 + i) * wav + (r() - 0.5) * 2; if (px === x0) x.moveTo(px, yy); else x.lineTo(px, yy); }
          x.stroke();
        }
      };
      const speckle = (cA, cB, n, sz) => { for (let i = 0; i < n; i++) { x.fillStyle = r() < 0.5 ? cA : cB; x.globalAlpha = 0.35 + r() * 0.5; x.fillRect(r() * w, r() * h, sz, sz * 2.5); } x.globalAlpha = 1; };
      const light = HP.mixHex(base, '#e8e0d0', 0.45);
      const isHead = zone === 'head', isLeg = zone === 'leg', isTail = zone === 'tail', isEar = zone === 'ear', isBody = zone === 'body';

      fillAll(base);
      switch (v.pattern) {
        case 'solid':
          belly(light, 0.16, 0.25); dorsal(HP.shade(base, 0.8), 0.25, 0.5); break;
        case 'belly': case 'chin':
          dorsal(HP.shade(base, 0.75), 0.25, 0.6); belly(sec, 0.22, 1); if (isLeg) paw(HP.mixHex(base, sec, 0.4), 0.3); break;
        case 'tabby': case 'mack': {
          const sc = cols[1] || dark;
          belly(light, 0.15, 0.5);
          if (!isEar) stripes(sc, isBody ? 9 : isHead ? 5 : 6, isBody ? 7 : 5, v.pattern === 'mack' ? 2 : 6, isLeg || isTail);
          if (isBody) dorsal(sc, 0.05, 0.9);
          if (isHead) { x.strokeStyle = sc; x.lineWidth = 3; for (let i = 0; i < 3; i++) { x.beginPath(); x.moveTo(w * 0.5 - 18 + i * 18, h * 0.15); x.lineTo(w * 0.5 - 10 + i * 10, h * 0.6); x.stroke(); } }
          break; }
        case 'spot': case 'hspot': case 'spots': {
          const sc = v.pattern === 'spots' ? '#f2ece0' : (cols[1] || dark);
          if (v.pattern === 'spots') { belly(sec, 0.2, 1); blobs(sc, 50, 3, 6, 0.9, 'dorsal'); break; }
          belly(light, 0.2, 0.7);
          if (v.rosette) { for (let i = 0; i < 40; i++) { const px = r() * w, py = r() * h, rr = 6 + r() * 6; x.fillStyle = HP.shade(base, 0.7); x.beginPath(); x.ellipse(px, py, rr, rr * 0.8, 0, 0, 7); x.fill(); x.strokeStyle = sc; x.lineWidth = 3; x.stroke(); } }
          else blobs(sc, isBody ? 70 : 35, 3, isBody ? 9 : 6, 0.95);
          break; }
        case 'ticked': speckle(dark, light, 3000, 1.5); belly(light, 0.14, 0.6); if (v.colors[1]) dorsal(v.colors[1], 0.06, 0.5); break;
        case 'point': {
          const pc = sec;
          dorsal(HP.shade(base, 0.85), 0.3, 0.6);
          if (isHead) { vgrad(pc, 0, 0.75); x.globalAlpha = 0.9; x.fillStyle = pc; x.fillRect(0, 0, w, h * 0.35); x.globalAlpha = 1; }
          if (isLeg) { if (v.whitePaws) { paw(pc, 0.8); paw('#efe9df', 0.22); } else paw(pc, 0.85); }
          if (isTail || isEar) fillAll(pc);
          break; }
        case 'bicolor': case 'tux': case 'magpie': {
          const wc = sec;
          if (isBody) { belly(wc, 0.3, 1); x.fillStyle = wc; x.fillRect(0, 0, w, h * 0.12); }
          if (isLeg) paw(wc, 0.65);
          if (isHead) { belly(wc, 0.28, 1); x.fillStyle = wc; x.fillRect(w * 0.47, 0, w * 0.06, h * 0.7); }
          if (isTail) vgrad(wc, 1, 0.6);
          break; }
        case 'tri': {
          if (isBody) { belly(ter, 0.3, 1); dorsal(base, 0.22, 1); }
          else fillAll(sec);
          if (isLeg) paw(ter, 0.5);
          if (isHead) { fillAll(sec); belly(ter, 0.25, 1); dorsal(base, 0.12, 0.8); }
          if (isTail) { fillAll(base); vgrad(ter, 1, 0.75); }
          break; }
        case 'bt': {
          if (isLeg) paw(sec, 0.55);
          if (isHead) { x.fillStyle = sec; x.globalAlpha = 0.95; x.fillRect(0, 0, w * 0.25, h * 0.55); x.fillRect(w * 0.75, 0, w * 0.25, h * 0.55); x.globalAlpha = 1; x.beginPath(); x.arc(w * 0.42, h * 0.55, 5, 0, 7); x.arc(w * 0.58, h * 0.55, 5, 0, 7); x.fill(); }
          if (isBody) { x.fillStyle = sec; x.globalAlpha = 0.9; x.fillRect(0, 0, w * 0.12, h * 0.25); x.fillRect(w * 0.88, 0, w * 0.12, h * 0.25); x.globalAlpha = 1; }
          break; }
        case 'saddle': {
          if (isBody) { x.fillStyle = sec; x.globalAlpha = 0.95; x.beginPath(); x.ellipse(w / 2, h * 0.55, w * 0.27, h * 0.42, 0, 0, 7); x.fill(); x.globalAlpha = 1; }
          if (isHead) { x.fillStyle = sec; x.globalAlpha = 0.8; x.fillRect(w * 0.35, 0, w * 0.3, h * 0.35); x.globalAlpha = 1; }
          if (isTail) fillAll(sec);
          break; }
        case 'merle': fillAll(base); blobs('#141414', isBody ? 28 : 12, 4, 12, 0.9); belly(sec, 0.2, 1); if (isLeg) paw(sec, 0.5); break;
        case 'harle': fillAll(base); blobs(sec, isBody ? 22 : 10, 5, 16, 1); break;
        case 'dalm': fillAll(base); blobs(sec, isBody ? 120 : 50, 2, 4.5, 1); break;
        case 'brindle': fillAll(base); stripes(sec, 26, 2.5, 5, true); belly(light, 0.12, 0.3); break;
        case 'calico': fillAll(base); blobs(cols[2] || '#c26e2c', 14, 8, 22, 1); blobs(sec, 12, 6, 18, 1); belly('#ebe4d8', 0.25, 1); break;
        case 'tortie': fillAll(base); blobs(sec, 90, 3, 10, 0.85); speckle(base, sec, 800, 2); break;
        case 'van': fillAll(base); if (isTail) fillAll(sec); if (isHead) { x.fillStyle = sec; x.fillRect(w * 0.3, h * 0.55, w * 0.4, h * 0.45); } if (isEar) fillAll(sec); break;
        case 'smoke': case 'sable': case 'wolf': {
          dorsal(sec, 0.3, 0.95);
          belly(ter === sec ? light : ter, 0.22, 0.95);
          if (isHead && v.pattern === 'wolf') { belly('#e6dfd2', 0.3, 0.9); }
          if (isLeg) paw(v.pattern === 'wolf' ? light : base, 0.5);
          if (isTail) { vgrad(sec, 1, 0.5); }
          speckle(dark, light, 500, 1.5);
          break; }
        case 'roan': fillAll(base); speckle(sec, '#d8d4cc', 5000, 1.6); if (isHead) { x.fillStyle = '#3a2a2a'; x.globalAlpha = 0.6; x.fillRect(w * 0.3, 0, w * 0.4, h * 0.6); x.globalAlpha = 1; } break;
        case 'marble': { fillAll(base); x.strokeStyle = sec; for (let i = 0; i < 14; i++) { x.lineWidth = 3 + r() * 5; x.beginPath(); let px = r() * w, py = r() * h; x.moveTo(px, py); for (let k = 0; k < 6; k++) { px += (r() - 0.5) * 60; py += (r() - 0.5) * 30; x.quadraticCurveTo(px + 20, py - 15, px, py); } x.stroke(); } belly(light, 0.15, 0.5); break; }
        case 'mask': {
          if (isHead) { x.fillStyle = sec; x.globalAlpha = 0.95; x.fillRect(0, 0, w, h * 0.42); x.globalAlpha = 1; vgrad(sec, 0.42, 0.65); }
          if (isEar) fillAll(sec);
          if (isLeg && v.sp === 'weasel') paw(sec, 0.8);
          if (isTail && v.sp === 'weasel') fillAll(sec);
          belly(light, 0.15, 0.4);
          break; }
        case 'raccoon': {
          speckle(HP.shade(base, 0.6), light, 1800, 1.6);
          belly(light, 0.2, 0.7);
          if (isHead) { x.fillStyle = '#f0ebe2'; x.fillRect(0, 0, w, h * 0.32); x.fillStyle = sec; x.fillRect(0, h * 0.3, w, h * 0.18); x.fillStyle = '#f0ebe2'; x.fillRect(0, h * 0.48, w, h * 0.08); x.fillStyle = sec; x.fillRect(w * 0.46, h * 0.5, w * 0.08, h * 0.5); }
          if (isLeg) paw(sec, 0.45);
          break; }
        case 'weasel': belly(sec, 0.3, 1); if (isLeg) paw(sec, 0.3); break;
        case 'possum': {
          speckle('#2c2a2c', '#f4f0ea', 3500, 1.8);
          if (isHead) { fillAll('#ece6dc'); vgrad('#2a2626', 1, 0.6); }
          if (isLeg) paw('#1a1718', 0.75);
          if (isEar) fillAll('#1a1718');
          break; }
        case 'deer': belly(sec, 0.25, 1); dorsal(HP.shade(base, 0.8), 0.15, 0.7); if (isHead) { x.fillStyle = sec; x.fillRect(0, h * 0.2, w * 0.22, h * 0.3); x.fillRect(w * 0.78, h * 0.2, w * 0.22, h * 0.3); x.fillStyle = HP.shade(base, 0.5); x.fillRect(w * 0.44, 0, w * 0.12, h * 0.5); } if (isLeg) paw(HP.shade(base, 0.6), 0.25); if (isTail) belly(sec, 0.4, 1); break;
        case 'piebald': fillAll(base); blobs(sec, isBody ? 9 : 4, 12, 28, 1); break;
        case 'hooded': fillAll(base); if (isHead || isEar) fillAll(sec); if (isBody) { dorsal(sec, 0.08, 1); x.fillStyle = sec; x.fillRect(0, 0, w, h * 0.22); } if (isTail) fillAll(sec); break;
        case 'stripe': dorsal(sec, 0.05, 1); belly('#ede6da', 0.25, 1); break;
        case 'panda': fillAll(base); blobs(sec, isBody ? 6 : 2, 18, 32, 1); if (isEar) fillAll(sec); break;
        case 'mosaic': fillAll(base); blobs(sec, 18, 6, 18, 0.8); break;
        case 'zorilla': fillAll(base); x.fillStyle = sec; for (let i = -2; i <= 2; i++) x.fillRect(w / 2 + i * w * 0.09 - 3, 0, 6, h); if (isTail) fillAll(HP.mixHex(base, sec, 0.6)); break;
        case 'lined': fillAll(base); x.fillStyle = sec; for (let i = -6; i <= 6; i++) { if (i % 2) { for (let y = 0; y < h; y += 8) x.fillRect(w / 2 + i * w * 0.035 - 2, y, 4, 4); } else x.fillRect(w / 2 + i * w * 0.035 - 1.5, 0, 3, h); } belly('#ecdcc2', 0.18, 1); break;
        case 'hstripe': fillAll(base); stripes(sec, 10, 4, 8, isLeg || isTail); if (isBody) dorsal(sec, 0.05, 1); break;
        case 'hamster': belly(sec, 0.32, 1); if (isHead) { x.fillStyle = sec; x.fillRect(0, 0, w * 0.3, h * 0.4); x.fillRect(w * 0.7, 0, w * 0.3, h * 0.4); } break;
        case 'bands': fillAll(base); x.fillStyle = sec; for (let i = 0; i < 5; i++) x.fillRect(w * 0.2, i * h / 5 + h * 0.06, w * 0.6, h * 0.08); belly('#ebe5d8', 0.2, 1); break;
        case 'mantle': fillAll(base); if (isBody) { x.fillStyle = sec; x.fillRect(0, 0, w, h * 0.35); vgrad(sec, 0.35, 0.55); } break;
        case 'ape': fillAll(base); belly(HP.mixHex(base, '#000000', 0.15), 0.15, 0.4); if (isHead) { x.fillStyle = ter; x.globalAlpha = 0.95; x.fillRect(0, h * 0.38, w, h * 0.62); x.globalAlpha = 1; } if (isLeg) paw(ter, 0.4); if (isEar) fillAll(ter); break;
        case 'monkey': dorsal(HP.shade(base, 0.8), 0.25, 0.6); belly(sec, 0.28, 1); if (isHead) { x.fillStyle = ter; x.globalAlpha = 0.9; x.fillRect(0, h * 0.42, w, h * 0.58); x.globalAlpha = 1; } if (isLeg) paw(HP.shade(base, 0.55), 0.35); if (isEar) fillAll(ter); break;
        case 'cap': fillAll(base); belly(sec, 0.25, 1); if (isHead) { x.fillStyle = sec; x.fillRect(0, h * 0.35, w, h * 0.65); x.fillStyle = '#d9a8a0'; x.fillRect(w * 0.3, h * 0.55, w * 0.4, h * 0.3); x.fillStyle = HP.shade(base, 0.3); x.fillRect(0, 0, w, h * 0.3); } if (isLeg) paw(HP.shade(base, 0.4), 0.3); break;
        case 'ruff': fillAll(base); if (isBody) { x.fillStyle = sec; x.fillRect(0, 0, w, h * 0.3); } if (isHead) { x.fillStyle = sec; x.fillRect(0, h * 0.5, w, h * 0.5); } if (isLeg) paw(sec, 0.4); belly(sec, 0.2, 1); break;
        case 'rings': fillAll(base); belly(sec, 0.2, 1); if (isTail) { x.fillStyle = sec; for (let i = 0; i < 13; i++) x.fillRect(0, i * h / 13, w, h / 26); } if (isHead) { x.fillStyle = sec; x.fillRect(0, h * 0.5, w, h * 0.5); x.fillStyle = '#17120f'; x.fillRect(w * 0.1, h * 0.28, w * 0.8, h * 0.12); } break;
        case 'quills': fillAll(base); speckle(HP.shade(base, 0.45), '#efe6d4', 4200, 1.6); if (isHead) { x.fillStyle = sec; x.fillRect(0, h * 0.5, w, h * 0.5); } belly(sec, 0.22, 1); break;
        case 'tipped': fillAll(base); dorsal(HP.shade(base, 0.7), 0.2, 0.6); if (isLeg) paw('#171313', 0.5); if (isTail) { vgrad('#f2efe8', 0.0, 0.5); } if (isEar) fillAll('#171313'); belly(sec, 0.2, 1); break;
        case 'owl': fillAll(base); speckle(HP.shade(base, 0.55), HP.mixHex(base, '#ffffff', 0.4), 1200, 2); belly(sec, 0.3, 1); break;
        default: belly(light, 0.15, 0.4);
      }
      // grain
      for (let i = 0; i < 1400; i++) { x.fillStyle = r() < 0.5 ? 'rgba(0,0,0,0.12)' : 'rgba(255,255,255,0.07)'; x.fillRect(r() * w, r() * h, 1, 3 + r() * 4); }
      // ---- scary strain overlays ----
      if (st.tint) { x.globalCompositeOperation = 'multiply'; x.globalAlpha = 0.35; x.fillStyle = HP.mixHex(st.tint, '#ffffff', 0.5); x.fillRect(0, 0, w, h); x.globalCompositeOperation = 'source-over'; x.globalAlpha = 1; }
      if (st.rot && !isEar) { blobs('#2d3324', isBody ? 7 : 3, 4, 12, 0.55); blobs('#4a3a2a', isBody ? 5 : 2, 3, 8, 0.45); }
      if (st.scars && (isBody || isHead)) { x.strokeStyle = 'rgba(120,20,20,0.85)'; x.lineWidth = 2; for (let i = 0; i < 4; i++) { const px = r() * w, py = r() * h; x.beginPath(); x.moveTo(px, py); x.lineTo(px + 20 + r() * 20, py + (r() - 0.5) * 20); x.stroke(); for (let k = 0; k < 4; k++) { const t = px + 5 + k * 7; x.beginPath(); x.moveTo(t, py - 3); x.lineTo(t + 2, py + 4); x.stroke(); } } }
      if (st.desat) { const d = x.getImageData(0, 0, w, h); for (let i = 0; i < d.data.length; i += 4) { const g = d.data[i] * 0.3 + d.data[i + 1] * 0.59 + d.data[i + 2] * 0.11; d.data[i] += (g * 1.1 - d.data[i]) * st.desat; d.data[i + 1] += (g * 1.1 - d.data[i + 1]) * st.desat; d.data[i + 2] += (g * 1.15 - d.data[i + 2]) * st.desat; } x.putImageData(d, 0, 0); }
      // global spooky darkening
      x.globalCompositeOperation = 'multiply'; x.fillStyle = '#d8d0d8'; x.fillRect(0, 0, w, h); x.globalCompositeOperation = 'source-over';
      return this.make(c);
    },
    runes(seed, color) {
      const w = 256, h = 128, c = this.canvas(w, h), x = c.getContext('2d'), r = HP.rng(seed);
      x.fillStyle = '#000'; x.fillRect(0, 0, w, h);
      x.strokeStyle = color || '#ff6a00'; x.lineWidth = 2; x.shadowColor = color || '#ff6a00'; x.shadowBlur = 6;
      for (let i = 0; i < 12; i++) {
        const cx = w * 0.15 + r() * w * 0.7, cy = r() * h, s = 6 + r() * 6;
        x.beginPath();
        for (let k = 0; k < 4; k++) { const a = r() * 6.28; x.moveTo(cx, cy); x.lineTo(cx + Math.cos(a) * s, cy + Math.sin(a) * s); }
        x.arc(cx, cy, s * 0.6, 0, 6.28 * r());
        x.stroke();
      }
      return this.make(c);
    },
    /* scales: long canvas for snakes; u (x) around the body, v (y) along length */
    scales(v, opts) {
      const len = (opts && opts.len) || 1024, w = 128, h = len;
      const c = this.canvas(w, h), x = c.getContext('2d'), r = HP.rng(HP.hash(v.id + 'sc'));
      const cols = v.colors; const base = cols[0], sec = cols[1] || HP.shade(base, 0.6), ter = cols[2] || sec;
      x.fillStyle = base; x.fillRect(0, 0, w, h);
      const pat = v.pattern;
      if (pat === 'bands') { for (let y = 0; y < h; y += 46) { x.fillStyle = sec; x.fillRect(0, y, w, 16); } }
      if (pat === 'coral') { const seq = [cols[1], cols[2], cols[0], cols[2]]; let y = 0, k = 0; while (y < h) { const hh = k % 4 === 0 ? 34 : k % 4 === 2 ? 34 : 10; x.fillStyle = seq[k % 4]; x.fillRect(0, y, w, hh); y += hh; k++; } }
      if (pat === 'diamond') { for (let y = 0; y < h; y += 40) { x.fillStyle = sec; x.beginPath(); x.moveTo(w / 2, y); x.lineTo(w / 2 + 34, y + 20); x.lineTo(w / 2, y + 40); x.lineTo(w / 2 - 34, y + 20); x.closePath(); x.fill(); x.strokeStyle = '#efe6cf'; x.lineWidth = 3; x.stroke(); x.fillStyle = HP.shade(base, 0.7); x.beginPath(); x.ellipse(w / 2, y + 20, 14, 9, 0, 0, 7); x.fill(); } }
      if (pat === 'blotch') { for (let i = 0; i < h / 18; i++) { x.fillStyle = sec; x.beginPath(); x.ellipse(w / 2 + (r() - 0.5) * 50, r() * h, 12 + r() * 16, 8 + r() * 14, r() * 3, 0, 7); x.fill(); x.strokeStyle = HP.shade(sec, 0.5); x.lineWidth = 2; x.stroke(); } }
      if (pat === 'stripes') { for (let y = 0; y < h; y += 22) { x.fillStyle = sec; x.fillRect(0, y, w, 9); } }
      if (pat === 'piranha') { x.fillStyle = sec; x.fillRect(0, 0, w * 0.22, h); x.fillRect(w * 0.78, 0, w * 0.22, h); for (let i = 0; i < 300; i++) { x.fillStyle = 'rgba(30,30,30,0.5)'; x.fillRect(r() * w, r() * h, 2, 2); } }
      // belly scutes lighter
      const g = x.createLinearGradient(0, 0, w * 0.2, 0); g.addColorStop(0, HP.mixHex(base, '#e8e0c8', 0.55)); g.addColorStop(1, 'rgba(0,0,0,0)');
      x.fillStyle = g; x.fillRect(0, 0, w * 0.2, h);
      const g2 = x.createLinearGradient(w, 0, w * 0.8, 0); g2.addColorStop(0, HP.mixHex(base, '#e8e0c8', 0.55)); g2.addColorStop(1, 'rgba(0,0,0,0)');
      x.fillStyle = g2; x.fillRect(w * 0.8, 0, w * 0.2, h);
      // scale grid on colour + separate bump
      const b = this.canvas(w, 256), bx = b.getContext('2d');
      bx.fillStyle = '#808080'; bx.fillRect(0, 0, w, 256);
      for (let yy = 0; yy < 256; yy += 8) for (let xx = 0; xx < w; xx += 8) {
        const ox = (yy / 8) % 2 ? 4 : 0;
        const gg = bx.createRadialGradient(xx + ox + 4, yy + 3, 0, xx + ox + 4, yy + 4, 6);
        gg.addColorStop(0, '#d0d0d0'); gg.addColorStop(1, '#303030');
        bx.fillStyle = gg; bx.beginPath(); bx.ellipse(xx + ox + 4, yy + 4, 4.2, 4.2, 0, 0, 7); bx.fill();
      }
      x.globalAlpha = 0.18; x.drawImage(b, 0, 0, w, 256, 0, 0, w, 256);
      for (let yy = 256; yy < h; yy += 256) x.drawImage(b, 0, yy);
      x.globalAlpha = 1;
      if (v.strain && v.strain.rot) { for (let i = 0; i < 12; i++) { x.fillStyle = 'rgba(40,50,30,0.5)'; x.beginPath(); x.ellipse(r() * w, r() * h, 8, 14, 0, 0, 7); x.fill(); } }
      const map = this.make(c);
      const bump = new THREE.CanvasTexture(b); bump.wrapS = bump.wrapT = THREE.RepeatWrapping;
      bump.repeat.set(opts && opts.bumpRepU || 2, (opts && opts.bumpRepV) || len / 64);
      return { map, bump };
    },
    chitin(v) { // arachnid exoskeleton texture
      const w = 256, h = 128, c = this.canvas(w, h), x = c.getContext('2d'), r = HP.rng(HP.hash(v.id + 'ch'));
      const base = v.colors[0], sec = v.colors[1] || HP.shade(base, 0.5);
      x.fillStyle = base; x.fillRect(0, 0, w, h);
      for (let i = 0; i < 12; i++) { x.fillStyle = 'rgba(0,0,0,0.25)'; x.fillRect(0, i * h / 12, w, 2); }
      const g = x.createLinearGradient(0, 0, w, 0); g.addColorStop(0, sec); g.addColorStop(0.3, 'rgba(0,0,0,0)'); g.addColorStop(0.7, 'rgba(0,0,0,0)'); g.addColorStop(1, sec);
      x.globalAlpha = 0.6; x.fillStyle = g; x.fillRect(0, 0, w, h); x.globalAlpha = 1;
      for (let i = 0; i < 400; i++) { x.fillStyle = 'rgba(255,255,255,0.06)'; x.fillRect(r() * w, r() * h, 2, 1); }
      return this.make(c);
    },

    /* ---------- environment ---------- */
    ground() {
      const s = 512, c = this.canvas(s, s), x = c.getContext('2d'), r = HP.rng(77);
      x.fillStyle = '#2a2a1e'; x.fillRect(0, 0, s, s);
      for (let i = 0; i < 2600; i++) { const g = 20 + r() * 40; x.fillStyle = `rgba(${g + 20},${g + 18},${g},0.5)`; x.beginPath(); x.ellipse(r() * s, r() * s, 2 + r() * 10, 2 + r() * 8, r() * 3, 0, 7); x.fill(); }
      for (let i = 0; i < 9000; i++) { const g = r(); x.strokeStyle = g < 0.5 ? 'rgba(85,80,45,0.55)' : g < 0.8 ? 'rgba(55,60,35,0.6)' : 'rgba(110,95,60,0.5)'; x.lineWidth = 1; const px = r() * s, py = r() * s; x.beginPath(); x.moveTo(px, py); x.lineTo(px + (r() - 0.5) * 5, py - 3 - r() * 7); x.stroke(); }
      for (let i = 0; i < 300; i++) { x.fillStyle = `rgba(${90 + r() * 40},${40 + r() * 30},20,0.5)`; x.beginPath(); x.ellipse(r() * s, r() * s, 2 + r() * 3, 1 + r() * 2, r() * 3, 0, 7); x.fill(); }
      return this.make(c, [60, 60]);
    },
    bark() {
      const c = this.canvas(128, 256), x = c.getContext('2d'), r = HP.rng(9);
      x.fillStyle = '#2b221c'; x.fillRect(0, 0, 128, 256);
      for (let i = 0; i < 90; i++) { x.strokeStyle = r() < 0.5 ? 'rgba(10,8,6,0.8)' : 'rgba(70,60,52,0.5)'; x.lineWidth = 1 + r() * 3; const px = r() * 128; x.beginPath(); x.moveTo(px, 0); for (let y = 0; y < 256; y += 16) x.lineTo(px + (r() - 0.5) * 8, y); x.stroke(); }
      return this.make(c, [1, 2]);
    },
    stone(seed) {
      const c = this.canvas(128, 128), x = c.getContext('2d'), r = HP.rng(seed || 5);
      x.fillStyle = '#6a6a68'; x.fillRect(0, 0, 128, 128);
      for (let i = 0; i < 1600; i++) { const g = 60 + r() * 80; x.fillStyle = `rgba(${g},${g},${g - 5},0.35)`; x.fillRect(r() * 128, r() * 128, 2, 2); }
      for (let i = 0; i < 18; i++) { x.fillStyle = `rgba(${40 + r() * 30},${70 + r() * 40},40,0.35)`; x.beginPath(); x.ellipse(r() * 128, r() * 128, 6 + r() * 14, 4 + r() * 10, 0, 0, 7); x.fill(); }
      x.strokeStyle = 'rgba(20,20,20,0.6)'; for (let i = 0; i < 6; i++) { x.beginPath(); let px = r() * 128, py = r() * 128; x.moveTo(px, py); for (let k = 0; k < 4; k++) { px += (r() - 0.5) * 30; py += r() * 20; x.lineTo(px, py); } x.stroke(); }
      return this.make(c);
    },
    moon(blood) { return this.make(this.moonCanvas(blood)); },
    moonCanvas(blood) {
      const c = this.canvas(256, 256), x = c.getContext('2d'), r = HP.rng(3);
      x.fillStyle = blood ? '#c43a2a' : '#e8e4d0'; x.beginPath(); x.arc(128, 128, 126, 0, 7); x.fill();
      for (let i = 0; i < 30; i++) { x.fillStyle = blood ? 'rgba(80,10,10,0.35)' : 'rgba(120,115,100,0.35)'; x.beginPath(); x.arc(30 + r() * 196, 30 + r() * 196, 5 + r() * 26, 0, 7); x.fill(); }
      return c;
    },
    jackFace() {
      const c = this.canvas(256, 128), x = c.getContext('2d');
      x.fillStyle = '#000'; x.fillRect(0, 0, 256, 128);
      x.fillStyle = '#ffb030';
      const face = (cx) => { x.beginPath(); x.moveTo(cx - 18, 50); x.lineTo(cx - 6, 32); x.lineTo(cx + 2, 52); x.fill(); x.beginPath(); x.moveTo(cx + 22, 50); x.lineTo(cx + 12, 32); x.lineTo(cx + 4, 52); x.fill(); x.beginPath(); x.moveTo(cx - 24, 70); for (let i = 0; i <= 8; i++) x.lineTo(cx - 24 + i * 6, i % 2 ? 78 : 92); x.lineTo(cx + 24, 70); x.closePath(); x.fill(); };
      face(64);
      return this.make(c);
    },
    window(lit) {
      const c = this.canvas(64, 128), x = c.getContext('2d');
      x.fillStyle = lit ? '#ffb347' : '#101418'; x.fillRect(0, 0, 64, 128);
      if (lit) { const g = x.createRadialGradient(32, 70, 5, 32, 70, 60); g.addColorStop(0, '#ffe2a0'); g.addColorStop(1, '#c0601a'); x.fillStyle = g; x.fillRect(0, 0, 64, 128); x.fillStyle = 'rgba(20,10,10,0.95)'; x.beginPath(); x.ellipse(36, 96, 10, 30, 0, 0, 7); x.fill(); x.beginPath(); x.arc(36, 60, 8, 0, 7); x.fill(); }
      x.fillStyle = '#0a0806'; x.fillRect(29, 0, 6, 128); x.fillRect(0, 60, 64, 6);
      return this.make(c);
    },
    tiles() {
      const c = this.canvas(256, 256), x = c.getContext('2d'), r = HP.rng(41);
      for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) { const g = (i + j) % 2 ? 190 : 150; x.fillStyle = `rgb(${g},${g - 5},${g - 15})`; x.fillRect(i * 32, j * 32, 32, 32); }
      for (let i = 0; i < 40; i++) { x.fillStyle = `rgba(${60 + r() * 50},${20 + r() * 20},15,${0.2 + r() * 0.35})`; x.beginPath(); x.ellipse(r() * 256, r() * 256, 4 + r() * 22, 3 + r() * 14, r() * 3, 0, 7); x.fill(); }
      x.strokeStyle = 'rgba(30,25,20,0.7)'; for (let i = 0; i <= 8; i++) { x.beginPath(); x.moveTo(i * 32, 0); x.lineTo(i * 32, 256); x.moveTo(0, i * 32); x.lineTo(256, i * 32); x.stroke(); }
      return this.make(c, [6, 6]);
    },
    wall() {
      const c = this.canvas(256, 256), x = c.getContext('2d'), r = HP.rng(55);
      x.fillStyle = '#5d6656'; x.fillRect(0, 0, 256, 256);
      for (let i = 0; i < 60; i++) { x.fillStyle = `rgba(${30 + r() * 30},${30 + r() * 30},${20 + r() * 20},${0.2 + r() * 0.3})`; x.beginPath(); x.ellipse(r() * 256, r() * 256, 6 + r() * 30, 10 + r() * 50, 0, 0, 7); x.fill(); }
      for (let i = 0; i < 12; i++) { x.strokeStyle = 'rgba(80,10,10,0.5)'; x.lineWidth = 2; const px = r() * 256; x.beginPath(); x.moveTo(px, r() * 80); x.lineTo(px + (r() - 0.5) * 6, 120 + r() * 120); x.stroke(); }
      return this.make(c, [3, 1]);
    },
    xray() {
      const c = this.canvas(512, 256), x = c.getContext('2d');
      x.fillStyle = '#9fd0ff'; x.fillRect(0, 0, 512, 256);
      x.fillStyle = '#0b1a2a'; x.fillRect(10, 10, 492, 236);
      x.strokeStyle = '#cfe8ff'; x.lineWidth = 6; x.lineCap = 'round';
      x.beginPath(); x.ellipse(110, 110, 45, 38, 0, 0, 7); x.stroke();
      x.beginPath(); x.moveTo(150, 120); x.lineTo(400, 120); x.stroke();
      for (let i = 0; i < 12; i++) { x.beginPath(); x.moveTo(170 + i * 18, 120); x.quadraticCurveTo(175 + i * 18, 170, 165 + i * 18, 200); x.stroke(); }
      x.beginPath(); x.moveTo(400, 120); x.quadraticCurveTo(460, 90, 500, 40); x.stroke();
      return this.make(c);
    }
  };
})(window.HP);
