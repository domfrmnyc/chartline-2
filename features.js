// ============================================================
// CHARTLINE — FEATURES & POLISH PACK (features.js)
// • Moves Yearly Wrapped inside Spotify for Artists (removes tile)
// • Era Rollout Checklist + Dynamic Era Banner Color
// • Interactive 12-Week SVG Trend Line Graphs (Home / S4A / AM4A)
// • Outgoing Feature Negotiations (Accept / Counter / Decline)
// • Tour Setlist Builder & Surprise Guests (Ticketmaster)
// • Side Project / Secret Alter Ego + Identity Reveal
// • Command Palette Quick-Jump (Cmd/Ctrl + K)
// • Artist Aging & "Pass the Torch" Legacy Continuation
// • Annual Industry Recap ("Year in Music")
// Load LAST in index.html: <script src="features.js"></script>
// ============================================================

(function injectFeaturesCss() {
  if (document.getElementById('cl-feat-css')) return;
  const s = document.createElement('style');
  s.id = 'cl-feat-css';
  s.textContent = `
    .ft-rollout-grid { display:grid; grid-template-columns:repeat(auto-fill,minmax(160px,1fr)); gap:8px; margin-top:10px; }
    .ft-step { background:var(--surface-2); border:1px solid var(--border); border-radius:10px; padding:9px 11px; display:flex; align-items:center; gap:8px; font-size:0.78rem; }
    .ft-step.done { border-color:rgba(16,185,129,0.5); background:rgba(16,185,129,0.1); color:#d1fae5; }
    .ft-chk { width:18px; height:18px; border-radius:99px; background:rgba(255,255,255,0.08); display:flex; align-items:center; justify-content:center; font-size:0.65rem; font-weight:900; flex-shrink:0; }
    .ft-step.done .ft-chk { background:#10b981; color:#041b11; }
    .ft-chart-card { background:#0d1017; border:1px solid rgba(255,255,255,0.08); border-radius:12px; padding:14px; }
    .ft-chart-head { display:flex; justify-content:space-between; align-items:baseline; margin-bottom:8px; gap:8px; }
    .ft-cmd-list { display:flex; flex-direction:column; gap:6px; max-height:360px; overflow-y:auto; margin-top:10px; }
    .ft-cmd-item { display:flex; justify-content:space-between; align-items:center; gap:10px; padding:10px 12px; border-radius:10px; background:var(--surface-2); border:1px solid var(--border); color:var(--text); cursor:pointer; width:100%; text-align:left; }
    .ft-cmd-item:hover { border-color:var(--accent); background:var(--accent-soft); }
    .ft-s4a-tabs { display:flex; gap:6px; padding:12px 20px; background:#090d14; border-bottom:1px solid rgba(255,255,255,0.08); flex-wrap:wrap; }
    .ft-s4a-tab { background:rgba(255,255,255,0.06); border:1px solid rgba(255,255,255,0.1); color:#cbd5e1; padding:7px 14px; border-radius:999px; font-size:0.8rem; font-weight:700; cursor:pointer; }
    .ft-s4a-tab.active { background:#1ed760; color:#000; border-color:#1ed760; }
    .ft-phase { display:inline-flex; align-items:center; gap:5px; font-size:0.68rem; font-weight:800; padding:3px 9px; border-radius:99px; background:var(--accent-soft); color:var(--accent); border:1px solid rgba(230,184,92,0.3); }
    .ft-alias-card { background:linear-gradient(135deg,#1e1136,#0c0c14); border:1px solid rgba(168,85,247,0.45); border-radius:16px; padding:20px; }
  `;
  document.head.appendChild(s);
})();

// 1. Remove standalone Yearly Wrapped tile & register Collab Desk + Alter Ego
(function updateFeatAppsList() {
  if (typeof APPS_LIST === 'undefined') return;
  const wi = APPS_LIST.findIndex(a => a.id === 'wrapped');
  if (wi >= 0) APPS_LIST.splice(wi, 1);
  if (!APPS_LIST.some(a => a.id === 'collab_desk')) {
    const i = APPS_LIST.findIndex(a => a.id === 'inbox');
    const app = { id: 'collab_desk', name: 'Collab Desk', cat: 'Career', icon: '🤲', bg: 'linear-gradient(135deg,#0f766e,#10b981)', fg: '#ffffff' };
    if (i >= 0) APPS_LIST.splice(i + 1, 0, app);
    else APPS_LIST.push(app);
  }
  if (!APPS_LIST.some(a => a.id === 'alter_ego')) {
    const i = APPS_LIST.findIndex(a => a.id === 'collab_desk');
    const app = { id: 'alter_ego', name: 'Alter Ego', cat: 'Career', icon: '🎭', bg: 'linear-gradient(135deg,#4c1d95,#a855f7)', fg: '#ffffff' };
    if (i >= 0) APPS_LIST.splice(i + 1, 0, app);
    else APPS_LIST.push(app);
  }
})();

// Redirect any legacy openAppDirect('wrapped') -> Spotify for Artists (Wrapped tab)
const _ftOrigOpenApp = openAppDirect;
openAppDirect = function(appId) {
  if (appId === 'wrapped') {
    ensureFeatState(state);
    state.industry.s4aTab = 'wrapped';
    return _ftOrigOpenApp('spotify_artists');
  }
  return _ftOrigOpenApp(appId);
};

