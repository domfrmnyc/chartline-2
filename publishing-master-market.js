// CHARTLINE — Publishing master-market and re-recording actions.
// Loaded after publishing.js; keeps the feature isolated from the simulation core.

function pubMasterMarketCandidates() {
  const labels = typeof LABELS !== 'undefined' ? LABELS : [];
  const popularity = Number(state.artist.popularity || 0);
  const eligible = labels.filter(label => popularity + 12 >= Number(label.minPop || 0));
  const chosen = eligible.slice(-3);
  if (chosen.length < 3) {
    labels.forEach(label => {
      if (chosen.length < 3 && !chosen.some(item => item.id === label.id)) chosen.push(label);
    });
  }
  return chosen.slice(0, 3);
}

function pubMasterOfferMultiplier(label) {
  const tier = String(label.tier || '');
  const tierPremium = tier.includes('Big 3') ? 0.3 : tier.includes('Mid') ? 0.16 : tier.includes('Major') ? 0.12 : 0.06;
  const starPremium = Math.min(0.35, Number(label.streamBonus || 0) / 240);
  const catalogPremium = Math.min(0.2, Number(state.artist.popularity || 0) / 500);
  return Math.min(2.25, 1.04 + tierPremium + starPremium + catalogPremium);
}

function pubMasterOfferMarkup(kind, item) {
  if (item.mastersSold) {
    return `<small class="muted" style="display:block;margin-top:5px;">Sold to ${esc(item.mastersOwner || item.releasedUnder || 'buyer')} · you retain 15% residuals</small>`;
  }
  if (!item.ownsMasters) {
    return `<small class="muted" style="display:block;margin-top:5px;">Masters controlled by ${esc(item.releasedUnder || 'a label')}</small>`;
  }
  const estimate = typeof getMasterValuation === 'function'
    ? getMasterValuation(item)
    : Math.max(25000, Math.round((item.totalStreams || 50000) * 0.012 + (item.quality || 50) * 1200));
  const offers = pubMasterMarketCandidates().map(label => {
    const multiplier = pubMasterOfferMultiplier(label);
    const amount = Math.round(estimate * multiplier);
    const eagerness = multiplier >= 1.6 ? 'Very eager' : multiplier >= 1.35 ? 'Eager' : 'Interested';
    return `<div class="pb-master-offer"><div><strong>${esc(label.name)}</strong><small>${eagerness} · ${esc(label.tier || 'Label')} · 15% residual stays with you</small></div><div style="text-align:right"><strong class="mono">${fmtMoney(amount)}</strong><button class="btn btn-sm" style="margin-top:5px" onclick="pubAcceptMasterOffer('${kind}','${item.id}','${label.id}',${multiplier.toFixed(3)})">Accept offer</button></div></div>`;
  }).join('');
  return `<details class="pb-master-offers"><summary>See label offers · estimated value ${fmtMoney(estimate)}</summary><div class="pb-master-offer-list">${offers}</div></details>`;
}

function pubAcceptMasterOffer(kind, id, buyerId, multiplier) {
  const list = kind === 'album' ? state.catalog.albums : state.catalog.tracks;
  const item = list.find(entry => entry.id === id);
  const buyer = typeof LABELS !== 'undefined' ? LABELS.find(label => label.id === buyerId) : null;
  if (!item || !item.ownsMasters || item.mastersSold || !buyer) return showToast('That master offer is no longer available.');
  const payout = Math.round(getMasterValuation(item) * Math.max(1, Number(multiplier) || 1));
  state.artist.cash += payout;
  item.ownsMasters = false;
  item.mastersSold = true;
  item.releasedUnder = buyer.name;
  item.mastersOwner = buyer.name;
  item.mastersSalePrice = payout;
  item.mastersSaleDate = state.meta.date;
  if (kind === 'album') {
    state.catalog.tracks.filter(track => track.albumId === item.id).forEach(track => {
      track.ownsMasters = false;
      track.mastersSold = true;
      track.releasedUnder = buyer.name;
      track.mastersOwner = buyer.name;
      track.mastersSalePrice = payout;
      track.mastersSaleDate = state.meta.date;
    });
  }
  addCareerLog(`Sold Masters: ${item.title}`, `Sold master rights to ${buyer.name} for ${fmtMoney(payout)}. You keep 15% master residuals.`);
  saveCurrentSlot();
  renderAll();
  showToast(`💼 ${buyer.name} bought the masters for ${fmtMoney(payout)}. You keep 15% residuals.`);
}

