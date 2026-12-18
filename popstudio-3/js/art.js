// Draws PopStudio03's vector art (exported by tools/export_web.py) onto canvases:
// watercolour washes, pigment-pooled edges, ink outlines, paper grain and a die-cut white border.
// Also draws the printed pages (sky, hills, frame, text panel with drop cap) and the cover.

const FONT = '"Georgia", "Book Antiqua", "Palatino Linotype", serif';
let ART = null;
export async function loadArt(url = "data/art.json") { ART = await (await fetch(url)).json(); return ART; }
export const artInfo = (ref) => ART && ART[ref];

// ---------------------------------------------------------------- helpers
function rng(seed) {                      // mulberry32
  let a = seed >>> 0;
  return () => { a = (a + 0x6D2B79F5) >>> 0; let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
export function hashStr(s) { let h = 2166136261; for (const c of s) { h ^= c.codePointAt(0); h = Math.imul(h, 16777619); } return h >>> 0; }
const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const toHex = (r, g, b) => "#" + [r, g, b].map((v) => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, "0")).join("");
export function shade(h, f) {
  const [r, g, b] = hex(h);
  return f >= 1 ? toHex(r + (255 - r) * (f - 1), g + (255 - g) * (f - 1), b + (255 - b) * (f - 1)) : toHex(r * f, g * f, b * f);
}
export function mix(a, b, t) { const x = hex(a), y = hex(b); return toHex(...x.map((v, i) => v + (y[i] - v) * t)); }

function canvas(w, h) { const c = document.createElement("canvas"); c.width = Math.max(1, Math.round(w)); c.height = Math.max(1, Math.round(h)); return c; }

let NOISE = null;                          // shared pigment / paper-grain pattern
function noiseCanvas() {
  if (NOISE) return NOISE;
  const n = 256, c = canvas(n, n), ctx = c.getContext("2d"), img = ctx.createImageData(n, n), r = rng(7);
  const coarse = Array.from({ length: 17 * 17 }, () => r());
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
    const gx = x / 16, gy = y / 16, ix = Math.floor(gx), iy = Math.floor(gy), fx = gx - ix, fy = gy - iy;
    const s = (i, j) => coarse[((iy + j) % 17) * 17 + ((ix + i) % 17)];
    const sm = (t) => t * t * (3 - 2 * t);
    const v = (s(0, 0) * (1 - sm(fx)) + s(1, 0) * sm(fx)) * (1 - sm(fy)) + (s(0, 1) * (1 - sm(fx)) + s(1, 1) * sm(fx)) * sm(fy);
    const g = v * 0.75 + r() * 0.25, k = (y * n + x) * 4;
    img.data[k] = img.data[k + 1] = img.data[k + 2] = 150 + g * 105; img.data[k + 3] = 255;
  }
  ctx.putImageData(img, 0, 0);
  NOISE = c;
  return c;
}

function path(ctx, s, k) {
  const [kind, p] = s;
  ctx.beginPath();
  if (kind === "ellipse") ctx.ellipse(p[0] * k, p[1] * k, Math.max(0.1, p[2] * k), Math.max(0.1, p[3] * k), (s[5] || 0) * Math.PI / 180, 0, Math.PI * 2);
  else if (kind === "rect") ctx.rect(p[0] * k, p[1] * k, (p[2] - p[0]) * k, (p[3] - p[1]) * k);
  else { p.forEach(([x, y], i) => (i ? ctx.lineTo(x * k, y * k) : ctx.moveTo(x * k, y * k))); if (kind === "poly") ctx.closePath(); }
}

function drawText(ctx, s, k) {
  const [, p, , color, , , text, size] = s;
  ctx.fillStyle = color || "#2b2118";
  ctx.font = `italic ${Math.max(6, size * k)}px ${FONT}`;
  ctx.textBaseline = "top";
  text.split("\n").forEach((line, i) => ctx.fillText(line, p[0] * k, p[1] * k + i * size * k * 1.35));
}

