// ============================================================
// 12-FORMAT RELEASE STUDIO + OSCAR/EMMY + AUTO-PITCH MANAGER
// + FULL 100/200 BILLBOARD CHARTS + WIKIPEDIA APP
// + SPOTIFY/APPLE GRABBER, REAL DURATION & BATCH ALBUM IMPORTER
// ============================================================

// 1. WIKIPEDIA CSS
(function injectWikiStyles() {
  if (document.getElementById('chartline-wiki-css')) return;
  const s = document.createElement('style');
  s.id = 'chartline-wiki-css';
  s.textContent = `
    .wiki-shell{background:#fff;color:#202122;border-radius:12px;overflow:hidden;border:1px solid #d4d7df;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,'Plus Jakarta Sans',sans-serif;line-height:1.58}
    .wiki-masthead{padding:16px 24px 10px;display:flex;justify-content:space-between;align-items:center;gap:16px;flex-wrap:wrap;border-bottom:1px solid #f1f3f5}
    .wiki-brand{display:flex;align-items:center;gap:12px}
    .wiki-globe{width:42px;height:42px;border-radius:99px;border:1px solid #c8ccd1;background:#f8f9fa;display:flex;align-items:center;justify-content:center;font-size:1.3rem;flex-shrink:0}
    .wiki-wordmark{font-family:Georgia,'Linux Libertine','Times New Roman',serif;font-size:1.45rem;font-weight:700;letter-spacing:.04em;color:#000;line-height:1.05}
    .wiki-tagline{font-size:.76rem;color:#54595d;margin-top:2px}
    .wiki-search-wrap{position:relative;width:min(310px,100%)}
    .wiki-search-wrap input{width:100%;background:#fff;color:#202122;border:1px solid #a2a9b1;border-radius:6px;padding:8px 12px 8px 34px;font-size:.86rem}
    .wiki-search-wrap input:focus{border-color:#3366cc}
    .wiki-search-icon{position:absolute;left:11px;top:50%;transform:translateY(-50%);color:#54595d;font-size:.85rem;pointer-events:none}
    .wiki-pills-bar{display:flex;gap:8px;overflow-x:auto;padding:10px 24px;border-bottom:1px solid #eaecf0}
    .wiki-pill{white-space:nowrap;background:#f8f9fa;color:#202122;border:1px solid #c8ccd1;border-radius:6px;padding:6px 12px;font-size:.8rem;font-weight:600;cursor:pointer;flex-shrink:0}
    .wiki-pill:hover{background:#eaecf0}
    .wiki-pill.active{background:#eaf3ff;color:#1d4ed8;border-color:#3366cc;font-weight:700}
    .wiki-navtabs{display:flex;justify-content:space-between;align-items:center;padding:0 24px;border-bottom:1px solid #a2a9b1;flex-wrap:wrap;gap:8px}
    .wiki-navgroup{display:flex;gap:4px}
    .wiki-tab{background:transparent;border:none;border-bottom:2px solid transparent;color:#3366cc;font-size:.84rem;font-weight:500;padding:10px 10px 8px;cursor:pointer;margin-bottom:-1px}
    .wiki-tab:hover{border-bottom-color:#a2a9b1}
    .wiki-tab.active{color:#000;font-weight:700;border-bottom-color:#3366cc}
    .wiki-page{padding:22px 26px 32px;color:#202122}
    .wiki-title{font-family:Georgia,'Linux Libertine','Times New Roman',serif;font-size:2.1rem;font-weight:400;color:#000;border-bottom:1px solid #a2a9b1;padding-bottom:6px;margin-bottom:4px}
    .wiki-subline{font-size:.78rem;color:#54595d;margin-bottom:16px}
    .wiki-grid{display:grid;grid-template-columns:minmax(0,1fr) 290px;gap:26px;align-items:start}
    @media(max-width:900px){.wiki-grid{grid-template-columns:1fr}.wiki-infobox{order:-1;max-width:340px}}
    .wiki-link{color:#3366cc;cursor:pointer}
    .wiki-link:hover{text-decoration:underline}
    .wiki-toc{display:inline-block;min-width:220px;max-width:320px;background:#f8f9fa;border:1px solid #a2a9b1;padding:12px 16px;margin:14px 0 20px;font-size:.86rem}
    .wiki-toc-title{font-weight:700;color:#202122;margin-bottom:6px}
    .wiki-toc a{display:block;color:#3366cc;text-decoration:none;padding:2px 0;font-size:.84rem}
    .wiki-toc a:hover{text-decoration:underline}
    .wiki-h2{font-family:Georgia,'Linux Libertine','Times New Roman',serif;font-size:1.42rem;font-weight:400;color:#000;border-bottom:1px solid #a2a9b1;padding-bottom:4px;margin:22px 0 10px}
    .wiki-list{margin:6px 0 12px 20px;display:flex;flex-direction:column;gap:5px;font-size:.9rem}
    .wiki-infobox{background:#f8f9fa;border:1px solid #a2a9b1;padding:6px;font-size:.81rem;color:#202122}
    .wiki-ib-head{background:#dadaf5;color:#000;font-weight:700;font-size:.98rem;text-align:center;padding:6px 8px;margin-bottom:8px}
    .wiki-ib-photo{display:flex;flex-direction:column;align-items:center;gap:6px;padding:4px 10px 10px}
    .wiki-ib-img{width:150px;height:150px;border-radius:10px;overflow:hidden;border:1px solid #c8ccd1;background:linear-gradient(135deg,#2b2d42,#4a4e69);color:#fff;display:flex;align-items:center;justify-content:center;font-family:Georgia,serif;font-size:3rem;font-weight:700}
    .wiki-ib-img img{width:100%;height:100%;object-fit:cover}
    .wiki-ib-cap{font-size:.73rem;color:#54595d;text-align:center}
    .wiki-ib-sec{background:#eaecf0;color:#202122;font-weight:700;font-size:.68rem;text-transform:uppercase;letter-spacing:.06em;text-align:center;padding:4px 6px;margin:4px 0 6px}
    .wiki-ib-table{width:100%;border-collapse:collapse;font-size:.8rem}
    .wiki-ib-table th{position:static;background:transparent;color:#202122;text-transform:none;letter-spacing:0;font-size:.8rem;font-weight:700;padding:5px 6px;border-bottom:1px solid #eaecf0;vertical-align:top;width:38%}
    .wiki-ib-table td{padding:5px 6px;border-bottom:1px solid #eaecf0;color:#202122;vertical-align:top}
    .wiki-table-wrap{overflow-x:auto;margin-top:8px}
    .wiki-table{width:100%;border-collapse:collapse;font-size:.84rem;border:1px solid #a2a9b1;background:#fff}
    .wiki-table th{position:static;background:#eaecf0;color:#202122;border:1px solid #a2a9b1;text-transform:none;letter-spacing:0;font-size:.8rem;font-weight:700;padding:7px 9px}
    .wiki-table td{border:1px solid #a2a9b1;padding:7px 9px;color:#202122;vertical-align:top}
    .wiki-table tr:nth-child(even) td{background:#fbfcfd}
    .wiki-edit-box input,.wiki-edit-box textarea{background:#fff;color:#202122;border:1px solid #a2a9b1;border-radius:4px}
    .wiki-edit-box label{color:#202122}
  `;
  document.head.appendChild(s);
})();

// 2. ADD WIKIPEDIA TO APPS_LIST
if (typeof APPS_LIST !== 'undefined' && !APPS_LIST.some(a => a.id === 'wikipedia')) {
  const fIdx = APPS_LIST.findIndex(a => a.id === 'forbes');
  const wikiApp = { id: 'wikipedia', name: 'Wikipedia', cat: 'Career', icon: '🌐', bg: '#f8f9fa', fg: '#111827' };
  if (fIdx >= 0) APPS_LIST.splice(fIdx + 1, 0, wikiApp);
  else APPS_LIST.push(wikiApp);
}

// 3. FULL 100 / 200 / 200 / 100 BILLBOARD CHART POPULATION
const NPC_EXTRA_ARTISTS = [
  'Ariana Grande','Tate McRae','Bruno Mars','Gracie Abrams','Charli XCX','Justin Bieber',
  'Lana Del Rey','Doja Cat','Future','Metro Boomin','Playboi Carti','21 Savage',
  'J. Cole','Tyler, The Creator','Frank Ocean','Daniel Caesar','Summer Walker','Brent Faiyaz',
  'Kehlani','H.E.R.','Khalid','Rihanna','Selena Gomez','Katy Perry',
  'Nicki Minaj','Megan Thee Stallion','Ice Spice','Latto','GloRilla','Doechii',
  'Karol G','Peso Pluma','Feid','Rauw Alejandro','J Balvin','Shakira',
  'Rosalía','Jung Kook','Jimin','V','BLACKPINK','NewJeans',
  'Stray Kids','TWICE','aespa','LE SSERAFIM','SEVENTEEN','Zach Bryan',
  'Luke Combs','Chris Stapleton','Noah Kahan','Kacey Musgraves','Jelly Roll','Lainey Wilson',
  'Coldplay','Imagine Dragons','Arctic Monkeys','The 1975','Tame Impala','Glass Animals',
  'Halsey','Shawn Mendes','Camila Cabello','Zayn','Troye Sivan','Raye',
  'Central Cee','Dave','Burna Boy','Rema','Ayra Starr','Wizkid',
  'Fred again..','Calvin Harris','David Guetta','Disclosure','Kaytranada','Peggy Gou',
  'Clairo','beabadoobee','Mitski','Phoebe Bridgers','Boygenius','Dominic Fike',
  'Steve Lacy','PinkPantheress','Kali Uchis','Conan Gray','Omar Apollo','Reneé Rapp',
  'Somi','NIKI','Joji','Keshi','Laufey','Djo',
  'Sombr','Alex Warren','Myles Smith','Shaboozey','Tems','Victoria Monét'
];
const NPC_GEN_A = ['Velvet','Neon','Midnight','Golden','Silver','Electric','Crimson','Crystal','Paper','Wild','Broken','Lucid','Static','Magnetic','Silent','Ocean','Starlight','Sunset','After','Glass','Amber','Shadow','Sugar','Hollow','Cosmic','Runaway','Chrome','Scarlet','Honey','Plastic','Satin','Endless'];
const NPC_GEN_B = ['Horizon','Heartbeat','Hours','Crown','Echoes','Fever','Mirage','Drive','Skyline','Roses','Ghosts','Rhythm','Confessions','Paradise','Lights','Letters','Dreams','Dancer','Promises','Boulevard','Waves','Memories','Room','Anthem','Motion','Lullaby','Summer','Reverie','Drama','Vibe','Tonight','Static'];
const NPC_GEN_SUF = ['',' (Vol. II)',' Sessions',' Nights',' Diaries',' Forever',' Deluxe',' Stories'];

function makeProceduralNpcTrack(idx, artistName, pts) {
  const title = `${NPC_GEN_A[(idx * 7) % NPC_GEN_A.length]} ${NPC_GEN_B[(idx * 11 + Math.floor(idx / 5)) % NPC_GEN_B.length]}`;
  const streams = Math.round(pts * 1400 * rand(0.92, 1.08));
  return {
    id: 'npc_g_' + idx + '_' + Math.random().toString(16).slice(2, 5),
    title, artist: artistName, pts: Math.round(pts), trend: rand(0.94, 1.05),
    lastWeek: null, peak: 100, gLastWeek: null, gPeak: 200, woc: Math.floor(rand(1, 22)),
    streams, ytdStreams: streams * Math.floor(rand(1, 6)),
    sales: Math.round(pts * 0.22), radio: Math.round(pts * 0.18), mv: Math.round(pts * 0.12),
    isHoliday: false, coverColor: COVER_COLORS[idx % COVER_COLORS.length]
  };
}

function makeProceduralNpcAlbum(idx, artistName, units) {
  const base = `${NPC_GEN_A[(idx * 5 + 3) % NPC_GEN_A.length]} ${NPC_GEN_B[(idx * 13 + 2) % NPC_GEN_B.length]}`;
  const suf = idx % 4 === 0 ? NPC_GEN_SUF[idx % NPC_GEN_SUF.length] : '';
  return {
    id: 'npca_g_' + idx + '_' + Math.random().toString(16).slice(2, 5),
    title: base + suf, artist: artistName, units: Math.round(units),
    lastWeek: null, peak: 200, woc: Math.floor(rand(1, 28)),
    coverColor: COVER_COLORS[(idx + 2) % COVER_COLORS.length]
  };
}

ensureFullNpcCharts = function(s) {
  s.industry.npcTracks ||= [];
  s.industry.npcAlbums ||= [];
  if (s.industry.npcRosterVersion !== 3) {
    const keepT = s.industry.npcTracks.filter(t => t.rosterArtistId);
    const keepA = s.industry.npcAlbums.filter(a => a.rosterArtistId);
    const seededT = NPC_SEED_TRACKS.map((t, i) => {
      const streams = t[2] * 1400;
      return {
        id: 'npc_' + i, title: t[0], artist: t[1], pts: t[2], trend: rand(0.95, 1.03),
        lastWeek: i + 1, peak: i + 1, gLastWeek: i + 1, gPeak: i + 1,
        woc: Math.floor(rand(2, 16)), streams, ytdStreams: streams,
        sales: Math.round(t[2] * 0.2), radio: Math.round(t[2] * 0.18), mv: Math.round(t[2] * 0.12),
        isHoliday: t[0].includes('Christmas'), coverColor: COVER_COLORS[i % COVER_COLORS.length]
      };
    });
    const seededA = NPC_SEED_ALBUMS.map((a, i) => ({
      id: 'npca_' + i, title: a[0], artist: a[1], units: a[2],
      lastWeek: i + 1, peak: i + 1, woc: Math.floor(rand(2, 12)),
      coverColor: COVER_COLORS[i % COVER_COLORS.length]
    }));
    s.industry.npcTracks = [...keepT, ...seededT];
    s.industry.npcAlbums = [...keepA, ...seededA];
    s.industry.npcRosterVersion = 3;
    s.industry.hot100 = []; s.industry.bb200 = []; s.industry.global200 = []; s.industry.artist100 = [];
  }

  const seenArtists = new Set(s.industry.npcTracks.map(t => t.artist));
  let genT = s.industry.npcTracks.length;
  NPC_EXTRA_ARTISTS.forEach((artist, i) => {
    if (!seenArtists.has(artist)) {
      const pts = Math.max(48, Math.round(1450 * Math.pow(0.972, i) * rand(0.85, 1.15)));
      s.industry.npcTracks.push(makeProceduralNpcTrack(genT++, artist, pts));
      seenArtists.add(artist);
    }
  });
  while (s.industry.npcTracks.length < 225) {
    const k = s.industry.npcTracks.length;
    const pts = Math.max(35, Math.round(620 * Math.pow(0.985, k - 35) * rand(0.82, 1.18)));
    s.industry.npcTracks.push(makeProceduralNpcTrack(genT++, NPC_EXTRA_ARTISTS[k % NPC_EXTRA_ARTISTS.length], pts));
  }
  let genA = s.industry.npcAlbums.length;
  while (s.industry.npcAlbums.length < 215) {
    const k = s.industry.npcAlbums.length;
    const units = Math.max(1550, Math.round(24000 * Math.pow(0.9855, k - 20) * rand(0.86, 1.14)));
    s.industry.npcAlbums.push(makeProceduralNpcAlbum(genA++, NPC_EXTRA_ARTISTS[k % NPC_EXTRA_ARTISTS.length], units));
  }
};

spawnDynamicNpcReleases = function(d) {
  const month = d.getMonth();
  state.industry.npcTracks.forEach(n => {
    if (n.isHoliday) {
      if (month === 11) n.pts = Math.max(2400, Math.round(n.pts * 1.65));
      else if (month === 0 && n.pts > 100) n.pts = Math.round(n.pts * 0.25);
    }
  });
  if (state.meta.week % 2 === 0) {
    const title = NPC_SPAWN_TRACK_TITLES[Math.floor(Math.random() * NPC_SPAWN_TRACK_TITLES.length)] + (Math.random() > 0.7 ? ' (Remix)' : '');
    const artist = NPC_SPAWN_ARTISTS[Math.floor(Math.random() * NPC_SPAWN_ARTISTS.length)];
    const debutPts = Math.round(rand(850, 3900));
    state.industry.npcTracks.push({
      id: uid('npc_'), title, artist, pts: debutPts, trend: rand(0.92, 1.04),
      lastWeek: null, peak: 100, gLastWeek: null, gPeak: 200, woc: 1,
      streams: debutPts * 1350, ytdStreams: debutPts * 1350,
      sales: Math.round(debutPts * 0.22), radio: Math.round(debutPts * 0.16), mv: Math.round(debutPts * 0.15),
      coverColor: COVER_COLORS[Math.floor(Math.random() * COVER_COLORS.length)]
    });
    const nonRoster = state.industry.npcTracks.filter(n => !n.rosterArtistId && !n.isHoliday);
    if (nonRoster.length > 235) {
      const dropId = nonRoster.sort((a, b) => a.pts - b.pts)[0].id;
      state.industry.npcTracks = state.industry.npcTracks.filter(n => n.id !== dropId);
    }
  }
  if (state.meta.week % 3 === 0) {
    const idx = state.industry.npcAlbums.length + state.meta.week;
    state.industry.npcAlbums.push(makeProceduralNpcAlbum(idx, NPC_EXTRA_ARTISTS[idx % NPC_EXTRA_ARTISTS.length], Math.round(rand(4500, 95000))));
    const nonRosterAlbs = state.industry.npcAlbums.filter(a => !a.rosterArtistId);
    if (nonRosterAlbs.length > 225) {
      const dropAlbId = nonRosterAlbs.sort((a, b) => a.units - b.units)[0].id;
      state.industry.npcAlbums = state.industry.npcAlbums.filter(a => a.id !== dropAlbId);
    }
  }
};

// 4. MIGRATION & FULL-CHART REBUILD ON LOAD
const _origMigrateState = migrateState;
migrateState = function(s) {
  s = _origMigrateState(s);
  s.meta.startYear ||= new Date(s.meta.date).getFullYear();
  s.meta.wikiAge ??= 24;
  s.meta.wikiOccupations ??= 'Singer, songwriter';
  s.meta.wikiBio ??= '';
  s.industry.management.autoPitchEnabled ??= true;
  s.industry.management.autoPitchedLog ||= [];
  ensureFullNpcCharts(s);
  return s;
};

const _origLoadSlot = loadSlot;
loadSlot = function(idx) {
  _origLoadSlot(idx);
  if (state && (state.industry.hot100.length < 100 || state.industry.bb200.length < 200 || state.industry.global200.length < 200 || state.industry.artist100.length < 100)) {
    ensureFullNpcCharts(state);
    computeAllCharts(true);
    saveCurrentSlot();
    renderAll();
  }
};

// 5. AUTOMATIC MANAGER RADIO PITCHING
function toggleManagerAutoPitch() {
  state.industry.management.autoPitchEnabled = state.industry.management.autoPitchEnabled === false;
  saveCurrentSlot(); renderAll();
  showToast(`Manager auto-pitching ${state.industry.management.autoPitchEnabled ? 'enabled' : 'paused'}.`);
}

