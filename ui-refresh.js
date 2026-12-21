// ============================================================
// CHARTLINE — MODERN GAME UI REFRESH & ALBUM TRACK LINKER
// • Modern vibrant dark studio-console UI for Launcher, Sidebar,
//   Topbar, Home, Studio, Radio, Apps Grid, Profile & Modals
// • Add ALREADY-RELEASED songs into new OR existing Albums/EPs
//   without duplicating tracks or losing streams/peaks/RIAA!
// Load LAST in index.html: <script src="ui-refresh.js"></script>
// ============================================================

(function injectUiRefreshCss() {
  if (document.getElementById('cl-ui-refresh-css')) return;
  const s = document.createElement('style');
  s.id = 'cl-ui-refresh-css';
  s.textContent = `
    @keyframes clPopIn { from { opacity:0; transform:translateY(10px) scale(0.985); } to { opacity:1; transform:translateY(0) scale(1); } }
    @keyframes clSpinSlow { from { transform:rotate(0deg); } to { transform:rotate(360deg); } }
    @keyframes clFloat { 0%,100% { transform:translateY(0); } 50% { transform:translateY(-3px); } }

    :root {
      --bg: #07080d;
      --surface: #0f121a;
      --surface-2: #161a25;
      --surface-3: #1f2534;
      --border: rgba(255, 255, 255, 0.09);
      --border-strong: rgba(255, 255, 255, 0.18);
    }

    body {
      background:
        radial-gradient(circle at 8% 0%, var(--accent-soft), transparent 36%),
        radial-gradient(circle at 92% 12%, rgba(139, 92, 246, 0.12), transparent 34%),
        radial-gradient(circle at 50% 100%, rgba(59, 130, 246, 0.08), transparent 40%),
        #07080d !important;
      background-attachment: fixed;
    }

    /* Launcher Refresh */
    .launcher h1 {
      font-size: clamp(2.5rem, 5vw, 3.6rem) !important;
      font-weight: 900 !important;
      letter-spacing: -0.04em !important;
      background: linear-gradient(120deg, #ffffff 30%, var(--accent) 100%);
      -webkit-background-clip: text;
      background-clip: text;
      color: transparent;
    }
    .slot-card {
      background: linear-gradient(155deg, rgba(22, 26, 37, 0.92), rgba(13, 16, 24, 0.96)) !important;
      border: 1px solid rgba(255,255,255,0.11) !important;
      border-radius: 20px !important;
      box-shadow: 0 14px 36px rgba(0,0,0,0.42);
      transition: transform 0.2s cubic-bezier(.22,1,.36,1), border-color 0.2s, box-shadow 0.2s;
    }
    .slot-card:hover {
      transform: translateY(-4px);
      border-color: var(--accent) !important;
      box-shadow: 0 20px 44px rgba(0,0,0,0.55), 0 0 0 1px var(--accent-soft);
    }

    /* Sidebar & Topbar Glass Refresh */
    .sidebar {
      background: linear-gradient(180deg, rgba(11,13,20,0.96), rgba(8,9,14,0.98)) !important;
      border-right: 1px solid rgba(255,255,255,0.08) !important;
      backdrop-filter: blur(18px);
    }
    .brand-dot {
      width: 34px !important; height: 34px !important; border-radius: 11px !important;
      box-shadow: 0 6px 20px var(--accent-soft), inset 0 1px 0 rgba(255,255,255,0.4);
      font-size: 1.05rem !important;
    }
    .nav-item {
      border-radius: 12px !important;
      padding: 11px 14px !important;
      font-size: 0.91rem !important;
      transition: transform 0.14s, background 0.14s, color 0.14s, box-shadow 0.14s !important;
    }
    .nav-item:hover:not(.active) {
      transform: translateX(3px);
      background: rgba(255,255,255,0.06) !important;
    }
    .nav-item.active {
      box-shadow: 0 8px 22px var(--accent-soft), inset 0 1px 0 rgba(255,255,255,0.35);
      font-weight: 800 !important;
    }
    .topbar {
      background: rgba(11, 13, 20, 0.78) !important;
      backdrop-filter: blur(18px) saturate(140%) !important;
      border-bottom: 1px solid rgba(255,255,255,0.08) !important;
      box-shadow: 0 8px 28px rgba(0,0,0,0.28);
    }

    /* Elevated Modern Cards & KPIs */
    .card {
      background: linear-gradient(165deg, rgba(19, 23, 33, 0.94), rgba(13, 16, 23, 0.96)) !important;
      border: 1px solid rgba(255,255,255,0.09) !important;
      border-radius: 18px !important;
      box-shadow: 0 10px 30px rgba(0,0,0,0.28), inset 0 1px 0 rgba(255,255,255,0.04);
      animation: clPopIn 0.22s ease;
    }
    .kpi {
      background: linear-gradient(160deg, rgba(23, 28, 40, 0.92), rgba(14, 17, 25, 0.96)) !important;
      border: 1px solid rgba(255,255,255,0.09) !important;
      border-radius: 16px !important;
      box-shadow: 0 8px 22px rgba(0,0,0,0.24), inset 0 1px 0 rgba(255,255,255,0.05);
      transition: transform 0.16s ease, border-color 0.16s ease;
      position: relative;
      overflow: hidden;
    }
    .kpi::before {
      content: '';
      position: absolute; top: 0; left: 0; right: 0; height: 2px;
      background: linear-gradient(90deg, transparent, var(--accent), transparent);
      opacity: 0.45;
    }
    .kpi:hover { transform: translateY(-2px); border-color: rgba(255,255,255,0.18) !important; }
    .kpi .val { font-size: 1.48rem !important; font-weight: 800 !important; }

    /* Tactile Buttons & Inputs */
    .btn {
      border-radius: 12px !important;
      font-weight: 800 !important;
      box-shadow: 0 6px 16px rgba(0,0,0,0.28), inset 0 1px 0 rgba(255,255,255,0.28);
      transition: transform 0.14s cubic-bezier(.22,1,.36,1), filter 0.14s, box-shadow 0.14s !important;
    }
    .btn:hover:not(:disabled) {
      transform: translateY(-2px) !important;
      box-shadow: 0 10px 24px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.35);
    }
    .btn:active:not(:disabled) { transform: translateY(0px) scale(0.98) !important; }
    .btn-ghost {
      background: rgba(255,255,255,0.055) !important;
      box-shadow: inset 0 1px 0 rgba(255,255,255,0.06) !important;
      border: 1px solid rgba(255,255,255,0.11) !important;
    }
    .btn-ghost:hover:not(:disabled) { background: rgba(255,255,255,0.11) !important; }

    input, select, textarea {
      background: rgba(10, 12, 18, 0.85) !important;
      border: 1px solid rgba(255,255,255,0.12) !important;
      border-radius: 12px !important;
      transition: border-color 0.14s, box-shadow 0.14s;
    }
    input:focus, select:focus, textarea:focus {
      border-color: var(--accent) !important;
      box-shadow: 0 0 0 3px var(--accent-soft);
    }

    /* Vibrant App-Launcher Grid */
    .apps-grid {
      grid-template-columns: repeat(auto-fill, minmax(142px, 1fr)) !important;
      gap: 16px !important;
    }
    .app-tile {
      background: linear-gradient(160deg, rgba(24,29,42,0.92), rgba(14,17,25,0.96)) !important;
      border: 1px solid rgba(255,255,255,0.09) !important;
      border-radius: 22px !important;
      padding: 18px 12px 15px !important;
      box-shadow: 0 10px 26px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.06);
      transition: transform 0.2s cubic-bezier(.22,1,.36,1), border-color 0.2s, box-shadow 0.2s !important;
    }
    .app-tile:hover {
      transform: translateY(-6px) scale(1.03) !important;
      border-color: var(--accent) !important;
      box-shadow: 0 18px 34px rgba(0,0,0,0.5), 0 0 0 1px var(--accent-soft);
    }
    .app-icon {
      width: 60px !important; height: 60px !important;
      border-radius: 18px !important;
      font-size: 1.7rem !important;
      box-shadow: 0 12px 26px rgba(0,0,0,0.45), inset 0 1px 0 rgba(255,255,255,0.32) !important;
    }

    /* Pills, Rows, Progress Bars & Option Cards */
    .pill-tab {
      border-radius: 999px !important;
      padding: 8px 15px !important;
      background: rgba(255,255,255,0.05) !important;
      transition: all 0.14s !important;
    }
    .pill-tab.active {
      box-shadow: 0 6px 18px var(--accent-soft);
      font-weight: 800 !important;
    }
    .list-row {
      background: rgba(255,255,255,0.035) !important;
      border: 1px solid rgba(255,255,255,0.075) !important;
      border-radius: 14px !important;
      transition: background 0.14s, border-color 0.14s;
    }
    .list-row:hover { background: rgba(255,255,255,0.06) !important; border-color: rgba(255,255,255,0.14) !important; }
    .opt-card {
      border-radius: 14px !important;
      background: rgba(255,255,255,0.04) !important;
      transition: transform 0.14s, border-color 0.14s, background 0.14s !important;
    }
    .opt-card:hover { transform: translateY(-2px); border-color: rgba(255,255,255,0.22) !important; }
    .opt-card.selected {
      background: var(--accent-soft) !important;
      box-shadow: 0 0 0 1px var(--accent) inset, 0 8px 20px rgba(0,0,0,0.28);
    }
    .bar-bg { height: 8px !important; background: rgba(255,255,255,0.08) !important; }
    .bar-fill { box-shadow: 0 0 10px rgba(255,255,255,0.18); }

    /* Modal & Toast Polish */
    .modal {
      background: linear-gradient(170deg, #141824, #0c0e15) !important;
      border: 1px solid rgba(255,255,255,0.16) !important;
      border-radius: 22px !important;
      animation: clPopIn 0.2s cubic-bezier(.22,1,.36,1);
    }
    .toast {
      background: linear-gradient(135deg, #181e2c, #0f131c) !important;
      border-radius: 14px !important;
      box-shadow: 0 18px 40px rgba(0,0,0,0.6), 0 0 0 1px var(--accent-soft) !important;
      font-weight: 600 !important;
      animation: clPopIn 0.18s ease;
    }

    /* Spinning Vinyl Glow on Home Hero */
    .ur-hero-vinyl {
      position: relative;
      display: inline-flex;
      align-items: center;
      margin-right: 12px;
      flex-shrink: 0;
    }
    .ur-vinyl-disc {
      position: absolute;
      right: -22px;
      width: 56px; height: 56px;
      border-radius: 999px;
      background: radial-gradient(circle, #0b0c10 0%, #0b0c10 18%, #27272a 20%, #111 38%, #222 52%, #0d0d10 100%);
      border: 2px solid rgba(255,255,255,0.15);
      animation: clSpinSlow 9s linear infinite;
      z-index: 0;
      pointer-events: none;
    }
    .ur-hero-vinyl .cover-art { position: relative; z-index: 1; box-shadow: 0 10px 26px rgba(0,0,0,0.55); }

    /* Existing-Song Album Linker UI */
    .ur-rel-divider {
      display: flex; align-items: center; justify-content: space-between; gap: 10px;
      margin: 12px 0 8px; padding-top: 10px; border-top: 1px solid rgba(255,255,255,0.1);
    }
    .ur-pick-row {
      cursor: pointer; transition: 0.12s;
    }
    .ur-pick-row.sel {
      border-color: var(--accent) !important;
      background: var(--accent-soft) !important;
    }

    /* Keep crisp white editorial pages untouched */
    .bb-shell input, .bb-shell select, .uk-shell input, .wiki-shell input, .wiki-shell textarea {
      background: #fff !important; color: #0f172a !important; border-color: #cbd5e1 !important;
    }
  `;
  document.head.appendChild(s);
})();

