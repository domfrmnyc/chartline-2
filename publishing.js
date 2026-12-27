// ============================================================
// CHARTLINE — PHASE 4: MUSIC PUBLISHING & IP (publishing.js)
// Publishing %, Split Sheets, Producer Points, Mechanical &
// Performance Royalties, Sample Clearance, Real-World Catalog
// Acquisitions, Publishing Admin / PRO & Royalty Statements.
// Runs cleanly on CLBus. Load RIGHT AFTER conglomerate.js.
// ============================================================

(function injectPubCss() {
  if (document.getElementById('cl-pub-css')) return;
  const s = document.createElement('style');
  s.id = 'cl-pub-css';
  s.textContent = `
    .pb-app{display:grid;gap:18px}
    .pb-hero{position:relative;overflow:hidden;background:radial-gradient(ellipse at 92% 0%,rgba(34,211,238,.2),transparent 35%),linear-gradient(135deg,#101927 0%,#0d121c 55%,#102b31 100%);border:1px solid rgba(103,232,249,.2);border-radius:22px;padding:26px;box-shadow:0 18px 55px rgba(0,0,0,.22)}
    .pb-hero:after{content:"";position:absolute;width:250px;height:250px;border:1px solid rgba(103,232,249,.09);border-radius:50%;right:-80px;top:-120px;box-shadow:0 0 0 24px rgba(103,232,249,.025),0 0 0 48px rgba(103,232,249,.02);pointer-events:none}
    .pb-app .pb-hero>.card-hd{position:relative;z-index:1;align-items:flex-start;gap:20px}
    .pb-app .pb-hero h2{font-size:clamp(1.35rem,2vw,1.9rem);letter-spacing:-.035em;margin:2px 0 6px}
    .pb-app .pill-tabs{display:flex;gap:7px;flex-wrap:wrap;justify-content:flex-end}
    .pb-app .pill-tab{border:1px solid rgba(255,255,255,.1);border-radius:999px;padding:8px 13px;background:rgba(255,255,255,.035);transition:all .18s ease}
    .pb-app .pill-tab:hover{border-color:rgba(103,232,249,.42);background:rgba(34,211,238,.08)}
    .pb-app .pill-tab.active{background:#67e8f9;color:#062127;border-color:#67e8f9;font-weight:800;box-shadow:0 5px 18px rgba(34,211,238,.16)}
    .pb-app>.grid-2,.pb-app>.grid-3{gap:14px}
    .pb-app>.grid-2>.card,.pb-app>.grid-3>.kpi,.pb-app>.card{border-radius:17px;border-color:rgba(255,255,255,.085);background:linear-gradient(145deg,rgba(25,31,44,.94),rgba(16,19,28,.96));box-shadow:0 8px 25px rgba(0,0,0,.12)}
    .pb-app>.grid-2>.card{padding:19px}
    .pb-app>.grid-2>.card:hover{border-color:rgba(103,232,249,.22)}
    .pb-rights-head{display:flex;justify-content:space-between;align-items:flex-end;gap:16px;flex-wrap:wrap;margin:2px 0 0}
    .pb-rights-head h3{font-size:1.16rem;margin-bottom:4px}
    .pb-rights-summary{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px}
    .pb-rights-stat{padding:16px 17px;border:1px solid rgba(255,255,255,.08);border-radius:15px;background:linear-gradient(140deg,rgba(26,34,48,.96),rgba(17,22,31,.96))}
    .pb-rights-stat .lbl{font-size:.68rem;text-transform:uppercase;letter-spacing:.1em;color:var(--muted);font-weight:800}
    .pb-rights-stat .val{font-size:clamp(1rem,1.5vw,1.35rem);margin-top:8px;line-height:1.15}
    .pb-rights-columns{display:grid;grid-template-columns:1fr 1fr;gap:14px;align-items:start}
    .pb-rights-panel{overflow:hidden;border:1px solid rgba(255,255,255,.085);border-radius:18px;background:linear-gradient(150deg,rgba(24,30,42,.96),rgba(14,18,27,.98))}
    .pb-rights-panel-head{display:flex;justify-content:space-between;align-items:center;gap:12px;padding:17px 18px;border-bottom:1px solid rgba(255,255,255,.07)}
    .pb-rights-panel-head h3{font-size:1rem}
    .pb-rights-list{display:grid;gap:0;max-height:620px;overflow:auto}
    .pb-rights-item{display:flex;align-items:center;justify-content:space-between;gap:14px;padding:13px 17px;border-bottom:1px solid rgba(255,255,255,.055)}
    .pb-rights-item:last-child{border-bottom:0}
    .pb-rights-item:hover{background:rgba(255,255,255,.025)}
    .pb-rights-main{min-width:0;display:flex;align-items:center;gap:11px}
    .pb-rights-art{width:39px;height:39px;flex:0 0 39px;border-radius:10px;display:grid;place-items:center;background:linear-gradient(135deg,rgba(34,211,238,.2),rgba(59,130,246,.12));border:1px solid rgba(103,232,249,.13);font-size:1rem}
    .pb-rights-title{font-weight:750;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
    .pb-rights-meta{font-size:.72rem;color:var(--muted);margin-top:3px}
    .pb-rights-numbers{text-align:right;white-space:nowrap}
    .pb-rights-numbers strong{display:block;font-size:.82rem}
    .pb-rights-numbers small{display:block;font-size:.68rem;color:var(--muted);margin-top:3px}
    .pb-album-block{border-bottom:1px solid rgba(255,255,255,.06)}
    .pb-album-block:last-child{border-bottom:0}
    .pb-album-label{display:flex;justify-content:space-between;gap:10px;padding:12px 17px;background:rgba(255,255,255,.025)}
    .pb-album-label strong{font-size:.81rem}
    .pb-album-label span{font-size:.69rem;color:var(--muted)}
    .pb-album-block .pb-rights-item{padding-left:26px}
    .pb-split-bar{display:flex;height:8px;border-radius:99px;overflow:hidden;background:#1f2937;margin:8px 0}
    .pb-seg-art{background:#10b981}.pb-seg-cw{background:#3b82f6}.pb-seg-pr{background:#f59e0b}.pb-seg-sold{background:#ef4444}
    .pb-stmt-row{display:grid;grid-template-columns:.85fr .8fr .8fr .8fr .9fr;gap:8px;align-items:center;padding:8px 10px;border-bottom:1px solid rgba(255,255,255,.06);font-size:.78rem}
    .pb-album-disclosure{border-bottom:1px solid rgba(255,255,255,.06)}
    .pb-album-disclosure:last-child{border-bottom:0}
    .pb-album-disclosure>summary{list-style:none;display:flex;align-items:center;gap:12px;padding:15px 17px;cursor:pointer;transition:background .16s ease}
    .pb-album-disclosure>summary::-webkit-details-marker{display:none}
    .pb-album-disclosure>summary:hover{background:rgba(255,255,255,.035)}
    .pb-album-cover{width:42px;height:42px;flex:0 0 42px;border:1px solid rgba(103,232,249,.16);border-radius:11px;display:grid;place-items:center;background:linear-gradient(145deg,rgba(34,211,238,.2),rgba(59,130,246,.11));font-size:1.05rem}
    .pb-album-disclosure-title{min-width:0;flex:1}
    .pb-album-disclosure-title strong{display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:.86rem}
    .pb-album-disclosure-title small{display:block;color:var(--muted);font-size:.7rem;margin-top:3px}
    .pb-album-caret{color:#67e8f9;font-size:1.05rem;transition:transform .18s ease}
    .pb-album-disclosure[open] .pb-album-caret{transform:rotate(180deg)}
    .pb-album-disclosure-body{border-top:1px solid rgba(255,255,255,.055);background:rgba(0,0,0,.12)}
    .pb-split-layout{display:grid;grid-template-columns:1fr 1fr;gap:14px;align-items:start}
    .pb-split-panel{overflow:hidden;border:1px solid rgba(255,255,255,.085);border-radius:18px;background:linear-gradient(150deg,rgba(24,30,42,.96),rgba(14,18,27,.98))}
    .pb-split-panel-head{padding:17px 18px;border-bottom:1px solid rgba(255,255,255,.07);display:flex;justify-content:space-between;align-items:center;gap:12px}
    .pb-split-panel-head h3{font-size:1rem}
    .pb-split-panel-head p{font-size:.72rem;color:var(--muted);margin-top:3px}
    .pb-split-list{max-height:680px;overflow:auto}
    .pb-split-track{padding:15px 17px;border-bottom:1px solid rgba(255,255,255,.055)}
    .pb-split-track:last-child{border-bottom:0}
    .pb-split-track-top{display:flex;justify-content:space-between;align-items:flex-start;gap:12px}
    .pb-split-track-title{min-width:0}
    .pb-split-track-title strong{display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
    .pb-split-track-title small{display:block;color:var(--muted);font-size:.7rem;margin-top:4px}
    .pb-split-actions{display:flex;gap:6px;flex-wrap:wrap;justify-content:flex-end}
    .pb-split-legend{display:flex;gap:7px 13px;flex-wrap:wrap;align-items:center;color:var(--muted);font-size:.69rem}
    .pb-split-legend span{white-space:nowrap}
    .pb-split-controls{display:flex;gap:8px;flex-wrap:wrap;margin-top:10px}
    .pb-split-controls>span{display:flex;align-items:center;gap:4px;padding:4px 7px;border:1px solid rgba(255,255,255,.06);border-radius:9px;background:rgba(255,255,255,.025);font-size:.68rem}
    .pb-split-controls .btn{min-width:23px}
    @media(max-width:920px){.pb-rights-summary{grid-template-columns:repeat(2,minmax(0,1fr))}.pb-rights-columns{grid-template-columns:1fr}}
    @media(max-width:680px){.pb-app .pb-hero{padding:18px}.pb-app .pb-hero>.card-hd{display:grid}.pb-app .pill-tabs{justify-content:flex-start}.pb-stmt-row{grid-template-columns:1fr .8fr .9fr}.pb-hide{display:none}.pb-rights-item{padding:11px 12px}.pb-rights-numbers small{white-space:normal}}
  `;
  document.head.appendChild(s);
})();