/** Render an exported Art record ({a, d, b, s}) to a canvas `width` pixels wide. */
export function renderArt(art, width = 512, opts = {}) {
  const W = width, H = Math.round(width * art.a), c = canvas(W, H), ctx = c.getContext("2d"), k = W;
  ctx.lineJoin = "round"; ctx.lineCap = "round";
  const paint = canvas(W, H), pc = paint.getContext("2d");
  pc.lineJoin = "round"; pc.lineCap = "round";
  if (art.b) { pc.fillStyle = art.b; pc.fillRect(0, 0, W, H); }
  for (const s of art.s) {
    if (s[0] === "text") continue;
    const [kind, , fill, stroke, width_] = s;
    if (fill && kind !== "line") {
      path(pc, s, k); pc.fillStyle = fill; pc.fill();
      pc.globalAlpha = 0.35; pc.lineWidth = Math.max(1, W / 150); pc.strokeStyle = shade(fill, 0.72); pc.stroke(); pc.globalAlpha = 1;
    }
    if (stroke && width_ > 0) {
      path(pc, s, k); pc.lineWidth = Math.max(1, width_ * k); pc.strokeStyle = stroke; pc.stroke();
    }
  }
  // pigment variation, kept inside what was painted
  const grain = canvas(W, H), gc = grain.getContext("2d");
  gc.save(); gc.scale(W / 384, W / 384);
  gc.fillStyle = gc.createPattern(noiseCanvas(), "repeat"); gc.fillRect(0, 0, 384 * 2, 384 * 2 * art.a + 384); gc.restore();
  gc.globalCompositeOperation = "destination-in"; gc.drawImage(paint, 0, 0);
  pc.globalCompositeOperation = "multiply"; pc.globalAlpha = 0.6; pc.drawImage(grain, 0, 0);
  pc.globalAlpha = 1; pc.globalCompositeOperation = "source-over";
  for (const s of art.s) if (s[0] === "text") drawText(pc, s, k);
  if (art.d && !art.b && !opts.noBorder) {
    // die-cut border: a fat white silhouette under the artwork
    const b = Math.max(3, W / 45);
    ctx.fillStyle = ctx.strokeStyle = "#fcf9f0"; ctx.lineWidth = b * 2;
    for (const s of art.s) { if (s[0] === "text") continue; path(ctx, s, k); if (s[0] !== "line") ctx.fill(); ctx.stroke(); }
  }
  ctx.drawImage(paint, 0, 0);
  return c;
}

/** The back of a die-cut card: plain card stock in the same silhouette. */
export function renderBack(front, color = "#efe6d2") {
  const c = canvas(front.width, front.height), ctx = c.getContext("2d");
  ctx.drawImage(front, 0, 0);
  ctx.globalCompositeOperation = "source-in"; ctx.fillStyle = color; ctx.fillRect(0, 0, c.width, c.height);
  ctx.globalCompositeOperation = "multiply"; ctx.globalAlpha = 0.25;
  ctx.fillStyle = ctx.createPattern(noiseCanvas(), "repeat"); ctx.fillRect(0, 0, c.width, c.height);
  return c;
}

// ---------------------------------------------------------------- pages
function wrapLines(ctx, text, maxW) {
  const out = [];
  for (const para of text.split("\n")) {
    let cur = "";
    for (const w of para.split(/\s+/).filter(Boolean)) {
      const t = cur ? cur + " " + w : w;
      if (ctx.measureText(t).width > maxW && cur) { out.push(cur); cur = w; } else cur = t;
    }
    out.push(cur);
  }
  return out;
}