// ============================================================
// ADD ALREADY-RELEASED SONGS TO ANY EXISTING OR NEW ALBUM
// ============================================================
let urAddModalState = { albumId: '', showOtherAlbums: false, pickedIds: [] };

function openAddSongsToAlbumModal(preAlbumId = '') {
  if (!state.catalog.albums.length) {
    return showToast('Create or release an Album/EP first — or launch a new Album and include existing singles!');
  }
  urAddModalState = {
    albumId: preAlbumId || state.catalog.albums[0].id,
    showOtherAlbums: false,
    pickedIds: []
  };
  renderAddSongsToAlbumModal();
}

function urToggleAddSongId(trackId) {
  const idx = urAddModalState.pickedIds.indexOf(trackId);
  if (idx >= 0) urAddModalState.pickedIds.splice(idx, 1);
  else urAddModalState.pickedIds.push(trackId);
  renderAddSongsToAlbumModal();
}

function renderAddSongsToAlbumModal() {
  const targetAlb = state.catalog.albums.find(a => a.id === urAddModalState.albumId) || state.catalog.albums[0];
  if (!targetAlb) return closeModal();
  const eligible = state.catalog.tracks.filter(t => {
    if (t.albumId === targetAlb.id) return false;
    return urAddModalState.showOtherAlbums ? true : !t.albumId;
  });

  openModal(`
    <div class="rel-header">
      <div>
        <h2>➕ Add Released Songs to Album</h2>
        <div class="muted" style="font-size:0.82rem;margin-top:2px;">Keep all streams, Hot 100 peaks, MVs & RIAA plaques intact — zero duplicates!</div>
      </div>
      <button type="button" class="rel-close" onclick="closeModal()">✕</button>
    </div>

    <div style="margin-bottom:12px;">
      <label>Target Album / EP</label>
      <select onchange="urAddModalState.albumId=this.value;urAddModalState.pickedIds=[];renderAddSongsToAlbumModal();">
        ${state.catalog.albums.map(a => `<option value="${a.id}" ${a.id===targetAlb.id?'selected':''}>${esc(a.title)} (${a.trackCount} tracks · ${esc(a.format||'Album')})</option>`).join('')}
      </select>
    </div>

    <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:10px;">
      <label style="margin:0;">Select Released Songs (${urAddModalState.pickedIds.length} picked)</label>
      <button type="button" class="btn btn-ghost btn-sm" onclick="urAddModalState.showOtherAlbums=!urAddModalState.showOtherAlbums;urAddModalState.pickedIds=[];renderAddSongsToAlbumModal();">
        ${urAddModalState.showOtherAlbums ? 'Show Standalone Singles Only' : 'Also Show Songs From Other Albums'}
      </button>
    </div>

    <div class="list-stack" style="max-height:260px;overflow-y:auto;margin-bottom:16px;">
      ${eligible.length ? eligible.map(t => {
        const sel = urAddModalState.pickedIds.includes(t.id);
        return `<div class="list-row ur-pick-row ${sel?'sel':''}" onclick="urToggleAddSongId('${t.id}')">
          <div style="display:flex;align-items:center;gap:10px;min-width:0;">
            <div class="cover-art" style="width:40px;height:40px;border-radius:8px;background:${t.coverColor};">${fbImg(t.coverUrl, t.title[0])}</div>
            <div style="min-width:0;">
              <strong style="display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${esc(t.title)}</strong>
              <span class="muted" style="font-size:0.74rem;">${t.albumTitle ? `Currently on: ${esc(t.albumTitle)}` : 'Standalone Single'}${t.peakHot100 ? ` · Peak #${t.peakHot100}` : ''}</span>
            </div>
          </div>
          <div style="text-align:right;flex-shrink:0;">
            <span class="mono" style="font-size:0.78rem;font-weight:700;">${fmtCompact(t.totalStreams || 0)}</span>
            <div style="font-size:0.68rem;color:var(--accent);font-weight:800;">${sel ? '✓ SELECTED' : '+ ADD'}</div>
          </div>
        </div>`;
      }).join('') : `<p class="muted" style="font-size:0.84rem;padding:12px 0;">No eligible released songs found! Release a standalone single first or toggle "Also Show Songs From Other Albums".</p>`}
    </div>

    <div style="display:flex;gap:10px;justify-content:flex-end;">
      <button type="button" class="btn btn-ghost" onclick="closeModal()">Cancel</button>
      <button type="button" class="btn" ${!urAddModalState.pickedIds.length?'disabled':''} onclick="executeAddSongsToAlbum()">Add ${urAddModalState.pickedIds.length || ''} Song(s) to Album →</button>
    </div>
  `);
}