const PUB_ADMINS = [
  { id: 'self',     name: 'Self-Administered',         feePct: 0,  mult: 0.78, minPop: 0,  desc: 'Zero fees, but misses international mechanical & PRO royalties.' },
  { id: 'ascap',    name: 'ASCAP',                     feePct: 8,  mult: 1.00, minPop: 5,  desc: 'Standard US performance rights organization (PRO).' },
  { id: 'bmi',      name: 'BMI',                       feePct: 8,  mult: 1.02, minPop: 5,  desc: 'Strong pop, hip-hop & radio performance collection.' },
  { id: 'kobalt',   name: 'Kobalt Music Publishing',   feePct: 12, mult: 1.18, minPop: 30, desc: 'Fast global digital collection & transparent statements.' },
  { id: 'sony_pub', name: 'Sony Music Publishing',     feePct: 15, mult: 1.28, minPop: 50, desc: 'World’s largest publisher — elite global sync & rights power.' }
];

const PUB_SAMPLES = [
  { id: 'smp_70s',  name: '70s Classic Soul Vocal Loop',   fee: 35000, splitPct: 15, hype: 10, desc: 'Iconic throwback hook — instant nostalgia boost.' },
  { id: 'smp_90s',  name: '90s East Coast Drum Break',     fee: 22000, splitPct: 10, hype: 8,  desc: 'Crisp hip-hop groove with timeless radio appeal.' },
  { id: 'smp_80s',  name: '80s Synth-Pop Anthem Riff',     fee: 55000, splitPct: 20, hype: 14, desc: 'Massive TikTok/global pop recognition.' },
  { id: 'smp_2000', name: '2000s R&B Chorus Interpol.',    fee: 48000, splitPct: 18, hype: 12, desc: 'Built-in viral hook with high Shazam upside.' },
  { id: 'smp_latin',name: 'Classic Salsa Brass Sample',    fee: 28000, splitPct: 12, hype: 10, desc: 'Accelerates Latin America & Europe crossover.' }
];