/** A printed page: watercolour scene, frame and a text panel with a red drop cap (left pages). */
export function renderPage(text, { sky = "#dce8f2", ground = "#a8c98a", night = false, side = "left", width = 1024 } = {}) {
  const W = width, H = Math.round(W * 1.3), c = canvas(W, H), ctx = c.getContext("2d"), r = rng(hashStr(text + side));
  const px = (v) => v * W;
  if (night && sky === "#dce8f2") sky = "#1d2a4a";
  const snowy = ["#eef3f7", "#f2f5f8", "#ffffff"].includes(ground.toLowerCase());
  ctx.fillStyle = "#f7f1e3"; ctx.fillRect(0, 0, W, H);
  const x0 = px(.035), x1 = px(.965), y0 = px(.035), y1 = px(.86);
  const g = ctx.createLinearGradient(0, y0, 0, y1);
  g.addColorStop(0, night ? shade(sky, .7) : mix(sky, "#5d9bd6", .55)); g.addColorStop(1, sky);
  ctx.fillStyle = g; ctx.fillRect(x0, y0, x1 - x0, y1 - y0);
  const outer = side === "left" ? .78 : .22;
  if (night) {
    ctx.fillStyle = "#f6efc8"; ctx.beginPath(); ctx.arc(px(1 - outer), px(.2), px(.075), 0, 7); ctx.fill();
    ctx.fillStyle = shade(sky, .78); ctx.beginPath(); ctx.arc(px(1 - outer + .03), px(.19), px(.065), 0, 7); ctx.fill();
    ctx.fillStyle = "#fff6c8";
    for (let i = 0; i < 40; i++) { ctx.beginPath(); ctx.arc(px(.06 + r() * .88), px(.06 + r() * .5), px([.003, .004, .006][i % 3]), 0, 7); ctx.fill(); }
  } else {
    const sg = ctx.createRadialGradient(px(outer), px(.17), 0, px(outer), px(.17), px(.16));
    sg.addColorStop(0, "#ffe27a"); sg.addColorStop(.45, "#ffd66b"); sg.addColorStop(.6, "rgba(255,241,184,.9)"); sg.addColorStop(1, "rgba(255,241,184,0)");
    ctx.fillStyle = sg; ctx.fillRect(px(outer - .2), px(-.03), px(.4), px(.4));
    ctx.fillStyle = "#ffffff";
    for (let j = 0; j < 3; j++) {
      const cx = .12 + r() * .76, cy = .12 + r() * .26, kk = .7 + r() * .5;
      for (const [dx, dy, rr] of [[-.07, .01, .05], [0, -.015, .065], [.075, .01, .05], [0, .025, .055]]) {
        ctx.globalAlpha = .92; ctx.beginPath(); ctx.arc(px(cx + dx * kk), px(cy + dy * kk), px(rr * kk), 0, 7); ctx.fill();
      }
    }
    ctx.globalAlpha = 1;
  }
  let far = mix(ground, sky, .55), mid = mix(ground, "#000000", .05), near = ground;
  if (snowy) { far = mix("#dfe7ef", sky, .3); mid = "#e9eff5"; near = "#f6f9fb"; }
  const ph = r() * 6.28 + (side === "right" ? 1.3 : 0);
  [[far, .6, .06, 2.1], [mid, .7, .05, 1.6], [near, .78, .04, 1.2]].forEach(([col, base, amp, freq], li) => {
    ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x0, y1);
    for (let i = 0; i <= 24; i++) ctx.lineTo(x0 + (x1 - x0) * i / 24, px(base - amp * (1 + Math.sin(i / 24 * 6.28 * freq / 2 + ph)) / 2));
    ctx.lineTo(x1, y1); ctx.closePath(); ctx.fill();
    if (li === 0 && !night) {
      ctx.fillStyle = mix(far, "#1e3b24", .45);
      for (let i = 0; i < 5; i++) {
        const tx = .085 + r() * .83, ty = base - amp * (1 + Math.sin((tx - .035) / .93 * 6.28 * freq / 2 + ph)) / 2;
        ctx.beginPath(); ctx.moveTo(px(tx - .018), px(ty + .005)); ctx.lineTo(px(tx), px(ty - .06)); ctx.lineTo(px(tx + .018), px(ty + .005)); ctx.fill();
      }
    }
  });
  ctx.fillStyle = near; ctx.fillRect(x0, px(.78), x1 - x0, px(1.27) - px(.78));
  for (let i = 0; i < 30; i++) {
    const fx = px(.055 + r() * .89), fy = px(.8 + r() * .05);
    if (snowy || night) { ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.arc(fx, fy, px(.004), 0, 7); ctx.fill(); }
    else { ctx.strokeStyle = mix(near, "#1e3b24", .4); ctx.lineWidth = px(.003); ctx.beginPath(); ctx.moveTo(fx, fy + px(.012)); ctx.lineTo(fx, fy); ctx.stroke();
      ctx.fillStyle = ["#f7dc6f", "#f1948a", "#ffffff", "#bb8fce"][i % 4]; ctx.beginPath(); ctx.arc(fx, fy, px(.006), 0, 7); ctx.fill(); }
  }
  // watercolour texture over the whole scene
  ctx.globalCompositeOperation = "multiply"; ctx.globalAlpha = .35;
  ctx.fillStyle = ctx.createPattern(noiseCanvas(), "repeat"); ctx.fillRect(0, 0, W, H);
  ctx.globalCompositeOperation = "source-over"; ctx.globalAlpha = 1;
  // frame + corner ornaments
  ctx.strokeStyle = "#8a6d3b"; ctx.lineWidth = px(.004); ctx.strokeRect(px(.02), px(.02), px(.96), px(1.26));
  ctx.strokeStyle = "#c9b07a"; ctx.lineWidth = px(.002); ctx.strokeRect(px(.03), px(.03), px(.94), px(1.24));
  ctx.fillStyle = "#c0392b";
  for (const [cx, cy] of [[.02, .02], [.98, .02], [.02, 1.28], [.98, 1.28]]) {
    ctx.beginPath(); ctx.moveTo(px(cx), px(cy - .018)); ctx.lineTo(px(cx + .018), px(cy)); ctx.lineTo(px(cx), px(cy + .018)); ctx.lineTo(px(cx - .018), px(cy)); ctx.fill();
  }
  // text panel
  const body = (text || "").trim(), cap = side === "left" && /^[A-Za-z]/.test(body) ? body[0] : "";
  const rest = cap ? body.slice(1) : body, indent = cap ? .09 : 0;
  let size = .038, lines = [];
  for (; size >= .016; size -= .002) {
    ctx.font = `italic ${px(size)}px ${FONT}`;
    lines = wrapLines(ctx, rest, px(.82 - indent));
    if (lines.length * size * 1.35 + .06 <= 1.24 - .55) break;
  }
  const need = lines.length * size * 1.35 + .06, top = Math.max(.55, Math.min(.98, 1.24 - Math.max(need, .15)));
  ctx.fillStyle = "rgba(251,247,236,.96)"; ctx.fillRect(px(.07), px(top), px(.86), px(1.24 - top));
  ctx.strokeStyle = "#c9b99a"; ctx.lineWidth = px(.002); ctx.strokeRect(px(.07), px(top), px(.86), px(1.24 - top));
  ctx.textBaseline = "top";
  if (cap) { ctx.fillStyle = "#a93226"; ctx.font = `italic ${px(Math.min(.11, size * 2.9))}px ${FONT}`; ctx.fillText(cap, px(.095), px(top + .012)); }
  ctx.fillStyle = "#2b2118"; ctx.font = `italic ${px(size)}px ${FONT}`;
  lines.forEach((l, i) => ctx.fillText(l, px(.1 + (cap ? .085 : 0)), px(top + .03 + i * size * 1.35)));
  return c;
}

