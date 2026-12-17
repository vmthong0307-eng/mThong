// Shared in the extension's isolated world and the toolbar pop-up.
(() => {
  'use strict';
  const defaults = Object.freeze({enabled:true, width:12, length:550, gap:5});
  const names = Object.keys(defaults);
  const api = globalThis.browser?.storage?.local ? globalThis.browser : globalThis.chrome;
  const storage = api.storage;
  const limit = (value, min, max, fallback) =>
    Number.isFinite(value) ? Math.min(max, Math.max(min, Math.round(value))) : fallback;
  const clean = input => ({
    enabled: typeof input.enabled === 'boolean' ? input.enabled : defaults.enabled,
    width: limit(input.width, 6, 24, defaults.width),
    length: limit(input.length, 150, 800, defaults.length),
    gap: limit(input.gap, 1, 10, defaults.gap)
  });
  async function read() {
    return clean(await storage.local.get(defaults));
  }
  function write(patch) {
    const parsed = clean(patch);
    const changes = {};
    for (const key of names) {
      if (Object.hasOwn(patch, key)) changes[key] = parsed[key];
    }
    return storage.local.set(changes);
  }
  function watch(update, fail) {
    let state = {...defaults}, revision = 0, active = true;
    async function reload() {
      const serial = ++revision;
      try {
        const data = await read();
        if (active && revision === serial) { state = data; update(state); }
      } catch (e) { if (active) fail(e); }
    }
    function onChange(delta, area) {
      if (area !== 'local' || !names.some(key => key in delta)) return;
      // Read a complete snapshot, including other tabs' latest changes.
      reload();
    }
    storage.onChanged.addListener(onChange);
    reload();
    return {
      reload,
      stop() {
        active = false;
        try { storage.onChanged.removeListener(onChange); } catch (_) {}
      }
    };
  }
  globalThis.BlueV10 = {defaults, clean, write, watch, alive: () => {
    try { return Boolean(api.runtime.id); } catch (_) { return false; }
  }};
})();