const PUB_UI = { tab: 'rights' };

function ensurePubState(s) {
  if (!s) return;
  s.industry.publishingIP ||= {
    adminId: 'ascap',
    splits: {},       // { [trackId]: { artistPct, coWriterPct, producerPct, soldPct } }
    samples: [],      // [{ id, trackId, trackTitle, sampleName, cleared, splitPct, date }]
    stakes: [],       // [{ artistId, name, genre, pct, paid, totalEarned, date }]
    statements: [],   // [{ week, date, mech, perf, stakes, fee, net }]
    totals: { mech: 0, perf: 0, stakes: 0, fees: 0, net: 0 }
  };
  const p = s.industry.publishingIP;
  p.splits ||= {};
  p.samples ||= [];
  p.stakes ||= [];
  p.statements ||= [];
  p.totals ||= { mech: 0, perf: 0, stakes: 0, fees: 0, net: 0 };
}

function pubGetTrackSplit(t) {
  const p = state.industry.publishingIP;
  if (!p.splits[t.id]) {
    const cw = t.featuredArtist ? 15 : 0;
    const pr = t.quality >= 85 ? 10 : 5;
    p.splits[t.id] = { artistPct: 100 - cw - pr, coWriterPct: cw, producerPct: pr, soldPct: 0 };
  }
  return p.splits[t.id];
}

function pubGetTrackValue(t) {
  const sp = pubGetTrackSplit(t);
  const ownedPct = Math.max(0, sp.artistPct - sp.soldPct) / 100;
  const base = Math.max(12000, Math.round((t.totalStreams || 25000) * 0.009 + (t.quality || 50) * 900));
  return Math.round(base * ownedPct);
}

function pubGetTotalValue() {
  const p = state?.industry?.publishingIP;
  if (!p) return 0;
  const ownTracks = (state.catalog.tracks || []).reduce((sum, t) => sum + pubGetTrackValue(t), 0);
  const stakeVal = (p.stakes || []).reduce((sum, st) => sum + Math.round(st.paid * 1.08), 0);
  return ownTracks + stakeVal;
}

window.CLPub = {
  getValue: pubGetTotalValue,
  getUnclearedSamples() {
    ensurePubState(state);
    return state.industry.publishingIP.samples.filter(x => !x.cleared);
  }
};

// Actions
function pubSetAdmin(adminId) {
  ensurePubState(state);
  const def = PUB_ADMINS.find(a => a.id === adminId);
  if (!def) return;
  if (state.artist.popularity < def.minPop) return showToast(`Requires Popularity ${def.minPop}/100.`);
  state.industry.publishingIP.adminId = adminId;
  addCareerLog(`Publishing Admin: ${def.name}`, `Collection efficiency ${(def.mult * 100).toFixed(0)}% (${def.feePct}% fee).`);
  saveCurrentSlot(); renderAll();
  showToast(`📜 Switched publishing admin to ${def.name}!`);
}

