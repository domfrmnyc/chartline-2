// ============================================================
// 12-FORMAT RELEASE STUDIO + OSCAR/EMMY SOUNDTRACK INTEGRATION
// ============================================================
const RELEASE_FORMATS = [
  { id: 'single',      cat: 'main',    icon: '🎵', name: 'Single',          desc: '1 standalone track for Hot 100' },
  { id: 'ep',          cat: 'main',    icon: '💿', name: 'EP',              desc: 'Short project (2–6 tracks)' },
  { id: 'album',       cat: 'main',    icon: '📀', name: 'Album',           desc: 'Official studio album (7+)' },
  { id: 'mixtape',     cat: 'main',    icon: '🔥', name: 'Mixtape',         desc: '4+ tracks with indie buzz' },
  { id: 'deluxe',      cat: 'special', icon: '✨', name: 'Deluxe Edition',  desc: 'Bonus tracks add to original' },
  { id: 'anniversary', cat: 'special', icon: '🎖️', name: 'Anniversary',     desc: '1+ yr reissue w/ nostalgia boost' },
  { id: 'vault',       cat: 'special', icon: '📚', name: 'From The Vault',  desc: 'Re-recording w/ Vault tracks' },
  { id: 'live',        cat: 'special', icon: '📡', name: 'Live Album',      desc: 'Live LP (unlocked after tour)' },
  { id: 'remix',       cat: 'extra',   icon: '🔁', name: 'Remix Album',     desc: 'Remixes & custom NPC features' },
  { id: 'collab',      cat: 'extra',   icon: '👥', name: 'Collab Album/EP', desc: 'Combined fanbase w/ NPC star' },
  { id: 'soundtrack',  cat: 'extra',   icon: '🎞️', name: 'Soundtrack',      desc: 'Motion picture OST (Oscar/Emmy)' },
  { id: 'compilation', cat: 'extra',   icon: '💽', name: 'Compilation',     desc: 'Greatest Hits w/ released cuts' }
];

let relUI = {
  cat: 'all',
  format: 'single',
  singleSub: 'standalone',
  title: '',
  era: '',
  coverUrl: '',
  spLink: '',
  imprint: '',
  mode: 'now',
  relDate: '',
  selectedIds: [],
  targetAlbumId: '',
  tourId: '',
  collabId: 'sabrina',
  remixIds: ['sabrina']
};

const _origCloseModal = closeModal;
closeModal = function() {
  const mb = document.getElementById('modalBody');
  if (mb) mb.classList.remove('modal-lg');
  _origCloseModal();
};

function getAnniversaryEligibleAlbums() {
  const now = new Date(state.meta.date);
  return state.catalog.albums.filter(a => {
    if (a.anniversaryAdded) return false;
    const days = (now - new Date(a.releaseDate)) / 86400000;
    return days >= 360 || (state.meta.year - new Date(a.releaseDate).getFullYear()) >= 1;
  });
}

function getFormatAvailability(fmtId) {
  const uLen = state.catalog.unreleased.length;
  const tLen = state.catalog.tracks.length;
  const aLen = state.catalog.albums.length;
  if (fmtId === 'single') return (uLen >= 1 || state.catalog.tracks.some(t => t.albumId && !t.promotedAsSingle)) ? { ok: true } : { ok: false, reason: 'Record a track or drop an album first' };
  if (fmtId === 'ep') return uLen >= 2 ? { ok: true } : { ok: false, reason: 'Need 2+ vault tracks' };
  if (fmtId === 'album') return uLen >= 7 ? { ok: true } : { ok: false, reason: 'Need 7+ vault tracks' };
  if (fmtId === 'mixtape') return uLen >= 4 ? { ok: true } : { ok: false, reason: 'Need 4+ vault tracks' };
  if (fmtId === 'deluxe') return (state.catalog.albums.some(a => !a.deluxeAdded) && uLen >= 2) ? { ok: true } : { ok: false, reason: 'Need an album + 2 vault tracks' };
  if (fmtId === 'anniversary') return getAnniversaryEligibleAlbums().length > 0 ? { ok: true } : { ok: false, reason: 'Needs a 1+ yr old album' };
  if (fmtId === 'vault') return (aLen >= 1 && uLen >= 1) ? { ok: true } : { ok: false, reason: 'Need 1 album + 1 vault track' };
  if (fmtId === 'live') return (state.industry.pastTours.length > 0 && tLen >= 4) ? { ok: true } : { ok: false, reason: 'Complete 1 tour + 4 songs' };
  if (fmtId === 'remix') return (aLen >= 1 && tLen >= 3) ? { ok: true } : { ok: false, reason: 'Need 1 released album' };
  if (fmtId === 'collab') return uLen >= 2 ? { ok: true } : { ok: false, reason: 'Need 2+ vault tracks' };
  if (fmtId === 'soundtrack') return uLen >= 2 ? { ok: true } : { ok: false, reason: 'Need 2+ vault tracks' };
  if (fmtId === 'compilation') return tLen >= 6 ? { ok: true } : { ok: false, reason: 'Need 6+ released songs' };
  return { ok: true };
}

function getDefaultImprintValue() {
  const c = state.industry.labelContract;
  const o = state.industry.ownedLabel;
  if (o) return `own:${o.name}`;
  if (c) return `contract:${c.name}`;
  return 'indie';
}