function executeAddSongsToAlbum() {
  const targetAlb = state.catalog.albums.find(a => a.id === urAddModalState.albumId);
  if (!targetAlb || !urAddModalState.pickedIds.length) return;

  let added = 0;
  let addedStreams = 0;
  urAddModalState.pickedIds.forEach(id => {
    const t = state.catalog.tracks.find(x => x.id === id);
    if (!t || t.albumId === targetAlb.id) return;
    // If moving off a previous album, decrement its count cleanly
    if (t.albumId) {
      const oldAlb = state.catalog.albums.find(a => a.id === t.albumId);
      if (oldAlb) oldAlb.trackCount = Math.max(0, (oldAlb.trackCount || 1) - 1);
    }
    t.albumId = targetAlb.id;
    t.albumTitle = targetAlb.title;
    t.eraName = targetAlb.eraName || t.eraName;
    t.visBoost = Math.min(55, (t.visBoost || 0) + 10);
    targetAlb.trackCount = (targetAlb.trackCount || 0) + 1;
    targetAlb.totalStreams = (targetAlb.totalStreams || 0) + (t.totalStreams || 0);
    targetAlb.totalUnits = (targetAlb.totalUnits || 0) + Math.round((t.totalStreams || 0) / 1200) + Math.round((t.totalSales || 0) / 10);
    addedStreams += (t.totalStreams || 0);
    added += 1;
  });

  if (added > 0) {
    state.artist.hype = clamp(state.artist.hype + 6, 0, 100);
    addCareerLog(`Album Updated: ${targetAlb.title}`, `Added ${added} already-released song(s) (+${fmtCompact(addedStreams)} catalog streams linked).`);
    if (typeof pushFeed === 'function') {
      pushFeed('@PopBase', 'Pop Base', `💿 TRACKLIST UPDATE: ${state.artist.name} officially adds ${added} single(s) onto "${targetAlb.title}"!`, Math.round(state.artist.fans * 0.1) + 450);
    }
  }
  closeModal(); saveCurrentSlot(); renderAll();
  showToast(`💿 Added ${added} released song(s) to "${targetAlb.title}"! All streams & peaks preserved!`);
}