// 2. State Migration
function ensureFeatState(s) {
  if (!s) return;
  s.meta.wikiAge ??= 21;
  s.meta.legendArchive ||= [];
  s.industry.s4aTab ||= 'overview';
  s.industry.rolloutClaimed ||= {};
  s.industry.history12 ||= [];
  s.industry.industryYears ||= [];
  s.industry.collabPitch ||= null; // { star, title, fee, split, status, counterFee, counterSplit, msg }
  s.industry.tourSetlist ||= { openerId: '', acousticId: '', encoreId: '' };
  s.industry.guestStarWeek ??= -10;
  s.industry.alterEgo ||= null; // { name, genre, revealed, hype, streams, drops: [] }

  // Seed a clean 4-point baseline so trend graphs render right away
  if (!s.industry.history12.length) {
    const wk = s.meta.week;
    const baseStr = s.catalog.tracks.reduce((sum, t) => sum + (t.lastClosedWeekStreams || t.weekStreams || 0), 0);
    const bestRk = s.catalog.tracks.reduce((b, t) => (t.currentHot100 && (!b || t.currentHot100 < b)) ? t.currentHot100 : b, null) || 100;
    for (let i = 3; i >= 0; i--) {
      const m = 0.72 + (3 - i) * 0.09;
      s.industry.history12.push({
        week: Math.max(1, wk - i),
        streams: Math.round(baseStr * m),
        listeners: Math.round(s.artist.monthlyListeners * m),
        cashflow: Math.round((s.meta.lastDayRev || 0) * 7 * m),
        bestRank: bestRk
      });
    }
  }
}

const _ftOrigMigrate = migrateState;
migrateState = function(s) {
  s = _ftOrigMigrate(s);
  ensureFeatState(s);
  return s;
};

// 3. SVG Line Graph Renderer
function ftLineGraphSvg(values, color, invert = false, h = 78) {
  const w = 320;
  if (!values || values.length < 2) values = [0, ...(values || [0])];
  const min = Math.min(...values), max = Math.max(...values);
  const span = Math.max(1, max - min);
  const coords = values.map((v, i) => {
    const x = (i / (values.length - 1)) * w;
    const norm = (v - min) / span;
    const y = invert ? 8 + norm * (h - 16) : (h - 8) - norm * (h - 16);
    return `${x.toFixed(1)},${y.toFixed(1)}`;
  });
  const fill = `0,${h} ${coords.join(' ')} ${w},${h}`;
  return `<svg width="100%" height="${h}" viewBox="0 0 ${w} ${h}" preserveAspectRatio="none" style="display:block;">
    <polygon points="${fill}" fill="${color}" fill-opacity="0.16"/>
    <polyline fill="none" stroke="${color}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round" points="${coords.join(' ')}"/>
  </svg>`;
}

function renderTrendGraphsGrid(compact = false) {
  ensureFeatState(state);
  const hist = state.industry.history12.slice(-12);
  const latest = hist[hist.length - 1] || { streams: 0, listeners: 0, cashflow: 0, bestRank: 100 };
  const cards = [
    { lbl: 'Weekly Streams', val: fmtCompact(latest.streams), color: '#1ed760', arr: hist.map(p => p.streams), inv: false },
    { lbl: 'Monthly Listeners', val: fmtCompact(latest.listeners), color: '#3b82f6', arr: hist.map(p => p.listeners), inv: false },
    { lbl: 'Weekly Cashflow', val: fmtMoney(latest.cashflow), color: '#e6b85c', arr: hist.map(p => p.cashflow), inv: false },
    { lbl: 'Best Hot 100 Rank', val: latest.bestRank < 100 ? `#${latest.bestRank}` : '—', color: '#ec4899', arr: hist.map(p => p.bestRank || 100), inv: true }
  ];
  return `<div class="${compact ? 'grid-2' : 'grid-4'}" style="gap:10px;">
    ${cards.map(c => `<div class="ft-chart-card">
      <div class="ft-chart-head"><span class="muted" style="font-size:0.68rem;font-weight:800;text-transform:uppercase;letter-spacing:0.06em;">${c.lbl}</span><strong class="mono" style="color:${c.color};font-size:0.96rem;">${c.val}</strong></div>
      ${ftLineGraphSvg(c.arr, c.color, c.inv, compact ? 68 : 74)}
      <div class="mono muted" style="display:flex;justify-content:space-between;font-size:0.64rem;margin-top:4px;"><span>W${hist[0]?.week || 1}</span><span>Last ${hist.length} wks</span><span>W${latest.week || state.meta.week}</span></div>
    </div>`).join('')}
  </div>`;
}

// 4. Era Rollout Checklist
function getEraRolloutSteps() {
  const era = state.meta.eraName || 'Debut Era';
  const trks = state.catalog.tracks;
  const albs = state.catalog.albums;
  const ps = state.catalog.preSaves;
  return [
    { lbl: 'Lead Single', done: trks.some(t => t.type === 'Single' && t.eraName === era) },
    { lbl: 'Music Video', done: trks.some(t => t.hasMV && t.eraName === era) },
    { lbl: 'Pre-Save Set', done: ps.some(p => p.eraName === era) || trks.some(t => t.playlistReach > 0 && t.eraName === era) },
    { lbl: 'Listening Party', done: ps.some(p => p.promos?.listening_party) || state.industry.careerLog.some(l => (l.title || '').includes('Listening Party')) },
    { lbl: 'TV / Press Run', done: state.industry.careerLog.some(l => (l.title || '').startsWith('Press:')) },
    { lbl: 'Album Dropped', done: albs.some(a => a.eraName === era) },
    { lbl: 'Tour Announced', done: !!state.industry.activeTour || state.industry.pastTours.length > 0 },
    { lbl: 'Deluxe Edition', done: albs.some(a => a.deluxeAdded && a.eraName === era) }
  ];
}

function claimEraRolloutBonus() {
  ensureFeatState(state);
  const era = state.meta.eraName || 'Debut Era';
  if (state.industry.rolloutClaimed[era]) return showToast('Already claimed this era’s rollout bonus!');
  const doneCnt = getEraRolloutSteps().filter(s => s.done).length;
  if (doneCnt < 6) return showToast('Complete at least 6 of 8 rollout steps first!');
  state.industry.rolloutClaimed[era] = true;
  state.artist.cash += 150000;
  state.artist.fans += 50000;
  state.artist.hype = clamp(state.artist.hype + 18, 0, 100);
  state.artist.prestige = clamp(state.artist.prestige + 6, 0, 100);
  addCareerLog(`Era Bonus: ${era}`, 'Masterclass rollout earned +$150K, +50K fans, +18 Hype & +6 Prestige!');
  pushFeed('@PopBase', 'Pop Base', `👑 ROLLOUT OF THE YEAR: ${state.artist.name}'s "${era}" era hits historic execution!`, Math.round(state.artist.fans * 0.16) + 3200);
  saveCurrentSlot(); renderAll();
  showToast('👑 Era Rollout Bonus claimed! +$150K, +50K fans & +18 Hype!');
}

