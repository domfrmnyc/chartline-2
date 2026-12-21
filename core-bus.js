// ============================================================
// CHARTLINE — CENTRAL EVENT BUS & MODULE REGISTRY (core-bus.js)
// Wraps core hooks ONCE so Phases 1–8 plug in cleanly without
// stacking fragile overrides or slowing down +1 Year advances.
// Load AFTER features.js in index.html.
// ============================================================

(function initCLBus() {
  if (window.CLBus) return;
  const BACKUP_KEY = 'chartline_auto_backup_v1';

  const hooks = {
    migrate: [],
    day: [],
    week: [],
    year: [],
    apps: {}
  };

  const CLBus = {
    hooks,
    onMigrate(fn) { if (typeof fn === 'function') hooks.migrate.push(fn); },
    onDay(fn) { if (typeof fn === 'function') hooks.day.push(fn); },
    onWeek(fn) { if (typeof fn === 'function') hooks.week.push(fn); },
    onYear(fn) { if (typeof fn === 'function') hooks.year.push(fn); },

    registerApp(def, renderer) {
      if (typeof APPS_LIST !== 'undefined' && def && !APPS_LIST.some(a => a.id === def.id)) {
        const after = def.afterId ? APPS_LIST.findIndex(a => a.id === def.afterId) : -1;
        const clean = { id: def.id, name: def.name, cat: def.cat || 'Career', icon: def.icon || '📱', bg: def.bg || '#1f2937', fg: def.fg || '#fff' };
        if (after >= 0) APPS_LIST.splice(after + 1, 0, clean);
        else APPS_LIST.push(clean);
      }
      if (def?.id && typeof renderer === 'function') hooks.apps[def.id] = renderer;
    },

    getRealArtists() {
      return (typeof state !== 'undefined' && state?.industry?.aiArtists) ? state.industry.aiArtists : [];
    },

    getArtistByName(name) {
      const low = String(name || '').toLowerCase();
      return CLBus.getRealArtists().find(a => a.name.toLowerCase() === low) || null;
    },

    backupNow(reason = 'auto') {
      try {
        if (typeof state === 'undefined' || !state) return false;
        const snap = JSON.stringify({ reason, savedAt: new Date().toISOString(), slot: typeof currentSlot !== 'undefined' ? currentSlot : 0, state });
        // Keep only if under ~4MB to protect localStorage quota
        if (snap.length < 4000000) {
          localStorage.setItem(BACKUP_KEY, snap);
          return true;
        }
      } catch {}
      return false;
    },

    restoreBackup() {
      try {
        const raw = localStorage.getItem(BACKUP_KEY);
        if (!raw) return null;
        return JSON.parse(raw);
      } catch { return null; }
    },

    backBar(label, extra = '') {
      if (typeof auBackBar === 'function') return auBackBar(label, extra);
      return `<div style="display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:8px;">
        <button class="btn btn-ghost btn-sm" onclick="activeAppId=null;renderAll();">← Apps</button>
        <div style="display:flex;gap:8px;align-items:center;">${extra}<span class="muted" style="font-size:0.78rem;">${typeof esc === 'function' ? esc(label) : label}</span></div>
      </div>`;
    }
  };

  window.CLBus = CLBus;

  // Single centralized hook into migrateState
  const _busOrigMigrate = migrateState;
  migrateState = function(s) {
    s = _busOrigMigrate(s);
    hooks.migrate.forEach(fn => { try { fn(s); } catch (e) { console.warn('CLBus migrate err', e); } });
    return s;
  };

  // Single centralized hook into stepOneDay
  const _busOrigStepOneDay = stepOneDay;
  stepOneDay = function() {
    if (!state) return _busOrigStepOneDay();
    const prevYear = state.meta.year;
    const recap = _busOrigStepOneDay();
    hooks.day.forEach(fn => { try { fn(state, recap); } catch (e) { console.warn('CLBus day err', e); } });
    if (recap) {
      hooks.week.forEach(fn => { try { fn(state, recap); } catch (e) { console.warn('CLBus week err', e); } });
      if (state.meta.year !== prevYear) {
        hooks.year.forEach(fn => { try { fn(state, prevYear, state.meta.year); } catch (e) { console.warn('CLBus year err', e); } });
        CLBus.backupNow(`year_${prevYear}`);
      }
    }
    return recap;
  };

  // Single centralized hook into renderSingleApp
  const _busOrigRenderSingleApp = renderSingleApp;
  renderSingleApp = function(id) {
    if (hooks.apps[id]) return hooks.apps[id]();
    return _busOrigRenderSingleApp(id);
  };
})();