openReleaseModal = function(preSelectedId) {
  if (state.catalog.unreleased.length === 0 && state.catalog.tracks.length === 0) {
    return showToast('Record at least 1 track in the Studio first!');
  }
  const gameDate = new Date(state.meta.date);
  const suggested = new Date(gameDate);
  suggested.setDate(suggested.getDate() + 7);
  const fmtDateInput = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

  relUI = {
    cat: 'all',
    format: state.catalog.unreleased.length > 0 ? 'single' : (state.catalog.tracks.some(t => t.albumId && !t.promotedAsSingle) ? 'single' : 'compilation'),
    singleSub: state.catalog.unreleased.length > 0 ? 'standalone' : 'album_cut',
    title: '',
    era: state.meta.eraName || 'New Era',
    coverUrl: '',
    spLink: '',
    imprint: getDefaultImprintValue(),
    mode: 'now',
    relDate: fmtDateInput(suggested),
    selectedIds: preSelectedId ? [preSelectedId] : [],
    targetAlbumId: state.catalog.albums[0]?.id || '',
    tourId: state.industry.pastTours[0]?.id || '',
    collabId: FEATURE_ARTISTS[1].id,
    remixIds: [FEATURE_ARTISTS[1].id]
  };
  if (!getFormatAvailability(relUI.format).ok) {
    const firstOk = RELEASE_FORMATS.find(f => getFormatAvailability(f.id).ok);
    if (firstOk) relUI.format = firstOk.id;
  }
  renderReleaseStudioModal();
};

function setRelFormat(fmtId) {
  if (!getFormatAvailability(fmtId).ok) return;
  relUI.format = fmtId;
  relUI.selectedIds = [];
  if (fmtId === 'deluxe') relUI.targetAlbumId = state.catalog.albums.find(a => !a.deluxeAdded)?.id || '';
  if (fmtId === 'anniversary') relUI.targetAlbumId = getAnniversaryEligibleAlbums()[0]?.id || '';
  if (fmtId === 'vault' || fmtId === 'remix') relUI.targetAlbumId = state.catalog.albums[0]?.id || '';
  if (fmtId === 'live') {
    relUI.tourId = state.industry.pastTours[0]?.id || '';
    const tName = state.industry.pastTours[0]?.name || 'World Tour';
    if (!relUI.title) relUI.title = `Live from ${tName}`;
  }
  if (fmtId === 'compilation' && !relUI.title) relUI.title = `${state.artist.name}: Greatest Hits`;
  renderReleaseStudioModal();
}

function toggleRelTrackId(id) {
  const idx = relUI.selectedIds.indexOf(id);
  if (relUI.format === 'single') {
    relUI.selectedIds = [id];
  } else {
    if (idx >= 0) relUI.selectedIds.splice(idx, 1);
    else relUI.selectedIds.push(id);
  }
  renderReleaseStudioModal();
}

function toggleRemixArtistId(id) {
  const idx = relUI.remixIds.indexOf(id);
  if (idx >= 0) {
    if (relUI.remixIds.length > 1) relUI.remixIds.splice(idx, 1);
  } else if (relUI.remixIds.length < 4) {
    relUI.remixIds.push(id);
  }
  renderReleaseStudioModal();
}

async function importSpotifyToReleaseModal() {
  try {
    showToast('Fetching Spotify info...');
    const info = await fetchSpotifyLink(relUI.spLink);
    if (info.coverUrl) relUI.coverUrl = info.coverUrl;
    if (!relUI.title.trim()) relUI.title = info.title;
    renderReleaseStudioModal();
    showToast(info.coverUrl ? `✅ Imported "${info.title}" + cover art!` : `✅ Imported "${info.title}".`);
  } catch (err) { showToast(err.message); }
}