// 5. Outgoing Feature Negotiations
function pitchOutgoingCollab() {
  ensureFeatState(state);
  const starId = document.getElementById('ftCollabStar')?.value;
  const title = (document.getElementById('ftCollabTitle')?.value || '').trim();
  const offerFee = Math.max(0, Number(document.getElementById('ftCollabFee')?.value) || 0);
  const offerSplit = clamp(Number(document.getElementById('ftCollabSplit')?.value) || 15, 5, 50);
  const star = FEATURE_ARTISTS.find(f => f.id === starId && f.id !== 'none');
  if (!star) return showToast('Pick an artist to pitch.');
  if (!title) return showToast('Enter a working track title.');

  const fairFee = Math.round(star.fee * (offerSplit >= 25 ? 0.72 : 1));
  const clout = state.artist.popularity + state.artist.prestige * 0.35;
  const feeRatio = offerFee / Math.max(1000, fairFee);
  const acceptScore = clout * 0.55 + feeRatio * 55 + offerSplit * 0.6;

  if (acceptScore >= 88) {
    state.industry.collabPitch = { star, title, fee: offerFee, split: offerSplit, status: 'accepted', msg: `${star.name}'s team loved the demo and accepted your exact terms!` };
  } else if (acceptScore >= 58) {
    const cFee = Math.round(fairFee * 1.15);
    const cSplit = Math.min(45, offerSplit + 8);
    state.industry.collabPitch = { star, title, fee: offerFee, split: offerSplit, counterFee: cFee, counterSplit: cSplit, status: 'counter', msg: `${star.name} is interested, but countered for ${fmtMoney(cFee)} + ${cSplit}% split.` };
  } else {
    state.industry.collabPitch = { star, title, fee: offerFee, split: offerSplit, status: 'declined', msg: `${star.name} passed for now — grow your Popularity or offer a stronger budget.` };
  }
  saveCurrentSlot(); renderAll();
}

function finalizeOutgoingCollab(useCounter) {
  const p = state.industry.collabPitch;
  if (!p || (p.status !== 'accepted' && p.status !== 'counter')) return;
  const fee = useCounter ? p.counterFee : p.fee;
  const split = useCounter ? p.counterSplit : p.split;
  if (state.artist.cash < fee) return showToast(`Need ${fmtMoney(fee)} to lock in ${p.star.name}.`);
  state.artist.cash -= fee;
  const q = clamp(Math.round(74 + state.artist.skills.vocals * 0.16 + p.star.bonus), 65, 99);
  const trk = {
    id: uid('col_'), title: p.title, type: 'Single', albumId: null, albumTitle: null,
    eraName: state.meta.eraName, coverUrl: '', coverColor: COVER_COLORS[Math.floor(Math.random() * COVER_COLORS.length)],
    quality: q, genre: p.star.genre, duration: 202, releaseDate: state.meta.date, releaseWeek: state.meta.week,
    ownsMasters: true, releasedUnder: state.industry.ownedLabel ? state.industry.ownedLabel.name : 'Independent',
    contractSplit: 100, mastersSold: false, featuredArtist: p.star.name, featureSplit: split,
    isFocusSingle: true, calloutScore: clamp(Math.round(q * 0.88), 30, 98), radioBurnout: 0, saves: 0, shazams: 0,
    playlistReach: 0, todayStreams: 0, weekStreams: 0, lastClosedWeekStreams: 0, totalStreams: 0, ytdStreams: 0,
    debutStreams: 0, weekSales: 0, totalSales: 0, totalRev: 0, certs: [],
    platforms: { spotify: 0, youtube: 0, apple: 0, asia: 0, tidal: 0, deezer: 0, soundcloud: 0 },
    distributionWeeks: 0, woc: 0, peakHot100: null, lastWeekHot100: null, prevWeekHot100: null,
    peakG200: null, lastWeekG200: null, recurrent: false, currentHot100: null,
    visBoost: p.star.boost + 14, firstWeekStreamBoost: 0.3, firstWeekSalesBoost: 0.2,
    mvBoost: 0, hasMV: false, liked: false, satMult: 1
  };
  state.catalog.tracks.unshift(trk);
  state.artist.hype = clamp(state.artist.hype + 14, 0, 100);
  state.artist.fans += Math.round(p.star.boost * 1200);
  addCareerLog(`Collab Locked: ${p.star.name}`, `Released "${p.title} (feat. ${p.star.name})" (${fmtMoney(fee)} · ${split}% split)!`);
  pushFeed('@PopBase', 'Pop Base', `🚨 OUT NOW: ${state.artist.name} & ${p.star.name} drop "${p.title}"!`, Math.round(state.artist.fans * 0.18) + 2500);
  state.industry.collabPitch = null;
  saveCurrentSlot(); renderAll();
  showToast(`🤝 Dropped "${p.title}" (feat. ${p.star.name})!`);
}

// 6. Tour Setlist Builder & Surprise Guest
function saveTourSetlist() {
  ensureFeatState(state);
  state.industry.tourSetlist = {
    openerId: document.getElementById('ftSetOpen')?.value || '',
    acousticId: document.getElementById('ftSetAcoust')?.value || '',
    encoreId: document.getElementById('ftSetEncore')?.value || ''
  };
  saveCurrentSlot();
  showToast('🎤 Tour setlist saved! Those 3 songs earn weekly live stream boosts.');
}