function pubAdjustSplit(trackId, field, delta) {
  const t = state.catalog.tracks.find(x => x.id === trackId);
  if (!t) return;
  const sp = pubGetTrackSplit(t);
  const nextVal = clamp((sp[field] || 0) + delta, 0, 50);
  const diff = nextVal - (sp[field] || 0);
  if (sp.artistPct - diff < 15 || sp.artistPct - diff < sp.soldPct) return showToast('Must retain at least 15% (and above sold publishing).');
  sp[field] = nextVal;
  sp.artistPct -= diff;
  saveCurrentSlot(); renderAll();
}

function pubSellPartial(trackId, pct) {
  const t = state.catalog.tracks.find(x => x.id === trackId);
  if (!t) return;
  const sp = pubGetTrackSplit(t);
  const available = sp.artistPct - sp.soldPct;
  if (available < pct) return showToast(`Only ${available}% available to sell.`);
  const rawVal = Math.max(12000, Math.round((t.totalStreams || 25000) * 0.009 + (t.quality || 50) * 900));
  const payout = Math.round(rawVal * (pct / 100));
  sp.soldPct += pct;
  state.artist.cash += payout;
  addCareerLog(`Sold ${pct}% Publishing: ${t.title}`, `Received ${fmtMoney(payout)} while keeping master rights!`);
  saveCurrentSlot(); renderAll();
  showToast(`💰 Sold ${pct}% publishing of "${t.title}" for ${fmtMoney(payout)}!`);
}

function pubLicenseSample(sampleId, cleared) {
  ensurePubState(state);
  const smp = PUB_SAMPLES.find(x => x.id === sampleId);
  const trackId = document.getElementById('pbSampleTrack')?.value;
  const trk = state.catalog.tracks.find(t => t.id === trackId);
  if (!smp || !trk) return showToast('Select a released track first.');
  if (state.industry.publishingIP.samples.some(x => x.trackId === trk.id && x.sampleId === smp.id)) return showToast('Sample already attached to this track.');

  if (cleared) {
    if (state.artist.cash < smp.fee) return showToast(`Need ${fmtMoney(smp.fee)} clearance fee.`);
    state.artist.cash -= smp.fee;
    const sp = pubGetTrackSplit(trk);
    const take = Math.min(smp.splitPct, Math.max(0, sp.artistPct - sp.soldPct - 10));
    sp.artistPct -= take; sp.coWriterPct += take;
  }
  trk.visBoost = Math.min(60, (trk.visBoost || 0) + smp.hype * 2);
  state.artist.hype = clamp(state.artist.hype + smp.hype, 0, 100);
  state.industry.publishingIP.samples.unshift({
    id: uid('smp_'), sampleId: smp.id, sampleName: smp.name, trackId: trk.id, trackTitle: trk.title,
    cleared, splitPct: smp.splitPct, date: state.meta.date
  });
  addCareerLog(`${cleared ? 'Cleared' : 'Uncleared'} Sample: ${trk.title}`, `${smp.name}${cleared ? ` (${fmtMoney(smp.fee)})` : ' — RISK OF LAWSUIT!'}`);
  saveCurrentSlot(); renderAll();
  showToast(cleared ? `✅ Cleared "${smp.name}" for "${trk.title}"!` : `⚠️ Dropped UNCLEARED sample on "${trk.title}"! Watch out for lawyers!`);
}

function pubBuyArtistStake(artistId) {
  ensurePubState(state);
  const real = CLBus.getRealArtists().find(a => a.id === artistId);
  if (!real) return;
  const p = state.industry.publishingIP;
  if (p.stakes.some(st => st.artistId === artistId)) return showToast(`Already own a publishing stake in ${real.name}!`);
  const price = Math.round(clamp(real.listeners * 0.045, 350000, 12000000));
  if (state.artist.cash < price) return showToast(`Need ${fmtMoney(price)} to acquire 10% publishing stake.`);
  state.artist.cash -= price;
  p.stakes.unshift({ artistId: real.id, name: real.name, genre: real.genre, pct: 10, paid: price, totalEarned: 0, date: state.meta.date });
  state.artist.prestige = clamp(state.artist.prestige + 4, 0, 100);
  addCareerLog(`Acquired ${real.name} Rights`, `Bought 10% publishing stake for ${fmtMoney(price)}!`);
  if (typeof pushFeed === 'function') pushFeed('@ChartData', 'Chart Data', `📜 RIGHTS DEAL: ${state.artist.name} acquires a 10% publishing stake in ${real.name}'s catalog for ${fmtMoney(price)}!`, Math.round(state.artist.fans * 0.14) + 1800);
  saveCurrentSlot(); renderAll();
  showToast(`📜 Acquired 10% publishing stake in ${real.name}!`);
}

