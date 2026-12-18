// Night Keeper — graphics presets & user settings
(function (NK) {
  'use strict';
  const PRESETS = {
    potato: { label: 'Potato', pixelRatio: 0.5, antialias: false, shadows: false, shadowSize: 256, fur: 0, tex: 128, segs: 8, dust: 0, grain: false, fogFar: 16, lampShadows: false, maxPets: 3, bloomish: false },
    low: { label: 'Low', pixelRatio: 0.75, antialias: false, shadows: false, shadowSize: 512, fur: 0, tex: 256, segs: 12, dust: 60, grain: false, fogFar: 22, lampShadows: false, maxPets: 5, bloomish: false },
    medium: { label: 'Medium', pixelRatio: 1, antialias: false, shadows: true, shadowSize: 1024, fur: 6, tex: 512, segs: 20, dust: 160, grain: true, fogFar: 28, lampShadows: false, maxPets: 8, bloomish: true },
    high: { label: 'High', pixelRatio: 1.25, antialias: true, shadows: true, shadowSize: 2048, fur: 12, tex: 1024, segs: 28, dust: 320, grain: true, fogFar: 34, lampShadows: false, maxPets: 12, bloomish: true },
    ultra: { label: 'Ultra', pixelRatio: 2, antialias: true, shadows: true, shadowSize: 2048, fur: 20, tex: 1024, segs: 36, dust: 600, grain: true, fogFar: 40, lampShadows: false, maxPets: 16, bloomish: true },
    super: { label: 'Super Computer', pixelRatio: 3, antialias: true, shadows: true, shadowSize: 4096, fur: 32, tex: 2048, segs: 48, dust: 1400, grain: true, fogFar: 46, lampShadows: true, maxPets: 24, bloomish: true }
  };
  const ORDER = ['potato', 'low', 'medium', 'high', 'ultra', 'super'];
  const DEFAULTS = { preset: 'medium', fov: 72, sensitivity: 1, volume: 0.8, horror: 'normal', headBob: true, showFps: false, invertY: false, custom: {} };

  const Settings = {
    PRESETS, ORDER,
    data: Object.assign({}, DEFAULTS, NK.U.storage.get('nk_settings', {})),
    save() { NK.U.storage.set('nk_settings', this.data); },
    // effective graphics config = preset + per-option overrides
    gfx() {
      const p = Object.assign({}, PRESETS[this.data.preset] || PRESETS.medium, this.data.custom || {});
      const dpr = window.devicePixelRatio || 1;
      if (this.data.preset === 'super' && !this.data.custom.pixelRatio) p.effectivePixelRatio = Math.min(Math.max(dpr, 1) * 1.5, 3); // supersampling
      else if (p.pixelRatio <= 1) p.effectivePixelRatio = p.pixelRatio;
      else p.effectivePixelRatio = Math.min(p.pixelRatio, Math.max(dpr, 1) * 1.25);
      return p;
    },
    horrorScale() { return { off: 0, low: 0.45, normal: 1, nightmare: 1.9 }[this.data.horror] ?? 1; },
    autoDetect() {
      // rough guess based on device hints, used on first launch
      const cores = navigator.hardwareConcurrency || 4; const mem = navigator.deviceMemory || 4;
      const mobile = /Android|iPhone|iPad|Mobile/i.test(navigator.userAgent);
      if (mobile) return cores >= 8 ? 'low' : 'potato';
      if (cores >= 16 && mem >= 8) return 'high';
      if (cores >= 8) return 'medium';
      return 'low';
    }
  };
  if (!NK.U.storage.get('nk_settings', null)) { Settings.data.preset = Settings.autoDetect(); }
  NK.Settings = Settings;
})(window.NK);