function pubRerecordAlbum(albumId) {
  const original = state.catalog.albums.find(album => album.id === albumId);
  if (!original || !original.mastersSold) return showToast('Sell this album’s masters before making a new version.');
  if (state.catalog.albums.some(album => album.rerecordOf === original.id)) return showToast('A new version of this album already exists.');
  const sourceTracks = state.catalog.tracks.filter(track => track.albumId === original.id);
  if (!sourceTracks.length) return showToast('This album has no linked songs to re-record.');
  const newTracks = sourceTracks.map(track => ({
    id: uid('rerec_'), title: track.title, genre: track.genre || state.artist.genre,
    theme: track.theme || '', duration: track.duration || 195,
    quality: clamp((track.quality || original.quality || 60) + 3, 40, 100),
    producer: 'Re-recorded', coverUrl: original.coverUrl || track.coverUrl || '',
    coverColor: original.coverColor || track.coverColor
  }));
  const title = `${original.title} (Re-recorded Version)`;
  const releasedUnder = state.industry.labelContract?.name || state.industry.ownedLabel?.name || 'Independent';
  publishProject({
    format: 'Album', title, eraName: original.eraName, coverUrl: original.coverUrl || '',
    tracks: newTracks, ownsMasters: true, releasedUnder, preSaveBonus: 12, preSaveLaunchBoost: 0.16
  });
  if (state.catalog.albums[0]) {
    state.catalog.albums[0].rerecordOf = original.id;
    state.catalog.albums[0].rerecordedVersion = true;
  }
  addCareerLog(`Re-recorded Album: ${original.title}`, `Released a new recording with masters owned by ${state.artist.name}.`);
  saveCurrentSlot();
  renderAll();
  showToast(`🎙️ Released ${title} with masters you own.`);
}