// Weekly Royalty Settlement via CLBus
function pubTickWeekly(s) {
  ensurePubState(s);
  const p = s.industry.publishingIP;
  const admin = PUB_ADMINS.find(a => a.id === p.adminId) || PUB_ADMINS[1];

  let mech = 0, perf = 0, stakesRev = 0;

  // Own tracks mechanical + performance royalties
  (s.catalog.tracks || []).forEach(t => {
    const sp = pubGetTrackSplit(t);
    const keep = Math.max(0, sp.artistPct - sp.soldPct) / 100;
    const wkS = t.lastClosedWeekStreams || t.weekStreams || 0;
    if (wkS > 0 && keep > 0) {
      mech += wkS * 0.00055 * keep;
    }
  });
  (s.catalog.albums || []).forEach(a => {
    if (a.weekPhysicalSales > 0) mech += a.weekPhysicalSales * 0.091; // Statutory mechanical rate!
  });
  // Radio & live performance royalties
  const radioAud = (s.industry.radioCampaigns || []).reduce((sum, c) => sum + (c.audience || 0), 0);
  if (radioAud > 0) perf += radioAud * 0.004;
  if (s.industry.activeTour?.stage === 'active') perf += 8500 + s.artist.popularity * 240;

  // Real-world artist publishing stakes
  p.stakes.forEach(st => {
    const real = CLBus.getRealArtists().find(a => a.id === st.artistId);
    const lst = real ? real.listeners : 25000000;
    const pay = Math.round((lst * 0.00095) * (st.pct / 10));
    st.totalEarned += pay;
    stakesRev += pay;
  });

  const gross = (mech + perf) * admin.mult;
  const fee = gross * (admin.feePct / 100);
  const net = Math.round(gross - fee + stakesRev);

  if (net > 0 || gross > 0) {
    s.artist.cash += net;
    p.totals.mech += Math.round(mech * admin.mult);
    p.totals.perf += Math.round(perf * admin.mult);
    p.totals.stakes += stakesRev;
    p.totals.fees += Math.round(fee);
    p.totals.net += net;
    p.statements.unshift({
      week: s.meta.week, date: s.meta.date,
      mech: Math.round(mech * admin.mult), perf: Math.round(perf * admin.mult),
      stakes: stakesRev, fee: Math.round(fee), net
    });
    if (p.statements.length > 24) p.statements.length = 24;
  }
}