// ============================================================
// INCLUDE ALREADY-RELEASED SINGLES INSIDE NEW ALBUM RELEASE MODAL
// ============================================================
function urToggleExistingForNewRelease(trackId) {
  if (typeof relUI === 'undefined') return;
  relUI.existingIds ||= [];
  const idx = relUI.existingIds.indexOf(trackId);
  if (idx >= 0) relUI.existingIds.splice(idx, 1);
  else relUI.existingIds.push(trackId);
  renderReleaseStudioModal();
}

if (typeof openReleaseModal === 'function') {
  const _urOrigOpenRel = openReleaseModal;
  openReleaseModal = function(preSelectedId) {
    _urOrigOpenRel(preSelectedId);
    if (typeof relUI !== 'undefined') relUI.existingIds = [];
  };
}

if (typeof renderReleaseStudioModal === 'function') {
  const _urOrigRenderRelModal = renderReleaseStudioModal;
  renderReleaseStudioModal = function() {
    _urOrigRenderRelModal();
    if (typeof relUI === 'undefined') return;
    if (!['ep', 'album', 'mixtape', 'collab', 'soundtrack'].includes(relUI.format)) return;
    relUI.existingIds ||= [];
    const standalone = state.catalog.tracks.filter(t => !t.albumId);
    if (!standalone.length) return;

    const mb = document.getElementById('modalBody');
    const subbox = mb?.querySelector('.rel-subbox');
    if (!subbox || subbox.querySelector('#urExistingPicker')) return;

    const totalPicked = (relUI.selectedIds?.length || 0) + relUI.existingIds.length;
    const div = document.createElement('div');
    div.id = 'urExistingPicker';
    div.innerHTML = `
      <div class="ur-rel-divider">
        <label style="margin:0;color:var(--accent);">+ Include Already-Released Singles (Keeps Streams & Peaks!)</label>
        <span class="badge badge-accent mono">Total: ${totalPicked} tracks</span>
      </div>
      <div class="list-stack" style="max-height:145px;overflow-y:auto;">
        ${standalone.map(t => {
          const sel = relUI.existingIds.includes(t.id);
          return `<div class="list-row ur-pick-row ${sel?'sel':''}" style="padding:8px 12px;" onclick="urToggleExistingForNewRelease('${t.id}')">
            <div><strong>${esc(t.title)}</strong> <span class="muted" style="font-size:0.74rem;">· ${fmtCompact(t.totalStreams || 0)} streams${t.peakHot100 ? ` · PK #${t.peakHot100}` : ''}</span></div>
            <span class="badge ${sel?'badge-accent':''}">${sel ? '✓ INCLUDED' : '+ INCLUDE'}</span>
          </div>`;
        }).join('')}
      </div>
    `;
    subbox.appendChild(div);
  };
}