/** Cover laminate (exported art) with the title printed in gold foil. */
export function renderCover(book, width = 1024) {
  const art = ART["cover:" + book.id];
  const c = renderArt(art, width), ctx = c.getContext("2d"), W = c.width;
  let size = W * 0.1;
  ctx.font = `bold ${size}px ${FONT}`;
  while (ctx.measureText(book.title).width > W * 0.8 && size > 10) { size *= 0.92; ctx.font = `bold ${size}px ${FONT}`; }
  const lines = book.title.length > 18 && size < W * 0.07 ? wrapLines(ctx, book.title, W * 0.8) : [book.title];
  if (lines.length > 1) { size = W * 0.075; ctx.font = `bold ${size}px ${FONT}`; }
  ctx.textAlign = "center"; ctx.textBaseline = "middle";
  lines.forEach((l, i) => {
    const y = W * 0.2 + i * size * 1.1;
    const gr = ctx.createLinearGradient(0, y - size / 2, 0, y + size / 2);
    gr.addColorStop(0, "#fff1b0"); gr.addColorStop(.5, "#d8b25a"); gr.addColorStop(1, "#8a6417");
    ctx.lineWidth = size * 0.08; ctx.strokeStyle = "rgba(40,25,10,.6)"; ctx.strokeText(l, W / 2, y);
    ctx.fillStyle = gr; ctx.fillText(l, W / 2, y);
  });
  return c;
}

export function renderNamed(key, width) { return renderArt(ART[key], width); }