// App Renderer
function renderPublishingApp() {
  ensurePubState(state);
  const p = state.industry.publishingIP;
  const admin = PUB_ADMINS.find(a => a.id === p.adminId) || PUB_ADMINS[1];
  const pubVal = pubGetTotalValue();
  const masterVal = state.catalog.tracks.filter(t => t.ownsMasters).reduce((s, t) => s + (typeof getMasterValuation === 'function' ? getMasterValuation(t) : 25000), 0);
  let body = '';

  if (PUB_UI.tab === 'rights') {
    const tracks = state.catalog.tracks || [];
    const albums = state.catalog.albums || [];
    const singles = tracks.filter(t => !t.albumId).sort((a,b) => String(a.title||'').localeCompare(String(b.title||'')));
    const albumTracks = album => tracks.filter(t => t.albumId === album.id).sort((a,b) => String(a.title||'').localeCompare(String(b.title||'')));
    const rightsLine = (t, kind) => {
      const split = pubGetTrackSplit(t);
      const kept = Math.max(0, (split.artistPct || 0) - (split.soldPct || 0));
      const value = pubGetTrackValue(t);
      return `<div class="pb-rights-item">
        <div class="pb-rights-main"><div class="pb-rights-art">${kind === 'single' ? '♫' : '♪'}</div><div style="min-width:0"><div class="pb-rights-title">${esc(t.title || 'Untitled track')}</div><div class="pb-rights-meta">${kind === 'single' ? 'Single release' : 'Album track'} · ${fmtCompact(t.totalStreams || 0)} streams</div></div></div>
        <div class="pb-rights-numbers"><strong class="mono" style="color:#67e8f9">${fmtMoney(value)}</strong><small>${kept}% publishing share · ${t.ownsMasters ? 'Masters owned' : 'Masters split'}</small></div>
      </div>`;
    };
    const albumsHtml = albums.length ? albums.map(album => {
      const songs = albumTracks(album);
      const albumValue = songs.reduce((sum,t) => sum + pubGetTrackValue(t),0);
      return `<details class="pb-album-disclosure">
        <summary><div class="pb-album-cover">▤</div><div class="pb-album-disclosure-title"><strong>${esc(album.title || 'Untitled album')}</strong><small>${songs.length} song${songs.length===1?'':'s'} · ${esc(album.format || 'Album')}</small></div><span class="badge">${fmtMoney(albumValue)}</span><span class="pb-album-caret">⌄</span></summary>
        <div class="pb-album-disclosure-body">${songs.length ? songs.map(t => rightsLine(t,'album')).join('') : '<div class="pb-rights-item"><span class="muted">No linked tracks found for this album.</span></div>'}</div>
      </details>`;
    }).join('') : '<div class="pb-rights-item"><span class="muted">No albums released yet.</span></div>';
    const orphanAlbumTracks = tracks.filter(t => t.albumId && !albums.some(a => a.id === t.albumId));
    const totalMasters = tracks.filter(t => t.ownsMasters).length;
    body = `
      <div class="pb-rights-summary">
        <div class="pb-rights-stat"><div class="lbl">Masters value</div><div class="val mono">${fmtMoney(masterVal)}</div></div>
        <div class="pb-rights-stat"><div class="lbl">Publishing value</div><div class="val mono" style="color:#67e8f9">${fmtMoney(pubVal)}</div></div>
        <div class="pb-rights-stat"><div class="lbl">Singles</div><div class="val mono">${singles.length}</div></div>
        <div class="pb-rights-stat"><div class="lbl">Albums · Songs</div><div class="val mono">${albums.length} · ${tracks.filter(t=>t.albumId).length}</div></div>
      </div>
      <div class="pb-rights-head"><div><h3>Catalog rights</h3><div class="muted" style="font-size:.78rem">Every released song, grouped by release type. Publishing shares and master ownership are shown per track.</div></div><span class="badge badge-blue">${totalMasters} master recordings owned</span></div>
      <div class="pb-rights-columns">
        <section class="pb-rights-panel">
          <div class="pb-rights-panel-head"><div><h3>♫ Singles</h3><div class="muted" style="font-size:.72rem;margin-top:3px">Standalone releases · ${singles.length} songs</div></div><span class="badge">${fmtMoney(singles.reduce((sum,t)=>sum+pubGetTrackValue(t),0))}</span></div>
          <div class="pb-rights-list">${singles.length ? singles.map(t => rightsLine(t,'single')).join('') : '<div class="pb-rights-item"><span class="muted">No standalone singles released yet.</span></div>'}</div>
        </section>
        <section class="pb-rights-panel">
          <div class="pb-rights-panel-head"><div><h3>▤ Albums</h3><div class="muted" style="font-size:.72rem;margin-top:3px">Albums grouped with their songs · ${albums.length} releases</div></div><span class="badge">${fmtMoney(tracks.filter(t=>t.albumId).reduce((sum,t)=>sum+pubGetTrackValue(t),0))}</span></div>
          <div class="pb-rights-list">${albumsHtml}${orphanAlbumTracks.length ? `<section class="pb-album-block"><div class="pb-album-label"><strong>Other album tracks</strong><span>${orphanAlbumTracks.length} songs</span></div>${orphanAlbumTracks.map(t=>rightsLine(t,'album')).join('')}</section>` : ''}</div>
        </section>
      </div>`;
  } else if (PUB_UI.tab === 'splits') {
    const tracks = state.catalog.tracks || [];
    const albums = state.catalog.albums || [];
    const singles = tracks.filter(t => !t.albumId).sort((a,b) => String(a.title||'').localeCompare(String(b.title||'')));
    const albumTracks = album => tracks.filter(t => t.albumId === album.id).sort((a,b) => String(a.title||'').localeCompare(String(b.title||'')));
    const splitTrack = t => {
      const sp = pubGetTrackSplit(t);
      const keep = Math.max(0, (sp.artistPct || 0) - (sp.soldPct || 0));
      const value = pubGetTrackValue(t);
      return `<article class="pb-split-track">
        <div class="pb-split-track-top">
          <div class="pb-split-track-title"><strong>${esc(t.title || 'Untitled track')}</strong><small>${fmtCompact(t.totalStreams || 0)} streams · Publishing value <b style="color:#67e8f9">${fmtMoney(value)}</b></small></div>
          <div class="pb-split-actions"><button class="btn btn-ghost btn-sm" ${keep<25?'disabled':''} onclick="pubSellPartial('${t.id}',25)">Sell 25%</button><button class="btn btn-ghost btn-sm" ${keep<50?'disabled':''} onclick="pubSellPartial('${t.id}',50)">Sell 50%</button></div>
        </div>
        <div class="pb-split-bar"><div class="pb-seg-art" style="width:${keep}%;"></div><div class="pb-seg-cw" style="width:${sp.coWriterPct}%;"></div><div class="pb-seg-pr" style="width:${sp.producerPct}%;"></div><div class="pb-seg-sold" style="width:${sp.soldPct}%;"></div></div>
        <div class="pb-split-legend mono"><span style="color:#34d399">● Yours ${keep}%</span><span style="color:#60a5fa">● Co-writers ${sp.coWriterPct}%</span><span style="color:#fbbf24">● Producer ${sp.producerPct}%</span>${sp.soldPct ? `<span style="color:#f87171">● Sold ${sp.soldPct}%</span>` : ''}</div>
        <div class="pb-split-controls"><span style="color:#60a5fa">Co-writers <button class="btn btn-ghost btn-sm" onclick="pubAdjustSplit('${t.id}','coWriterPct',-5)">−</button><b>${sp.coWriterPct}%</b><button class="btn btn-ghost btn-sm" onclick="pubAdjustSplit('${t.id}','coWriterPct',5)">+</button></span><span style="color:#fbbf24">Producer <button class="btn btn-ghost btn-sm" onclick="pubAdjustSplit('${t.id}','producerPct',-5)">−</button><b>${sp.producerPct}%</b><button class="btn btn-ghost btn-sm" onclick="pubAdjustSplit('${t.id}','producerPct',5)">+</button></span></div>
      </article>`;
    };
    const albumGroups = albums.length ? albums.map(album => {
      const songs = albumTracks(album);
      return `<details class="pb-album-disclosure"><summary><div class="pb-album-cover">▤</div><div class="pb-album-disclosure-title"><strong>${esc(album.title || 'Untitled album')}</strong><small>${songs.length} song${songs.length===1?'':'s'} · ${esc(album.format || 'Album')}</small></div><span class="badge">${songs.length} tracks</span><span class="pb-album-caret">⌄</span></summary><div class="pb-album-disclosure-body">${songs.length ? songs.map(splitTrack).join('') : '<div class="pb-split-track muted">No linked tracks found for this album.</div>'}</div></details>`;
    }).join('') : '<div class="pb-split-track muted">No albums released yet.</div>';
    const orphanAlbumTracks = tracks.filter(t => t.albumId && !albums.some(a => a.id === t.albumId));
    body = `<div class="pb-split-layout">
      <section class="pb-split-panel"><div class="pb-split-panel-head"><div><h3>♫ Singles</h3><p>Adjust songwriter and producer shares for every standalone single.</p></div><span class="badge">${singles.length} songs</span></div><div class="pb-split-list">${singles.length ? singles.map(splitTrack).join('') : '<div class="pb-split-track muted">Release a standalone single to manage its split sheet.</div>'}</div></section>
      <section class="pb-split-panel"><div class="pb-split-panel-head"><div><h3>▤ Albums</h3><p>Choose an album to open its complete track list.</p></div><span class="badge">${tracks.filter(t=>t.albumId).length} songs</span></div><div class="pb-split-list">${albumGroups}${orphanAlbumTracks.length ? `<details class="pb-album-disclosure"><summary><div class="pb-album-cover">♪</div><div class="pb-album-disclosure-title"><strong>Other album tracks</strong><small>${orphanAlbumTracks.length} songs</small></div><span class="pb-album-caret">⌄</span></summary><div class="pb-album-disclosure-body">${orphanAlbumTracks.map(splitTrack).join('')}</div></details>` : ''}</div></section>
    </div>`;
  } else if (PUB_UI.tab === 'samples') {
    body = `
      <div class="card">
        <div class="card-hd"><h3>Clear or Interpolate a Classic Sample</h3><select id="pbSampleTrack" style="width:auto;min-width:200px;">${state.catalog.tracks.slice(0, 15).map(t => `<option value="${t.id}">${esc(t.title)}</option>`).join('')}</select></div>
        <div class="list-stack">${PUB_SAMPLES.map(s => `<div class="list-row">
          <div><strong>${esc(s.name)}</strong><div class="muted" style="font-size:0.74rem;">${esc(s.desc)} · +${s.hype} Hype · ${s.splitPct}% split</div></div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            <button class="btn btn-sm" ${state.artist.cash<s.fee?'disabled':''} onclick="pubLicenseSample('${s.id}',true)">Clear (${fmtMoney(s.fee)})</button>
            <button class="btn btn-danger btn-sm" onclick="pubLicenseSample('${s.id}',false)">Use Uncleared</button>
          </div>
        </div>`).join('')}</div>
      </div>
      <div class="card">
        <div class="card-hd"><h3>Licensed & Uncleared Samples (${p.samples.length})</h3></div>
        <div class="list-stack">${p.samples.map(x => `<div class="list-row"><div><strong>"${esc(x.trackTitle)}"</strong> — ${esc(x.sampleName)}</div><span class="badge ${x.cleared?'badge-green':'badge-red'}">${x.cleared?'CLEARED':'UNCLEARED RISK'}</span></div>`).join('') || '<p class="muted">No samples attached yet.</p>'}</div>
      </div>`;
  } else if (PUB_UI.tab === 'catalogs') {
    const ownedIds = new Set(p.stakes.map(x => x.artistId));
    const pool = CLBus.getRealArtists().filter(a => !ownedIds.has(a.id)).slice(0, 16);
    body = `
      <div class="card">
        <div class="card-hd"><h3>Your Real-World Publishing Stakes (${p.stakes.length})</h3></div>
        <div class="list-stack">${p.stakes.length ? p.stakes.map(st => `<div class="list-row"><div><strong>${esc(st.name)} (${st.pct}% stake)</strong><div class="muted" style="font-size:0.74rem;">Paid ${fmtMoney(st.paid)}</div></div><strong class="mono" style="color:var(--green);">Earned ${fmtMoney(st.totalEarned)}</strong></div>`).join('') : '<p class="muted">Buy a 10% publishing stake in real-world artists below!</p>'}</div>
      </div>
      <div class="card">
        <div class="card-hd"><h3>Acquire Real-World Artist Catalog Stakes</h3><span class="muted">Live royalties every Friday</span></div>
        <div class="list-stack" style="max-height:380px;overflow-y:auto;">
          ${pool.map(a => {
            const price = Math.round(clamp(a.listeners * 0.045, 350000, 12000000));
            return `<div class="list-row">
              <div><strong>${esc(a.name)}</strong> <span class="badge">${esc(a.genre)}</span><div class="muted" style="font-size:0.74rem;">${fmtCompact(a.listeners)} listeners · 10% Publishing Share</div></div>
              <button class="btn btn-sm" ${state.artist.cash<price?'disabled':''} onclick="pubBuyArtistStake('${a.id}')">Buy (${fmtCompact(price)})</button>
            </div>`;
          }).join('')}
        </div>
      </div>`;
  } else if (PUB_UI.tab === 'admin') {
    body = `<div class="grid-2">${PUB_ADMINS.map(a => `<div class="card" style="${p.adminId===a.id?'border-color:#22d3ee;':''}">
      <div class="card-hd" style="margin-bottom:6px;"><strong>${esc(a.name)}</strong><span class="badge ${p.adminId===a.id?'badge-blue':''}">${p.adminId===a.id?'ACTIVE':`Pop ${a.minPop}+`}</span></div>
      <p class="muted" style="font-size:0.78rem;margin-bottom:10px;">${esc(a.desc)}</p>
      <div class="mono" style="font-size:0.78rem;margin-bottom:12px;">Admin Fee: <strong>${a.feePct}%</strong> · Collection: <strong style="color:var(--green);">${Math.round(a.mult*100)}%</strong></div>
      <button class="btn btn-sm" style="width:100%;" ${p.adminId===a.id||state.artist.popularity<a.minPop?'disabled':''} onclick="pubSetAdmin('${a.id}')">${p.adminId===a.id?'Current Admin':'Switch Admin'}</button>
    </div>`).join('')}</div>`;
  } else {
    body = `<div class="card">
      <div class="card-hd"><h3>Weekly Royalty Statements (${p.statements.length})</h3><span class="mono" style="color:var(--green);">Total Net: ${fmtMoney(p.totals.net)}</span></div>
      ${p.statements.length ? `
        <div class="pb-stmt-row" style="font-size:0.66rem;font-weight:800;color:var(--muted);text-transform:uppercase;"><div>Period</div><div>Mechanical</div><div class="pb-hide">Performance</div><div class="pb-hide">Stakes</div><div style="text-align:right;">Net Check</div></div>
        <div style="max-height:360px;overflow-y:auto;">${p.statements.map(st => `<div class="pb-stmt-row mono">
          <div>W${st.week} · ${fmtDateStr(st.date).slice(5, 11)}</div>
          <div>${fmtMoney(st.mech)}</div>
          <div class="pb-hide">${fmtMoney(st.perf)}</div>
          <div class="pb-hide">${fmtMoney(st.stakes)}</div>
          <strong style="text-align:right;color:var(--green);">${fmtMoney(st.net)}</strong>
        </div>`).join('')}</div>
      ` : '<p class="muted">Advance to Friday to receive your first publishing royalty statement!</p>'}
    </div>`;
  }

  return `${CLBus.backBar('Music Publishing & IP')}
    <div class="pb-app"><div class="pb-hero">
      <div class="card-hd" style="margin-bottom:10px;">
        <div>
          <div class="badge badge-blue" style="margin-bottom:6px;">PHASE 4 · INTELLECTUAL PROPERTY</div>
          <h2>📜 Publishing & Rights Administration</h2>
          <div class="muted" style="font-size:0.82rem;">Admin: <strong>${esc(admin.name)}</strong> (${Math.round(admin.mult*100)}% collection) · IP Value: <strong class="mono" style="color:#22d3ee;">${fmtCompact(pubVal)}</strong></div>
        </div>
        <div class="pill-tabs">
          ${[['rights','Rights'],['splits','Splits'],['samples','Samples'],['catalogs','Buy Catalogs'],['admin','PRO / Admin'],['statements','Statements']].map(([k,nm]) => `<button class="pill-tab ${PUB_UI.tab===k?'active':''}" onclick="PUB_UI.tab='${k}';renderAll();">${nm}</button>`).join('')}
        </div>
      </div>
    
    </div>${body}</div>`;
}

CLBus.onMigrate(ensurePubState);
CLBus.onWeek(pubTickWeekly);
CLBus.registerApp({
  id: 'publishing_ip', name: 'Publishing & IP', cat: 'Career', icon: '📜',
  bg: 'linear-gradient(135deg,#083344,#06b6d4)', fg: '#ffffff', afterId: 'conglomerate'
}, renderPublishingApp);