if (typeof executeRelease === 'function') {
  const _urOrigExecRel = executeRelease;
  executeRelease = function() {
    if (typeof relUI !== 'undefined' && ['ep', 'album', 'mixtape', 'collab', 'soundtrack'].includes(relUI.format) && Array.isArray(relUI.existingIds) && relUI.existingIds.length > 0) {
      const fmt = relUI.format;
      const title = (relUI.title || '').trim();
      if (!title) return showToast('Enter a project title.');

      const vaultPicked = state.catalog.unreleased.filter(u => relUI.selectedIds.includes(u.id));
      const existingPicked = state.catalog.tracks.filter(t => relUI.existingIds.includes(t.id));
      const totalCount = vaultPicked.length + existingPicked.length;

      if (fmt === 'ep' && (totalCount < 2 || totalCount > 6)) return showToast('EP requires 2 to 6 total tracks (vault + released singles).');
      if (fmt === 'album' && totalCount < 7) return showToast(`Album requires 7+ total tracks (currently ${totalCount}).`);
      if (fmt === 'mixtape' && totalCount < 4) return showToast('Mixtape requires 4+ total tracks.');
      if ((fmt === 'collab' || fmt === 'soundtrack') && totalCount < 2) return showToast('Requires 2+ total tracks.');

      const imprintRaw = relUI.imprint || (typeof getDefaultImprintValue === 'function' ? getDefaultImprintValue() : 'indie');
      const ownsMasters = !imprintRaw.startsWith('contract:');
      const releasedUnder = imprintRaw === 'indie' ? 'Independent' : imprintRaw.split(':').slice(1).join(':');
      const eraName = (relUI.era || '').trim() || state.meta.eraName;
      const coverUrl = (relUI.coverUrl || '').trim() || vaultPicked[0]?.coverUrl || existingPicked[0]?.coverUrl || '';

      state.meta.eraName = eraName;
      state.catalog.unreleased = state.catalog.unreleased.filter(u => !relUI.selectedIds.includes(u.id));

      let targetAlb = null;
      if (vaultPicked.length > 0) {
        publishProject({ format: 'Album', title, eraName, coverUrl, tracks: vaultPicked, ownsMasters, releasedUnder });
        targetAlb = state.catalog.albums[0];
        if (targetAlb) targetAlb.format = (typeof RELEASE_FORMATS !== 'undefined' ? RELEASE_FORMATS.find(f => f.id === fmt)?.name : null) || 'Album';
      } else {
        // Build album purely from already-released singles!
        const avgQ = Math.round(existingPicked.reduce((s, t) => s + (t.quality || 60), 0) / existingPicked.length);
        targetAlb = {
          id: uid('alb_'), title, format: (typeof RELEASE_FORMATS !== 'undefined' ? RELEASE_FORMATS.find(f => f.id === fmt)?.name : null) || 'Album',
          eraName, coverUrl, coverColor: existingPicked[0].coverColor || '#e6b85c',
          releaseDate: state.meta.date, releaseWeek: state.meta.week,
          quality: avgQ, trackCount: 0, ownsMasters, releasedUnder,
          contractSplit: ownsMasters ? 100 : (state.industry.labelContract?.split || 65),
          mastersSold: false, oscarEmmyEligible: fmt === 'soundtrack',
          weekStreams: 0, totalStreams: 0, weekUnits: 0, totalUnits: 0, totalRev: 0,
          weekPhysicalSales: 0, totalPhysicalSales: 0, deluxeAdded: false, cohesionScore: 90,
          peakBB200: null, lastWeekBB200: null, prevWeekBB200: null, woc: 0
        };
        state.catalog.albums.unshift(targetAlb);
        if (state.industry.labelContract && releasedUnder === state.industry.labelContract.name) {
          state.industry.labelContract.albumsDone += 1;
        }
      }

      if (targetAlb) {
        existingPicked.forEach(t => {
          t.albumId = targetAlb.id;
          t.albumTitle = targetAlb.title;
          t.eraName = eraName;
          targetAlb.trackCount = (targetAlb.trackCount || 0) + 1;
          targetAlb.totalStreams = (targetAlb.totalStreams || 0) + (t.totalStreams || 0);
          targetAlb.totalUnits = (targetAlb.totalUnits || 0) + Math.round((t.totalStreams || 0) / 1200) + Math.round((t.totalSales || 0) / 10);
          t.visBoost = Math.min(55, (t.visBoost || 0) + 12);
        });
        if (fmt === 'soundtrack') targetAlb.oscarEmmyEligible = true;
      }

      relUI.existingIds = [];
      addCareerLog(`Released ${targetAlb?.format || 'Album'}: ${title}`, `Included ${existingPicked.length} already-released single(s) + ${vaultPicked.length} new track(s)!`);
      closeModal(); saveCurrentSlot(); renderAll();
      showToast(`💿 Dropped "${title}" (${totalCount} tracks — ${existingPicked.length} existing single(s) linked)!`);
      return;
    }
    return _urOrigExecRel();
  };
}