function bringSurpriseGuest() {
  ensureFeatState(state);
  if (!state.industry.activeTour || state.industry.activeTour.stage !== 'active') return showToast('Start your tour first!');
  if (state.meta.week - (state.industry.guestStarWeek || -10) < 2) return showToast('Wait 2 weeks before bringing out another surprise guest.');
  const stars = FEATURE_ARTISTS.filter(f => f.id !== 'none');
  const guest = stars[Math.floor(Math.random() * stars.length)];
  state.industry.guestStarWeek = state.meta.week;
  state.artist.hype = clamp(state.artist.hype + 16, 0, 100);
  state.artist.fans += Math.round(guest.boost * 1100);
  state.industry.activeTour.socialBoost = (state.industry.activeTour.socialBoost || 0) + 28;
  if (guest.region && state.artist.regions[guest.region] !== undefined) {
    state.artist.regions[guest.region] = clamp(state.artist.regions[guest.region] + 4, 1, 100);
  }
  addCareerLog(`Surprise Guest: ${guest.name}`, `Brought ${guest.name} onstage during ${state.industry.activeTour.name}!`);
  pushFeed('@TikTokMusic', 'TikTok Trending', `🔥 VIRAL MOMENT: ${state.artist.name} brings out ${guest.name} as a surprise guest onstage!`, Math.round(state.artist.fans * 0.22) + 4200);
  saveCurrentSlot(); renderAll();
  showToast(`🎤 Crowd lost it! ${guest.name} joined you onstage! +16 Hype!`);
}

// 7. Side Project / Secret Alter Ego
function createAlterEgo() {
  ensureFeatState(state);
  const name = (document.getElementById('ftAliasName')?.value || '').trim();
  const genre = document.getElementById('ftAliasGenre')?.value || 'Indie/Alt';
  if (!name) return showToast('Enter an alter ego name!');
  if (state.artist.cash < 15000) return showToast('Need $15,000 setup & branding fee.');
  state.artist.cash -= 15000;
  state.industry.alterEgo = { name, genre, revealed: false, hype: 35, streams: 0, drops: [] };
  addCareerLog(`Secret Alter Ego: ${name}`, `Launched mysterious ${genre} side project.`);
  saveCurrentSlot(); renderAll();
  showToast(`🎭 Secret alias "${name}" created!`);
}

function dropAlterEgoSingle() {
  const ae = state.industry.alterEgo;
  const title = (document.getElementById('ftAliasTrack')?.value || '').trim();
  if (!ae || !title) return showToast('Enter a track title.');
  if (state.meta.difficulty !== 'Sandbox' && state.artist.energy < 12) return showToast('Need 12% energy.');
  if (state.meta.difficulty !== 'Sandbox') state.artist.energy -= 12;
  const gain = Math.round(rand(180000, 950000) * (0.8 + ae.hype / 100));
  ae.streams += gain;
  ae.hype = clamp(ae.hype + 14, 0, 100);
  ae.drops.unshift({ title, streams: gain, date: state.meta.date });
  state.artist.cash += Math.round(gain * 0.004);
  state.artist.prestige = clamp(state.artist.prestige + 3, 0, 100);
  saveCurrentSlot(); renderAll();
  showToast(`🎭 "${title}" dropped as ${ae.name}! +${fmtCompact(gain)} secret streams!`);
}

function revealAlterEgo() {
  const ae = state.industry.alterEgo;
  if (!ae || ae.revealed) return;
  ae.revealed = true;
  const bonusFans = Math.round(ae.streams * 0.04 + 25000);
  state.artist.fans += bonusFans;
  state.artist.hype = clamp(state.artist.hype + 22, 0, 100);
  state.artist.prestige = clamp(state.artist.prestige + 7, 0, 100);
  addCareerLog(`IDENTITY REVEAL: ${ae.name}!`, `Revealed ${state.artist.name} was behind "${ae.name}" all along!`);
  pushFeed('@PopBase', 'Pop Base', `🤯 PLOT TWIST: ${state.artist.name} confirms they were the mysterious ${ae.genre} artist "${ae.name}"!`, Math.round(bonusFans * 1.2) + 8000);
  saveCurrentSlot(); renderAll();
  showToast(`🤯 Reveal broke the internet! +${fmtCompact(bonusFans)} fans & +7 Prestige!`);
}

// 8. Artist Aging & Pass the Torch Mode
function getCareerPhase(age) {
  if (age < 23) return 'Rising Star';
  if (age < 32) return 'Prime Era';
  if (age < 43) return 'Veteran Icon';
  return 'Living Legend';
}

function openPassTorchModal() {
  const roster = state.industry.ownedLabel?.roster || [];
  openModal(`
    <h2 style="margin-bottom:4px;">🔥 Retire & Pass the Torch</h2>
    <p class="muted" style="font-size:0.84rem;margin-bottom:14px;">Induct <strong>${esc(state.artist.name)}</strong> into your Legend Archive and continue inside the <strong>exact same year, charts & Wealth Hub</strong> as a new artist!</p>
    <div style="margin-bottom:12px;">
      <label>New Artist Name</label>
      <input id="ftNextName" placeholder="e.g., Nova Jr. or choose below" value="${esc(roster[0]?.name || '')}" />
    </div>
    <div class="grid-2" style="gap:10px;margin-bottom:16px;">
      <div><label>Genre</label><select id="ftNextGenre">${['Pop','Hip-Hop/Rap','R&B','Indie/Alt','Latin','K-Pop','Country'].map(g => `<option>${g}</option>`).join('')}</select></div>
      <div><label>Starting Age</label><input id="ftNextAge" type="number" min="16" max="30" value="19" /></div>
    </div>
    ${roster.length ? `<div style="margin-bottom:14px;"><label>Quick Pick from Your CEO Label Roster</label><div style="display:flex;gap:6px;flex-wrap:wrap;">${roster.slice(0, 5).map(r => `<button type="button" class="btn btn-ghost btn-sm" onclick="document.getElementById('ftNextName').value='${esc(r.name).replace(/'/g,'')}'">${esc(r.name)}</button>`).join('')}</div></div>` : ''}
    <div style="display:flex;gap:10px;justify-content:flex-end;">
      <button class="btn btn-ghost" onclick="closeModal()">Cancel</button>
      <button class="btn" onclick="executePassTorch()">Induct & Continue →</button>
    </div>
  `);
}