startRadioCampaign = function(trackId, tierId, parentAlbumId = null, formatId = null, managerPitch = false, isAuto = false) {
  const tier = RADIO_TIERS.find(t => t.id === tierId);
  if (!tier) return false;
  const track = state.catalog.tracks.find(t => t.id === trackId);
  if (!track || (parentAlbumId && track.albumId !== parentAlbumId)) return false;
  const format = RADIO_FORMATS.find(f => f.id === formatId);
  if (!format) { if (!isAuto) showToast('Choose a radio format.'); return false; }
  const management = state.industry.management;
  const manager = MANAGER_TIERS.find(t => t.id === management.managerId);
  const usesManagerPitch = managerPitch || !!manager;

  if (usesManagerPitch) {
    if (!manager) { if (!isAuto) showToast('Hire a manager to pitch songs to radio.'); return false; }
    if (management.radioPitches >= manager.radioPitches) { if (!isAuto) showToast('You have used this month’s radio pitches.'); return false; }
    if (management.pitchedTrackIds.includes(trackId)) { if (!isAuto) showToast('You already pitched this song this month.'); return false; }
  }
  if ((state.industry.radioCampaigns || []).some(c => c.remainingWeeks > 0 && (c.targetId === trackId || (parentAlbumId && c.parentAlbumId === parentAlbumId)))) {
    if (!isAuto) showToast('This track or album already has an active radio campaign.');
    return false;
  }
  if (state.artist.cash < tier.cost) { if (!isAuto) showToast(`Need ${fmtMoney(tier.cost)}.`); return false; }

  state.artist.cash -= tier.cost;
  track.isFocusSingle = true;
  state.industry.radioCampaigns ||= [];
  state.industry.radioCampaigns.push({
    id: uid('radio_'), targetType: 'track', targetId: trackId, parentAlbumId, title: track.title,
    tierId: tier.id, tierName: tier.name, formatId: format.id, formatName: format.name,
    formatFit: getRadioFormatFit(track.genre || state.artist.genre, format.id),
    labelMultiplier: getRadioLabelMultiplier(), maxAudience: tier.maxAudience,
    audience: 0, spins: 0, phase: 'Scheduled', weeksActive: 0,
    cost: tier.cost, remainingWeeks: tier.weeks + 3, totalWeeks: tier.weeks, radioModelVersion: 2
  });
  if (usesManagerPitch) {
    management.radioPitches += 1;
    management.pitchedTrackIds.push(trackId);
  }
  state.artist.hype = clamp(state.artist.hype + Math.round(tier.maxAudience / 180000), 0, 100);
  if (!isAuto) {
    addCareerLog(`Radio: ${track.title}`, `${tier.name} on ${format.name} radio started for ${tier.weeks} weeks.`);
    saveCurrentSlot(); renderAll();
    showToast(`${tier.name} on ${format.name} radio started for "${track.title}".`);
  }
  return true;
};

function runManagerAutoPitch(silent = true) {
  const m = state.industry.management;
  const manager = MANAGER_TIERS.find(t => t.id === m.managerId);
  if (!manager || m.autoPitchEnabled === false) return 0;
  let remaining = manager.radioPitches - m.radioPitches;
  if (remaining <= 0) { if (!silent) showToast('All monthly manager radio pitches already used.'); return 0; }

  const tiersByMgr = { elite:['top40','national','regional'], major:['top40','national','regional'], rising:['national','regional'], starter:['regional'] };
  const tierOrder = tiersByMgr[manager.id] || ['regional'];
  const active = (state.industry.radioCampaigns || []).filter(c => c.remainingWeeks > 0);
  const hasT = id => active.some(c => c.targetType === 'track' && c.targetId === id);
  const hasA = id => active.some(c => c.parentAlbumId === id);

  const cands = [];
  state.catalog.tracks
    .filter(t => (t.type === 'Single' || t.isFocusSingle) && !m.pitchedTrackIds.includes(t.id) && !hasT(t.id))
    .sort((a, b) => (b.releaseWeek - a.releaseWeek) || (b.quality - a.quality))
    .forEach(t => cands.push({ track: t, parentAlbumId: t.albumId && !hasA(t.albumId) ? t.albumId : null }));

  state.catalog.albums.filter(a => !hasA(a.id)).sort((a, b) => b.releaseWeek - a.releaseWeek).forEach(alb => {
    const best = state.catalog.tracks
      .filter(t => t.albumId === alb.id && !m.pitchedTrackIds.includes(t.id) && !hasT(t.id))
      .sort((a, b) => (b.isFocusSingle ? 1 : 0) - (a.isFocusSingle ? 1 : 0) || b.quality - a.quality)[0];
    if (best && !cands.some(c => c.track.id === best.id)) cands.push({ track: best, parentAlbumId: alb.id });
  });

  if (!cands.length) { if (!silent) showToast('No eligible unpitched songs or albums right now.'); return 0; }

  let pitched = 0;
  m.autoPitchedLog ||= [];
  for (const { track, parentAlbumId } of cands) {
    if (remaining <= 0) break;
    if (parentAlbumId && (state.industry.radioCampaigns || []).some(c => c.remainingWeeks > 0 && c.parentAlbumId === parentAlbumId)) continue;
    const tid = tierOrder.find(id => {
      const obj = RADIO_TIERS.find(r => r.id === id);
      const buf = id === 'top40' ? 1.8 : id === 'national' ? 1.4 : 1.1;
      return obj && state.artist.cash >= Math.round(obj.cost * buf);
    });
    if (!tid) continue;
    const fid = getRecommendedRadioFormat(track.genre || state.artist.genre);
    if (startRadioCampaign(track.id, tid, parentAlbumId, fid, true, true)) {
      pitched += 1; remaining -= 1;
      const tObj = RADIO_TIERS.find(r => r.id === tid);
      m.autoPitchedLog.unshift({ trackTitle: track.title, tierName: tObj.name, formatName: RADIO_FORMATS.find(f => f.id === fid)?.name || fid, date: state.meta.date });
      m.autoPitchedLog = m.autoPitchedLog.slice(0, 20);
      addCareerLog(`Manager Auto-Pitch: ${track.title}`, `${manager.name} automatically pitched "${track.title}" to ${tObj.name} radio.`);
    }
  }
  if (pitched > 0 && !silent) { saveCurrentSlot(); renderAll(); showToast(`🤝 ${manager.name} auto-pitched ${pitched} release(s) to radio!`); }
  else if (!pitched && !silent) showToast('Need more cash reserve for manager auto-pitching.');
  return pitched;
}

const _origHireManager = hireManager;
hireManager = function(managerId) {
  const before = state.industry.management.managerId;
  _origHireManager(managerId);
  if (!before && state.industry.management.managerId === managerId) {
    const n = runManagerAutoPitch(true);
    if (n > 0) { saveCurrentSlot(); renderAll(); showToast(`🤝 Manager auto-pitched ${n} song(s) to radio!`); }
  }
};

const _origPublishProject = publishProject;
publishProject = function(args) {
  _origPublishProject(args);
  const n = runManagerAutoPitch(true);
  if (n > 0) showToast(`🤝 Manager auto-pitched ${n} new release(s) to radio!`);
};

const _origStepOneDay = stepOneDay;
stepOneDay = function() {
  const prevMonth = state.industry.management.monthKey;
  const res = _origStepOneDay();
  if (state.industry.management.monthKey !== prevMonth && state.industry.management.managerId) {
    runManagerAutoPitch(true);
  }
  return res;
};

const _origCloseTrackingWeek = closeTrackingWeek;
closeTrackingWeek = function(d, allowTourShows = true) {
  runManagerAutoPitch(true);
  return _origCloseTrackingWeek(d, allowTourShows);
};

const _origExecuteDeluxe = executeDeluxe;
executeDeluxe = function(albumId) {
  _origExecuteDeluxe(albumId);
  const alb = state.catalog.albums.find(a => a.id === albumId);
  if (alb) state.catalog.tracks.filter(t => t.albumId === alb.id).forEach(t => { t.albumTitle = alb.title; });
  saveCurrentSlot();
};

// 6. 12-FORMAT RELEASE STUDIO + OSCAR/EMMY INTEGRATION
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
  cat: 'all', format: 'single', singleSub: 'standalone', title: '', era: '', coverUrl: '', spLink: '',
  imprint: '', mode: 'now', relDate: '', selectedIds: [], targetAlbumId: '', tourId: '',
  collabId: 'sabrina', remixIds: ['sabrina'], autoMerchSingle: true
};

const _origCloseModal = closeModal;
closeModal = function() {
  const mb = document.getElementById('modalBody');
  if (mb) mb.classList.remove('modal-lg');
  _origCloseModal();
};

function autoListReleasedSingleMerch(track) {
  if (!track) return 'missing';
  const store = state.industry.merchStore ||= { drops: [] };
  store.drops ||= [];
  if (store.drops.some(drop => drop.trackId === track.id)) return 'exists';
  const tmpl = MERCH_DROP_TEMPLATES.find(item => item.id === 'single_cd');
  const setupCost = 1500;
  if (!tmpl || state.artist.cash < setupCost) return 'no-funds';
  state.artist.cash -= setupCost;
  store.drops.unshift({
    id: uid('drop_'), tmplId: tmpl.id, name: `${track.title} — Single CD`,
    category: tmpl.category, albumId: null, trackId: track.id, chartTarget: 'track',
    autoRestock: false, price: tmpl.defaultPrice, unitCost: tmpl.unitCost, demand: tmpl.demand,
    chartEligible: true, tourBonus: 0, limited: false, stock: null, remainingStock: null,
    unitsSold: 0, revenue: 0, profit: -setupCost, active: true,
    createdDate: state.meta.date, autoListed: true
  });
  addCareerLog('Single merch listing created', `"${track.title}" is available in the Merch Store as a physical single.`);
  return 'added';
}

function getAnniversaryEligibleAlbums() {
  const now = new Date(state.meta.date);
  return state.catalog.albums.filter(a => {
    if (a.anniversaryAdded) return false;
    const days = (now - new Date(a.releaseDate)) / 86400000;
    return days >= 360 || (state.meta.year - new Date(a.releaseDate).getFullYear()) >= 1;
  });
}

function getFormatAvailability(fmtId) {
  const uLen = state.catalog.unreleased.length, tLen = state.catalog.tracks.length, aLen = state.catalog.albums.length;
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
  const c = state.industry.labelContract, o = state.industry.ownedLabel;
  if (o) return `own:${o.name}`;
  if (c) return `contract:${c.name}`;
  return 'indie';
}

openReleaseModal = function(preSelectedId) {
  if (!state.catalog.unreleased.length && !state.catalog.tracks.length) return showToast('Record at least 1 track in the Studio first!');
  const suggested = new Date(state.meta.date); suggested.setDate(suggested.getDate() + 7);
  const fmtD = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  relUI = {
    cat: 'all',
    format: state.catalog.unreleased.length > 0 ? 'single' : (state.catalog.tracks.some(t => t.albumId && !t.promotedAsSingle) ? 'single' : 'compilation'),
    singleSub: state.catalog.unreleased.length > 0 ? 'standalone' : 'album_cut',
    title: '', era: state.meta.eraName || 'New Era', coverUrl: '', spLink: '',
    imprint: getDefaultImprintValue(), mode: 'now', relDate: fmtD(suggested),
    selectedIds: preSelectedId ? [preSelectedId] : [],
    targetAlbumId: state.catalog.albums[0]?.id || '',
    tourId: state.industry.pastTours[0]?.id || '',
    collabId: FEATURE_ARTISTS[1].id, remixIds: [FEATURE_ARTISTS[1].id]
  };
  if (!getFormatAvailability(relUI.format).ok) {
    const firstOk = RELEASE_FORMATS.find(f => getFormatAvailability(f.id).ok);
    if (firstOk) relUI.format = firstOk.id;
  }
  renderReleaseStudioModal();
};

function setRelFormat(fmtId) {
  if (!getFormatAvailability(fmtId).ok) return;
  relUI.format = fmtId; relUI.selectedIds = [];
  if (fmtId === 'deluxe') relUI.targetAlbumId = state.catalog.albums.find(a => !a.deluxeAdded)?.id || '';
  if (fmtId === 'anniversary') relUI.targetAlbumId = getAnniversaryEligibleAlbums()[0]?.id || '';
  if (fmtId === 'vault' || fmtId === 'remix') relUI.targetAlbumId = state.catalog.albums[0]?.id || '';
  if (fmtId === 'live') { relUI.tourId = state.industry.pastTours[0]?.id || ''; if (!relUI.title) relUI.title = `Live from ${state.industry.pastTours[0]?.name || 'World Tour'}`; }
  if (fmtId === 'compilation' && !relUI.title) relUI.title = `${state.artist.name}: Greatest Hits`;
  renderReleaseStudioModal();
}

function toggleRelTrackId(id) {
  const picker = document.getElementById('relTrackPicker');
  const scrollTop = picker ? picker.scrollTop : 0;
  if (relUI.format === 'single') relUI.selectedIds = [id];
  else {
    const idx = relUI.selectedIds.indexOf(id);
    if (idx >= 0) relUI.selectedIds.splice(idx, 1); else relUI.selectedIds.push(id);
  }
  renderReleaseStudioModal();
  requestAnimationFrame(() => {
    const updatedPicker = document.getElementById('relTrackPicker');
    if (updatedPicker) updatedPicker.scrollTop = scrollTop;
  });
}