// ============================================================
// UI TOUCHES: VINYL HOME HERO + STUDIO & CATALOG BUTTONS
// ============================================================
const _urOrigRenderHome = renderHome;
renderHome = function() {
  let html = _urOrigRenderHome();
  // Wrap the Home hero cover art with a subtle spinning vinyl disc!
  html = html.replace(
    /<div class="cover-art" style="background:/,
    `<div class="ur-hero-vinyl"><div class="ur-vinyl-disc"></div><div class="cover-art" style="background:`
  );
  html = html.replace(
    /(<div class="ur-hero-vinyl"><div class="ur-vinyl-disc"><\/div><div class="cover-art"[\s\S]*?<\/div>)/,
    `$1</div>`
  );
  return html;
};

const _urOrigRenderStudio = renderStudio;
renderStudio = function() {
  let html = _urOrigRenderStudio();
  if (!html.includes('openAddSongsToAlbumModal')) {
    html = html.replace(
      `<button class="btn" onclick="openReleaseModal(null)">`,
      `<div style="display:flex;gap:8px;flex-wrap:wrap;"><button class="btn btn-ghost btn-sm" onclick="openAddSongsToAlbumModal('')">➕ Add Singles to Album</button><button class="btn" onclick="openReleaseModal(null)">`
    );
    html = html.replace(
      /Launch Project \([^)]*\)<\/button>/,
      `$&&</div>`
    );
    // Clean stray & from replace if needed
    html = html.replace('</button>&</div>', '</button></div>');
  }
  return html;
};

const _urOrigRenderCharts = renderCharts;
renderCharts = function() {
  let html = _urOrigRenderCharts();
  if (typeof chartSubTab !== 'undefined' && chartSubTab === 'catalog') {
    html = html.replace(
      /onclick="openDeluxeModal\('([^']+)'\)"\>\+ Deluxe<\/button>/g,
      `onclick="openDeluxeModal('$1')">+ Deluxe</button><button class="btn btn-ghost btn-sm" onclick="openAddSongsToAlbumModal('$1')">+ Add Songs</button>`
    );
  }
  return html;
};