function executePassTorch() {
  const nextName = (document.getElementById('ftNextName')?.value || '').trim();
  const nextGenre = document.getElementById('ftNextGenre')?.value || 'Pop';
  const nextAge = clamp(parseInt(document.getElementById('ftNextAge')?.value, 10) || 19, 16, 40);
  if (!nextName) return showToast('Enter a new artist name.');

  ensureFeatState(state);
  state.meta.legendArchive.unshift({
    name: state.artist.name, genre: state.artist.genre, yearRetired: state.meta.year,
    fans: state.artist.fans, netWorth: getPlayerForbesBreakdown().total,
    awards: state.industry.awardsWon.length, hot1s: state.catalog.tracks.filter(t => t.peakHot100 === 1).length
  });
  // Inherit modest trust-fund cash while resetting fame so it's a fun fresh climb!
  state.artist.name = nextName;
  state.artist.genre = nextGenre;
  state.artist.photoUrl = '';
  state.artist.fandom = `${nextName.split(' ')[0]} Fans`;
  state.artist.popularity = 12;
  state.artist.hype = 28;
  state.artist.prestige = 20;
  state.artist.fans = 18000;
  state.artist.monthlyListeners = 65000;
  state.artist.energy = 100;
  state.artist.cash = Math.max(75000, Math.min(state.artist.cash, 2500000));
  state.meta.wikiAge = nextAge;
  state.meta.startYear = state.meta.year;
  state.meta.eraName = 'Next Gen Debut';
  state.catalog.tracks = [];
  state.catalog.albums = [];
  state.catalog.unreleased = [];
  state.catalog.preSaves = [];
  state.industry.activeTour = null;
  state.industry.history12 = [];
  addCareerLog(`Torch Passed to ${nextName}!`, `Carrying on the legacy in ${state.meta.year}!`);
  pushFeed('@PopBase', 'Pop Base', `🌟 NEW ERA: A legend retires and passes the torch to ${nextName}!`, 24000);
  closeModal(); saveCurrentSlot(); renderAll();
  showToast(`🔥 Now playing as ${nextName} (Age ${nextAge}) in ${state.meta.year}!`);
}

// 9. Annual Industry Recap ("Year in Music")
function generateIndustryYearRecap(yr) {
  const hot = state.industry.hot100 || [];
  const bb = state.industry.bb200 || [];
  const art = state.industry.artist100 || [];
  const beef = state.industry.beef?.history?.[0] || state.industry.beef?.active;
  state.industry.industryYears.unshift({
    year: yr,
    topArtist: art[0]?.artist || state.artist.name,
    topSong: hot[0] ? `${hot[0].title} — ${hot[0].artist}` : '—',
    topAlbum: bb[0] ? `${bb[0].title} — ${bb[0].artist}` : '—',
    rookie: state.catalog.tracks.some(t => t.peakHot100 <= 25) ? state.artist.name : 'Chappell Roan',
    biggestBeef: beef ? `${state.artist.name} vs ${beef.rival}` : 'Taylor Swift vs Chart Rivals'
  });
  state.industry.industryYears = state.industry.industryYears.slice(0, 15);
}

function openIndustryYearsModal() {
  ensureFeatState(state);
  const yrs = state.industry.industryYears;
  openModal(`
    <h2 style="margin-bottom:4px;">🌐 Industry Year in Music</h2>
    <p class="muted" style="font-size:0.82rem;margin-bottom:14px;">Overall global Billboard winners each year (separate from your personal Wrapped).</p>
    <div class="list-stack" style="margin-bottom:14px;">
      ${yrs.length ? yrs.map(y => `<div class="card" style="padding:14px;">
        <div class="badge badge-accent" style="margin-bottom:6px;">${y.year} YEAR IN MUSIC</div>
        <div style="font-size:0.84rem;line-height:1.65;">
          👑 <strong>Artist of the Year:</strong> ${esc(y.topArtist)}<br/>
          🎵 <strong>#1 Song:</strong> ${esc(y.topSong)}<br/>
          💿 <strong>#1 Album:</strong> ${esc(y.topAlbum)}<br/>
          🌱 <strong>Breakout Star:</strong> ${esc(y.rookie)}<br/>
          🔥 <strong>Biggest Feud:</strong> ${esc(y.biggestBeef)}
        </div>
      </div>`).join('') : `<div class="card"><p class="muted">Advance past December into a new year to generate your first Industry Year in Music report!</p></div>`}
    </div>
    <button class="btn btn-ghost" style="width:100%;" onclick="closeModal()">Close</button>
  `);
}

// 10. Command Palette Quick-Jump (Cmd/Ctrl + K)
let ftCmdQuery = '';
function openCmdPalette() {
  if (!state) return;
  ftCmdQuery = '';
  renderCmdPalette();
}
function renderCmdPalette() {
  const q = ftCmdQuery.trim().toLowerCase();
  const items = [
    ...APPS_LIST.map(a => ({ lbl: `${a.icon} ${a.name}`, sub: a.cat, run: () => openAppDirect(a.id) })),
    { lbl: '🎁 Yearly Wrapped (in Spotify for Artists)', sub: 'Analytics', run: () => openAppDirect('wrapped') },
    { lbl: '🌐 Industry Year in Music', sub: 'Charts', run: openIndustryYearsModal },
    { lbl: '🎧 Spotify Daily Top 50', sub: 'Chart', run: () => { state.industry.extraChartBoard = 'sp_daily'; setTab('charts'); } },
    { lbl: '🇬🇧 UK Official Singles 40', sub: 'Chart', run: () => { state.industry.extraChartBoard = 'uk_40'; setTab('charts'); } },
    { lbl: ' Apple Music Top 100', sub: 'Chart', run: () => { state.industry.extraChartBoard = 'am_100'; setTab('charts'); } },
    { lbl: '🎙️ Recording Studio', sub: 'Tab', run: () => setTab('studio') },
    { lbl: '🚀 Launch New Release', sub: 'Action', run: () => openReleaseModal(null) },
    { lbl: '💾 Export Save JSON', sub: 'Action', run: exportCurrentSave },
    ...state.catalog.tracks.slice(0, 10).map(t => ({ lbl: `♪ ${t.title}`, sub: `${fmtCompact(t.totalStreams)} streams`, run: () => { playTrack(t.id, 'CHARTLINE'); } }))
  ];
  const shown = q ? items.filter(i => i.lbl.toLowerCase().includes(q) || i.sub.toLowerCase().includes(q)) : items.slice(0, 14);
  window.__ftCmdActions = shown.map(x => x.run);
  openModal(`
    <h3 style="margin-bottom:8px;">⌘K Quick Jump</h3>
    <input id="ftCmdInput" placeholder="Search apps, charts, songs, actions..." value="${esc(ftCmdQuery)}" oninput="ftCmdQuery=this.value;renderCmdPalette();const el=document.getElementById('ftCmdInput');if(el){el.focus();el.setSelectionRange(el.value.length,el.value.length);}" />
    <div class="ft-cmd-list">
      ${shown.map((x, i) => `<button class="ft-cmd-item" onclick="closeModal();window.__ftCmdActions[${i}]();"><strong>${esc(x.lbl)}</strong><span class="badge">${esc(x.sub)}</span></button>`).join('') || '<p class="muted">No matches.</p>'}
    </div>
  `);
  setTimeout(() => document.getElementById('ftCmdInput')?.focus(), 30);
}
window.addEventListener('keydown', (e) => {
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k' && state) {
    e.preventDefault();
    openCmdPalette();
  }
});