function renderPublishingMasterMarket() {
  if (PUB_UI.tab !== 'rights') return renderPublishingApp();
  ensurePubState(state);
  const p = state.industry.publishingIP;
  const admin = PUB_ADMINS.find(entry => entry.id === p.adminId) || PUB_ADMINS[1];
  const pubVal = pubGetTotalValue();
  const tracks = state.catalog.tracks || [];
  const albums = state.catalog.albums || [];
  const singles = tracks.filter(track => !track.albumId).sort((a,b) => String(a.title || '').localeCompare(String(b.title || '')));
  const songsFor = album => tracks.filter(track => track.albumId === album.id).sort((a,b) => String(a.title || '').localeCompare(String(b.title || '')));
  const trackRow = (track, type) => {
    const split = pubGetTrackSplit(track);
    const ownedShare = Math.max(0, (split.artistPct || 0) - (split.soldPct || 0));
    return `<div class="pb-rights-item">
      <div class="pb-rights-main"><div class="pb-rights-art">${type === 'single' ? '♫' : '♪'}</div><div style="min-width:0"><div class="pb-rights-title">${esc(track.title || 'Untitled song')}</div><div class="pb-rights-meta">${type === 'single' ? 'Single' : 'Album song'} · ${fmtCompact(track.totalStreams || 0)} streams</div></div></div>
      <div class="pb-rights-numbers"><strong class="mono" style="color:#67e8f9">${fmtMoney(pubGetTrackValue(track))}</strong><small>${ownedShare}% publishing share</small>${pubMasterOfferMarkup('track', track)}</div>
    </div>`;
  };
  const singlesValue = singles.reduce((sum, track) => sum + pubGetTrackValue(track), 0);
  const albumsValue = tracks.filter(track => track.albumId).reduce((sum, track) => sum + pubGetTrackValue(track), 0);
  const albumGroups = albums.map(album => {
    const songs = songsFor(album);
    const albumValue = typeof getMasterValuation === 'function' ? getMasterValuation(album) : songs.reduce((sum, track) => sum + Math.max(25000, track.totalStreams * 0.012 + track.quality * 1200), 0);
    return `<details class="pb-album-disclosure">
      <summary><div class="pb-album-cover">▤</div><div class="pb-album-disclosure-title"><strong>${esc(album.title || 'Untitled album')}</strong><small>${songs.length} songs · ${esc(album.format || 'Album')}</small></div><span class="badge">${fmtMoney(albumValue)}</span><span class="pb-album-caret">⌄</span></summary>
      <div class="pb-album-disclosure-body">${songs.length ? songs.map(track => trackRow(track, 'album')).join('') : '<div class="pb-rights-item"><span class="muted">No linked songs found for this album.</span></div>'}
        <div style="padding:0 14px 12px">${pubMasterOfferMarkup('album', album)}</div>
        ${album.mastersSold ? `<div class="pb-rerecord-cta"><div><strong>Record a new version with masters you own</strong><small>Re-record all ${songs.length} songs as a new release.</small></div><button class="btn btn-sm" onclick="pubRerecordAlbum('${album.id}')">Create new version</button></div>` : ''}
      </div>
    </details>`;
  }).join('') || '<div class="pb-rights-item"><span class="muted">No albums released yet.</span></div>';
  const masterValue = tracks.filter(track => track.ownsMasters).reduce((sum, track) => sum + (typeof getMasterValuation === 'function' ? getMasterValuation(track) : 25000), 0);
  return `${CLBus.backBar('Music Publishing & IP')}
    <div class="pb-app"><div class="pb-hero"><div class="card-hd" style="margin-bottom:10px">
      <div><div class="badge badge-blue" style="margin-bottom:6px">PHASE 4 · INTELLECTUAL PROPERTY</div><h2>📜 Publishing & Rights Administration</h2>
      <div class="muted" style="font-size:.82rem">Admin: <strong>${esc(admin.name)}</strong> (${Math.round(admin.mult * 100)}% collection) · IP Value: <strong class="mono" style="color:#22d3ee">${fmtCompact(pubVal)}</strong></div></div>
      <div class="pill-tabs">${[['rights','Rights'],['splits','Splits'],['samples','Samples'],['catalogs','Buy Catalogs'],['admin','PRO / Admin'],['statements','Statements']].map(([key,name]) => `<button class="pill-tab ${PUB_UI.tab === key ? 'active' : ''}" onclick="PUB_UI.tab='${key}';renderAll();">${name}</button>`).join('')}</div>
    </div></div>
    <div class="pb-rights-summary">
      <div class="pb-rights-stat"><div class="lbl">Masters value</div><div class="val mono">${fmtMoney(masterValue)}</div></div>
      <div class="pb-rights-stat"><div class="lbl">Publishing value</div><div class="val mono" style="color:#67e8f9">${fmtMoney(pubVal)}</div></div>
      <div class="pb-rights-stat"><div class="lbl">Singles</div><div class="val mono">${singles.length}</div></div>
      <div class="pb-rights-stat"><div class="lbl">Albums · songs</div><div class="val mono">${albums.length} · ${tracks.filter(track => track.albumId).length}</div></div>
    </div>
    <div class="pb-rights-head"><div><h3>Catalog rights</h3><div class="muted" style="font-size:.78rem">Open an album to inspect its songs and label offers. The buyer offer depends on catalog value and label interest.</div></div><span class="badge badge-blue">${tracks.filter(track => track.ownsMasters).length} master recordings owned</span></div>
    <div class="pb-rights-columns">
      <section class="pb-rights-panel"><div class="pb-rights-panel-head"><div><h3>♫ Singles</h3><div class="muted" style="font-size:.72rem;margin-top:3px">Standalone releases · ${singles.length} songs</div></div><span class="badge">${fmtMoney(singlesValue)}</span></div>
        <div class="pb-rights-list">${singles.length ? singles.map(track => trackRow(track, 'single')).join('') : '<div class="pb-rights-item"><span class="muted">No standalone singles released yet.</span></div>'}</div>
      </section>
      <section class="pb-rights-panel"><div class="pb-rights-panel-head"><div><h3>▤ Albums</h3><div class="muted" style="font-size:.72rem;margin-top:3px">Click an album to open its songs · ${albums.length} releases</div></div><span class="badge">${fmtMoney(albumsValue)}</span></div><div class="pb-rights-list">${albumGroups}</div></section>
    </div></div>`;
}

CLBus.registerApp({
  id: 'publishing_ip', name: 'Publishing & IP', cat: 'Career', icon: '📜',
  bg: 'linear-gradient(135deg,#083344,#06b6d4)', fg: '#ffffff', afterId: 'conglomerate'
}, renderPublishingMasterMarket);