function toggleRemixArtistId(id) {
  const idx = relUI.remixIds.indexOf(id);
  if (idx >= 0) { if (relUI.remixIds.length > 1) relUI.remixIds.splice(idx, 1); }
  else if (relUI.remixIds.length < 4) relUI.remixIds.push(id);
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
  const mb = document.getElementById('modalBody'); mb.classList.add('modal-lg');
  const c = state.industry.labelContract, o = state.industry.ownedLabel, sat = getSaturationMultiplier();
  const minD = new Date(state.meta.date); minD.setDate(minD.getDate() + 1);
  const minDateStr = `${minD.getFullYear()}-${String(minD.getMonth() + 1).padStart(2, '0')}-${String(minD.getDate()).padStart(2, '0')}`;

  let imprintOpts = '';
  if (o) imprintOpts += `<option value="own:${esc(o.name)}" ${relUI.imprint === `own:${o.name}` ? 'selected' : ''}>👑 ${esc(o.name)} (Own Label · 100% Masters +${OWN_LABEL_STREAM_BONUS}% Boost)</option>`;
  if (c) imprintOpts += `<option value="contract:${esc(c.name)}" ${relUI.imprint === `contract:${c.name}` ? 'selected' : ''}>🏛️ ${esc(c.name)} (Label Owns Masters · +${c.streamBonus}% Boost)</option>`;
  if (!c) imprintOpts += `<option value="indie" ${relUI.imprint === 'indie' ? 'selected' : ''}>🎵 Independent (Own 100% Masters)</option>`;

  const visibleFormats = relUI.cat === 'all' ? RELEASE_FORMATS : RELEASE_FORMATS.filter(f => f.cat === relUI.cat);
  const fmt = relUI.format, stars = FEATURE_ARTISTS.filter(f => f.id !== 'none');
  let detailsHtml = '';

  if (fmt === 'single') {
    const albumCuts = state.catalog.tracks.filter(t => t.albumId && !t.promotedAsSingle);
    const showList = relUI.singleSub === 'standalone' ? state.catalog.unreleased : albumCuts;
    detailsHtml = `<div class="rel-subbox"><label>Single Type</label>
      <div class="rel-subgrid" style="margin-bottom:12px;">
        <button type="button" class="rel-card ${relUI.singleSub === 'standalone' ? 'selected' : ''}" onclick="relUI.singleSub='standalone';relUI.selectedIds=[];renderReleaseStudioModal();"><strong>Standalone Single</strong><span class="muted" style="font-size:.74rem;">Standalone vault track</span></button>
        <button type="button" class="rel-card ${relUI.singleSub === 'album_cut' ? 'selected' : ''}" ${!albumCuts.length ? 'disabled' : ''} onclick="relUI.singleSub='album_cut';relUI.selectedIds=[];renderReleaseStudioModal();"><strong>Single from Album / EP</strong><span class="muted" style="font-size:.74rem;">${albumCuts.length ? 'Promote released track' : 'Release an album first'}</span></button>
      </div>
      ${relUI.singleSub === 'standalone' && sat.pct > 0 ? `<div class="warn-banner" style="margin-bottom:10px;">⚠️ Single Saturation: -${sat.pct}% debut stream penalty right now.</div>` : ''}
      <div class="rel-subgrid" style="margin-bottom:10px;">
        <div><label>Era Name</label><input value="${esc(relUI.era)}" oninput="relUI.era=this.value" /></div>
        ${relUI.singleSub === 'standalone' ? `<div><label>Release Mode</label><select onchange="relUI.mode=this.value;renderReleaseStudioModal();"><option value="now" ${relUI.mode==='now'?'selected':''}>Drop Immediately</option><option value="presave" ${relUI.mode==='presave'?'selected':''}>Schedule Pre-Save</option></select></div>` : `<div><label>Single Push Effect</label><div class="list-row" style="padding:9px 12px;"><span class="muted" style="font-size:.78rem;">+35% Week-1 Boost & Hot 100 Focus</span></div></div>`}
      </div>
      ${relUI.singleSub === 'standalone' && relUI.mode === 'presave' ? `<div style="margin-bottom:10px;"><label>Scheduled Release Date</label><input type="date" min="${minDateStr}" value="${esc(relUI.relDate)}" onchange="relUI.relDate=this.value" /></div>` : ''}
      <label>${relUI.singleSub === 'standalone' ? 'Pick 1 Track from Vault' : 'Pick 1 Released Album Track to Promote'}</label>
      <div class="list-stack" style="max-height:170px;overflow-y:auto;">${showList.length ? showList.map(t => `<div class="list-row" style="cursor:pointer;${relUI.selectedIds.includes(t.id)?'border-color:var(--accent);background:var(--accent-soft);':''}" onclick="toggleRelTrackId('${t.id}')"><div><strong>${esc(t.title)}</strong> <span class="muted" style="font-size:.76rem;">${t.albumTitle ? `from ${esc(t.albumTitle)}` : esc(t.genre)}</span></div><span class="badge badge-green">Q: ${t.quality}</span></div>`).join('') : '<p class="muted" style="font-size:.82rem;">No eligible tracks.</p>'}</div>
      <label style="display:flex;align-items:flex-start;gap:9px;margin-top:12px;cursor:pointer"><input type="checkbox" ${relUI.autoMerchSingle?'checked':''} onchange="relUI.autoMerchSingle=this.checked" style="margin-top:3px"><span><strong>Auto-list this single in Merch Store</strong><span class="muted" style="display:block;font-size:.75rem;margin-top:3px">Create a physical single CD listing for $1,500. Purchases count as Hot 100 physical sales.</span></span></label>
    </div>`;
  } else if (['ep','album','mixtape','collab','soundtrack'].includes(fmt)) {
    const minReq = fmt === 'album' ? 7 : fmt === 'mixtape' ? 4 : 2, maxReq = fmt === 'ep' ? 6 : 20;
    detailsHtml = `<div class="rel-subbox">
      <div class="rel-subgrid" style="margin-bottom:10px;"><div><label>${RELEASE_FORMATS.find(f=>f.id===fmt).name} Title</label><input value="${esc(relUI.title)}" oninput="relUI.title=this.value" placeholder="Enter project title..." /></div><div><label>Era Name</label><input value="${esc(relUI.era)}" oninput="relUI.era=this.value" /></div></div>
      ${fmt === 'collab' ? `<div style="margin-bottom:10px;"><label>Co-Headliner Star</label><select onchange="relUI.collabId=this.value;renderReleaseStudioModal();">${stars.map(s=>`<option value="${s.id}" ${relUI.collabId===s.id?'selected':''}>${esc(s.name)} (${s.genre}) · Fee ${fmtMoney(s.fee*2)} · +${fmtCompact(s.boost*1800)} fans</option>`).join('')}</select></div>` : ''}
      ${fmt === 'soundtrack' ? `<div class="list-row" style="margin-bottom:10px;border-color:rgba(230,184,92,.35);"><span>🎞️ Includes Film Sync Payout (+${fmtMoney(75000+state.artist.popularity*2500)}) & unlocks <strong>Oscar / Emmy</strong> submissions!</span></div>` : ''}
      <div class="rel-subgrid" style="margin-bottom:10px;"><div><label>Release Mode</label><select onchange="relUI.mode=this.value;renderReleaseStudioModal();"><option value="now" ${relUI.mode==='now'?'selected':''}>Drop Immediately</option><option value="presave" ${relUI.mode==='presave'?'selected':''}>Schedule Pre-Save</option></select></div>${relUI.mode==='presave'?`<div><label>Scheduled Date</label><input type="date" min="${minDateStr}" value="${esc(relUI.relDate)}" onchange="relUI.relDate=this.value" /></div>`:`<div><label>Selected Tracks</label><div class="list-row" style="padding:9px 12px;"><strong class="mono">${relUI.selectedIds.length}</strong> <span class="muted">(Need ${minReq}${maxReq<20?'–'+maxReq:'+'})</span></div></div>`}</div>
      <label>Select Tracks from Vault (First picked = Lead Single)</label>
      <div id="relTrackPicker" class="list-stack" style="max-height:170px;overflow-y:auto;">${state.catalog.unreleased.map(u=>`<div class="list-row" aria-pressed="${relUI.selectedIds.includes(u.id)}" style="cursor:pointer;${relUI.selectedIds.includes(u.id)?'border-color:#22c55e;background:rgba(34,197,94,.14);box-shadow:inset 3px 0 #22c55e;':''}" onclick="toggleRelTrackId('${u.id}')"><div><strong>${esc(u.title)}</strong>${u.featuredArtist?` <span class="badge badge-blue">feat. ${esc(u.featuredArtist)}</span>`:''} <span class="muted">(${esc(u.genre)})</span></div><span style="display:flex;gap:6px;align-items:center"><span class="badge badge-green">Q: ${u.quality}</span>${relUI.selectedIds.includes(u.id)?'<span class="badge" style="background:#22c55e;color:#06230f">✓ Selected</span>':''}</span></div>`).join('')}</div>
    </div>`;
  } else if (['deluxe','anniversary','vault'].includes(fmt)) {
    const albPool = fmt === 'deluxe' ? state.catalog.albums.filter(a => !a.deluxeAdded) : fmt === 'anniversary' ? getAnniversaryEligibleAlbums() : state.catalog.albums;
    const minVault = fmt === 'anniversary' ? 0 : fmt === 'vault' ? 1 : 2;
    detailsHtml = `<div class="rel-subbox">
      ${fmt === 'vault' ? `<div class="list-row" style="margin-bottom:10px;border-color:rgba(16,185,129,.45);"><span>👑 <strong>From The Vault (${esc(state.artist.name)}'s Version):</strong> Re-records album so YOU own <strong>100% of masters</strong>!</span></div>` : ''}
      <div style="margin-bottom:10px;"><label>Select Target Album</label><select onchange="relUI.targetAlbumId=this.value;">${albPool.map(a=>`<option value="${a.id}" ${relUI.targetAlbumId===a.id?'selected':''}>${esc(a.title)} (${new Date(a.releaseDate).getFullYear()} · ${a.ownsMasters?'Owned':'Label Masters'})</option>`).join('')}</select></div>
      <label>Select Vault Bonus Tracks (Picked: ${relUI.selectedIds.length} · Min ${minVault}, Max 6)</label>
      <div id="relTrackPicker" class="list-stack" style="max-height:165px;overflow-y:auto;">${state.catalog.unreleased.length ? state.catalog.unreleased.map(u=>`<div class="list-row" aria-pressed="${relUI.selectedIds.includes(u.id)}" style="cursor:pointer;${relUI.selectedIds.includes(u.id)?'border-color:#22c55e;background:rgba(34,197,94,.14);box-shadow:inset 3px 0 #22c55e;':''}" onclick="toggleRelTrackId('${u.id}')"><div><strong>${esc(u.title)}</strong> <span class="muted">(${esc(u.genre)})</span></div><span style="display:flex;gap:6px;align-items:center"><span class="badge badge-green">Q: ${u.quality}</span>${relUI.selectedIds.includes(u.id)?'<span class="badge" style="background:#22c55e;color:#06230f">✓ Selected</span>':''}</span></div>`).join('') : '<p class="muted" style="font-size:.8rem;">No vault tracks — anniversary reissue spotlights existing tracks.</p>'}</div>
    </div>`;
  } else if (fmt === 'live') {
    detailsHtml = `<div class="rel-subbox">
      <div class="rel-subgrid" style="margin-bottom:10px;"><div><label>Tour Recording Source</label><select onchange="relUI.tourId=this.value;const t=state.industry.pastTours.find(x=>x.id===this.value);if(t)relUI.title='Live from '+t.name;renderReleaseStudioModal();">${state.industry.pastTours.map(t=>`<option value="${t.id}" ${relUI.tourId===t.id?'selected':''}>${esc(t.name)} (${t.totalShows} shows)</option>`).join('')}</select></div><div><label>Live Album Title</label><input value="${esc(relUI.title)}" oninput="relUI.title=this.value" placeholder="Live from Tour" /></div></div>
      <label>Select Setlist Songs (5–15 tracks · Picked: ${relUI.selectedIds.length})</label>
      <div class="list-stack" style="max-height:165px;overflow-y:auto;">${state.catalog.tracks.map(t=>`<div class="list-row" style="cursor:pointer;${relUI.selectedIds.includes(t.id)?'border-color:var(--accent);background:var(--accent-soft);':''}" onclick="toggleRelTrackId('${t.id}')"><div><strong>${esc(t.title)}</strong></div><span class="mono muted" style="font-size:.75rem;">${fmtCompact(t.totalStreams)} streams</span></div>`).join('')}</div>
    </div>`;
  } else if (fmt === 'remix') {
    const feeTotal = relUI.remixIds.reduce((s, rid) => s + Math.round((stars.find(x => x.id === rid)?.fee || 40000) * 0.5), 0);
    detailsHtml = `<div class="rel-subbox">
      <div style="margin-bottom:10px;"><label>Album to Remix</label><select onchange="relUI.targetAlbumId=this.value;">${state.catalog.albums.map(a=>`<option value="${a.id}" ${relUI.targetAlbumId===a.id?'selected':''}>${esc(a.title)} (${a.trackCount} tracks)</option>`).join('')}</select></div>
      <label>Choose Custom NPC Remix Features (1–4 · Fee: ${fmtMoney(feeTotal)})</label>
      <div class="opt-grid">${stars.map(s=>`<button type="button" class="opt-card ${relUI.remixIds.includes(s.id)?'selected':''}" onclick="toggleRemixArtistId('${s.id}')"><strong>${esc(s.name)}</strong><div class="muted" style="font-size:.72rem;">${s.genre} · ${fmtMoney(Math.round(s.fee*0.5))}</div></button>`).join('')}</div>
    </div>`;
  } else if (fmt === 'compilation') {
    detailsHtml = `<div class="rel-subbox">
      <div style="margin-bottom:10px;"><label>Compilation / Greatest Hits Title</label><input value="${esc(relUI.title)}" oninput="relUI.title=this.value" placeholder="Greatest Hits" /></div>
      <label>Select Released Hits (6–18 tracks · Picked: ${relUI.selectedIds.length})</label>
      <div class="list-stack" style="max-height:170px;overflow-y:auto;">${state.catalog.tracks.map(t=>`<div class="list-row" style="cursor:pointer;${relUI.selectedIds.includes(t.id)?'border-color:var(--accent);background:var(--accent-soft);':''}" onclick="toggleRelTrackId('${t.id}')"><div><strong>${esc(t.title)}</strong> <span class="muted">${t.peakHot100?`(PK #${t.peakHot100})`:''}</span></div><span class="mono muted" style="font-size:.75rem;">${fmtCompact(t.totalStreams)} streams</span></div>`).join('')}</div>
    </div>`;
  }

  const showImprintAndCover = !['deluxe','anniversary'].includes(fmt);
  openModal(`
    <div class="rel-header"><div><h2>Launch New Release</h2><div class="muted" style="font-size:.84rem;margin-top:2px;">Choose from 12 official music industry release formats</div></div><button type="button" class="rel-close" onclick="closeModal()">✕</button></div>
    <div class="rel-filter-bar"><span class="muted" style="font-size:.84rem;font-weight:600;">Release Format (12 formats)</span>
      <div class="rel-cat-pills">${[['all','All'],['main','Main'],['special','Special Editions'],['extra','Extra Projects']].map(([cid,cnm])=>`<button type="button" class="rel-cat-btn ${relUI.cat===cid?'active':''}" onclick="relUI.cat='${cid}';renderReleaseStudioModal();">${cnm}</button>`).join('')}</div>
    </div>
    <div class="rel-grid">${visibleFormats.map(f=>{const av=getFormatAvailability(f.id),sel=relUI.format===f.id;return `<button type="button" class="rel-card ${sel?'selected':''}" ${!av.ok?'disabled':''} onclick="setRelFormat('${f.id}')">${sel?'<span class="rel-check">✓</span>':''}<div class="rel-icon">${f.icon}</div><div><div style="font-weight:700;font-size:.9rem;">${f.name}</div><div class="muted" style="font-size:.74rem;margin-top:2px;">${av.ok?f.desc:av.reason}</div></div></button>`;}).join('')}</div>
    ${detailsHtml}
    ${showImprintAndCover ? `<div class="rel-subgrid" style="margin-bottom:12px;">${fmt!=='vault'?`<div><label>Release Under</label><select onchange="relUI.imprint=this.value">${imprintOpts}</select></div>`:`<div><label>Masters</label><div class="list-row" style="padding:9px 12px;"><strong style="color:var(--green);">100% Owned by You</strong></div></div>`}<div><label>Cover Art URL (Optional)</label><input value="${esc(relUI.coverUrl)}" oninput="relUI.coverUrl=this.value" placeholder="https://..." /></div></div>
    <div style="margin-bottom:16px;"><label>Import Cover / Title From Spotify Link (Optional)</label><div style="display:flex;gap:8px;"><input value="${esc(relUI.spLink)}" oninput="relUI.spLink=this.value" placeholder="https://open.spotify.com/album/... or /track/..." /><button type="button" class="btn btn-ghost btn-sm" onclick="importSpotifyToReleaseModal()">Import</button></div></div>` : ''}
    <div style="display:flex;gap:10px;justify-content:flex-end;"><button type="button" class="btn btn-ghost" onclick="closeModal()">Cancel</button><button type="button" class="btn" onclick="executeRelease()">Launch ${esc(RELEASE_FORMATS.find(f=>f.id===fmt).name)} →</button></div>
  `);
}

executeRelease = function() {
  const fmt = relUI.format;
  const imprintRaw = relUI.imprint || getDefaultImprintValue();
  const ownsMasters = fmt === 'vault' ? true : !imprintRaw.startsWith('contract:');
  const releasedUnder = fmt === 'vault' ? (state.industry.ownedLabel ? state.industry.ownedLabel.name : 'Independent') : (imprintRaw === 'indie' ? 'Independent' : imprintRaw.split(':').slice(1).join(':'));
  const eraName = relUI.era.trim() || state.meta.eraName;
  const coverUrl = relUI.coverUrl.trim();
  const stars = FEATURE_ARTISTS.filter(f => f.id !== 'none');

  if (fmt === 'single' && relUI.singleSub === 'album_cut') {
    if (relUI.selectedIds.length !== 1) return showToast('Select 1 released album track to promote.');
    const trk = state.catalog.tracks.find(t => t.id === relUI.selectedIds[0]);
    if (!trk) return;
    trk.isFocusSingle = true; trk.promotedAsSingle = true; trk.type = 'Single'; trk.satMult = 1;
    trk.visBoost += 38; trk.firstWeekStreamBoost = Math.max(trk.firstWeekStreamBoost || 0, 0.35); trk.firstWeekSalesBoost = Math.max(trk.firstWeekSalesBoost || 0, 0.25);
    if (coverUrl) trk.coverUrl = coverUrl;
    if (state.industry.labelContract && trk.releasedUnder === state.industry.labelContract.name) state.industry.labelContract.singlesDone += 1;
    const merchResult = relUI.autoMerchSingle ? autoListReleasedSingleMerch(trk) : 'off';
    state.artist.hype = clamp(state.artist.hype + 10, 0, 100);
    addCareerLog(`New Single: ${trk.title}`, `Promoted "${trk.title}" from ${trk.albumTitle || 'Album'} as an official single!`);
    pushFeed('@PopBase', 'Pop Base', `🚨 NEW SINGLE: ${state.artist.name} selects "${trk.title}" as the next official single from ${trk.albumTitle || 'their album'}!`, Math.round(state.artist.fans * 0.14) + 240);
    runManagerAutoPitch(true);
    closeModal(); saveCurrentSlot(); renderAll();
    return showToast(merchResult === 'added' ? `🎵 "${trk.title}" promoted and listed in Merch Store!` : merchResult === 'no-funds' ? 'Single promoted; auto-listing needs $1,500.' : merchResult === 'exists' ? 'Single promoted; a Merch Store listing already exists.' : `🎵 "${trk.title}" promoted as an official Single!`);
  }

  if (['single','ep','album','mixtape','collab','soundtrack'].includes(fmt)) {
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
      state.catalog.preSaves.push({ id: uid('ps_'), format: fmt === 'single' ? 'Single' : 'Album', title: fmt === 'single' ? picked[0].title : relUI.title.trim(), eraName, coverUrl: coverUrl || picked[0].coverUrl || '', tracks: picked, ownsMasters, releasedUnder, releaseDate: new Date(`${relUI.relDate}T12:00:00`).toISOString(), count: Math.round(state.artist.fans * 0.08 + 500), launchBoost: 0, promos: {}, editorialPitched: false, autoMerchSingle: fmt === 'single' && relUI.autoMerchSingle });
      closeModal(); saveCurrentSlot(); renderAll();
      return showToast(`Pre-Save scheduled for ${fmtDateStr(relUI.relDate)}!${fmt === 'single' && relUI.autoMerchSingle ? ' It will auto-list in Merch Store on release ($1,500 setup).' : ''}`);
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
    publishProject({ format: fmt === 'single' ? 'Single' : 'Album', title: projTitle, eraName, coverUrl: coverUrl || picked[0].coverUrl || '', tracks: picked, ownsMasters, releasedUnder });
    const merchResult = fmt === 'single' && relUI.autoMerchSingle ? autoListReleasedSingleMerch(state.catalog.tracks.find(t => t.id === picked[0].id)) : 'off';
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
    if (fmt === 'single' && relUI.autoMerchSingle && merchResult === 'added') return showToast(`🎵 "${projTitle}" released and auto-listed in Merch Store!`);
    if (fmt === 'single' && relUI.autoMerchSingle && merchResult === 'no-funds') return showToast('Single released, but auto-listing needs $1,500.');
    if (fmt === 'single' && relUI.autoMerchSingle && merchResult === 'exists') return showToast('Single released; a Merch Store listing already exists.');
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
      t.albumTitle = alb.title;
      t.visBoost += boostAmt;
      t.firstWeekStreamBoost = Math.max(t.firstWeekStreamBoost || 0, fmt === 'anniversary' ? 0.4 : 0.2);
    });
    if (picked.length) {
      state.catalog.tracks.unshift(...picked.map((t, idx) => ({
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
        platforms: { spotify:0, youtube:0, apple:0, asia:0, tidal:0, deezer:0, soundcloud:0 },
        distributionWeeks: 0, woc: 0, peakHot100: null, lastWeekHot100: null, prevWeekHot100: null,
        peakG200: null, lastWeekG200: null, recurrent: false, currentHot100: null,
        visBoost: idx === 0 ? 32 : 16, firstWeekStreamBoost: 0.28, firstWeekSalesBoost: 0.22,
        mvBoost: 0, hasMV: false, liked: false, satMult: 0.95
      })));
    }
    state.artist.hype = clamp(state.artist.hype + 14, 0, 100);
    addCareerLog(`${fmt === 'deluxe' ? 'Deluxe' : 'Anniversary'} Reissue: ${alb.title}`, `Boosted catalog & added ${picked.length} vault track(s).`);
    closeModal(); saveCurrentSlot(); renderAll(); return showToast(`✨ Released ${alb.title}!`);
  }

  if (fmt === 'vault') {
    const orig = state.catalog.albums.find(a => a.id === relUI.targetAlbumId);
    const picked = state.catalog.unreleased.filter(u => relUI.selectedIds.includes(u.id));
    if (!orig || picked.length < 1 || picked.length > 5) return showToast('Select an album and 1–5 vault tracks.');
    state.catalog.unreleased = state.catalog.unreleased.filter(u => !relUI.selectedIds.includes(u.id));
    const origTracks = state.catalog.tracks.filter(t => t.albumId === orig.id).slice(0, 10).map(t => ({ id: uid('tv_'), title: `${t.title} (${state.artist.name}'s Version)`, genre: t.genre, theme: t.theme, duration: t.duration, quality: clamp(t.quality + 4, 40, 100), producer: 'Re-Recorded', coverUrl: coverUrl || orig.coverUrl, coverColor: orig.coverColor }));
    publishProject({ format: 'Album', title: `${orig.title} (${state.artist.name}'s Version)`, eraName: orig.eraName, coverUrl: coverUrl || orig.coverUrl || '', tracks: [...picked.map(u => ({ ...u, title: `${u.title} (From The Vault)` })), ...origTracks], ownsMasters: true, releasedUnder, preSaveBonus: 30, preSaveLaunchBoost: 0.35 });
    if (state.catalog.albums[0]) state.catalog.albums[0].format = 'From The Vault';
    state.artist.prestige = clamp(state.artist.prestige + 5, 0, 100);
    closeModal(); saveCurrentSlot(); renderAll(); return showToast(`📚 Dropped ${orig.title} (${state.artist.name}'s Version)!`);
  }

  if (fmt === 'live') {
    const tour = state.industry.pastTours.find(t => t.id === relUI.tourId);
    const picked = state.catalog.tracks.filter(t => relUI.selectedIds.includes(t.id));
    if (!tour || picked.length < 5 || picked.length > 15) return showToast('Select a past tour and 5–15 setlist tracks.');
    const liveTitle = relUI.title.trim() || `Live from ${tour.name}`;
    publishProject({ format: 'Album', title: liveTitle, eraName, coverUrl: coverUrl || picked[0].coverUrl || '', tracks: picked.map(t => ({ id: uid('lv_'), title: `${t.title} (Live)`, genre: t.genre, theme: 'Live', duration: t.duration, quality: clamp(t.quality - 2, 45, 98), coverUrl: coverUrl || t.coverUrl, coverColor: t.coverColor })), ownsMasters, releasedUnder });
    if (state.catalog.albums[0]) state.catalog.albums[0].format = 'Live Album';
    closeModal(); saveCurrentSlot(); renderAll(); return showToast(`📡 Dropped ${liveTitle}!`);
  }

  if (fmt === 'remix') {
    const orig = state.catalog.albums.find(a => a.id === relUI.targetAlbumId);
    if (!orig || !relUI.remixIds.length) return showToast('Select an album and 1–4 remixers.');
    const feeTotal = relUI.remixIds.reduce((s, rid) => s + Math.round((stars.find(x => x.id === rid)?.fee || 40000) * 0.5), 0);
    if (state.artist.cash < feeTotal) return showToast(`Need ${fmtMoney(feeTotal)} remix feature fees.`);
    state.artist.cash -= feeTotal;
    const remixTracks = state.catalog.tracks.filter(t => t.albumId === orig.id).slice(0, 8).map((t, i) => {
      const star = stars.find(x => x.id === relUI.remixIds[i % relUI.remixIds.length]);
      return { id: uid('rx_'), title: `${t.title} (${star.name} Remix)`, genre: t.genre, theme: 'Remix', duration: t.duration, quality: clamp(t.quality + 2, 40, 100), featuredArtist: star.name, featureSplit: Math.round(star.split * 0.6), featureBoost: star.boost, featureRegion: star.region, coverUrl: coverUrl || orig.coverUrl, coverColor: orig.coverColor };
    });
    publishProject({ format: 'Album', title: `${orig.title} (The Remixes)`, eraName: orig.eraName, coverUrl: coverUrl || orig.coverUrl || '', tracks: remixTracks, ownsMasters, releasedUnder, preSaveBonus: 18 });
    if (state.catalog.albums[0]) state.catalog.albums[0].format = 'Remix Album';
    closeModal(); saveCurrentSlot(); renderAll(); return showToast(`🔁 Released ${orig.title} (The Remixes)!`);
  }

  if (fmt === 'compilation') {
    const picked = state.catalog.tracks.filter(t => relUI.selectedIds.includes(t.id));
    if (picked.length < 6 || picked.length > 18) return showToast('Select 6 to 18 released hits.');
    const compTitle = relUI.title.trim() || `${state.artist.name}: Greatest Hits`;
    state.catalog.albums.unshift({
      id: uid('alb_'), title: compTitle, format: 'Compilation', eraName: 'Greatest Hits',
      coverUrl: coverUrl || picked[0].coverUrl || '', coverColor: picked[0].coverColor,
      releaseDate: state.meta.date, releaseWeek: state.meta.week,
      quality: Math.round(picked.reduce((s, t) => s + t.quality, 0) / picked.length),
      trackCount: picked.length, ownsMasters: true, releasedUnder, contractSplit: 100, mastersSold: false,
      weekStreams: Math.round(picked.reduce((s, t) => s + (t.lastClosedWeekStreams || 50000), 0) * 0.25),
      totalStreams: 0, weekUnits: Math.round(state.artist.fans * 0.002 + 8000), totalUnits: 0, totalRev: 0,
      weekPhysicalSales: 0, totalPhysicalSales: 0, deluxeAdded: false, cohesionScore: 90,
      peakBB200: null, lastWeekBB200: null, prevWeekBB200: null, woc: 0
    });
    picked.forEach(t => { t.visBoost += 14; });
    addCareerLog(`Compilation Released: ${compTitle}`, `Greatest Hits featuring ${picked.length} iconic tracks.`);
    closeModal(); saveCurrentSlot(); renderAll(); return showToast(`💽 Dropped ${compTitle}!`);
  }
};

// 7. OSCAR/EMMY AWARDS & CLEAN renderHome (FIX #5)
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
  const html = _origRenderHome();
  const hasOst = state.catalog.albums.some(a => a.format === 'Soundtrack' || a.oscarEmmyEligible);
  const extraAwards = [['oscar', 'Academy Awards (Oscars)'], ['emmy', 'Emmy Awards']].map(([id, nm]) => {
    const done = !!state.industry.submittedAwards[id + '_' + state.meta.year];
    return `<div class="list-row"><div><strong>${nm}</strong><div class="muted" style="font-size:0.74rem;">${done ? 'Cycle Resolved' : hasOst ? 'Eligible (Soundtrack)' : 'Needs Soundtrack OST'}</div></div><button class="btn btn-sm ${done ? 'btn-ghost' : ''}" ${done || !hasOst ? 'disabled' : ''} onclick="submitForAward('${id}')">${done ? 'Done' : hasOst ? 'Submit' : 'Locked'}</button></div>`;
  }).join('');
  return html.replace(/(submitForAward\('bbma'\).*?<\/div>)/s, `$1${extraAwards}`);
};

// 8. WIKIPEDIA APP + ENHANCED MANAGEMENT UI
let wikiSelectedArtist = '__player__';
let wikiSubTab = 'article';
const WIKI_FEATURED = ['Taylor Swift','Sabrina Carpenter','Billie Eilish','Ariana Grande','Lady Gaga','Bruno Mars','Chappell Roan','Dua Lipa','Olivia Rodrigo','Tate McRae','Kendrick Lamar','SZA','The Weeknd','Bad Bunny','Drake','Travis Scott','Morgan Wallen','Beyoncé','Rihanna','Nicki Minaj'];

function getWikiRiaa(units) {
  if (units >= 10000000) return 'Diamond';
  const p = Math.floor(units / 1000000);
  if (p >= 2) return `${p}x Multi-Platinum`;
  if (p === 1) return 'Platinum';
  return units >= 500000 ? 'Gold' : '—';
}

function getWikiArtists() {
  const list = [...WIKI_FEATURED];
  (state.industry.npcTracks || []).forEach(t => { if (!list.includes(t.artist)) list.push(t.artist); });
  return list.filter(n => n.toLowerCase() !== state.artist.name.toLowerCase());
}

function filterWikiPills(q) {
  const s = String(q || '').trim().toLowerCase();
  document.querySelectorAll('#wikiPillsBar .wiki-pill').forEach(btn => {
    btn.style.display = (!s || (btn.dataset.name || '').toLowerCase().includes(s)) ? 'inline-flex' : 'none';
  });
}

function handleWikiSearchKey(ev) {
  if (ev.key !== 'Enter') return;
  const q = ev.target.value.trim().toLowerCase();
  if (!q) return;
  if (state.artist.name.toLowerCase().includes(q)) { wikiSelectedArtist = '__player__'; wikiSubTab = 'article'; return renderAll(); }
  const hit = getWikiArtists().find(n => n.toLowerCase().includes(q));
  if (hit) { wikiSelectedArtist = hit; wikiSubTab = 'article'; renderAll(); }
  else showToast(`No Wikipedia article found for "${ev.target.value}".`);
}

function saveWikiEdit() {
  state.meta.wikiBio = (document.getElementById('wikiEditBio')?.value || '').trim();
  state.meta.wikiOccupations = (document.getElementById('wikiEditOcc')?.value || '').trim() || 'Singer, songwriter';
  state.meta.wikiAge = clamp(parseInt(document.getElementById('wikiEditAge')?.value, 10) || 24, 14, 99);
  wikiSubTab = 'article';
  addCareerLog('Wikipedia Updated', `Edited ${state.artist.name}'s Wikipedia biography.`);
  saveCurrentSlot(); renderAll(); showToast('Wikipedia article saved!');
}

function renderWikipediaApp() {
  const isPlayer = wikiSelectedArtist === '__player__' || wikiSelectedArtist === state.artist.name;
  let data;
  if (isPlayer) {
    const a = state.artist, startYear = state.meta.startYear || state.meta.year;
    const topRegion = Object.entries(a.regions).sort((x, y) => y[1] - x[1])[0]?.[0] || 'North America';
    const eraMap = {};
    state.catalog.albums.forEach(al => { const k = al.eraName || 'Debut Era'; eraMap[k] ||= { era: k, year: new Date(al.releaseDate).getFullYear(), count: 0, streams: 0 }; eraMap[k].count++; eraMap[k].streams += al.totalStreams || 0; });
    state.catalog.tracks.filter(t => !t.albumId).forEach(t => { const k = t.eraName || 'Debut Era'; eraMap[k] ||= { era: k, year: new Date(t.releaseDate).getFullYear(), count: 0, streams: 0 }; eraMap[k].count++; eraMap[k].streams += t.totalStreams || 0; });
    const tours = [...(state.industry.activeTour ? [state.industry.activeTour] : []), ...state.industry.pastTours];
    data = {
      isPlayer: true, name: a.name, age: state.meta.wikiAge || 24, photoUrl: a.photoUrl || '',
      origin: topRegion, genre: a.genre, occupations: state.meta.wikiOccupations || 'Singer, songwriter',
      startYear, label: state.industry.labelContract ? state.industry.labelContract.name : (state.industry.ownedLabel ? state.industry.ownedLabel.name : 'Independent'),
      fandom: a.fandom, listeners: a.monthlyListeners, fans: a.fans, netWorth: getPlayerForbesBreakdown().total,
      hot1s: state.catalog.tracks.filter(t => t.peakHot100 === 1).length,
      bb1s: state.catalog.albums.filter(al => al.peakBB200 === 1).length,
      bio: state.meta.wikiBio || `${a.name} launched their music career in ${startYear} (${topRegion}). Holding an industry reputation of ${a.reputation}/100 and prestige of ${a.prestige}/100, they established a signature footprint in ${a.genre}.`,
      eras: Object.values(eraMap).sort((x, y) => y.streams - x.streams),
      disco: [
        ...state.catalog.albums.map(al => ({ year: new Date(al.releaseDate).getFullYear(), title: al.title, italic: true, format: al.format || 'Album', peak: al.peakBB200 ? `#${al.peakBB200}` : '—', riaa: getWikiRiaa(al.totalUnits || Math.floor((al.totalStreams || 0) / 1200)), streams: al.totalStreams || 0 })),
        ...state.catalog.tracks.filter(t => t.type === 'Single' || t.promotedAsSingle || (t.totalStreams || 0) >= 100000).map(t => ({ year: new Date(t.releaseDate).getFullYear(), title: t.featuredArtist ? `${t.title} (feat. ${t.featuredArtist})` : t.title, italic: false, format: 'Single', peak: t.peakHot100 ? `#${t.peakHot100}` : '—', riaa: getWikiRiaa(getTrackRiaaUnits(t)), streams: t.totalStreams || 0 }))
      ].sort((x, y) => y.streams - x.streams),
      film: [
        ...state.industry.videos.map(v => ({ title: v.title, year: state.meta.year, detail: `Music Video (${v.tier}) · ${fmtCompact(v.totalViews)} views` })),
        ...state.catalog.albums.filter(al => al.format === 'Soundtrack' || al.oscarEmmyEligible).map(al => ({ title: al.title, year: new Date(al.releaseDate).getFullYear(), detail: `Soundtrack (${fmtCompact(al.totalStreams || 0)} streams)` }))
      ],
      tours, tourGross: tours.reduce((s, t) => s + (t.grossRevenue || 0), 0), awards: state.industry.awardsWon || []
    };
  } else {
    const nm = wikiSelectedArtist;
    const trks = state.industry.npcTracks.filter(t => t.artist === nm);
    const albs = state.industry.npcAlbums.filter(al => al.artist === nm);
    const fb = FORBES_CELEBRITIES.find(c => c.name === nm);
    const mEst = Math.max(12000000, Math.round(trks.reduce((s, t) => s + (t.streams || 0), 0) * 3.8 + (fb ? fb.netWorth * 0.03 : 0)));
    const disco = [
      ...albs.map(al => ({ year: state.meta.year - 1, title: al.title, italic: true, format: 'Album', peak: al.peak ? `#${al.peak}` : '—', riaa: getWikiRiaa((al.units || 0) * 18), streams: (al.units || 0) * 1800 })),
      ...trks.map(t => ({ year: state.meta.year, title: t.title, italic: false, format: 'Single', peak: t.peak ? `#${t.peak}` : '—', riaa: getWikiRiaa(Math.floor((t.ytdStreams || t.streams || 0) / 150)), streams: t.ytdStreams || t.streams || 0 }))
    ].sort((x, y) => y.streams - x.streams);
    data = {
      isPlayer: false, name: nm, age: 26, photoUrl: '', origin: 'United States', genre: 'Pop', occupations: 'Singer, songwriter',
      startYear: Math.max(2006, state.meta.year - 9), label: fb ? (fb.role.split('·')[1]?.trim() || 'Major Label') : 'Major Label',
      fandom: `${nm.split(' ')[0]} Fans`, listeners: mEst, fans: Math.round(mEst * 0.32), netWorth: fb ? fb.netWorth : Math.round(mEst * 2.1),
      hot1s: trks.filter(t => t.peak === 1).length, bb1s: albs.filter(al => al.peak === 1).length,
      bio: `${nm} is a globally charting recording artist featured on the Billboard Hot 100 and Billboard 200 in ${state.meta.year}.${fb ? ` Listed on Forbes (${fb.role}).` : ''}`,
      eras: [{ era: `${state.meta.year} Era`, year: state.meta.year, count: disco.length, streams: disco.reduce((s, d) => s + d.streams, 0) }],
      disco, film: [], tours: [], tourGross: 0, awards: []
    };
  }

  const pills = getWikiArtists().slice(0, 28);
  const dateDisp = new Date(state.meta.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }).toUpperCase();
  let body = '';
  if (wikiSubTab === 'article') {
    body = `<div class="wiki-grid"><div>
      <p style="font-size:.92rem;margin-bottom:6px;"><strong>${esc(data.name)}</strong> (${data.age} years old) is a solo recording artist known for <span class="wiki-link">${esc(data.genre)}</span> based in <strong>${esc(data.origin)}</strong>, active since <strong>${data.startYear}</strong>. Currently signed to ${esc(data.label)}. Their official fanbase, known as <em>${esc(data.fandom)}</em>, counts <strong>${fmtCompact(data.fans)}</strong> fans and <strong>${fmtCompact(data.listeners)}</strong> monthly listeners, earning <strong>${data.hot1s}</strong> Hot 100 #1(s) and <strong>${data.bb1s}</strong> Billboard 200 #1(s).</p>
      <div class="wiki-toc"><div class="wiki-toc-title">📖 Contents</div><a href="#wk-bio">1. Biography</a><a href="#wk-eras">2. Career and Eras</a><a href="#wk-disco">3. Discography</a><a href="#wk-film">4. Filmography and Soundtracks</a><a href="#wk-tours">5. Tours</a><a href="#wk-awards">6. Awards and Nominations</a></div>
      <h2 id="wk-bio" class="wiki-h2">1. Biography</h2><p style="font-size:.92rem;">${esc(data.bio)}</p>
      <h2 id="wk-eras" class="wiki-h2">2. Career and Eras</h2>${data.eras.length ? `<ul class="wiki-list">${data.eras.map(e=>`<li><strong>${esc(e.era)}</strong> (${e.year}): ${e.count} release(s), ${fmtCompact(e.streams)} streams.</li>`).join('')}</ul>` : '<p style="font-size:.88rem;color:#54595d;">No released eras documented yet.</p>'}
      <h2 id="wk-disco" class="wiki-h2">3. Discography</h2>${data.disco.length ? `<div class="wiki-table-wrap"><table class="wiki-table"><thead><tr><th>Year</th><th>Title</th><th>Format</th><th>Peak</th><th>RIAA</th><th>Streams</th></tr></thead><tbody>${data.disco.slice(0,40).map(d=>`<tr><td>${d.year}</td><td>${d.italic?`<em>${esc(d.title)}</em>`:`"${esc(d.title)}"`}</td><td>${esc(d.format)}</td><td>${esc(d.peak)}</td><td>${esc(d.riaa)}</td><td class="mono">${fmtCompact(d.streams)}</td></tr>`).join('')}</tbody></table></div>` : '<p style="font-size:.88rem;color:#54595d;">No discography entries yet.</p>'}
      <h2 id="wk-film" class="wiki-h2">4. Filmography and Soundtracks</h2>${data.film.length ? `<ul class="wiki-list">${data.film.map(f=>`<li><em>${esc(f.title)}</em> (${f.year}) — ${esc(f.detail)}</li>`).join('')}</ul>` : '<p style="font-size:.88rem;color:#54595d;">No soundtracks or official film releases listed yet.</p>'}
      <h2 id="wk-tours" class="wiki-h2">5. Tours</h2><p style="font-size:.9rem;margin-bottom:6px;">Cumulative tour gross: <strong>${fmtMoney(data.tourGross)}</strong></p>${data.tours.length ? `<ul class="wiki-list">${data.tours.map(t=>`<li><strong>${esc(t.name)}</strong> (${esc(t.tierName||t.region||'Tour')}) — ${t.showsCompleted??t.totalShows} shows · ${fmtMoney(t.grossRevenue||0)}</li>`).join('')}</ul>` : '<p style="font-size:.88rem;color:#54595d;">No completed or active tours recorded yet.</p>'}
      <h2 id="wk-awards" class="wiki-h2">6. Awards and Nominations</h2><p style="font-size:.9rem;margin-bottom:6px;"><strong>${data.awards.length}</strong> award(s) won.</p>${data.awards.length ? `<ul class="wiki-list">${data.awards.map(w=>`<li><strong>${esc(w.show)}</strong> (${w.year}) — <em>${esc(w.work)}</em></li>`).join('')}</ul>` : '<p style="font-size:.88rem;color:#54595d;">No major award wins recorded yet.</p>'}
    </div>
    <aside class="wiki-infobox">
      <div class="wiki-ib-head">${esc(data.name)}</div>
      <div class="wiki-ib-photo"><div class="wiki-ib-img">${fbImg(data.photoUrl, data.name[0])}</div><div class="wiki-ib-cap">${esc(data.name)} official promo portrait (${data.startYear})</div></div>
      <div class="wiki-ib-sec">Background Information</div>
      <table class="wiki-ib-table">
        <tr><th>Full name</th><td>${esc(data.name)}</td></tr>
        <tr><th>Origin</th><td>${esc(data.origin)}</td></tr>
        <tr><th>Genres</th><td><span class="wiki-link">${esc(data.genre)}</span></td></tr>
        <tr><th>Occupations</th><td>${esc(data.occupations)}</td></tr>
        <tr><th>Years active</th><td class="mono">${data.startYear}–present</td></tr>
        <tr><th>Labels</th><td><span class="wiki-link">${esc(data.label)}</span></td></tr>
        <tr><th>Listeners</th><td class="mono">${fmtCompact(data.listeners)}/mo</td></tr>
        <tr><th>Fandom</th><td>${esc(data.fandom)}</td></tr>
        <tr><th>Net worth est.</th><td class="mono">${fmtMoney(data.netWorth)}</td></tr>
        <tr><th>Awards</th><td>${data.awards.length} wins</td></tr>
      </table>
    </aside></div>`;
  } else if (wikiSubTab === 'talk') {
    body = `<h2 class="wiki-h2">Talk:${esc(data.name)}</h2><p style="font-size:.9rem;color:#54595d;">Wikipedia editors are discussing chart eligibility, RIAA updates, and era summaries for <strong>${esc(data.name)}</strong>. This article is rated <strong>Good Article</strong> quality with live Billboard sync active.</p>`;
  } else if (wikiSubTab === 'edit') {
    body = isPlayer ? `<div class="wiki-edit-box"><h2 class="wiki-h2">Editing ${esc(data.name)}</h2><div class="grid-2" style="gap:12px;margin-bottom:12px;"><div><label>Age</label><input id="wikiEditAge" type="number" min="14" max="99" value="${data.age}" /></div><div><label>Occupations</label><input id="wikiEditOcc" value="${esc(data.occupations)}" /></div></div><div style="margin-bottom:12px;"><label>Biography</label><textarea id="wikiEditBio" rows="5">${esc(data.bio)}</textarea></div><div style="display:flex;gap:8px;"><button class="btn btn-sm" onclick="saveWikiEdit()">Publish changes</button><button class="btn btn-ghost btn-sm" onclick="wikiSubTab='article';renderAll();">Cancel</button></div></div>` : `<p style="font-size:.9rem;color:#54595d;">This article is semi-protected. You can only edit your own artist page.</p>`;
  } else {
    body = `<h2 class="wiki-h2">${esc(data.name)}: Revision history</h2><ul class="wiki-list">${state.industry.careerLog.slice(0,12).map(l=>`<li><span class="mono" style="color:#54595d;">${fmtDateStr(l.date)}</span> — <strong>${esc(l.title)}</strong>: ${esc(l.desc)}</li>`).join('') || '<li>Initial article created.</li>'}</ul>`;
  }

  return `<div style="display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:10px;"><button class="btn btn-ghost btn-sm" onclick="activeAppId=null;renderAll();">← Apps</button><span class="muted" style="font-size:.82rem;">Wikipedia</span></div>
  <div class="wiki-shell">
    <div class="wiki-masthead">
      <div class="wiki-brand"><div class="wiki-globe">🌐</div><div><div class="wiki-wordmark">WIKIPEDIA</div><div class="wiki-tagline">The Free Encyclopedia</div></div></div>
      <div class="wiki-search-wrap"><span class="wiki-search-icon">🔍</span><input placeholder="Search artist on Wikipedia..." oninput="filterWikiPills(this.value)" onkeydown="handleWikiSearchKey(event)" /></div>
    </div>
    <div id="wikiPillsBar" class="wiki-pills-bar">
      <button class="wiki-pill ${isPlayer?'active':''}" data-name="${esc(state.artist.name)}" onclick="wikiSelectedArtist='__player__';wikiSubTab='article';renderAll();">${esc(state.artist.name)} (You)</button>
      ${pills.map(n=>`<button class="wiki-pill ${!isPlayer && wikiSelectedArtist===n?'active':''}" data-name="${esc(n)}" onclick="wikiSelectedArtist=${JSON.stringify(n)};wikiSubTab='article';renderAll();">${esc(n)}</button>`).join('')}
    </div>
    <div class="wiki-navtabs">
      <div class="wiki-navgroup"><button class="wiki-tab ${wikiSubTab==='article'?'active':''}" onclick="wikiSubTab='article';renderAll();">Article</button><button class="wiki-tab ${wikiSubTab==='talk'?'active':''}" onclick="wikiSubTab='talk';renderAll();">Talk</button></div>
      <div class="wiki-navgroup"><button class="wiki-tab ${wikiSubTab==='article'?'active':''}" onclick="wikiSubTab='article';renderAll();">Read</button><button class="wiki-tab ${wikiSubTab==='edit'?'active':''}" onclick="wikiSubTab='edit';renderAll();">Edit</button><button class="wiki-tab ${wikiSubTab==='history'?'active':''}" onclick="wikiSubTab='history';renderAll();">View history</button></div>
    </div>
    <div class="wiki-page"><h1 class="wiki-title">${esc(data.name)}</h1><div class="wiki-subline">From Wikipedia, the free encyclopedia · ${dateDisp}</div>${body}</div>
  </div>`;
}

const _origRenderSingleApp = renderSingleApp;
renderSingleApp = function(id) {
  if (id === 'wikipedia') return renderWikipediaApp();
  if (id === 'management') {
    const a = state.artist, m = state.industry.management;
    const manager = MANAGER_TIERS.find(t => t.id === m.managerId);
    const hireLocked = m.lastHiredMonth === getManagementMonthKey();
    const autoOn = m.autoPitchEnabled !== false, autoLog = m.autoPitchedLog || [];
    const pitchable = state.catalog.tracks.filter(t => !m.pitchedTrackIds.includes(t.id) && !(state.industry.radioCampaigns || []).some(c => c.remainingWeeks > 0 && c.targetId === t.id));
    return `<div style="display:flex;align-items:center;gap:12px;"><button class="btn btn-ghost btn-sm" onclick="activeAppId=null;renderAll();">← Apps</button><h2>🤝 Management</h2></div>
      ${manager ? `<div class="card" style="margin-bottom:16px;border-color:#8b5cf6;">
        <div class="card-hd">
          <div><span class="badge" style="background:#8b5cf6;color:#fff;">ACTIVE MANAGER</span><h3 style="margin-top:6px;">${manager.name}</h3><div class="muted" style="font-size:.78rem;">Auto-pitches eligible singles & album lead tracks to best-fit radio on hire, release, monthly renewal, and every Friday.</div></div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;"><button class="btn btn-ghost btn-sm" onclick="toggleManagerAutoPitch()">Auto-Pitch: ${autoOn?'ON':'OFF'}</button><button class="btn btn-sm" onclick="runManagerAutoPitch(false)">Auto-Pitch Now</button><button class="btn btn-danger btn-sm" onclick="endManagerContract()">End Contract</button></div>
        </div>
        <div class="grid-3" style="margin-bottom:12px;"><div class="list-row"><span>Retainer</span><strong class="mono">${fmtMoney(manager.monthlyFee)}/mo</strong></div><div class="list-row"><span>Radio Pitches</span><strong class="mono">${m.radioPitches}/${manager.radioPitches}</strong></div><div class="list-row"><span>Brand Deals</span><strong class="mono">${m.brandDeals}/${manager.brandDeals}</strong></div></div>
        <div class="list-stack" style="margin-bottom:10px;">${autoLog.slice(0,5).map(l=>`<div class="list-row" style="padding:8px 12px;"><div><strong>📻 ${esc(l.trackTitle)}</strong> <span class="muted" style="font-size:.76rem;">· ${esc(l.tierName)} (${esc(l.formatName)})</span></div><span class="muted mono" style="font-size:.72rem;">${fmtDateStr(l.date).slice(5)}</span></div>`).join('') || '<div class="muted" style="font-size:.78rem;">No auto-pitches logged yet — drop a single/album or click "Auto-Pitch Now".</div>'}</div>
        ${pitchable.length && m.radioPitches < manager.radioPitches ? `<div style="border-top:1px solid var(--border);padding-top:10px;"><label>Manual Override Pitch (Optional)</label><div class="list-stack">${pitchable.slice(0,3).map(t=>`<div class="list-row" style="padding:8px 12px;"><strong>${esc(t.title)}</strong><div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;"><select id="managerRadioTier_${t.id}" style="width:auto;">${RADIO_TIERS.map(rt=>`<option value="${rt.id}">${rt.name} (${fmtMoney(rt.cost)})</option>`).join('')}</select><select id="managerRadioFormat_${t.id}" style="width:auto;">${RADIO_FORMATS.map(rf=>`<option value="${rf.id}" ${rf.id===getRecommendedRadioFormat(t.genre)?'selected':''}>${rf.name}</option>`).join('')}</select><button class="btn btn-sm" onclick="managerPitchRadio('${t.id}')">Pitch</button></div></div>`).join('')}</div></div>` : ''}
      </div>` : ''}
      <div class="card" style="margin-bottom:16px;"><div class="card-hd"><h3>Manager Tiers</h3></div><div class="grid-2">${MANAGER_TIERS.map(t=>`<div class="list-row" style="flex-direction:column;align-items:flex-start;"><strong>${t.name} · ${fmtMoney(t.monthlyFee)}/mo</strong><div class="muted" style="font-size:.76rem;">${t.radioPitches} auto radio pitches · ${t.brandDeals} brand deals/mo</div><button class="btn btn-sm" style="width:100%;" ${manager||hireLocked||a.cash<t.monthlyFee?'disabled':''} onclick="hireManager('${t.id}')">${manager?.id===t.id?'Current':'Hire'}</button></div>`).join('')}</div></div>
      <div class="card"><div class="card-hd"><h3>Brand Deals</h3></div><div class="list-stack">${BRAND_DEALS.map(brand=>{const ok=a.popularity>=brand.minPop&&a.monthlyListeners>=brand.minListeners,active=m.activeBrandDeals.find(d=>d.brandId===brand.id);return `<div class="list-row"><div><strong>${esc(brand.name)}</strong><div class="muted" style="font-size:.74rem;">Req Pop ${brand.minPop} · ${fmtCompact(brand.minListeners)} listeners</div></div><button class="btn btn-sm" ${!manager||!ok||active||m.brandDeals>=(manager?.brandDeals||0)?'disabled':''} onclick="signBrandDeal('${brand.id}')">${active?'Active':`Sign (${fmtMoney(getBrandDealPayout(brand))}/mo)`}</button></div>`;}).join('')}</div></div>`;
  }
  return _origRenderSingleApp(id);
};

// 9. UPGRADED SPOTIFY / APPLE MUSIC / SONG-SEARCH GRABBER
function fetchJsonp(url, ms = 6000) {
  return new Promise((resolve, reject) => {
    const cb = '__cl_jsonp_' + Date.now() + '_' + Math.random().toString(16).slice(2, 7);
    const script = document.createElement('script');
    let done = false;
    const cleanup = () => {
      clearTimeout(timer);
      delete window[cb];
      if (script.parentNode) script.parentNode.removeChild(script);
    };
    const timer = setTimeout(() => {
      if (done) return; done = true; cleanup(); reject(new Error('timeout'));
    }, ms);
    window[cb] = (data) => {
      if (done) return; done = true; cleanup(); resolve(data);
    };
    script.onerror = () => {
      if (done) return; done = true; cleanup(); reject(new Error('jsonp error'));
    };
    script.src = url + (url.includes('?') ? '&' : '?') + 'callback=' + cb;
    document.head.appendChild(script);
  });
}

function normalizeOembedData(raw) {
  if (!raw) return null;
  const data = typeof raw === 'string' ? JSON.parse(raw) : raw;
  if (data && data.contents) return normalizeOembedData(data.contents);
  const src = data && data.data ? data.data : data;
  const title = src && (src.title || '').trim();
  const coverUrl = (src && (src.thumbnail_url || (src.image && src.image.url) || '')) || '';
  if (!title || src.error) return null;
  const cleanTitle = title.replace(/\s*\|\s*Spotify$/i, '').replace(/\s*-\s*song and lyrics by\s+.+$/i, '').trim();
  return { title: cleanTitle || title, coverUrl };
}

async function fetchItunesJsonp(raw) {
  const s = String(raw || '').trim();
  const amSong = s.match(/music\.apple\.com\/[^?#]*[?&]i=(\d+)/i);
  const amId = s.match(/music\.apple\.com\/[^?#]*\/(\d{6,})/i);
  let res;
  if (amSong) res = await fetchJsonp(`https://itunes.apple.com/lookup?id=${amSong[1]}`);
  else if (amId) res = await fetchJsonp(`https://itunes.apple.com/lookup?id=${amId[1]}`);
  else res = await fetchJsonp(`https://itunes.apple.com/search?term=${encodeURIComponent(s)}&media=music&limit=1`);
  const hit = res && res.results && res.results[0];
  if (!hit) throw new Error('No match found.');
  const title = (hit.trackName || hit.collectionName || '').trim();
  const art = (hit.artworkUrl100 || '').replace('100x100bb', '600x600bb');
  const durationSecs = hit.trackTimeMillis ? Math.max(60, Math.min(599, Math.round(hit.trackTimeMillis / 1000))) : null;
  if (!title) throw new Error('No title returned.');
  return { title, coverUrl: art, durationSecs };
}

fetchSpotifyLink = async function(rawUrl) {
  const input = String(rawUrl || '').trim();
  if (!input) throw new Error('Paste a Spotify link, Apple Music link, or type "Song Name Artist".');

  if (/music\.apple\.com/i.test(input) || (!/spotify\.com|spotify:|spotify\.link/i.test(input) && !/^https?:\/\//i.test(input))) {
    return await fetchItunesJsonp(input);
  }

  const m = input.match(/open\.spotify\.com\/(?:intl-[a-z-]+\/)?(?:embed\/)?(track|album)\/([A-Za-z0-9]+)/i)
         || input.match(/spotify:(track|album):([A-Za-z0-9]+)/i);
  const targetUrl = m ? `https://open.spotify.com/${m[1].toLowerCase()}/${m[2]}` : input;
  const oembedUrl = `https://open.spotify.com/oembed?url=${encodeURIComponent(targetUrl)}`;

  const attempts = [
    `https://api.allorigins.win/get?url=${encodeURIComponent(oembedUrl)}`,
    `https://api.codetabs.com/v1/proxy?quest=${encodeURIComponent(oembedUrl)}`,
    `https://corsproxy.io/?${encodeURIComponent(oembedUrl)}`,
    `https://api.allorigins.win/raw?url=${encodeURIComponent(oembedUrl)}`,
    `https://noembed.com/embed?url=${encodeURIComponent(targetUrl)}`,
    `https://api.microlink.io/?url=${encodeURIComponent(targetUrl)}`
  ].map(async (url) => {
    const json = await fetchJsonWithTimeout(url, 6500);
    const parsed = normalizeOembedData(json);
    if (!parsed) throw new Error('Invalid response');
    return parsed;
  });

  try {
    return await Promise.any(attempts);
  } catch {
    throw new Error('Spotify proxies blocked this request — try typing "Song Title Artist" or paste an Apple Music link instead!');
  }
};

// 10. SPOTIFY REAL DURATION + BATCH ALBUM TRACKLIST IMPORTER
function extractSpotifyMeta(raw) {
  const s = String(raw || '').trim();
  const m = s.match(/open\.spotify\.com\/(?:intl-[a-z-]+\/)?(?:embed\/)?(track|album)\/([A-Za-z0-9]+)/i)
         || s.match(/spotify:(track|album):([A-Za-z0-9]+)/i);
  if (!m) return null;
  return { type: m[1].toLowerCase(), id: m[2] };
}

function clampDurSecs(ms) {
  const n = Number(ms);
  if (!Number.isFinite(n) || n < 10000) return null;
  return Math.max(60, Math.min(599, Math.round(n / 1000)));
}

async function fetchTextTimeout(url, ms = 6000) {
  const ctrl = new AbortController();
  const t = setTimeout(() => ctrl.abort(), ms);
  try {
    const res = await fetch(url, { signal: ctrl.signal });
    if (!res.ok) throw new Error('HTTP ' + res.status);
    return await res.text();
  } finally { clearTimeout(t); }
}

function unwrapProxyText(raw) {
  const trimmed = String(raw || '').trim();
  if (trimmed.startsWith('{')) {
    try {
      const j = JSON.parse(trimmed);
      if (j && typeof j.contents === 'string') return j.contents;
    } catch {}
  }
  return trimmed;
}

function parseSpotifyEmbedEntity(html) {
  const m = html.match(/<script id="__NEXT_DATA__"[^>]*>([\s\S]*?)<\/script>/i);
  if (m) {
    try {
      const json = JSON.parse(m[1]);
      const ent = json?.props?.pageProps?.state?.data?.entity;
      if (ent) return ent;
    } catch {}
  }
  return null;
}

async function fetchSpotifyEmbed(type, id) {
  const embedUrl = `https://open.spotify.com/embed/${type}/${id}`;
  const urls = [
    `https://api.allorigins.win/raw?url=${encodeURIComponent(embedUrl)}`,
    `https://api.codetabs.com/v1/proxy?quest=${encodeURIComponent(embedUrl)}`,
    `https://corsproxy.io/?${encodeURIComponent(embedUrl)}`,
    `https://api.allorigins.win/get?url=${encodeURIComponent(embedUrl)}`
  ];
  const tries = urls.map(async (url) => {
    const html = unwrapProxyText(await fetchTextTimeout(url, 6500));
    const ent = parseSpotifyEmbedEntity(html);
    if (ent) return { ent, html };
    if (type === 'track') {
      const dm = html.match(/"duration"\s*:\s*(\d{4,7})/) || html.match(/"duration_ms"\s*:\s*(\d{4,7})/);
      if (dm) return { ent: { duration: Number(dm[1]) }, html };
    }
    throw new Error('No embed entity');
  });
  try { return await Promise.any(tries); } catch { return null; }
}

function fetchItunesJsonpSafe(url, ms = 6000) {
  return new Promise((resolve) => {
    const cb = '__cl_it_' + Date.now() + '_' + Math.random().toString(16).slice(2, 7);
    const script = document.createElement('script');
    let done = false;
    const finish = (val) => {
      if (done) return; done = true;
      clearTimeout(timer);
      delete window[cb];
      if (script.parentNode) script.parentNode.removeChild(script);
      resolve(val);
    };
    const timer = setTimeout(() => finish(null), ms);
    window[cb] = (data) => finish(data);
    script.onerror = () => finish(null);
    script.src = url + (url.includes('?') ? '&' : '?') + 'callback=' + cb;
    document.head.appendChild(script);
  });
}

function extractArtistFromMicrolink(json) {
  const desc = (json && json.data && json.data.description) || '';
  const m = desc.match(/on Spotify\.\s*([^·|]+?)\s*·/i);
  return m ? m[1].trim() : '';
}

async function fetchItunesTrackDuration(title, artist = '') {
  const term = [title, artist].filter(Boolean).join(' ').trim();
  if (!term) return null;
  const data = await fetchItunesJsonpSafe(`https://itunes.apple.com/search?term=${encodeURIComponent(term)}&media=music&entity=song&limit=5`);
  const list = (data && data.results) || [];
  const lowT = title.toLowerCase(), lowA = artist.toLowerCase();
  const hit = list.find(r => (r.trackName || '').toLowerCase() === lowT && (!lowA || (r.artistName || '').toLowerCase().includes(lowA)))
           || list.find(r => (r.trackName || '').toLowerCase() === lowT)
           || list[0];
  return hit && hit.trackTimeMillis ? clampDurSecs(hit.trackTimeMillis) : null;
}

async function fetchItunesAlbumTracks(queryOrId, isId = false, country = 'us') {
  let colId = isId ? queryOrId : null;
  if (!colId) {
    const search = await fetchItunesJsonpSafe(`https://itunes.apple.com/search?term=${encodeURIComponent(queryOrId)}&media=music&entity=album&country=${country}&limit=3`);
    const col = search && search.results && search.results[0];
    if (!col || !col.collectionId) return null;
    colId = col.collectionId;
  }
  const lookup = await fetchItunesJsonpSafe(`https://itunes.apple.com/lookup?id=${colId}&country=${country}&entity=song`);
  const results = (lookup && lookup.results) || [];
  const albumInfo = results.find(r => r.wrapperType === 'collection') || results[0];
  const tracks = results
    .filter(r => r.wrapperType === 'track' && r.trackName)
    .map(r => ({ title: r.trackName.trim(), secs: clampDurSecs(r.trackTimeMillis) || 195 }));
  if (!tracks.length) return null;
  return {
    title: albumInfo?.collectionName || 'Album',
    coverUrl: (albumInfo?.artworkUrl100 || '').replace('100x100bb', '600x600bb'),
    tracks
  };
}

const _baseFetchSpotifyLink2 = fetchSpotifyLink;
fetchSpotifyLink = async function(rawUrl) {
  const input = String(rawUrl || '').trim();
  const meta = extractSpotifyMeta(input);
  if (!meta) return await _baseFetchSpotifyLink2(input);

  const targetUrl = `https://open.spotify.com/${meta.type}/${meta.id}`;
  const [info, embedRes] = await Promise.all([
    _baseFetchSpotifyLink2(targetUrl),
    meta.type === 'track' ? fetchSpotifyEmbed('track', meta.id) : Promise.resolve(null)
  ]);

  let durationSecs = info.durationSecs || (embedRes?.ent?.duration ? clampDurSecs(embedRes.ent.duration) : null);
  if (!durationSecs && meta.type === 'track' && info.title) {
    let artist = '';
    try {
      const ml = await fetchJsonWithTimeout(`https://api.microlink.io/?url=${encodeURIComponent(targetUrl)}`, 3500);
      artist = extractArtistFromMicrolink(ml);
    } catch {}
    durationSecs = await fetchItunesTrackDuration(info.title, artist);
  }
  return { ...info, durationSecs };
};

importSpotifyToStudio = async function() {
  const inp = document.getElementById('spStudioLink');
  if (!inp) return;
  try {
    showToast('Fetching Spotify info...');
    const info = await fetchSpotifyLink(inp.value);
    studioState.title = info.title;
    studioState.pendingCoverUrl = info.coverUrl || '';
    if (info.durationSecs) {
      studioState.mins = Math.floor(info.durationSecs / 60);
      studioState.secs = info.durationSecs % 60;
    }
    renderAll();
    const durTag = info.durationSecs ? ` (${fmtDur(info.durationSecs)})` : '';
    showToast(info.coverUrl ? `✅ Imported "${info.title}"${durTag} + cover art!` : `✅ Imported "${info.title}"${durTag}.`);
  } catch (err) { showToast(err.message); }
};

async function fetchAlbumTracklist(rawInput) {
  const input = String(rawInput || '').trim();
  if (!input) throw new Error('Paste a Spotify/Apple Music album link or type an album name.');

  const sp = extractSpotifyMeta(input);
  if (sp) {
    const embedRes = await fetchSpotifyEmbed(sp.type, sp.id);
    const ent = embedRes?.ent;

    if (sp.type === 'track') {
      const info = await fetchSpotifyLink(input);
      return { title: info.title, coverUrl: info.coverUrl || '', tracks: [{ title: info.title, secs: info.durationSecs || 195 }] };
    }

    if (ent && Array.isArray(ent.trackList) && ent.trackList.length) {
      const tracks = ent.trackList
        .filter(t => t && (t.title || t.name))
        .map(t => ({ title: String(t.title || t.name).trim(), secs: clampDurSecs(t.duration) || 195 }));
      const coverUrl = ent.coverArt?.sources?.[0]?.url || ent.visualIdentity?.image?.[0]?.url || '';
      if (tracks.length) return { title: ent.name || ent.title || 'Album', coverUrl, tracks };
    }

    const targetUrl = `https://open.spotify.com/album/${sp.id}`;
    const spInfo = await _baseFetchSpotifyLink2(targetUrl).catch(() => null);
    if (spInfo && spInfo.title) {
      let artist = '';
      try {
        const ml = await fetchJsonWithTimeout(`https://api.microlink.io/?url=${encodeURIComponent(targetUrl)}`, 3500);
        artist = extractArtistFromMicrolink(ml);
      } catch {}
      const itAlb = await fetchItunesAlbumTracks([spInfo.title, artist].filter(Boolean).join(' '), false);
      if (itAlb) return { title: spInfo.title, coverUrl: spInfo.coverUrl || itAlb.coverUrl, tracks: itAlb.tracks };
    }
    throw new Error('Could not read tracks from that Spotify album. Try the Apple Music link or type "Album Name Artist".');
  }

  const ccMatch = input.match(/music\.apple\.com\/([a-z]{2})\//i);
  const country = ccMatch ? ccMatch[1].toLowerCase() : 'us';
  const amAlb = input.match(/music\.apple\.com\/[^?#]*\/album\/[^/]*\/(\d+)/i);
  if (amAlb) {
    const itAlb = await fetchItunesAlbumTracks(amAlb[1], true, country);
    if (itAlb) return itAlb;
    throw new Error('No tracks found for that Apple Music album.');
  }

  if (!/^https?:\/\//i.test(input)) {
    const itAlb = await fetchItunesAlbumTracks(input, false, country);
    if (itAlb) return itAlb;
    throw new Error(`No album found for "${input}".`);
  }

  throw new Error('Paste a Spotify/Apple Music album link or type "Album Name Artist".');
}

async function importAlbumToBatch(overrideRaw) {
  const inp = document.getElementById('spBatchLink');
  const raw = (overrideRaw !== undefined ? overrideRaw : (inp ? inp.value : '')).trim();
  if (!raw) return showToast('Paste an album link or type an album name first.');
  try {
    showToast('Gathering album tracklist...');
    const album = await fetchAlbumTracklist(raw);
    const lines = album.tracks.map(t => `${t.title} - ${fmtDur(t.secs)}`);
    studioState.batchText = lines.join('\n');
    if (album.coverUrl) studioState.pendingCoverUrl = album.coverUrl;
    renderAll();
    const note = lines.length > 20 ? ' (Studio records first 20 at once)' : '';
    showToast(`✅ Loaded ${lines.length} songs from "${album.title}"${note}!`);
  } catch (err) { showToast(err.message); }
}

function handleBatchPaste(ev) {
  const pasted = (ev.clipboardData || window.clipboardData)?.getData('text') || '';
  if (/open\.spotify\.com\/|spotify:(album|track):|music\.apple\.com\//i.test(pasted.trim())) {
    ev.preventDefault();
    importAlbumToBatch(pasted.trim());
  }
}

const _origRenderStudioBatch = renderStudio;
renderStudio = function() {
  const html = _origRenderStudioBatch();
  if (studioState.mode !== 'batch') return html;
  const bar = `<div style="margin-bottom:12px;">
    <label>Import Album Tracklist (Spotify / Apple Music Link or Album Name)</label>
    <div style="display:flex; gap:8px; align-items:center;">
      <input id="spBatchLink" placeholder="Paste Spotify/Apple Music album link or type album name..." />
      <button type="button" class="btn btn-ghost btn-sm" onclick="importAlbumToBatch()">Import Album</button>
    </div>
  </div>`;
  return html
    .replace('<div style="margin-bottom:12px;"><label>Tracklist (One per line)</label>', `${bar}<div style="margin-bottom:12px;"><label>Tracklist (One per line — or paste album link directly below)</label>`)
    .replace('id="batchInput" rows="4"', 'id="batchInput" rows="6" onpaste="handleBatchPaste(event)"');
};

// ============================================================
// WEALTH HUB APP — TAB 1: STOCKS (26) · TAB 2: ASSETS & CATALOGS (22)
// Paste at the very bottom of releases.js (after the last };)
// ============================================================

(function injectWealthStyles() {
  if (document.getElementById('chartline-wealth-css')) return;
  const s = document.createElement('style');
  s.id = 'chartline-wealth-css';
  s.textContent = `
    .wl-hero{background:linear-gradient(125deg,#0f172a 0%,#101827 55%,rgba(16,185,129,.16) 100%);border:1px solid rgba(16,185,129,.3);border-radius:16px;padding:20px 22px}
    .wl-tabs{display:flex;gap:8px;background:var(--surface-2);border:1px solid var(--border);border-radius:12px;padding:4px;width:fit-content}
    .wl-tab{background:transparent;border:none;color:var(--muted);padding:9px 18px;border-radius:9px;font-family:'Outfit',sans-serif;font-weight:700;font-size:.9rem;cursor:pointer;transition:.14s}
    .wl-tab.active{background:var(--accent);color:var(--accent-fg)}
    .wl-split{display:grid;grid-template-columns:1.35fr 1fr;gap:16px;align-items:start}
    @media(max-width:960px){.wl-split{grid-template-columns:1fr}}
    .wl-stock-row{display:grid;grid-template-columns:72px 1fr 94px 96px;gap:10px;align-items:center;padding:10px 12px;border-radius:10px;background:var(--surface-2);border:1px solid var(--border);cursor:pointer;transition:.12s}
    .wl-stock-row:hover{border-color:var(--border-strong);background:var(--surface-3)}
    .wl-stock-row.selected{border-color:var(--accent);background:var(--accent-soft)}
    .wl-ticker-pill{font-family:'JetBrains Mono',monospace;font-weight:800;font-size:.78rem;padding:5px 8px;border-radius:7px;background:rgba(255,255,255,.07);color:var(--text);text-align:center}
    .wl-detail{background:var(--surface);border:1px solid var(--border-strong);border-radius:16px;padding:18px;position:sticky;top:76px}
    .wl-chart-box{background:#0b0e14;border:1px solid var(--border);border-radius:12px;padding:12px 12px 8px;margin:12px 0}
    .wl-qbtns{display:flex;flex-wrap:wrap;gap:6px;margin:8px 0 10px}
    .wl-asset-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(275px,1fr));gap:14px}
    .wl-asset-card{background:var(--surface-2);border:1px solid var(--border);border-radius:14px;padding:16px;display:flex;flex-direction:column;justify-content:space-between;gap:12px}
    .wl-asset-card.owned{border-color:rgba(16,185,129,.45);background:linear-gradient(155deg,var(--surface-2),rgba(16,185,129,.06))}
    .wl-asset-top{display:flex;justify-content:space-between;align-items:flex-start;gap:10px}
    .wl-asset-ico{width:44px;height:44px;border-radius:12px;background:var(--surface-3);display:flex;align-items:center;justify-content:center;font-size:1.35rem;flex-shrink:0}
  `;
  document.head.appendChild(s);
})();

// Add Wealth Hub app icon right next to Forbes
if (typeof APPS_LIST !== 'undefined' && !APPS_LIST.some(a => a.id === 'wealth')) {
  const fIdx = APPS_LIST.findIndex(a => a.id === 'forbes');
  const wlApp = { id: 'wealth', name: 'Wealth Hub', cat: 'Career', icon: '🏦', bg: 'linear-gradient(135deg,#065f46,#10b981)', fg: '#ffffff' };
  if (fIdx >= 0) APPS_LIST.splice(fIdx + 1, 0, wlApp);
  else APPS_LIST.push(wlApp);
}

// 26 STOCK COMPANIES
const WL_STOCKS = [
  // Music Labels & Publishing
  { ticker:'UMG',   name:'Universal Music Group', sector:'Music',     price:26.40, vol:0.022, drift:0.0005, div:0.021, desc:'World’s largest record label (Republic, Interscope).' },
  { ticker:'SONM',  name:'Sony Music Ent.',       sector:'Music',     price:88.50, vol:0.020, drift:0.0005, div:0.014, desc:'Global major behind Columbia, RCA & Epic.' },
  { ticker:'WMG',   name:'Warner Music Group',    sector:'Music',     price:33.20, vol:0.026, drift:0.0004, div:0.023, desc:'Major label home to Atlantic & Warner Records.' },
  { ticker:'HYBE',  name:'HYBE Labels',           sector:'Music',     price:142.0, vol:0.038, drift:0.0007, div:0.006, desc:'K-Pop powerhouse & global entertainment group.' },
  { ticker:'UMGP',  name:'Universal Publishing',  sector:'Music',     price:54.80, vol:0.018, drift:0.0004, div:0.026, desc:'Songwriting & global publishing rights catalog.' },
  { ticker:'RSVR',  name:'Reservoir Media',       sector:'Music',     price:9.60,  vol:0.031, drift:0.0004, div:0.018, desc:'Independent music catalog & royalty acquirer.' },

  // Streaming & Social
  { ticker:'SPOT',  name:'Spotify Technology',    sector:'Streaming', price:418.0, vol:0.034, drift:0.0007, div:0.000, desc:'World’s largest music streaming platform.' },
  { ticker:'AAPL',  name:'Apple Inc.',            sector:'Streaming', price:228.5, vol:0.019, drift:0.0006, div:0.005, desc:'Apple Music, iPhone, Shazam & services giant.' },
  { ticker:'GOOGL', name:'Alphabet (YouTube)',    sector:'Streaming', price:184.2, vol:0.022, drift:0.0006, div:0.005, desc:'YouTube, YouTube Music & global video ads.' },
  { ticker:'AMZN',  name:'Amazon Music & Cloud',  sector:'Streaming', price:212.4, vol:0.024, drift:0.0006, div:0.000, desc:'Prime Music, vinyl retail, Twitch & AWS.' },
  { ticker:'TME',   name:'Tencent Music',         sector:'Streaming', price:13.80, vol:0.036, drift:0.0004, div:0.015, desc:'Leading Asian streaming & karaoke network.' },
  { ticker:'SIRI',  name:'SiriusXM Holdings',     sector:'Streaming', price:24.90, vol:0.029, drift:0.0002, div:0.041, desc:'Satellite radio & Pandora audio platform.' },
  { ticker:'META',  name:'Meta (Instagram)',      sector:'Streaming', price:586.0, vol:0.030, drift:0.0007, div:0.004, desc:'Instagram Reels, music discovery & social ads.' },

  // Touring & Live Events
  { ticker:'LYV',   name:'Live Nation Ent.',      sector:'Touring',   price:134.5, vol:0.028, drift:0.0006, div:0.000, desc:'Ticketmaster parent & global arena promoter.' },
  { ticker:'MSGE',  name:'MSG Entertainment',     sector:'Touring',   price:39.40, vol:0.025, drift:0.0004, div:0.000, desc:'Madison Square Garden & flagship venues.' },
  { ticker:'SPHR',  name:'Sphere Entertainment',  sector:'Touring',   price:46.70, vol:0.044, drift:0.0006, div:0.000, desc:'Next-gen immersive residency arenas.' },
  { ticker:'CTSE',  name:'CTS Eventim',           sector:'Touring',   price:96.20, vol:0.023, drift:0.0005, div:0.016, desc:'Europe’s largest ticketing & festival promoter.' },

  // Luxury, Fashion & Beauty
  { ticker:'LVMUY', name:'LVMH (Louis Vuitton)',  sector:'Luxury',    price:148.6, vol:0.024, drift:0.0005, div:0.022, desc:'Louis Vuitton, Dior, Fenty & luxury spirits.' },
  { ticker:'NKE',   name:'Nike Inc.',             sector:'Luxury',    price:82.40, vol:0.026, drift:0.0003, div:0.019, desc:'Global sneaker & artist collab powerhouse.' },
  { ticker:'ADS',   name:'Adidas AG',             sector:'Luxury',    price:236.0, vol:0.027, drift:0.0004, div:0.011, desc:'Sportswear & celebrity streetwear icon.' },
  { ticker:'EL',    name:'Estée Lauder',          sector:'Luxury',    price:76.80, vol:0.032, drift:0.0002, div:0.025, desc:'Prestige beauty, MAC, La Mer & fragrances.' },
  { ticker:'PPRUY', name:'Kering (Gucci)',        sector:'Luxury',    price:29.50, vol:0.030, drift:0.0002, div:0.032, desc:'Gucci, Saint Laurent & Balenciaga group.' },

  // Index Funds & Safe Bonds
  { ticker:'SPY',   name:'S&P 500 Index ETF',     sector:'Funds',     price:594.0, vol:0.011, drift:0.0005, div:0.013, desc:'Top 500 US companies. Steady wealth park.' },
  { ticker:'QQQ',   name:'Nasdaq 100 Tech ETF',   sector:'Funds',     price:512.0, vol:0.015, drift:0.0006, div:0.006, desc:'Top 100 tech, streaming & media leaders.' },
  { ticker:'MUBD',  name:'US Treasury Bond ETF',  sector:'Funds',     price:102.0, vol:0.003, drift:0.0001, div:0.048, desc:'Ultra-safe bond fund with 4.8% yield.' },
  { ticker:'GLD',   name:'Gold Bullion Trust',    sector:'Funds',     price:246.0, vol:0.010, drift:0.0003, div:0.000, desc:'Safe-haven physical gold hedge.' }
];

// 22 REAL ESTATE, JETS, YACHTS & RIVAL ARTIST CATALOGS
const WL_ASSETS = [
  // Real Estate & Mansions (9)
  { id:'re_hollywood', cat:'realestate', icon:'🏡', name:'Hollywood Hills Modern Villa',    loc:'Los Angeles, CA',      price:4500000,   wkRate:0.0012, upkeep:4500,   prestige:2, desc:'Glass-walled hillside estate with recording suite.' },
  { id:'re_miami',     cat:'realestate', icon:'🌴', name:'Miami Star Island Waterfront',    loc:'Miami Beach, FL',      price:12000000,  wkRate:0.0013, upkeep:11000,  prestige:4, desc:'Private gated island mansion with dock.' },
  { id:'re_nyc',       cat:'realestate', icon:'🌆', name:'Tribeca Sky Penthouse',           loc:'New York, NY',         price:18500000,  wkRate:0.0011, upkeep:15000,  prestige:5, desc:'Full-floor Manhattan skyline penthouse & terrace.' },
  { id:'re_london',    cat:'realestate', icon:'🏛️', name:'Mayfair Georgian Townhouse',      loc:'London, UK',           price:22000000,  wkRate:0.0010, upkeep:16500,  prestige:5, desc:'Historic 6-story residence in central London.' },
  { id:'re_bev',       cat:'realestate', icon:'🏰', name:'Beverly Hills Historic Estate',   loc:'Beverly Hills, CA',    price:26000000,  wkRate:0.0012, upkeep:22000,  prestige:6, desc:'Gated 2-acre mansion with pool house & cinema.' },
  { id:'re_como',      cat:'realestate', icon:'⛰️', name:'Lake Como Italian Villa',         loc:'Lombardy, Italy',      price:34000000,  wkRate:0.0011, upkeep:24000,  prestige:7, desc:'18th-century lakeside villa & private boat house.' },
  { id:'re_malibu',    cat:'realestate', icon:'🌊', name:'Malibu Cliffside Compound',       loc:'Malibu, CA',           price:38000000,  wkRate:0.0013, upkeep:28000,  prestige:7, desc:'Oceanfront architectural masterpiece above the surf.' },
  { id:'re_belair',    cat:'realestate', icon:'👑', name:'Bel-Air Mega-Compound',           loc:'Bel-Air, CA',          price:85000000,  wkRate:0.0012, upkeep:58000,  prestige:10, desc:'30,000 sq ft billionaire compound + 4 studios.' },
  { id:'re_island',    cat:'realestate', icon:'🏝️', name:'Private Bahamian Island',         loc:'Exuma Cays, Bahamas',  price:145000000, wkRate:0.0014, upkeep:95000,  prestige:14, desc:'40-acre private island with airstrip & resort.' },

  // Private Jets & Yachts (6)
  { id:'lx_cit',       cat:'luxury',     icon:'🛩️', name:'Citation Latitude Midsize Jet',   loc:'Aviation',             price:19000000,  wkRate:-0.0005, upkeep:18000, prestige:4, desc:'Fast regional tour jet (9 passengers).' },
  { id:'lx_yacht65',   cat:'luxury',     icon:'🛥️', name:'65m Mediterranean Superyacht',    loc:'Monaco / St. Barts',   price:62000000,  wkRate:-0.0004, upkeep:48000, prestige:8, desc:'6 VIP cabins, helipad, deck pool & spa.' },
  { id:'lx_g650',      cat:'luxury',     icon:'✈️', name:'Gulfstream G650ER Ultra-Long',    loc:'Aviation',             price:68000000,  wkRate:-0.0003, upkeep:38000, prestige:9, desc:'Nonstop NY → Tokyo ultra-long-range icon.' },
  { id:'lx_global',    cat:'luxury',     icon:'🛫', name:'Bombardier Global 7500',          loc:'Aviation',             price:78000000,  wkRate:-0.0003, upkeep:42000, prestige:10, desc:'Master bedroom suite in the sky.' },
  { id:'lx_a320',      cat:'luxury',     icon:'🌐', name:'Custom Tour Airbus A320neo',      loc:'World Tour Fleet',     price:118000000, wkRate:-0.0004, upkeep:72000, prestige:12, desc:'Move your entire band, glam & crew globally.' },
  { id:'lx_yacht95',   cat:'luxury',     icon:'🚢', name:'95m Custom Oceanco Megayacht',    loc:'International Waters', price:210000000, wkRate:-0.0003, upkeep:125000,prestige:16, desc:'Billionaire-class floating palace & studio.' },

  // Rival Artist Catalogs / Masters (7) — pay real weekly royalties!
  { id:'cat_indie',    cat:'catalogs',   icon:'🎸', name:'2010s Indie-Alt Masters Vault',   loc:'110 tracks',           price:8000000,   wkRate:0.0004, wkRoyalty:44000,   prestige:3, desc:'Festival evergreens with steady Spotify tail.' },
  { id:'cat_boombap',  cat:'catalogs',   icon:'🎤', name:'90s Boom-Bap Hip-Hop Catalog',    loc:'165 tracks',           price:18000000,  wkRate:0.0005, wkRoyalty:108000,  prestige:5, desc:'Golden-era classics licensed across film & TV.' },
  { id:'cat_country',  cat:'catalogs',   icon:'🤠', name:'Classic Country Icon Publishing', loc:'240 songs',            price:32000000,  wkRate:0.0004, wkRoyalty:192000,  prestige:6, desc:'Timeless radio & sync staples with low decay.' },
  { id:'cat_pop2000',  cat:'catalogs',   icon:'💿', name:'2000s Pop Anthems Masters',       loc:'190 tracks',           price:55000000,  wkRate:0.0006, wkRoyalty:335000,  prestige:8, desc:'Billion-stream throwback hits & wedding staples.' },
  { id:'cat_latin',    cat:'catalogs',   icon:'🔥', name:'Global Latin Megahits Catalog',   loc:'210 tracks',           price:85000000,  wkRate:0.0008, wkRoyalty:530000,  prestige:10, desc:'Fast-growing worldwide streaming juggernaut.' },
  { id:'cat_80s',      cat:'catalogs',   icon:'🎹', name:'80s Synth-Pop Legends Archive',   loc:'310 tracks',           price:130000000, wkRate:0.0006, wkRoyalty:820000,  prestige:12, desc:'Massive global syncs, commercials & nostalgia.' },
  { id:'cat_rock',     cat:'catalogs',   icon:'⚡', name:'Arena Rock Immortal Masters',     loc:'420 tracks',           price:260000000, wkRate:0.0007, wkRoyalty:1680000, prestige:16, desc:'Trophy-tier catalog generating stadium-level cash.' }
];

let wlTab = 'stocks'; // 'stocks' | 'assets'
let wlSector = 'All';
let wlAssetCat = 'all';
let wlSelectedTicker = 'SPOT';

function wlEnsureState(s) {
  if (!s) return;
  s.industry.wealth ||= { stocks: {}, holdings: {}, ownedAssets: {}, drip: true, totalDividends: 0, totalRoyalties: 0, totalUpkeep: 0, news: [] };
  const w = s.industry.wealth;
  w.stocks ||= {}; w.holdings ||= {}; w.ownedAssets ||= {}; w.news ||= [];
  w.drip ??= true; w.totalDividends ||= 0; w.totalRoyalties ||= 0; w.totalUpkeep ||= 0;
  WL_STOCKS.forEach(def => {
    if (!w.stocks[def.ticker]) {
      // Seed 24 points of mini price history
      let p = def.price * rand(0.91, 1.05);
      const hist = [];
      for (let i = 0; i < 24; i++) {
        p = Math.max(1.5, p * (1 + def.drift + rand(-def.vol, def.vol) * 0.65));
        hist.push(Math.round(p * 100) / 100);
      }
      w.stocks[def.ticker] = { price: hist[hist.length - 1], prevPrice: hist[hist.length - 2] || hist[0], basePrice: def.price, history: hist };
    }
  });
}

const _wlOrigMigrateState = migrateState;
migrateState = function(s) {
  s = _wlOrigMigrateState(s);
  wlEnsureState(s);
  return s;
};

function wlGetPortfolioValues() {
  wlEnsureState(state);
  const w = state.industry.wealth;
  let stocksVal = 0, stocksCost = 0;
  Object.entries(w.holdings).forEach(([ticker, h]) => {
    const st = w.stocks[ticker];
    if (st && h.shares > 0) {
      stocksVal += st.price * h.shares;
      stocksCost += (h.avgCost || st.price) * h.shares;
    }
  });
  let realEstateVal = 0, luxuryVal = 0, acqCatalogsVal = 0;
  Object.entries(w.ownedAssets).forEach(([id, rec]) => {
    const def = WL_ASSETS.find(a => a.id === id);
    if (!def) return;
    if (def.cat === 'realestate') realEstateVal += rec.value;
    else if (def.cat === 'luxury') luxuryVal += rec.value;
    else if (def.cat === 'catalogs') acqCatalogsVal += rec.value;
  });
  return {
    stocksVal: Math.round(stocksVal),
    stocksCost: Math.round(stocksCost),
    stocksPL: Math.round(stocksVal - stocksCost),
    realEstateVal: Math.round(realEstateVal),
    luxuryVal: Math.round(luxuryVal),
    acqCatalogsVal: Math.round(acqCatalogsVal),
    totalAssets: Math.round(realEstateVal + luxuryVal + acqCatalogsVal),
    grandTotal: Math.round(stocksVal + realEstateVal + luxuryVal + acqCatalogsVal)
  };
}

// Sync Wealth Hub directly into Forbes Net Worth
const _wlOrigForbes = getPlayerForbesBreakdown;
getPlayerForbesBreakdown = function() {
  const base = _wlOrigForbes();
  const pv = wlGetPortfolioValues();
  return {
    ...base,
    stocksVal: pv.stocksVal,
    realEstateVal: pv.realEstateVal,
    luxuryVal: pv.luxuryVal,
    acqCatalogsVal: pv.acqCatalogsVal,
    wealthVal: pv.grandTotal,
    total: Math.round(base.total + pv.grandTotal)
  };
};

// Daily stock simulation
function wlTickStocksDaily() {
  wlEnsureState(state);
  const w = state.industry.wealth;
  const activeTour = state.industry.activeTour && state.industry.activeTour.stage === 'active';
  const lblName = state.industry.labelContract?.name || '';
  const marketMood = Math.random() < 0.03 ? rand(-0.045, -0.015) : Math.random() < 0.04 ? rand(0.015, 0.045) : rand(-0.004, 0.004);
  if (Math.abs(marketMood) >= 0.022) {
    w.news.unshift({ date: state.meta.date, text: marketMood > 0 ? '📈 Market Rally: Investors surge into music, streaming & entertainment equities.' : '📉 Market Pullback: Broad selloff hits entertainment and tech stocks.' });
    w.news = w.news.slice(0, 12);
  }

  WL_STOCKS.forEach(def => {
    const st = w.stocks[def.ticker];
    st.prevPrice = st.price;
    let careerNudge = 0;
    if (activeTour && (def.ticker === 'LYV' || def.ticker === 'MSGE')) careerNudge += 0.003;
    if (lblName.includes('Republic') || lblName.includes('Interscope')) { if (def.ticker === 'UMG') careerNudge += 0.002; }
    if (lblName.includes('Columbia') && def.ticker === 'SONM') careerNudge += 0.002;
    if (lblName.includes('Atlantic') && def.ticker === 'WMG') careerNudge += 0.002;
    // Soft mean reversion prevents infinite runaway or $0 collapse
    const ratio = st.price / st.basePrice;
    const rev = ratio > 2.8 ? -0.005 : ratio < 0.35 ? 0.006 : 0;
    const pct = def.drift + marketMood * (def.sector === 'Funds' ? 0.45 : 0.85) + careerNudge + rev + rand(-def.vol, def.vol);
    st.price = Math.max(1.25, Math.round(st.price * (1 + pct) * 100) / 100);
    st.history.push(st.price);
    if (st.history.length > 30) st.history.shift();
  });
}

// Weekly Friday dividends, catalog royalties, asset appreciation & upkeep
function wlSettleWeekly() {
  wlEnsureState(state);
  const w = state.industry.wealth;
  let divTotal = 0;
  Object.entries(w.holdings).forEach(([ticker, h]) => {
    const def = WL_STOCKS.find(x => x.ticker === ticker);
    const st = w.stocks[ticker];
    if (!def || !st || h.shares <= 0 || !def.div) return;
    const payout = st.price * h.shares * (def.div / 52);
    if (w.drip) {
      h.shares += payout / st.price;
    } else {
      divTotal += payout;
    }
  });
  let royTotal = 0, upkeepTotal = 0;
  Object.entries(w.ownedAssets).forEach(([id, rec]) => {
    const def = WL_ASSETS.find(a => a.id === id);
    if (!def) return;
    const drift = def.wkRate * rand(0.65, 1.35);
    rec.value = Math.max(Math.round(def.price * 0.45), Math.round(rec.value * (1 + drift)));
    upkeepTotal += def.upkeep || 0;
    if (def.wkRoyalty) {
      royTotal += Math.round(def.wkRoyalty * rand(0.88, 1.15));
    }
  });
  const net = Math.round(divTotal + royTotal - upkeepTotal);
  if (weekAcc) {
    weekAcc.investmentRev += divTotal + royTotal;
    weekAcc.assetUpkeep += upkeepTotal;
  }
  state.artist.cash += net;
  w.totalDividends = Math.round((w.totalDividends || 0) + divTotal);
  w.totalRoyalties = Math.round((w.totalRoyalties || 0) + royTotal);
  w.totalUpkeep = Math.round((w.totalUpkeep || 0) + upkeepTotal);
}

const _wlOrigStepOneDay = stepOneDay;
stepOneDay = function() {
  if (state) wlTickStocksDaily();
  return _wlOrigStepOneDay();
};

const _wlOrigCloseTrackingWeek = closeTrackingWeek;
closeTrackingWeek = function(d, allowTourShows = true) {
  wlSettleWeekly();
  return _wlOrigCloseTrackingWeek(d, allowTourShows);
};

// Trade actions
function wlBuyStockDollars(ticker, dollars) {
  wlEnsureState(state);
  const w = state.industry.wealth, st = w.stocks[ticker];
  if (!st) return;
  const amt = Math.min(Math.max(0, Number(dollars) || 0), state.artist.cash);
  if (amt < 1) return showToast('Not enough cash to buy.');
  const shares = amt / st.price;
  const h = (w.holdings[ticker] ||= { shares: 0, avgCost: st.price });
  const prevVal = h.shares * h.avgCost;
  h.shares += shares;
  h.avgCost = (prevVal + amt) / h.shares;
  state.artist.cash -= Math.round(amt);
  saveCurrentSlot(); renderAll();
  showToast(`📈 Bought ${shares.toFixed(2)} shares of ${ticker} for ${fmtMoney(amt)}!`);
}

function wlBuyStockKeepReserve(ticker, reserveAmt) {
  const excess = Math.floor(state.artist.cash - reserveAmt);
  if (excess <= 0) return showToast(`Cash is already at or below ${fmtMoney(reserveAmt)}.`);
  wlBuyStockDollars(ticker, excess);
}

function wlSellStockPct(ticker, pct) {
  wlEnsureState(state);
  const w = state.industry.wealth, st = w.stocks[ticker], h = w.holdings[ticker];
  if (!st || !h || h.shares <= 0) return showToast(`You don't own any ${ticker}.`);
  const sellShares = h.shares * pct;
  const proceeds = Math.round(sellShares * st.price);
  h.shares = pct >= 0.999 ? 0 : h.shares - sellShares;
  if (h.shares <= 0.0001) delete w.holdings[ticker];
  state.artist.cash += proceeds;
  saveCurrentSlot(); renderAll();
  showToast(`💵 Sold ${ticker} for ${fmtMoney(proceeds)}!`);
}

function wlBuyAsset(assetId) {
  wlEnsureState(state);
  const def = WL_ASSETS.find(a => a.id === assetId);
  if (!def) return;
  const w = state.industry.wealth;
  if (w.ownedAssets[assetId]) return showToast('You already own this!');
  if (state.artist.cash < def.price) return showToast(`Need ${fmtMoney(def.price)} to buy ${def.name}.`);
  state.artist.cash -= def.price;
  w.ownedAssets[assetId] = { id: assetId, value: def.price, boughtPrice: def.price, boughtDate: state.meta.date };
  state.artist.prestige = clamp(state.artist.prestige + def.prestige, 0, 100);
  addCareerLog(`Acquired: ${def.name}`, `Purchased for ${fmtMoney(def.price)} (+${def.prestige} Prestige).`);
  pushFeed('@PopBase', 'Pop Base', `💎 MOGUL MOVE: ${state.artist.name} just acquired "${def.name}" for ${fmtMoney(def.price)}!`, Math.round(state.artist.fans * 0.14) + 1200);
  saveCurrentSlot(); renderAll();
  showToast(`${def.icon} Bought "${def.name}" for ${fmtMoney(def.price)}!`);
}

function wlSellAsset(assetId) {
  wlEnsureState(state);
  const w = state.industry.wealth, rec = w.ownedAssets[assetId], def = WL_ASSETS.find(a => a.id === assetId);
  if (!rec || !def) return;
  const saleVal = Math.round(rec.value);
  state.artist.cash += saleVal;
  delete w.ownedAssets[assetId];
  addCareerLog(`Sold: ${def.name}`, `Liquidated for ${fmtMoney(saleVal)}.`);
  saveCurrentSlot(); renderAll();
  showToast(`💵 Sold "${def.name}" for ${fmtMoney(saleVal)}!`);
}

function wlSparkSvg(history, up, width = 92, height = 30) {
  if (!history || history.length < 2) return '';
  const min = Math.min(...history), max = Math.max(...history);
  const span = Math.max(0.01, max - min);
  const pts = history.map((v, i) => {
    const x = (i / (history.length - 1)) * width;
    const y = height - 3 - ((v - min) / span) * (height - 6);
    return `${x.toFixed(1)},${y.toFixed(1)}`;
  }).join(' ');
  const col = up ? '#10b981' : '#ef4444';
  return `<svg width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" style="overflow:visible;display:block;"><polyline fill="none" stroke="${col}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" points="${pts}"/></svg>`;
}

function wlBigChartSvg(history, up) {
  const width = 460, height = 135;
  if (!history || history.length < 2) return '';
  const min = Math.min(...history), max = Math.max(...history);
  const span = Math.max(0.01, max - min);
  const coords = history.map((v, i) => {
    const x = (i / (history.length - 1)) * width;
    const y = height - 10 - ((v - min) / span) * (height - 20);
    return `${x.toFixed(1)},${y.toFixed(1)}`;
  });
  const col = up ? '#10b981' : '#ef4444';
  const fillPts = `0,${height} ${coords.join(' ')} ${width},${height}`;
  return `<svg width="100%" height="${height}" viewBox="0 0 ${width} ${height}" preserveAspectRatio="none" style="display:block;">
    <polygon points="${fillPts}" fill="${col}" fill-opacity="0.14"/>
    <polyline fill="none" stroke="${col}" stroke-width="2.5" stroke-linejoin="round" points="${coords.join(' ')}"/>
  </svg>`;
}

function renderWealthApp() {
  wlEnsureState(state);
  const w = state.industry.wealth;
  const pv = wlGetPortfolioValues();
  const wkRoyalty = Object.keys(w.ownedAssets).reduce((s, id) => s + (WL_ASSETS.find(a => a.id === id)?.wkRoyalty || 0), 0);
  const wkUpkeep = Object.keys(w.ownedAssets).reduce((s, id) => s + (WL_ASSETS.find(a => a.id === id)?.upkeep || 0), 0);

  let tabHtml = '';
  if (wlTab === 'stocks') {
    const sectors = ['All','Music','Streaming','Touring','Luxury','Funds','Owned'];
    const filtered = WL_STOCKS.filter(def => {
      if (wlSector === 'Owned') return (w.holdings[def.ticker]?.shares || 0) > 0;
      return wlSector === 'All' || def.sector === wlSector;
    });
    const selDef = WL_STOCKS.find(d => d.ticker === wlSelectedTicker) || WL_STOCKS[0];
    const selSt = w.stocks[selDef.ticker];
    const selHold = w.holdings[selDef.ticker];
    const selVal = selHold ? selHold.shares * selSt.price : 0;
    const selPL = selHold ? selVal - selHold.shares * selHold.avgCost : 0;
    const selUp = selSt.price >= (selSt.history[0] || selSt.prevPrice);
    const dayPct = selSt.prevPrice ? (((selSt.price - selSt.prevPrice) / selSt.prevPrice) * 100) : 0;
    const hi = Math.max(...selSt.history), lo = Math.min(...selSt.history);

    tabHtml = `
      ${w.news.length ? `<div class="ticker mono" style="margin-bottom:12px;"><span class="badge badge-accent">MARKET</span><span>${esc(w.news[0].text)}</span></div>` : ''}
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:12px;">
        <div class="pill-tabs">${sectors.map(sec => `<button class="pill-tab ${wlSector===sec?'active':''}" onclick="wlSector='${sec}';renderAll();">${sec}</button>`).join('')}</div>
        <button class="btn btn-ghost btn-sm" onclick="state.industry.wealth.drip=!state.industry.wealth.drip;saveCurrentSlot();renderAll();">DRIP Reinvest: ${w.drip ? 'ON' : 'OFF'}</button>
      </div>
      <div class="wl-split">
        <div class="list-stack" style="max-height:68vh;overflow-y:auto;padding-right:4px;">
          ${filtered.length === 0 ? `<div class="card"><p class="muted">You don't own any stocks yet — click any company to invest!</p></div>` : filtered.map(def => {
            const st = w.stocks[def.ticker], hold = w.holdings[def.ticker];
            const chg = st.prevPrice ? ((st.price - st.prevPrice) / st.prevPrice) * 100 : 0;
            const up = chg >= 0;
            return `<div class="wl-stock-row ${wlSelectedTicker===def.ticker?'selected':''}" onclick="wlSelectedTicker='${def.ticker}';renderAll();">
              <div class="wl-ticker-pill">${def.ticker}</div>
              <div style="min-width:0;">
                <div style="font-weight:700;font-size:.88rem;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${esc(def.name)}</div>
                <div class="muted" style="font-size:.72rem;">${def.sector}${def.div ? ` · ${(def.div*100).toFixed(1)}% div` : ''}${hold?.shares ? ` · <strong style="color:var(--accent);">${fmtCompact(hold.shares * st.price)}</strong>` : ''}</div>
              </div>
              <div>${wlSparkSvg(st.history, st.price >= st.history[0])}</div>
              <div class="mono" style="text-align:right;">
                <div style="font-weight:700;">$${st.price.toFixed(2)}</div>
                <div style="font-size:.74rem;color:${up?'var(--green)':'var(--red)'};">${up?'+':''}${chg.toFixed(2)}%</div>
              </div>
            </div>`;
          }).join('')}
        </div>

        <div class="wl-detail">
          <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px;">
            <div>
              <div class="badge badge-accent">${selDef.ticker} · ${selDef.sector}</div>
              <h3 style="margin-top:6px;">${esc(selDef.name)}</h3>
              <div class="muted" style="font-size:.78rem;">${esc(selDef.desc)}</div>
            </div>
            <div class="mono" style="text-align:right;">
              <div style="font-size:1.4rem;font-weight:800;">$${selSt.price.toFixed(2)}</div>
              <div style="font-size:.78rem;color:${dayPct>=0?'var(--green)':'var(--red)'};">${dayPct>=0?'+':''}${dayPct.toFixed(2)}% today</div>
            </div>
          </div>

          <div class="wl-chart-box">
            ${wlBigChartSvg(selSt.history, selUp)}
            <div class="mono muted" style="display:flex;justify-content:space-between;font-size:.7rem;margin-top:6px;">
              <span>30d Low: $${lo.toFixed(2)}</span>
              <span>Yield: ${(selDef.div*100).toFixed(1)}%/yr</span>
              <span>30d High: $${hi.toFixed(2)}</span>
            </div>
          </div>

          <div class="grid-2" style="gap:8px;margin-bottom:12px;">
            <div class="list-row" style="padding:10px;"><span class="muted" style="font-size:.72rem;">YOUR POSITION</span><strong class="mono">${fmtMoney(selVal)}</strong></div>
            <div class="list-row" style="padding:10px;"><span class="muted" style="font-size:.72rem;">UNREALIZED P/L</span><strong class="mono" style="color:${selPL>=0?'var(--green)':'var(--red)'};">${selPL>=0?'+':''}${fmtMoney(selPL)}</strong></div>
          </div>

          <label>Quick Buy (${fmtMoney(state.artist.cash)} Cash Available)</label>
          <div class="wl-qbtns">
            <button class="btn btn-sm" onclick="wlBuyStockDollars('${selDef.ticker}',10000)">$10K</button>
            <button class="btn btn-sm" onclick="wlBuyStockDollars('${selDef.ticker}',100000)">$100K</button>
            <button class="btn btn-sm" onclick="wlBuyStockDollars('${selDef.ticker}',1000000)">$1M</button>
            <button class="btn btn-sm" onclick="wlBuyStockDollars('${selDef.ticker}',Math.floor(state.artist.cash*0.25))">25%</button>
            <button class="btn btn-sm" onclick="wlBuyStockDollars('${selDef.ticker}',Math.floor(state.artist.cash*0.5))">50%</button>
            <button class="btn btn-sm" onclick="wlBuyStockDollars('${selDef.ticker}',state.artist.cash)">MAX</button>
          </div>

          <div style="display:flex;gap:6px;margin-bottom:12px;">
            <input id="wlCustomAmt" type="number" min="100" step="1000" placeholder="Custom $ amount..." />
            <button class="btn btn-sm" onclick="wlBuyStockDollars('${selDef.ticker}', Number(document.getElementById('wlCustomAmt').value))">Buy</button>
          </div>

          <label>Park Excess Cash (One-Click Clear)</label>
          <div class="wl-qbtns">
            <button class="btn btn-ghost btn-sm" onclick="wlBuyStockKeepReserve('${selDef.ticker}',100000)">Keep $100K</button>
            <button class="btn btn-ghost btn-sm" onclick="wlBuyStockKeepReserve('${selDef.ticker}',1000000)">Keep $1M</button>
            <button class="btn btn-ghost btn-sm" onclick="wlBuyStockKeepReserve('${selDef.ticker}',10000000)">Keep $10M</button>
          </div>

          ${selHold?.shares > 0 ? `
            <label style="margin-top:8px;">Sell ${selDef.ticker} (${selHold.shares.toFixed(2)} shares)</label>
            <div class="wl-qbtns" style="margin-bottom:0;">
              <button class="btn btn-danger btn-sm" onclick="wlSellStockPct('${selDef.ticker}',0.25)">Sell 25%</button>
              <button class="btn btn-danger btn-sm" onclick="wlSellStockPct('${selDef.ticker}',0.5)">Sell 50%</button>
              <button class="btn btn-danger btn-sm" onclick="wlSellStockPct('${selDef.ticker}',1)">Sell All</button>
            </div>
          ` : ''}
        </div>
      </div>
    `;
  } else {
    const shown = WL_ASSETS.filter(a => {
      if (wlAssetCat === 'owned') return !!w.ownedAssets[a.id];
      return wlAssetCat === 'all' || a.cat === wlAssetCat;
    });
    tabHtml = `
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:14px;">
        <div class="pill-tabs">
          ${[['all','All'],['realestate','Mansions & Real Estate'],['luxury','Jets & Yachts'],['catalogs','Artist Catalogs'],['owned',`Owned (${Object.keys(w.ownedAssets).length})`]].map(([id,nm]) =>
            `<button class="pill-tab ${wlAssetCat===id?'active':''}" onclick="wlAssetCat='${id}';renderAll();">${nm}</button>`
          ).join('')}
        </div>
        <div class="mono muted" style="font-size:.8rem;">Weekly Royalties: <strong style="color:var(--green);">+${fmtMoney(wkRoyalty)}</strong> · Upkeep: <strong style="color:var(--red);">-${fmtMoney(wkUpkeep)}</strong></div>
      </div>
      <div class="wl-asset-grid">
        ${shown.length === 0 ? `<div class="card"><p class="muted">You haven't bought any assets yet.</p></div>` : shown.map(def => {
          const rec = w.ownedAssets[def.id];
          const curVal = rec ? rec.value : def.price;
          const canBuy = state.artist.cash >= def.price;
          const catBadge = def.cat === 'realestate' ? 'Real Estate' : def.cat === 'luxury' ? 'Jet / Yacht' : 'Artist Catalog';
          return `<div class="wl-asset-card ${rec?'owned':''}">
            <div>
              <div class="wl-asset-top">
                <div style="display:flex;gap:10px;align-items:center;">
                  <div class="wl-asset-ico">${def.icon}</div>
                  <div>
                    <span class="badge ${rec?'badge-green':''}">${rec ? 'OWNED' : catBadge}</span>
                    <div style="font-weight:800;font-size:.94rem;margin-top:4px;">${esc(def.name)}</div>
                    <div class="muted" style="font-size:.73rem;">${esc(def.loc)}</div>
                  </div>
                </div>
              </div>
              <div class="muted" style="font-size:.78rem;margin-top:10px;">${esc(def.desc)}</div>
              <div class="mono" style="display:flex;flex-wrap:wrap;gap:10px;margin-top:10px;font-size:.74rem;">
                <span>+${def.prestige} Prestige</span>
                ${def.wkRoyalty ? `<span style="color:var(--green);">+${fmtMoney(def.wkRoyalty)}/wk royalties</span>` : ''}
                ${def.upkeep ? `<span style="color:var(--red);">-${fmtMoney(def.upkeep)}/wk upkeep</span>` : ''}
              </div>
            </div>
            <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;border-top:1px solid var(--border);padding-top:10px;">
              <div>
                <div class="muted" style="font-size:.66rem;text-transform:uppercase;">${rec ? 'Current Value' : 'Purchase Price'}</div>
                <strong class="mono" style="font-size:1.02rem;">${fmtMoney(curVal)}</strong>
              </div>
              ${rec
                ? `<button class="btn btn-danger btn-sm" onclick="wlSellAsset('${def.id}')">Sell (${fmtCompact(curVal)})</button>`
                : `<button class="btn btn-sm" ${!canBuy?'disabled':''} onclick="wlBuyAsset('${def.id}')">${canBuy ? 'Buy Now' : 'Need Cash'}</button>`
              }
            </div>
          </div>`;
        }).join('')}
      </div>
    `;
  }

  return `
    <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:4px;">
      <button class="btn btn-ghost btn-sm" onclick="activeAppId=null;renderAll();">← Apps</button>
      <button class="btn btn-ghost btn-sm" onclick="openAppDirect('forbes')">💵 View Forbes Rank</button>
    </div>
    <div class="wl-hero">
      <div class="card-hd" style="margin-bottom:14px;">
        <div>
          <div class="badge badge-green" style="margin-bottom:6px;">WEALTH & INVESTMENTS</div>
          <h2>${esc(state.artist.name)} · Wealth Hub</h2>
          <div class="muted" style="font-size:.82rem;">Park excess cash into 26 global stocks, mansions, private jets, superyachts, and rival artist catalogs.</div>
        </div>
        <div class="wl-tabs">
          <button class="wl-tab ${wlTab==='stocks'?'active':''}" onclick="wlTab='stocks';renderAll();">📈 Stocks</button>
          <button class="wl-tab ${wlTab==='assets'?'active':''}" onclick="wlTab='assets';renderAll();">🏰 Assets & Catalogs</button>
        </div>
      </div>
      <div class="grid-4">
        <div class="kpi"><div class="lbl">Liquid Cash</div><div class="val mono" style="color:var(--green);">${fmtMoney(state.artist.cash)}</div></div>
        <div class="kpi"><div class="lbl">Stock Portfolio</div><div class="val mono">${fmtMoney(pv.stocksVal)}</div><div class="sub mono" style="color:${pv.stocksPL>=0?'var(--green)':'var(--red)'};">${pv.stocksPL>=0?'+':''}${fmtMoney(pv.stocksPL)} P/L</div></div>
        <div class="kpi"><div class="lbl">Assets & Catalogs</div><div class="val mono">${fmtMoney(pv.totalAssets)}</div><div class="sub">${Object.keys(w.ownedAssets).length} owned</div></div>
        <div class="kpi"><div class="lbl">Total Forbes Worth</div><div class="val mono" style="color:var(--accent);">${fmtCompact(getPlayerForbesBreakdown().total)}</div><div class="sub">Cash + Stocks + Assets + Career</div></div>
      </div>
    </div>
    ${tabHtml}
  `;
}

const _wlOrigRenderSingleApp = renderSingleApp;
renderSingleApp = function(id) {
  if (id === 'wealth') return renderWealthApp();
  return _wlOrigRenderSingleApp(id);
};
// ============================================================
// CEO LABEL -> WEALTH HUB STOCK MARKET INTEGRATION
// Paste at the very bottom of releases.js (after the last };)
// ============================================================

function wlMakeLabelTicker(name) {
  const cleaned = String(name || 'LABEL')
    .replace(/\b(records|record|label|labels|entertainment|music|group|inc|ltd|co)\b/gi, '')
    .replace(/[^a-zA-Z0-9]/g, '')
    .toUpperCase();
  let t = (cleaned || 'MYLB').slice(0, 4);
  if (t.length < 2) t = (t + 'LB').slice(0, 4);
  const taken = new Set(WL_STOCKS.filter(x => !x.isOwnLabel).map(x => x.ticker));
  while (taken.has(t)) t = t.slice(0, 3) + 'X';
  return t;
}

function wlGetCeoLabelValuation(lbl) {
  if (!lbl) return 0;
  return 500000 + Math.max(0, (lbl.totalProfit || 0) * 4) + ((lbl.roster && lbl.roster.length) || 0) * 1500000;
}

function wlSyncCeoLabelStock(s) {
  // Remove any previous save slot's label stock so slots never collide
  for (let i = WL_STOCKS.length - 1; i >= 0; i--) {
    if (WL_STOCKS[i].isOwnLabel) WL_STOCKS.splice(i, 1);
  }
  const lbl = s && s.industry && s.industry.ownedLabel;
  if (!lbl || !lbl.name) return null;

  const ticker = lbl.stockTicker || (lbl.stockTicker = wlMakeLabelTicker(lbl.name));
  const val = wlGetCeoLabelValuation(lbl);
  const basePrice = Math.max(10, Math.round((val / 100000) * 100) / 100);
  const rosterCount = (lbl.roster && lbl.roster.length) || 0;
  const hasPartner = !!lbl.partnerLabelId;
  const drift = 0.0005 + Math.min(0.0014, rosterCount * 0.00018) + (hasPartner ? 0.0003 : 0);

  const def = {
    ticker,
    name: `${lbl.name} (Your Label)`,
    sector: 'Music',
    price: basePrice,
    vol: 0.029,
    drift,
    div: rosterCount > 0 ? 0.018 : 0.005,
    isOwnLabel: true,
    desc: `Your CEO Record Label · ${rosterCount} signed artist(s)${lbl.ipoDone ? ' · Publicly Traded' : ' · Pre-IPO'}.`
  };
  WL_STOCKS.unshift(def);

  if (s.industry.wealth && s.industry.wealth.stocks) {
    if (!s.industry.wealth.stocks[ticker]) {
      let p = basePrice * rand(0.92, 1.04);
      const hist = [];
      for (let i = 0; i < 24; i++) {
        p = Math.max(2, p * (1 + drift + rand(-0.024, 0.024) * 0.6));
        hist.push(Math.round(p * 100) / 100);
      }
      s.industry.wealth.stocks[ticker] = {
        price: hist[hist.length - 1],
        prevPrice: hist[hist.length - 2] || hist[0],
        basePrice,
        history: hist
      };
    } else {
      s.industry.wealth.stocks[ticker].basePrice = basePrice;
    }
  }
  return def;
}

function wlLaunchLabelIpo() {
  const lbl = state && state.industry && state.industry.ownedLabel;
  if (!lbl) return showToast('Found your CEO Label first!');
  if (lbl.ipoDone) return showToast(`${lbl.name} is already publicly traded!`);
  wlSyncCeoLabelStock(state);
  const val = wlGetCeoLabelValuation(lbl);
  const cashRaised = Math.round(val * 0.25);
  lbl.ipoDone = true;
  lbl.publicPct = 25;
  state.artist.cash += cashRaised;
  state.artist.prestige = clamp(state.artist.prestige + 6, 0, 100);
  addCareerLog(`IPO Launched: ${lbl.name}`, `Took ${lbl.name} ($${lbl.stockTicker}) public, raising ${fmtMoney(cashRaised)} for 25% equity!`);
  pushFeed('@PopBase', 'Pop Base', `📈 BREAKING: ${state.artist.name} takes "${lbl.name}" ($${lbl.stockTicker}) public on the stock market, raising ${fmtMoney(cashRaised)}!`, Math.round(state.artist.fans * 0.16) + 2500);
  saveCurrentSlot();
  renderAll();
  showToast(`🚀 $${lbl.stockTicker} IPO live! Raised ${fmtMoney(cashRaised)} cash!`);
}

// Wrap Wealth Hub helpers so your label always stays synced
const _wlLblOrigEnsureState = wlEnsureState;
wlEnsureState = function(s) {
  _wlLblOrigEnsureState(s);
  wlSyncCeoLabelStock(s);
};

const _wlLblOrigTickDaily = wlTickStocksDaily;
wlTickStocksDaily = function() {
  if (state) wlSyncCeoLabelStock(state);
  _wlLblOrigTickDaily();
  const lbl = state && state.industry && state.industry.ownedLabel;
  if (lbl && lbl.stockTicker && state.industry.wealth?.stocks[lbl.stockTicker]) {
    const st = state.industry.wealth.stocks[lbl.stockTicker];
    const budgetBoost = ((lbl.marketingBudget || 0) + (lbl.playlistBudget || 0)) >= 40000 ? 0.0025 : 0;
    const profitNudge = (lbl.totalProfit || 0) > 0 ? 0.001 : -0.001;
    st.price = Math.max(2, Math.round(st.price * (1 + budgetBoost + profitNudge) * 100) / 100);
    st.history[st.history.length - 1] = st.price;
  }
};

// Keep Forbes accurate if you sell 25% via IPO (no double-counting)
const _wlLblOrigForbes = getPlayerForbesBreakdown;
getPlayerForbesBreakdown = function() {
  const b = _wlLblOrigForbes();
  const lbl = state && state.industry && state.industry.ownedLabel;
  if (lbl && lbl.ipoDone && lbl.publicPct) {
    const soldSlice = Math.round(b.labelVal * (lbl.publicPct / 100));
    return { ...b, labelVal: Math.max(0, b.labelVal - soldSlice), total: Math.max(0, b.total - soldSlice) };
  }
  return b;
};

// Auto-list immediately when founding a new CEO label
const _wlLblOrigFoundCeo = foundCeoLabel;
foundCeoLabel = function() {
  const had = !!state.industry.ownedLabel;
  _wlLblOrigFoundCeo();
  if (!had && state.industry.ownedLabel) {
    const def = wlSyncCeoLabelStock(state);
    if (def) {
      wlSelectedTicker = def.ticker;
      saveCurrentSlot();
      renderAll();
      showToast(`📈 ${state.industry.ownedLabel.name} is now listed on Wealth Hub as $${def.ticker}!`);
    }
  }
};

// Add IPO button inside Wealth Hub when viewing your CEO Label stock
const _wlLblOrigRenderWealth = renderWealthApp;
renderWealthApp = function() {
  if (state) wlSyncCeoLabelStock(state);
  let html = _wlLblOrigRenderWealth();
  const lbl = state && state.industry && state.industry.ownedLabel;
  if (wlTab === 'stocks' && lbl && lbl.stockTicker && wlSelectedTicker === lbl.stockTicker) {
    const ipoVal = Math.round(wlGetCeoLabelValuation(lbl) * 0.25);
    const banner = lbl.ipoDone
      ? `<div class="list-row" style="margin-bottom:10px;border-color:rgba(16,185,129,.45);padding:9px 12px;"><span style="font-size:.8rem;">🏛️ <strong>Public Company</strong> · You hold 75% founder stake (25% public float)</span><span class="badge badge-green">IPO LIVE</span></div>`
      : `<div class="list-row" style="margin-bottom:10px;border-color:rgba(230,184,92,.45);padding:9px 12px;gap:8px;"><div style="font-size:.78rem;"><strong>👑 Your CEO Label</strong> · Sell 25% equity in an IPO for <strong>${fmtMoney(ipoVal)}</strong></div><button class="btn btn-sm" onclick="wlLaunchLabelIpo()">Launch IPO</button></div>`;
    html = html.replace('<div class="wl-chart-box">', `${banner}<div class="wl-chart-box">`);
  }
  return html;
};
// ============================================================
// MAKE CEO LABEL STOCK IMPOSSIBLE TO MISS
// Paste at the very bottom of releases.js (after the last };)
// ============================================================
let wlLabelAutoFocused = false;

function wlOpenOwnLabelStock() {
  const lbl = state && state.industry && state.industry.ownedLabel;
  if (!lbl) return openAppDirect('ceo_label');
  const def = wlSyncCeoLabelStock(state);
  if (def) wlSelectedTicker = def.ticker;
  wlTab = 'stocks';
  wlSector = 'All';
  openAppDirect('wealth');
}

const _wlVisOrigRenderWealth = renderWealthApp;
renderWealthApp = function() {
  const lbl = state && state.industry && state.industry.ownedLabel;
  if (lbl) {
    const def = wlSyncCeoLabelStock(state);
    if (def && !wlLabelAutoFocused) {
      wlSelectedTicker = def.ticker;
      wlLabelAutoFocused = true;
    }
  }
  let html = _wlVisOrigRenderWealth();
  if (wlTab === 'stocks') {
    let pinBar = '';
    if (lbl && lbl.stockTicker && state.industry.wealth?.stocks?.[lbl.stockTicker]) {
      const st = state.industry.wealth.stocks[lbl.stockTicker];
      const ipoCash = Math.round(wlGetCeoLabelValuation(lbl) * 0.25);
      pinBar = `<div class="list-row" style="margin-bottom:12px;border-color:var(--accent);background:var(--accent-soft);padding:10px 14px;">
        <div><strong>👑 YOUR CEO LABEL: $${esc(lbl.stockTicker)}</strong> <span class="muted" style="font-size:.8rem;">· ${esc(lbl.name)} · <strong class="mono" style="color:var(--text);">$${st.price.toFixed(2)}/share</strong> · ${lbl.ipoDone ? 'Public (IPO Live)' : `Pre-IPO (${fmtMoney(ipoCash)} available)`}</span></div>
        <div style="display:flex;gap:6px;flex-wrap:wrap;">
          <button class="btn btn-ghost btn-sm" onclick="wlSelectedTicker='${lbl.stockTicker}';wlSector='All';renderAll();">Select $${esc(lbl.stockTicker)}</button>
          ${!lbl.ipoDone ? `<button class="btn btn-sm" onclick="wlLaunchLabelIpo()">Launch IPO</button>` : `<span class="badge badge-green">IPO LIVE</span>`}
        </div>
      </div>`;
    } else {
      pinBar = `<div class="list-row" style="margin-bottom:12px;border-color:rgba(255,255,255,.14);padding:10px 14px;">
        <div><strong>👑 Want your own label on the stock market?</strong> <span class="muted" style="font-size:.8rem;">Found a CEO Label ($500K) to list it here & launch an IPO.</span></div>
        <button class="btn btn-ghost btn-sm" onclick="openAppDirect('ceo_label')">Open CEO Label →</button>
      </div>`;
    }
    html = html.replace('<div class="wl-split">', `${pinBar}<div class="wl-split">`);
  }
  return html;
};

const _wlVisOrigRenderSingleApp = renderSingleApp;
renderSingleApp = function(id) {
  let html = _wlVisOrigRenderSingleApp(id);
  if (id === 'ceo_label' && state && state.industry && state.industry.ownedLabel) {
    const lbl = state.industry.ownedLabel;
    const def = wlSyncCeoLabelStock(state);
    const st = def && state.industry.wealth?.stocks?.[def.ticker];
    if (def && st) {
      const ipoCash = Math.round(wlGetCeoLabelValuation(lbl) * 0.25);
      const card = `<div class="card" style="border-color:rgba(16,185,129,.45);background:linear-gradient(120deg,var(--surface),rgba(16,185,129,.08));margin-bottom:14px;">
        <div class="card-hd" style="margin-bottom:0;">
          <div>
            <span class="badge badge-green">STOCK MARKET LISTING · $${esc(def.ticker)}</span>
            <h3 style="margin-top:4px;">${esc(lbl.name)} — <span class="mono">$${st.price.toFixed(2)}/share</span></h3>
            <div class="muted" style="font-size:.78rem;">${lbl.ipoDone ? 'Publicly traded · You hold 75% founder equity (25% float).' : `Private (Pre-IPO) · Launch an IPO to raise ${fmtMoney(ipoCash)} cash for 25% equity.`}</div>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            ${!lbl.ipoDone ? `<button class="btn btn-sm" onclick="wlLaunchLabelIpo()">Launch IPO (${fmtCompact(ipoCash)})</button>` : ''}
            <button class="btn btn-ghost btn-sm" onclick="wlOpenOwnLabelStock()">Trade $${esc(def.ticker)} →</button>
          </div>
        </div>
      </div>`;
      html = html.replace('</h2></div>', `</h2></div>${card}`);
    }
  }
  return html;
};