// 11. Weekly Tracking Hook (12-Wk History, Setlist Boosts, Aging, Year in Music)
const _ftOrigStepOneDay = stepOneDay;
stepOneDay = function() {
  if (!state) return _ftOrigStepOneDay();
  const prevYear = state.meta.year;
  const recap = _ftOrigStepOneDay();
  if (recap) {
    ensureFeatState(state);
    // Boost tour setlist picks every Friday while touring
    if (state.industry.activeTour?.stage === 'active') {
      const sl = state.industry.tourSetlist || {};
      [sl.openerId, sl.acousticId, sl.encoreId].filter(Boolean).forEach(tid => {
        const t = state.catalog.tracks.find(x => x.id === tid);
        if (t) { t.visBoost += 14; t.recurrent = false; }
      });
    }
    // Push 12-week trend point
    const bestRk = state.catalog.tracks.reduce((b, t) => (t.currentHot100 && (!b || t.currentHot100 < b)) ? t.currentHot100 : b, null) || 100;
    state.industry.history12.push({
      week: recap.week,
      streams: recap.totalStreams || 0,
      listeners: state.artist.monthlyListeners || 0,
      cashflow: recap.totalEarned || 0,
      bestRank: bestRk
    });
    if (state.industry.history12.length > 12) state.industry.history12.shift();

    // New Year: age artist + generate Industry Year in Music
    if (state.meta.year !== prevYear) {
      state.meta.wikiAge = (state.meta.wikiAge || 21) + 1;
      generateIndustryYearRecap(prevYear);
    }
  }
  return recap;
};

// 12. Topbar Cmd+K Button + Dynamic Home Era Color + Rollout + Graphs
const _ftOrigRenderAll = renderAll;
renderAll = function() {
  _ftOrigRenderAll();
  if (!state) return;
  const right = document.querySelector('.topbar-right');
  if (right && !document.getElementById('ftCmdBtn')) {
    const b = document.createElement('button');
    b.id = 'ftCmdBtn';
    b.className = 'btn btn-ghost btn-sm';
    b.textContent = '⌘K';
    b.title = 'Quick Jump (Cmd/Ctrl + K)';
    b.onclick = openCmdPalette;
    right.prepend(b);
  }
};

const _ftOrigRenderHome = renderHome;
renderHome = function() {
  ensureFeatState(state);
  let html = _ftOrigRenderHome();
  const lead = state.catalog.tracks[0];
  if (lead?.coverColor) {
    html = html.replace(
      'background:linear-gradient(120deg, var(--surface) 45%, var(--accent-soft));',
      `background:linear-gradient(120deg, var(--surface) 42%, ${lead.coverColor}33); border-color:${lead.coverColor}66;`
    );
  }
  const steps = getEraRolloutSteps();
  const doneCnt = steps.filter(s => s.done).length;
  const claimed = !!state.industry.rolloutClaimed[state.meta.eraName || 'Debut Era'];
  const rolloutCard = `
    <div class="card">
      <div class="card-hd" style="margin-bottom:4px;">
        <div><h3>✅ Era Rollout Checklist (${doneCnt}/8)</h3><div class="muted" style="font-size:0.76rem;">Complete 6+ steps in "${esc(state.meta.eraName)}" to earn a massive rollout bonus!</div></div>
        <button class="btn btn-sm ${claimed?'btn-ghost':''}" ${claimed||doneCnt<6?'disabled':''} onclick="claimEraRolloutBonus()">${claimed?'Bonus Claimed ✓':doneCnt>=6?'Claim Bonus (+$150K)':'Need 6/8'}</button>
      </div>
      <div class="ft-rollout-grid">${steps.map(s => `<div class="ft-step ${s.done?'done':''}"><span class="ft-chk">${s.done?'✓':''}</span><span>${s.lbl}</span></div>`).join('')}</div>
    </div>`;
  const trendsCard = `<div class="card"><div class="card-hd"><h3>📈 12-Week Career Trends</h3><button class="btn btn-ghost btn-sm" onclick="openAppDirect('spotify_artists')">Full Analytics →</button></div>${renderTrendGraphsGrid(false)}</div>`;
  return html + rolloutCard + trendsCard;
};

