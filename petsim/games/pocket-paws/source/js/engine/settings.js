// Graphics presets: Potato -> Super Computer
(function () {
  const PS = window.PS;
  const dpr = Math.min(window.devicePixelRatio || 1, 3);

  PS.GFX_PRESETS = {
    potato: { label: 'Potato 🥔', desc: 'Runs on a toaster. Flat lighting, no shadows, low resolution.',
      pixelRatio: 0.5, antialias: false, shadows: false, shadowSize: 256, grass: 0, flowers: 15, trees: 6, outlines: false,
      fur: 0, seg: 8, particles: 0, clouds: 2, fog: false, water: 'flat', maxFps: 30 },
    low: { label: 'Low', desc: 'Basic toon shading, simple scenery.',
      pixelRatio: Math.min(dpr, 0.85), antialias: false, shadows: false, shadowSize: 512, grass: 300, flowers: 40, trees: 10, outlines: false,
      fur: 0, seg: 12, particles: 20, clouds: 4, fog: true, water: 'flat', maxFps: 60 },
    medium: { label: 'Medium', desc: 'Shadows, ink outlines and a fuller island.',
      pixelRatio: Math.min(dpr, 1), antialias: true, shadows: true, shadowSize: 1024, grass: 1500, flowers: 80, trees: 16, outlines: true,
      fur: 0, seg: 16, particles: 60, clouds: 6, fog: true, water: 'waves', maxFps: 60 },
    high: { label: 'High', desc: 'Soft shadows, fluffy shell-fur, dense grass.',
      pixelRatio: Math.min(dpr, 1.5), antialias: true, shadows: true, shadowSize: 2048, grass: 4000, flowers: 140, trees: 22, outlines: true,
      fur: 6, seg: 24, particles: 120, clouds: 8, fog: true, water: 'waves', maxFps: 120 },
    ultra: { label: 'Ultra', desc: 'Native resolution, thick fur, lush meadows.',
      pixelRatio: dpr, antialias: true, shadows: true, shadowSize: 2048, grass: 9000, flowers: 220, trees: 30, outlines: true,
      fur: 12, seg: 32, particles: 220, clouds: 12, fog: true, water: 'waves', maxFps: 144 },
    super: { label: 'Super Computer 🚀', desc: 'Supersampled, 4K shadows, 24-layer fur, 20k grass blades. Bring a GPU.',
      pixelRatio: Math.min(dpr * 1.5, 3), antialias: true, shadows: true, shadowSize: 4096, grass: 20000, flowers: 350, trees: 40, outlines: true,
      fur: 24, seg: 48, particles: 400, clouds: 16, fog: true, water: 'waves', maxFps: 240 }
  };
  PS.GFX_ORDER = ['potato', 'low', 'medium', 'high', 'ultra', 'super'];

  PS.guessPreset = function () {
    const mobile = /Android|iPhone|iPad|Mobile/i.test(navigator.userAgent);
    const cores = navigator.hardwareConcurrency || 4;
    if (mobile) return cores >= 8 ? 'low' : 'potato';
    if (cores >= 12) return 'high';
    return 'medium';
  };
  PS.gfx = Object.assign({ id: 'medium' }, PS.GFX_PRESETS.medium);
  PS.setGfx = function (id) { PS.gfx = Object.assign({ id }, PS.GFX_PRESETS[id] || PS.GFX_PRESETS.medium); };
})();