function renderReleaseStudioModal() {
  const mb = document.getElementById('modalBody');
  mb.classList.add('modal-lg');

  const c = state.industry.labelContract;
  const o = state.industry.ownedLabel;
  const sat = getSaturationMultiplier();
  const minD = new Date(state.meta.date);
  minD.setDate(minD.getDate() + 1);
  const minDateStr = `${minD.getFullYear()}-${String(minD.getMonth() + 1).padStart(2, '0')}-${String(minD.getDate()).padStart(2, '0')}`;

  let imprintOpts = '';
  if (o) imprintOpts += `<option value="own:${esc(o.name)}" ${relUI.imprint === `own:${o.name}` ? 'selected' : ''}>👑 ${esc(o.name)} (Own Label · 100% Masters +${OWN_LABEL_STREAM_BONUS}% Boost)</option>`;
  if (c) imprintOpts += `<option value="contract:${esc(c.name)}" ${relUI.imprint === `contract:${c.name}` ? 'selected' : ''}>🏛️ ${esc(c.name)} (Label Owns Masters · +${c.streamBonus}% Boost)</option>`;
  if (!c) imprintOpts += `<option value="indie" ${relUI.imprint === 'indie' ? 'selected' : ''}>🎵 Independent (Own 100% Masters)</option>`;

  const visibleFormats = relUI.cat === 'all' ? RELEASE_FORMATS : RELEASE_FORMATS.filter(f => f.cat === relUI.cat);
  const fmt = relUI.format;
  const stars = FEATURE_ARTISTS.filter(f => f.id !== 'none');

  let detailsHtml = '';

  if (fmt === 'single') {
    const albumCuts = state.catalog.tracks.filter(t => t.albumId && !t.promotedAsSingle);
    const showList = relUI.singleSub === 'standalone' ? state.catalog.unreleased : albumCuts;
    detailsHtml = `
      <div class="rel-subbox">
        <label>Single Type</label>
        <div class="rel-subgrid" style="margin-bottom:12px;">
          <button type="button" class="rel-card ${relUI.singleSub === 'standalone' ? 'selected' : ''}" onclick="relUI.singleSub='standalone'; relUI.selectedIds=[]; renderReleaseStudioModal();">
            <strong>Standalone Single</strong>
            <span class="muted" style="font-size:0.74rem;">Standalone vault track</span>
          </button>
          <button type="button" class="rel-card ${relUI.singleSub === 'album_cut' ? 'selected' : ''}" ${albumCuts.length === 0 ? 'disabled' : ''} onclick="relUI.singleSub='album_cut'; relUI.selectedIds=[]; renderReleaseStudioModal();">
            <strong>Single from Album / EP</strong>
            <span class="muted" style="font-size:0.74rem;">${albumCuts.length ? 'Promote released track' : 'Release an album first'}</span>
          </button>
        </div>
        ${relUI.singleSub === 'standalone' && sat.pct > 0 ? `<div class="warn-banner" style="margin-bottom:10px;">⚠️ Single Saturation: -${sat.pct}% debut stream penalty on standalone singles right now.</div>` : ''}
        <div class="rel-subgrid" style="margin-bottom:10px;">
          <div><label>Era Name</label><input value="${esc(relUI.era)}" oninput="relUI.era=this.value" /></div>
          ${relUI.singleSub === 'standalone' ? `
            <div><label>Release Mode</label><select onchange="relUI.mode=this.value; renderReleaseStudioModal();"><option value="now" ${relUI.mode==='now'?'selected':''}>Drop Immediately</option><option value="presave" ${relUI.mode==='presave'?'selected':''}>Schedule Pre-Save</option></select></div>
          ` : `<div><label>Single Push Effect</label><div class="list-row" style="padding:9px 12px;"><span class="muted" style="font-size:0.78rem;">+35% Week-1 Boost & Hot 100 Focus</span></div></div>`}
        </div>
        ${relUI.singleSub === 'standalone' && relUI.mode === 'presave' ? `<div style="margin-bottom:10px;"><label>Scheduled Release Date</label><input type="date" min="${minDateStr}" value="${esc(relUI.relDate)}" onchange="relUI.relDate=this.value" /></div>` : ''}
        <label>${relUI.singleSub === 'standalone' ? 'Pick 1 Track from Vault' : 'Pick 1 Released Album Track to Promote as Single'}</label>
        <div class="list-stack" style="max-height:170px; overflow-y:auto;">
          ${showList.length === 0 ? `<p class="muted" style="font-size:0.82rem;">No eligible tracks available.</p>` : showList.map(t => `
            <div class="list-row" style="cursor:pointer; ${relUI.selectedIds.includes(t.id) ? 'border-color:var(--accent); background:var(--accent-soft);' : ''}" onclick="toggleRelTrackId('${t.id}')">
              <div><strong>${esc(t.title)}</strong> <span class="muted" style="font-size:0.76rem;">${t.albumTitle ? `from ${esc(t.albumTitle)}` : esc(t.genre)}</span></div>
              <span class="badge badge-green">Q: ${t.quality}</span>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  } else if (['ep', 'album', 'mixtape', 'collab', 'soundtrack'].includes(fmt)) {
    const minReq = fmt === 'album' ? 7 : fmt === 'mixtape' ? 4 : 2;
    const maxReq = fmt === 'ep' ? 6 : 20;
    const collabStar = stars.find(s => s.id === relUI.collabId) || stars[0];
    detailsHtml = `
      <div class="rel-subbox">
        <div class="rel-subgrid" style="margin-bottom:10px;">
          <div><label>${RELEASE_FORMATS.find(f => f.id === fmt).name} Title</label><input value="${esc(relUI.title)}" oninput="relUI.title=this.value" placeholder="Enter project title..." /></div>
          <div><label>Era Name</label><input value="${esc(relUI.era)}" oninput="relUI.era=this.value" /></div>
        </div>
        ${fmt === 'collab' ? `
          <div style="margin-bottom:10px;">
            <label>Co-Headliner Star</label>
            <select onchange="relUI.collabId=this.value; renderReleaseStudioModal();">
              ${stars.map(s => `<option value="${s.id}" ${relUI.collabId===s.id?'selected':''}>${esc(s.name)} (${s.genre}) · Fee ${fmtMoney(s.fee * 2)} · +${fmtCompact(s.boost * 1800)} fans</option>`).join('')}
            </select>
          </div>
        ` : ''}
        ${fmt === 'soundtrack' ? `<div class="list-row" style="margin-bottom:10px; border-color:rgba(230,184,92,0.35);"><span>🎞️ Includes Film Sync Payout (+${fmtMoney(75000 + state.artist.popularity * 2500)}) & unlocks <strong>Oscar / Emmy</strong> submissions!</span></div>` : ''}
        <div class="rel-subgrid" style="margin-bottom:10px;">
          <div><label>Release Mode</label><select onchange="relUI.mode=this.value; renderReleaseStudioModal();"><option value="now" ${relUI.mode==='now'?'selected':''}>Drop Immediately</option><option value="presave" ${relUI.mode==='presave'?'selected':''}>Schedule Pre-Save</option></select></div>
          ${relUI.mode === 'presave' ? `<div><label>Scheduled Date</label><input type="date" min="${minDateStr}" value="${esc(relUI.relDate)}" onchange="relUI.relDate=this.value" /></div>` : `<div><label>Selected Tracks</label><div class="list-row" style="padding:9px 12px;"><strong class="mono">${relUI.selectedIds.length}</strong> <span class="muted">(Need ${minReq}${maxReq < 20 ? '–' + maxReq : '+'})</span></div></div>`}
        </div>
        <label>Select Tracks from Vault (First picked = Lead Single)</label>
        <div class="list-stack" style="max-height:170px; overflow-y:auto;">
          ${state.catalog.unreleased.map(u => `
            <div class="list-row" style="cursor:pointer; ${relUI.selectedIds.includes(u.id) ? 'border-color:var(--accent); background:var(--accent-soft);' : ''}" onclick="toggleRelTrackId('${u.id}')">
              <div><strong>${esc(u.title)}</strong>${u.featuredArtist ? ` <span class="badge badge-blue">feat. ${esc(u.featuredArtist)}</span>` : ''} <span class="muted">(${esc(u.genre)})</span></div>
              <span class="badge badge-green">Q: ${u.quality}</span>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  } else if (['deluxe', 'anniversary', 'vault'].includes(fmt)) {
    const albPool = fmt === 'deluxe'
      ? state.catalog.albums.filter(a => !a.deluxeAdded)
      : fmt === 'anniversary'
        ? getAnniversaryEligibleAlbums()
        : state.catalog.albums;
    const minVault = fmt === 'anniversary' ? 0 : fmt === 'vault' ? 1 : 2;
    detailsHtml = `
      <div class="rel-subbox">
        ${fmt === 'vault' ? `<div class="list-row" style="margin-bottom:10px; border-color:rgba(16,185,129,0.45);"><span>👑 <strong>From The Vault (${esc(state.artist.name)}'s Version):</strong> Re-records the album so YOU own <strong>100% of the masters</strong>!</span></div>` : ''}
        <div style="margin-bottom:10px;">
          <label>Select Target Album</label>
          <select onchange="relUI.targetAlbumId=this.value;">
            ${albPool.map(a => `<option value="${a.id}" ${relUI.targetAlbumId===a.id?'selected':''}>${esc(a.title)} (${new Date(a.releaseDate).getFullYear()} · ${a.ownsMasters ? 'Owned' : 'Label Masters'})</option>`).join('')}
          </select>
        </div>
        <label>Select Vault Bonus Tracks (Picked: ${relUI.selectedIds.length} · Min ${minVault}, Max 6)</label>
        <div class="list-stack" style="max-height:165px; overflow-y:auto;">
          ${state.catalog.unreleased.length === 0 ? `<p class="muted" style="font-size:0.8rem;">No vault tracks — anniversary reissue will spotlight existing tracks.</p>` : state.catalog.unreleased.map(u => `
            <div class="list-row" style="cursor:pointer; ${relUI.selectedIds.includes(u.id) ? 'border-color:var(--accent); background:var(--accent-soft);' : ''}" onclick="toggleRelTrackId('${u.id}')">
              <div><strong>${esc(u.title)}</strong> <span class="muted">(${esc(u.genre)})</span></div>
              <span class="badge badge-green">Q: ${u.quality}</span>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  } else if (fmt === 'live') {
    detailsHtml = `
      <div class="rel-subbox">
        <div class="rel-subgrid" style="margin-bottom:10px;">
          <div><label>Tour Recording Source</label><select onchange="relUI.tourId=this.value; const t=state.industry.pastTours.find(x=>x.id===this.value); if(t) relUI.title='Live from '+t.name; renderReleaseStudioModal();">${state.industry.pastTours.map(t => `<option value="${t.id}" ${relUI.tourId===t.id?'selected':''}>${esc(t.name)} (${t.totalShows} shows)</option>`).join('')}</select></div>
          <div><label>Live Album Title</label><input value="${esc(relUI.title)}" oninput="relUI.title=this.value" placeholder="Live from Tour" /></div>
        </div>
        <label>Select Setlist Songs from Catalog (5–15 tracks · Picked: ${relUI.selectedIds.length})</label>
        <div class="list-stack" style="max-height:165px; overflow-y:auto;">
          ${state.catalog.tracks.map(t => `
            <div class="list-row" style="cursor:pointer; ${relUI.selectedIds.includes(t.id) ? 'border-color:var(--accent); background:var(--accent-soft);' : ''}" onclick="toggleRelTrackId('${t.id}')">
              <div><strong>${esc(t.title)}</strong></div>
              <span class="mono muted" style="font-size:0.75rem;">${fmtCompact(t.totalStreams)} streams</span>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  } else if (fmt === 'remix') {
    const feeTotal = relUI.remixIds.reduce((s, rid) => s + Math.round((stars.find(x => x.id === rid)?.fee || 40000) * 0.5), 0);
    detailsHtml = `
      <div class="rel-subbox">
        <div style="margin-bottom:10px;">
          <label>Album to Remix</label>
          <select onchange="relUI.targetAlbumId=this.value;">${state.catalog.albums.map(a => `<option value="${a.id}" ${relUI.targetAlbumId===a.id?'selected':''}>${esc(a.title)} (${a.trackCount} tracks)</option>`).join('')}</select>
        </div>
        <label>Choose Custom NPC Remix Features (1–4 · Fee: ${fmtMoney(feeTotal)})</label>
        <div class="opt-grid">
          ${stars.map(s => `
            <button type="button" class="opt-card ${relUI.remixIds.includes(s.id) ? 'selected' : ''}" onclick="toggleRemixArtistId('${s.id}')">
              <strong>${esc(s.name)}</strong>
              <div class="muted" style="font-size:0.72rem;">${s.genre} · ${fmtMoney(Math.round(s.fee * 0.5))}</div>
            </button>
          `).join('')}
        </div>
      </div>
    `;
  } else if (fmt === 'compilation') {
    detailsHtml = `
      <div class="rel-subbox">
        <div style="margin-bottom:10px;"><label>Compilation / Greatest Hits Title</label><input value="${esc(relUI.title)}" oninput="relUI.title=this.value" placeholder="Greatest Hits" /></div>
        <label>Select Released Hits (6–18 tracks · Picked: ${relUI.selectedIds.length})</label>
        <div class="list-stack" style="max-height:170px; overflow-y:auto;">
          ${state.catalog.tracks.map(t => `
            <div class="list-row" style="cursor:pointer; ${relUI.selectedIds.includes(t.id) ? 'border-color:var(--accent); background:var(--accent-soft);' : ''}" onclick="toggleRelTrackId('${t.id}')">
              <div><strong>${esc(t.title)}</strong> <span class="muted">${t.peakHot100 ? `(PK #${t.peakHot100})` : ''}</span></div>
              <span class="mono muted" style="font-size:0.75rem;">${fmtCompact(t.totalStreams)} streams</span>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  }

  const showImprintAndCover = !['deluxe', 'anniversary'].includes(fmt);

  openModal(`
    <div class="rel-header">
      <div>
        <h2>Launch New Release</h2>
        <div class="muted" style="font-size:0.84rem; margin-top:2px;">Choose from 12 official music industry release formats</div>
      </div>
      <button type="button" class="rel-close" onclick="closeModal()">✕</button>
    </div>

    <div class="rel-filter-bar">
      <span class="muted" style="font-size:0.84rem; font-weight:600;">Release Format (12 formats)</span>
      <div class="rel-cat-pills">
        ${[['all','All'],['main','Main'],['special','Special Editions'],['extra','Extra Projects']].map(([cid, cnm]) =>
          `<button type="button" class="rel-cat-btn ${relUI.cat === cid ? 'active' : ''}" onclick="relUI.cat='${cid}'; renderReleaseStudioModal();">${cnm}</button>`
        ).join('')}
      </div>
    </div>

    <div class="rel-grid">
      ${visibleFormats.map(f => {
        const av = getFormatAvailability(f.id);
        const sel = relUI.format === f.id;
        return `
          <button type="button" class="rel-card ${sel ? 'selected' : ''}" ${!av.ok ? 'disabled' : ''} onclick="setRelFormat('${f.id}')">
            ${sel ? `<span class="rel-check">✓</span>` : ''}
            <div class="rel-icon">${f.icon}</div>
            <div>
              <div style="font-weight:700; font-size:0.9rem;">${f.name}</div>
              <div class="muted" style="font-size:0.74rem; margin-top:2px;">${av.ok ? f.desc : av.reason}</div>
            </div>
          </button>
        `;
      }).join('')}
    </div>

    ${detailsHtml}

    ${showImprintAndCover ? `
      <div class="rel-subgrid" style="margin-bottom:12px;">
        ${fmt !== 'vault' ? `<div><label>Release Under</label><select onchange="relUI.imprint=this.value">${imprintOpts}</select></div>` : `<div><label>Masters</label><div class="list-row" style="padding:9px 12px;"><strong style="color:var(--green);">100% Owned by You</strong></div></div>`}
        <div><label>Cover Art URL (Optional)</label><input value="${esc(relUI.coverUrl)}" oninput="relUI.coverUrl=this.value" placeholder="https://..." /></div>
      </div>
      <div style="margin-bottom:16px;">
        <label>Import Cover / Title From Spotify Link (Optional)</label>
        <div style="display:flex; gap:8px;">
          <input value="${esc(relUI.spLink)}" oninput="relUI.spLink=this.value" placeholder="https://open.spotify.com/album/... or /track/..." />
          <button type="button" class="btn btn-ghost btn-sm" onclick="importSpotifyToReleaseModal()">Import</button>
        </div>
      </div>
    ` : ''}

    <div style="display:flex; gap:10px; justify-content:flex-end;">
      <button type="button" class="btn btn-ghost" onclick="closeModal()">Cancel</button>
      <button type="button" class="btn" onclick="executeRelease()">Launch ${esc(RELEASE_FORMATS.find(f => f.id === fmt).name)} →</button>
    </div>
  `);
}

executeRelease = function() {
  const fmt = relUI.format;
  const imprintRaw = relUI.imprint || getDefaultImprintValue();
  const ownsMasters = fmt === 'vault' ? true : !imprintRaw.startsWith('contract:');
  const releasedUnder = fmt === 'vault'
    ? (state.industry.ownedLabel ? state.industry.ownedLabel.name : 'Independent')
    : (imprintRaw === 'indie' ? 'Independent' : imprintRaw.split(':').slice(1).join(':'));
  const eraName = relUI.era.trim() || state.meta.eraName;
  const coverUrl = relUI.coverUrl.trim();
  const stars = FEATURE_ARTISTS.filter(f => f.id !== 'none');

  if (fmt === 'single' && relUI.singleSub === 'album_cut') {
    if (relUI.selectedIds.length !== 1) return showToast('Select 1 released album track to promote.');
    const trk = state.catalog.tracks.find(t => t.id === relUI.selectedIds[0]);
    if (!trk) return;
    trk.isFocusSingle = true;
    trk.promotedAsSingle = true;
    trk.type = 'Single';
    trk.satMult = 1;
    trk.visBoost += 38;
    trk.firstWeekStreamBoost = Math.max(trk.firstWeekStreamBoost || 0, 0.35);
    trk.firstWeekSalesBoost = Math.max(trk.firstWeekSalesBoost || 0, 0.25);
    if (coverUrl) trk.coverUrl = coverUrl;
    if (state.industry.labelContract && trk.releasedUnder === state.industry.labelContract.name) state.industry.labelContract.singlesDone += 1;
    state.artist.hype = clamp(state.artist.hype + 10, 0, 100);
    addCareerLog(`New Single: ${trk.title}`, `Promoted "${trk.title}" from ${esc(trk.albumTitle || 'Album')} as an official single!`);
    pushFeed('@PopBase', 'Pop Base', `🚨 NEW SINGLE: ${state.artist.name} selects "${trk.title}" as the next official single from ${trk.albumTitle || 'their album'}!`, Math.round(state.artist.fans * 0.14) + 240);
    closeModal(); saveCurrentSlot(); renderAll();
    return showToast(`🎵 "${trk.title}" promoted as an official Single!`);
  }

  if (['single', 'ep', 'album', 'mixtape', 'collab', 'soundtrack'].includes(fmt)) {
    const picked = state.catalog.unreleased.filter(u => relUI.selectedIds.includes(u.id));
    if (fmt === 'single' && picked.length !== 1) return showToast('Select 1 track from Vault.');
    if (fmt === 'ep' && (picked.length < 2 || picked.length > 6)) return showToast('EP requires 2 to 6 tracks.');
    if (fmt === 'album' && picked.length < 7) return showToast('Studio Album requires 7+ tracks (use EP for 2–6).');
    if (fmt === 'mixtape' && picked.length < 4) return showToast('Mixtape requires 4+ tracks.');
    if ((fmt === 'collab' || fmt === 'soundtrack') && picked.length < 2) return showToast('Requires 2+ tracks.');
    if (fmt !== 'single' && !relUI.title.trim()) return showToast('Enter a project title.');

    let collabStar = null;
    if (fmt === 'collab') {
      collabStar = stars.find(s => s.id === relUI.collabId);
      const fee = collabStar.fee * 2;
      if (state.artist.cash < fee) return showToast(`Need ${fmtMoney(fee)} for ${collabStar.name} collab.`);
      state.artist.cash -= fee;
    }

    if (relUI.mode === 'presave') {
      const minD = new Date(state.meta.date); minD.setDate(minD.getDate() + 1);
      const minStr = `${minD.getFullYear()}-${String(minD.getMonth()+1).padStart(2,'0')}-${String(minD.getDate()).padStart(2,'0')}`;
      if (!relUI.relDate || relUI.relDate < minStr) return showToast('Choose a future release date.');
      state.catalog.unreleased = state.catalog.unreleased.filter(u => !relUI.selectedIds.includes(u.id));
      state.catalog.preSaves.push({
        id: uid('ps_'), format: fmt === 'single' ? 'Single' : 'Album',
        title: fmt === 'single' ? picked[0].title : relUI.title.trim(),
        eraName, coverUrl: coverUrl || picked[0].coverUrl || '', tracks: picked, ownsMasters, releasedUnder,
        releaseDate: new Date(`${relUI.relDate}T12:00:00`).toISOString(),
        count: Math.round(state.artist.fans * 0.08 + 500), launchBoost: 0, promos: {}, editorialPitched: false
      });
      closeModal(); saveCurrentSlot(); renderAll();
      return showToast(`Pre-Save scheduled for ${fmtDateStr(relUI.relDate)}!`);
    }

    state.catalog.unreleased = state.catalog.unreleased.filter(u => !relUI.selectedIds.includes(u.id));
    state.meta.eraName = eraName;
    const projTitle = fmt === 'single' ? picked[0].title : (collabStar ? `${relUI.title.trim()} (with ${collabStar.name})` : relUI.title.trim());

    if (collabStar) {
      picked.forEach(t => { t.featuredArtist = collabStar.name; t.featureSplit = collabStar.split; t.featureBoost = collabStar.boost; t.featureRegion = collabStar.region; });
      state.artist.fans += Math.round(collabStar.boost * 1800);
      state.artist.monthlyListeners += collabStar.boost * 12000;
      state.artist.hype = clamp(state.artist.hype + 18, 0, 100);
    }

    publishProject({
      format: fmt === 'single' ? 'Single' : 'Album',
      title: projTitle, eraName, coverUrl: coverUrl || picked[0].coverUrl || '',
      tracks: picked, ownsMasters, releasedUnder
    });

    const latestAlb = state.catalog.albums[0];
    if (latestAlb && fmt !== 'single') {
      latestAlb.format = RELEASE_FORMATS.find(f => f.id === fmt).name;
      if (fmt === 'mixtape') {
        state.artist.hype = clamp(state.artist.hype + 16, 0, 100);
        state.artist.fans += Math.round(state.artist.fans * 0.03 + 2500);
        state.catalog.tracks.filter(t => t.albumId === latestAlb.id).forEach(t => { t.satMult = 1; });
      } else if (fmt === 'soundtrack') {
        latestAlb.oscarEmmyEligible = true;
        const syncFee = 75000 + state.artist.popularity * 2500;
        state.artist.cash += syncFee;
        addCareerLog(`Film Sync Deal: ${projTitle}`, `Earned ${fmtMoney(syncFee)} studio licensing fee & unlocked Oscar/Emmy eligibility!`);
      }
    }
    closeModal(); saveCurrentSlot(); renderAll();
    return;
  }

  if (fmt === 'deluxe' || fmt === 'anniversary') {
    const alb = state.catalog.albums.find(a => a.id === relUI.targetAlbumId);
    if (!alb) return showToast('Select an album.');
    const picked = state.catalog.unreleased.filter(u => relUI.selectedIds.includes(u.id));
    if (fmt === 'deluxe' && (picked.length < 2 || picked.length > 6)) return showToast('Pick 2 to 6 vault tracks for Deluxe.');
    if (fmt === 'anniversary' && picked.length > 4) return showToast('Pick up to 4 vault tracks.');

    state.catalog.unreleased = state.catalog.unreleased.filter(u => !relUI.selectedIds.includes(u.id));
    if (fmt === 'deluxe') { alb.deluxeAdded = true; alb.title = `${alb.title} (Deluxe)`; }
    else { alb.anniversaryAdded = true; alb.title = `${alb.title} (Anniversary Edition)`; }
    alb.trackCount += picked.length;

    const boostAmt = fmt === 'anniversary' ? 28 : 16;
    state.catalog.tracks.filter(t => t.albumId === alb.id).forEach(t => {
      t.visBoost += boostAmt;
      t.firstWeekStreamBoost = Math.max(t.firstWeekStreamBoost || 0, fmt === 'anniversary' ? 0.4 : 0.2);
    });

    if (picked.length) {
      const bonus = picked.map((t, idx) => ({
        id: t.id, title: t.title, type: 'Album Track', albumId: alb.id, albumTitle: alb.title,
        eraName: alb.eraName, coverUrl: alb.coverUrl, coverColor: alb.coverColor,
        quality: t.quality, genre: t.genre, duration: t.duration || 195,
        releaseDate: state.meta.date, releaseWeek: state.meta.week,
        ownsMasters: alb.ownsMasters, releasedUnder: alb.releasedUnder, contractSplit: alb.contractSplit, mastersSold: alb.mastersSold,
        featuredArtist: t.featuredArtist || null, featureSplit: t.featureSplit || 0,
        isFocusSingle: idx === 0, calloutScore: clamp(Math.round(t.quality * 0.85 + 8), 25, 98),
        radioBurnout: 0, saves: 0, shazams: 0, playlistReach: 0,
        todayStreams: 0, weekStreams: 0, lastClosedWeekStreams: 0, totalStreams: 0, ytdStreams: 0, debutStreams: 0,
        weekSales: 0, totalSales: 0, totalRev: 0, certs: [],
        platforms: { spotify: 0, youtube: 0, apple: 0, asia: 0, tidal: 0, deezer: 0, soundcloud: 0 },
        distributionWeeks: 0, woc: 0, peakHot100: null, lastWeekHot100: null, prevWeekHot100: null,
        peakG200: null, lastWeekG200: null, recurrent: false, currentHot100: null,
        visBoost: idx === 0 ? 32 : 16, firstWeekStreamBoost: 0.28, firstWeekSalesBoost: 0.22,
        mvBoost: 0, hasMV: false, liked: false, satMult: 0.95
      }));
      state.catalog.tracks.unshift(...bonus);
    }
    state.artist.hype = clamp(state.artist.hype + 14, 0, 100);
    addCareerLog(`${fmt === 'deluxe' ? 'Deluxe' : 'Anniversary'} Reissue: ${alb.title}`, `Boosted catalog & added ${picked.length} vault track(s).`);
    closeModal(); saveCurrentSlot(); renderAll();
    return showToast(`✨ Released ${alb.title}!`);
  }

  if (fmt === 'vault') {
    const orig = state.catalog.albums.find(a => a.id === relUI.targetAlbumId);
    const picked = state.catalog.unreleased.filter(u => relUI.selectedIds.includes(u.id));
    if (!orig || picked.length < 1 || picked.length > 5) return showToast('Select an album and 1–5 vault tracks.');
    state.catalog.unreleased = state.catalog.unreleased.filter(u => !relUI.selectedIds.includes(u.id));
    const origTracks = state.catalog.tracks.filter(t => t.albumId === orig.id).slice(0, 10).map(t => ({
      id: uid('tv_'), title: `${t.title} (${state.artist.name}'s Version)`, genre: t.genre, theme: t.theme,
      duration: t.duration, quality: clamp(t.quality + 4, 40, 100), producer: 'Re-Recorded',
      coverUrl: coverUrl || orig.coverUrl, coverColor: orig.coverColor
    }));
    const vaultTracks = picked.map(u => ({ ...u, title: `${u.title} (From The Vault)` }));
    publishProject({
      format: 'Album', title: `${orig.title} (${state.artist.name}'s Version)`, eraName: orig.eraName,
      coverUrl: coverUrl || orig.coverUrl || '', tracks: [...vaultTracks, ...origTracks],
      ownsMasters: true, releasedUnder, preSaveBonus: 30, preSaveLaunchBoost: 0.35
    });
    if (state.catalog.albums[0]) state.catalog.albums[0].format = 'From The Vault';
    state.artist.prestige = clamp(state.artist.prestige + 5, 0, 100);
    closeModal(); saveCurrentSlot(); renderAll();
    return showToast(`📚 Dropped ${orig.title} (${state.artist.name}'s Version) — 100% Masters Owned!`);
  }

  if (fmt === 'live') {
    const tour = state.industry.pastTours.find(t => t.id === relUI.tourId);
    const picked = state.catalog.tracks.filter(t => relUI.selectedIds.includes(t.id));
    if (!tour || picked.length < 5 || picked.length > 15) return showToast('Select a past tour and 5–15 setlist tracks.');
    const liveTitle = relUI.title.trim() || `Live from ${tour.name}`;
    const liveTracks = picked.map(t => ({
      id: uid('lv_'), title: `${t.title} (Live)`, genre: t.genre, theme: 'Live', duration: t.duration,
      quality: clamp(t.quality - 2, 45, 98), coverUrl: coverUrl || t.coverUrl, coverColor: t.coverColor
    }));
    publishProject({ format: 'Album', title: liveTitle, eraName, coverUrl: coverUrl || picked[0].coverUrl || '', tracks: liveTracks, ownsMasters, releasedUnder });
    if (state.catalog.albums[0]) state.catalog.albums[0].format = 'Live Album';
    closeModal(); saveCurrentSlot(); renderAll();
    return showToast(`📡 Dropped ${liveTitle}!`);
  }

  if (fmt === 'remix') {
    const orig = state.catalog.albums.find(a => a.id === relUI.targetAlbumId);
    if (!orig || relUI.remixIds.length === 0) return showToast('Select an album and 1–4 remixers.');
    const feeTotal = relUI.remixIds.reduce((s, rid) => s + Math.round((stars.find(x => x.id === rid)?.fee || 40000) * 0.5), 0);
    if (state.artist.cash < feeTotal) return showToast(`Need ${fmtMoney(feeTotal)} remix feature fees.`);
    state.artist.cash -= feeTotal;
    const baseTracks = state.catalog.tracks.filter(t => t.albumId === orig.id).slice(0, 8);
    const remixTracks = baseTracks.map((t, i) => {
      const star = stars.find(x => x.id === relUI.remixIds[i % relUI.remixIds.length]);
      return {
        id: uid('rx_'), title: `${t.title} (${star.name} Remix)`, genre: t.genre, theme: 'Remix',
        duration: t.duration, quality: clamp(t.quality + 2, 40, 100),
        featuredArtist: star.name, featureSplit: Math.round(star.split * 0.6), featureBoost: star.boost, featureRegion: star.region,
        coverUrl: coverUrl || orig.coverUrl, coverColor: orig.coverColor
      };
    });
    publishProject({ format: 'Album', title: `${orig.title} (The Remixes)`, eraName: orig.eraName, coverUrl: coverUrl || orig.coverUrl || '', tracks: remixTracks, ownsMasters, releasedUnder, preSaveBonus: 18 });
    if (state.catalog.albums[0]) state.catalog.albums[0].format = 'Remix Album';
    closeModal(); saveCurrentSlot(); renderAll();
    return showToast(`🔁 Released ${orig.title} (The Remixes)!`);
  }

  if (fmt === 'compilation') {
    const picked = state.catalog.tracks.filter(t => relUI.selectedIds.includes(t.id));
    if (picked.length < 6 || picked.length > 18) return showToast('Select 6 to 18 released hits.');
    const compTitle = relUI.title.trim() || `${state.artist.name}: Greatest Hits`;
    const albId = uid('alb_');
    const avgQ = Math.round(picked.reduce((s, t) => s + t.quality, 0) / picked.length);
    state.catalog.albums.unshift({
      id: albId, title: compTitle, format: 'Compilation', eraName: 'Greatest Hits',
      coverUrl: coverUrl || picked[0].coverUrl || '', coverColor: picked[0].coverColor,
      releaseDate: state.meta.date, releaseWeek: state.meta.week,
      quality: avgQ, trackCount: picked.length, ownsMasters: true, releasedUnder, contractSplit: 100, mastersSold: false,
      weekStreams: Math.round(picked.reduce((s, t) => s + (t.lastClosedWeekStreams || 50000), 0) * 0.25),
      totalStreams: 0, weekUnits: Math.round(state.artist.fans * 0.002 + 8000), totalUnits: 0, totalRev: 0,
      weekPhysicalSales: 0, totalPhysicalSales: 0, deluxeAdded: false, cohesionScore: 90,
      peakBB200: null, lastWeekBB200: null, prevWeekBB200: null, woc: 0
    });
    picked.forEach(t => { t.visBoost += 14; });
    addCareerLog(`Compilation Released: ${compTitle}`, `Greatest Hits featuring ${picked.length} iconic tracks.`);
    closeModal(); saveCurrentSlot(); renderAll();
    return showToast(`💽 Dropped ${compTitle}!`);
  }
};

// Extend Award Submissions & Home Calendar with Oscar & Emmy for Soundtracks
const _origSubmitForAward = submitForAward;
submitForAward = function(awardId) {
  if (awardId !== 'oscar' && awardId !== 'emmy') return _origSubmitForAward(awardId);
  const ost = state.catalog.albums.find(a => a.format === 'Soundtrack' || a.oscarEmmyEligible);
  if (!ost) return showToast('Release a Soundtrack first to compete at the Oscars & Emmys!');
  const key = awardId + '_' + state.meta.year;
  if (state.industry.submittedAwards[key]) return showToast('Already submitted for ' + state.meta.year + '!');
  state.industry.submittedAwards[key] = true;
  const ostTrack = state.catalog.tracks.find(t => t.albumId === ost.id) || state.catalog.tracks[0];
  const won = ost.quality >= 78 || state.artist.popularity >= 50 || Math.random() > 0.4;
  const showName = awardId === 'oscar' ? 'Academy Award (Oscar)' : 'Emmy Award';
  if (won) {
    state.industry.awardsWon.unshift({ show: showName, work: ostTrack ? ostTrack.title : ost.title, year: state.meta.year });
    state.artist.prestige = clamp(state.artist.prestige + 9, 0, 100);
    addCareerLog(`Won ${showName}!`, `"${ost.title}" took home Hollywood gold!`);
    showToast(`🏆 WINNER! ${showName} for "${ost.title}"!`);
  } else showToast(`Nominated for ${showName}! Tough race—no win this year.`);
  saveCurrentSlot(); renderAll();
};

const _origRenderHome = renderHome;
renderHome = function() {
  let html = _origRenderHome();
  const hasOst = state.catalog.albums.some(a => a.format === 'Soundtrack' || a.oscarEmmyEligible);
  const extraAwards = [['oscar', 'Academy Awards (Oscars)'], ['emmy', 'Emmy Awards']].map(([id, nm]) => {
    const done = !!state.industry.submittedAwards[id + '_' + state.meta.year];
    return `<div class="list-row">
      <div><strong>${nm}</strong><div class="muted" style="font-size:0.74rem;">${done ? 'Cycle Resolved' : hasOst ? 'Eligible (Soundtrack)' : 'Needs Soundtrack OST'}</div></div>
      <button class="btn btn-sm ${done ? 'btn-ghost' : ''}" ${done || !hasOst ? 'disabled' : ''} onclick="submitForAward('${id}')">${done ? 'Done' : hasOst ? 'Submit' : 'Locked'}</button>
    </div>`;
  }).join('');
  return html.replace('Billboard Music Awards</strong><div class="muted" style="font-size:0.74rem;">', 'Billboard Music Awards</strong><div class="muted" style="font-size:0.74rem;">')
    .replace(/(submitForAward\('bbma'\).*?<\/div>)/s, `$1${extraAwards}`);
};