// 13. Wrapped Helper Renderer (Embedded inside Spotify for Artists!)
function renderEmbeddedWrapped() {
  const a = state.artist;
  const ytdStreams = state.catalog.tracks.reduce((s, t) => s + (t.ytdStreams || 0), 0);
  const ytdTop = [...state.catalog.tracks].sort((x, y) => (y.ytdStreams || 0) - (x.ytdStreams || 0))[0];
  const archive = state.meta.wrappedArchive || [];
  return `
    <div class="wrapped-card" style="margin-bottom:16px;">
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:8px;">
        <span class="badge" style="background:#1ed760;color:#000;">LIVE ${state.meta.year} SPOTIFY WRAPPED</span>
        <button class="btn btn-ghost btn-sm" onclick="openIndustryYearsModal()">🌐 Industry Year in Music</button>
      </div>
      <h2 style="font-size:1.75rem;">${esc(a.name)} · ${state.meta.year} Year in Music</h2>
      <div class="grid-4" style="margin-top:14px;">
        <div class="kpi"><div class="lbl">${state.meta.year} Streams</div><div class="val mono" style="color:#1ed760;">${fmtCompact(ytdStreams)}</div></div>
        <div class="kpi"><div class="lbl">Minutes Streamed</div><div class="val mono">${fmtCompact(ytdStreams * 3.15)}</div></div>
        <div class="kpi"><div class="lbl">Top 1% Superfans</div><div class="val mono">${fmtCompact(Math.max(100, Math.round(a.fans * 0.01)))}</div></div>
        <div class="kpi"><div class="lbl">#1 Song of ${state.meta.year}</div><div class="val" style="font-size:1rem;">${ytdTop ? esc(ytdTop.title) : '—'}</div></div>
      </div>
    </div>
    <div class="card">
      <div class="card-hd"><h3>Past Yearly Wrapped Archive (${archive.length})</h3><span class="muted">Auto-saved every New Year</span></div>
      <div class="list-stack">${archive.length ? archive.map(w => `
        <div class="list-row" style="flex-direction:column;align-items:flex-start;gap:6px;">
          <div style="display:flex;width:100%;justify-content:space-between;"><strong>🎁 ${w.year} Official Wrapped</strong><strong class="mono" style="color:#1ed760;">${fmtCompact(w.totalStreams)} streams</strong></div>
          <div class="muted" style="font-size:0.78rem;">Top Song: <strong>${w.topSong ? esc(w.topSong.title) : '—'}</strong> · Top Album: <strong>${w.topAlbum ? esc(w.topAlbum.title) : '—'}</strong> · Peak Hot 100: <strong>${w.peakHot100 ? '#' + w.peakHot100 : '—'}</strong></div>
        </div>`).join('') : '<p class="muted">Advance past December into a new year to unlock your first completed Wrapped card!</p>'}</div>
    </div>`;
}

// 14. App Renderers (Spotify for Artists Tabs, Apple Trends, Collab Desk, Alter Ego, Touring Setlist)
const _ftOrigRenderSingleApp = renderSingleApp;
renderSingleApp = function(id) {
  ensureFeatState(state);
  const a = state.artist;
  const back = (lbl) => typeof auBackBar === 'function' ? auBackBar(lbl) : `<button class="btn btn-ghost btn-sm" onclick="activeAppId=null;renderAll();">← Apps</button>`;

  if (id === 'spotify_artists') {
    const tab = state.industry.s4aTab || 'overview';
    const tabBar = `<div class="ft-s4a-tabs">
      <button class="ft-s4a-tab ${tab==='overview'?'active':''}" onclick="state.industry.s4aTab='overview';renderAll();">📊 Overview</button>
      <button class="ft-s4a-tab ${tab==='trends'?'active':''}" onclick="state.industry.s4aTab='trends';renderAll();">📈 12-Wk Trends</button>
      <button class="ft-s4a-tab ${tab==='wrapped'?'active':''}" onclick="state.industry.s4aTab='wrapped';renderAll();">🎁 Yearly Wrapped</button>
    </div>`;
    if (tab === 'wrapped') {
      return `${back('Spotify for Artists · Wrapped')}
        <div class="s4a-shell">${tabBar}<div style="padding:20px;">${renderEmbeddedWrapped()}</div></div>`;
    }
    if (tab === 'trends') {
      return `${back('Spotify for Artists · Trends')}
        <div class="s4a-shell">${tabBar}<div style="padding:20px;">${renderTrendGraphsGrid(false)}</div></div>`;
    }
    let html = _ftOrigRenderSingleApp(id);
    // Replace old "View Wrapped" button target (now switches tab inside Spotify for Artists!)
    html = html.replace('<div style="padding:20px; display:flex;', `${tabBar}<div style="padding:20px; display:flex;`);
    return html;
  }

  if (id === 'collab_desk') {
    const stars = FEATURE_ARTISTS.filter(f => f.id !== 'none');
    const p = state.industry.collabPitch;
    return `${back('Collab Desk')}
      <div class="card" style="background:linear-gradient(120deg,#062c25,var(--surface));border-color:rgba(16,185,129,0.4);">
        <h2>🤝 Outgoing Feature Negotiations</h2>
        <div class="muted" style="font-size:0.82rem;">Pitch collaborations directly to stars — they may accept, counter-offer, or pass!</div>
      </div>
      <div class="card">
        <div class="grid-2" style="gap:10px;margin-bottom:12px;">
          <div><label>Target Artist</label><select id="ftCollabStar">${stars.map(s => `<option value="${s.id}">${esc(s.name)} (${s.genre} · Base ${fmtMoney(s.fee)})</option>`).join('')}</select></div>
          <div><label>Working Song Title</label><input id="ftCollabTitle" placeholder="e.g., Afterglow" /></div>
        </div>
        <div class="grid-2" style="gap:10px;margin-bottom:14px;">
          <div><label>Your Fee Offer ($)</label><input id="ftCollabFee" type="number" step="5000" value="45000" /></div>
          <div><label>Royalty Split Offer (%)</label><input id="ftCollabSplit" type="number" min="5" max="50" value="18" /></div>
        </div>
        <button class="btn" onclick="pitchOutgoingCollab()">Send Pitch Offer →</button>
      </div>
      ${p ? `<div class="card" style="border-color:${p.status==='accepted'?'#10b981':p.status==='counter'?'#f59e0b':'#ef4444'};">
        <h3>${esc(p.star.name)} · "${esc(p.title)}"</h3>
        <p class="muted" style="font-size:0.86rem;margin:8px 0 12px;">${esc(p.msg)}</p>
        ${p.status === 'accepted' ? `<button class="btn" onclick="finalizeOutgoingCollab(false)">Lock In & Release (${fmtMoney(p.fee)}) →</button>`
          : p.status === 'counter' ? `<div style="display:flex;gap:8px;flex-wrap:wrap;"><button class="btn" onclick="finalizeOutgoingCollab(true)">Accept Counter (${fmtMoney(p.counterFee)} · ${p.counterSplit}%)</button><button class="btn btn-ghost" onclick="state.industry.collabPitch=null;renderAll();">Walk Away</button></div>`
          : `<button class="btn btn-ghost btn-sm" onclick="state.industry.collabPitch=null;renderAll();">Dismiss</button>`}
      </div>` : ''}`;
  }

  if (id === 'alter_ego') {
    const ae = state.industry.alterEgo;
    return `${back('Alter Ego')}
      ${!ae ? `<div class="ft-alias-card">
        <span class="badge" style="background:#a855f7;color:#fff;margin-bottom:8px;">SECRET SIDE PROJECT</span>
        <h2>🎭 Launch a Secret Alter Ego</h2>
        <p class="muted" style="font-size:0.84rem;margin:6px 0 14px;">Drop experimental music in another genre under a pseudonym, then reveal your identity later for a viral explosion! ($15,000 setup)</p>
        <div class="grid-2" style="gap:10px;margin-bottom:12px;">
          <div><label>Alias Stage Name</label><input id="ftAliasName" placeholder="e.g., Velvet Phantom" /></div>
          <div><label>Genre</label><select id="ftAliasGenre">${['Indie/Alt','R&B','Pop','Hip-Hop/Rap','Latin','K-Pop','Country'].map(g => `<option>${g}</option>`).join('')}</select></div>
        </div>
        <button class="btn" onclick="createAlterEgo()">Create Secret Alias ($15K) →</button>
      </div>` : `
      <div class="ft-alias-card">
        <div class="card-hd" style="margin-bottom:10px;">
          <div><span class="badge" style="background:${ae.revealed?'#10b981':'#a855f7'};color:#fff;">${ae.revealed?'REVEALED TO PUBLIC':'ANONYMOUS ALIAS'}</span><h2 style="margin-top:6px;">🎭 ${esc(ae.name)}</h2><div class="muted" style="font-size:0.82rem;">${esc(ae.genre)} · Hype ${ae.hype}% · ${fmtCompact(ae.streams)} secret streams</div></div>
          ${!ae.revealed ? `<button class="btn" onclick="revealAlterEgo()">🤯 Reveal Identity</button>` : ''}
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <input id="ftAliasTrack" placeholder="New secret track title..." style="max-width:260px;" />
          <button class="btn btn-sm" onclick="dropAlterEgoSingle()">Drop Single (12% En)</button>
        </div>
      </div>
      <div class="card"><div class="card-hd"><h3>Alias Releases (${ae.drops.length})</h3></div>
        <div class="list-stack">${ae.drops.map(d => `<div class="list-row"><strong>${esc(d.title)}</strong><span class="mono" style="color:#c084fc;">${fmtCompact(d.streams)} streams</span></div>`).join('') || '<p class="muted">No secret singles yet.</p>'}</div>
      </div>`}`;
  }

  let html = _ftOrigRenderSingleApp(id);

  // Add 12-week trends inside Apple Music for Artists too
  if (id === 'apple_artists') {
    html += `<div class="card" style="margin-top:16px;"><div class="card-hd"><h3>📈 12-Week Apple & Catalog Trends</h3></div>${renderTrendGraphsGrid(true)}</div>`;
  }

  // Add Tour Setlist Builder & Surprise Guest inside Ticketmaster!
  if (id === 'touring' && state.catalog.tracks.length > 0) {
    const sl = state.industry.tourSetlist || {};
    const opts = (sel) => `<option value="">None</option>` + state.catalog.tracks.slice(0, 20).map(t => `<option value="${t.id}" ${sel===t.id?'selected':''}>${esc(t.title)}</option>`).join('');
    const setCard = `<div class="card" style="margin-bottom:16px;border-color:rgba(59,130,246,0.4);">
      <div class="card-hd"><h3>🎤 Tour Setlist & Surprise Guests</h3>${state.industry.activeTour?.stage==='active'?`<button class="btn btn-sm" onclick="bringSurpriseGuest()">🌟 Bring Out Surprise Guest</button>`:''}</div>
      <div class="grid-3" style="gap:10px;margin-bottom:10px;">
        <div><label>Opening Song</label><select id="ftSetOpen">${opts(sl.openerId)}</select></div>
        <div><label>Acoustic Surprise Song</label><select id="ftSetAcoust">${opts(sl.acousticId)}</select></div>
        <div><label>Encore Closer</label><select id="ftSetEncore">${opts(sl.encoreId)}</select></div>
      </div>
      <button class="btn btn-ghost btn-sm" onclick="saveTourSetlist()">Save Setlist Boosts</button>
    </div>`;
    html = html.replace('</h2></div>', `</h2></div>${setCard}`);
  }

  return html;
};

// 15. Profile: Artist Aging Badge + Pass the Torch + Legend Archive
const _ftOrigRenderProfile = renderProfile;
renderProfile = function() {
  ensureFeatState(state);
  const age = state.meta.wikiAge || 21;
  const phase = getCareerPhase(age);
  const leg = state.meta.legendArchive || [];
  const legacyCard = `
    <div class="card" style="border-color:rgba(230,184,92,0.4);">
      <div class="card-hd">
        <div>
          <span class="ft-phase">AGE ${age} · ${phase.toUpperCase()}</span>
          <h3 style="margin-top:6px;">Artist Aging & Pass the Torch</h3>
          <div class="muted" style="font-size:0.8rem;">Induct ${esc(state.artist.name)} as a Legend and continue in ${state.meta.year} with a protégé!</div>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button class="btn btn-ghost btn-sm" onclick="openIndustryYearsModal()">🌐 Year in Music</button>
          <button class="btn btn-sm" onclick="openPassTorchModal()">🔥 Pass the Torch</button>
        </div>
      </div>
      ${leg.length ? `<div class="list-stack">${leg.map(l => `<div class="list-row"><strong>👑 ${esc(l.name)}</strong><span class="muted mono" style="font-size:0.75rem;">Retired ${l.yearRetired} · ${l.hot1s} #1s · ${l.awards} awards · ${fmtCompact(l.netWorth)}</span></div>`).join('')}</div>` : ''}
    </div>`;
  return legacyCard + _ftOrigRenderProfile();
};
