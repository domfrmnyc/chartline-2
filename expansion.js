// ============================================================
// CHARTLINE — ULTIMATE EXPANSION PACK (expansion.js)
// Beef/Diss Tracks · Press & Sync Licensing · Interactive Awards
// Night + EGOT (Tony) · Super Bowl / Sphere / Eras Tour · Rival
// Drop Calendar · Chart Records · Label Bidding Wars · Wealth
// Hub Career Perks · Deezer for Creators · TikTok for Artists ·
// Unified DSP Earnings Dropdowns (Spotify/Apple/YT/Deezer) ·
// Realistic Energy Fix · Alerts Drawer · Save Backup Reminder
// Load LAST in index.html: <script src="expansion.js"></script>
// ============================================================

(function injectExpansionCss() {
  if (document.getElementById('cl-exp-css')) return;
  const s = document.createElement('style');
  s.id = 'cl-exp-css';
  s.textContent = `
    .exp-alert-btn { position:relative; }
    .exp-alert-dot { position:absolute; top:-5px; right:-5px; min-width:18px; height:18px; border-radius:99px; background:#ef4444; color:#fff; font-size:0.65rem; font-weight:900; display:flex; align-items:center; justify-content:center; padding:0 4px; box-shadow:0 0 0 2px #0b0c11; }
    .exp-banner-warn { background:linear-gradient(110deg,rgba(239,68,68,0.16),rgba(245,158,11,0.1)); border:1px solid rgba(239,68,68,0.45); border-radius:12px; padding:12px 16px; display:flex; justify-content:space-between; align-items:center; gap:12px; flex-wrap:wrap; }
    .exp-banner-perk { background:linear-gradient(110deg,rgba(16,185,129,0.14),rgba(59,130,246,0.1)); border:1px solid rgba(16,185,129,0.4); border-radius:12px; padding:10px 14px; font-size:0.8rem; display:flex; gap:14px; flex-wrap:wrap; align-items:center; }
    .exp-nom { padding:10px 14px; border-radius:10px; border:1px solid var(--border); background:var(--surface-2); display:flex; justify-content:space-between; align-items:center; gap:10px; }
    .exp-nom.winner { border-color:#f59e0b; background:linear-gradient(90deg,rgba(245,158,11,0.2),rgba(245,158,11,0.06)); }
    .exp-nom.you { box-shadow:0 0 0 1px var(--accent) inset; }
    .exp-bid-grid { display:grid; grid-template-columns:repeat(auto-fit,minmax(200px,1fr)); gap:12px; margin:14px 0; }
    .exp-bid-card { background:var(--surface-2); border:1px solid var(--border-strong); border-radius:14px; padding:16px; display:flex; flex-direction:column; justify-content:space-between; gap:10px; }
    .exp-bid-card.best { border-color:#e6b85c; background:linear-gradient(160deg,rgba(230,184,92,0.12),var(--surface-2)); }
    .exp-rec-grid { display:grid; grid-template-columns:repeat(auto-fit,minmax(220px,1fr)); gap:12px; }
    .exp-rec-card { background:linear-gradient(145deg,#171a23,#101218); border:1px solid rgba(230,184,92,0.28); border-radius:14px; padding:16px; }
    .exp-rec-val { font-family:'JetBrains Mono',monospace; font-size:1.4rem; font-weight:800; color:var(--accent); margin:6px 0 3px; }
    .exp-beef-card { background:linear-gradient(125deg,#2a0b0e,#120d10); border:1px solid rgba(239,68,68,0.5); border-radius:16px; padding:18px; }
    .exp-heat-bar { width:100%; height:8px; background:#27272a; border-radius:99px; overflow:hidden; margin-top:6px; }
    .exp-heat-fill { height:100%; background:linear-gradient(90deg,#f59e0b,#ef4444); }
    .exp-dsp-box { border-radius:14px; padding:18px; border:1px solid rgba(255,255,255,0.1); background:rgba(255,255,255,0.02); margin-top:16px; }
    .exp-dsp-sel { width:auto; min-width:150px; padding:7px 11px; border-radius:8px; font-weight:700; font-size:0.8rem; background:#141720; color:#fff; border:1px solid rgba(255,255,255,0.2); }
    .exp-dsp-row { display:grid; grid-template-columns:1.4fr 1fr 0.85fr 0.85fr; gap:10px; align-items:center; padding:8px 10px; border-bottom:1px solid rgba(255,255,255,0.06); font-size:0.8rem; cursor:pointer; border-radius:6px; }
    .exp-dsp-row:hover { background:rgba(255,255,255,0.05); }
    .exp-dsp-row.active { background:rgba(255,255,255,0.09); }
    .exp-tt-art { background:#000; border:1px solid rgba(37,244,238,0.35); border-radius:16px; overflow:hidden; }
    .exp-tt-head { padding:24px; background:radial-gradient(circle at 85% 20%,rgba(254,44,85,0.28),transparent 50%),radial-gradient(circle at 12% 30%,rgba(37,244,238,0.2),transparent 50%),#09090b; border-bottom:1px solid #1f1f23; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:14px; }
    .exp-dz-art { background:#0f0d13; border:1px solid rgba(162,56,255,0.35); border-radius:16px; overflow:hidden; }
  `;
  document.head.appendChild(s);
})();

// ============================================================
// 1. REGISTER NEW APPS IN APPS_LIST
// ============================================================
(function registerExpansionApps() {
  if (typeof APPS_LIST === 'undefined') return;
  const add = (afterId, app) => {
    if (APPS_LIST.some(a => a.id === app.id)) return;
    const i = APPS_LIST.findIndex(a => a.id === afterId);
    if (i >= 0) APPS_LIST.splice(i + 1, 0, app);
    else APPS_LIST.push(app);
  };
  add('deezer', { id: 'deezer_artists', name: 'Deezer for Creators', cat: 'Analytics', icon: '💜', bg: 'linear-gradient(135deg,#241038,#a238ff)', fg: '#ffffff' });
  add('tiktok', { id: 'tiktok_artists', name: 'TikTok for Artists', cat: 'Analytics', icon: '⚡', bg: 'linear-gradient(135deg,#09090b,#fe2c55)', fg: '#25f4ee' });
  add('critics', { id: 'press', name: 'Press & Beef', cat: 'Career', icon: '🎙️', bg: 'linear-gradient(135deg,#7f1d1d,#ef4444)', fg: '#ffffff' });
  add('awards', { id: 'records', name: 'Chart Records', cat: 'Charts', icon: '🥇', bg: 'linear-gradient(135deg,#422006,#d9a51b)', fg: '#ffffff' });
})();

// ============================================================
// 2. DATA CONSTANTS
// ============================================================
const PRESS_SHOWS = [
  { id: 'late_night', name: 'Late Night Acoustic Set', outlet: 'Late Night TV', minPop: 8, energy: 10, cooldownWks: 3, cost: 0, fans: 3500, hype: 9, prestige: 2, pop: 1, callout: 4, desc: 'Boosts Apple Music, Shazams & Radio Callout.' },
  { id: 'fallon', name: 'The Tonight Show (Jimmy Fallon)', outlet: 'NBC', minPop: 22, energy: 14, cooldownWks: 6, cost: 0, fans: 12000, hype: 14, prestige: 3, pop: 2, callout: 6, desc: 'Mainstream US boost for your latest single.' },
  { id: 'hot_ones', name: 'Hot Ones Interview', outlet: 'First We Feast', minPop: 28, energy: 15, cooldownWks: 10, cost: 0, fans: 24000, hype: 20, prestige: 2, pop: 2, ytViews: 2800000, desc: 'Massive viral YouTube & TikTok discovery spike.' },
  { id: 'tiny_desk', name: 'NPR Tiny Desk Concert', outlet: 'NPR Music', minPop: 18, energy: 18, cooldownWks: 12, cost: 0, fans: 16000, hype: 12, prestige: 8, pop: 1, callout: 7, desc: 'Critical acclaim, prestige & catalog revival.' },
  { id: 'magazine', name: 'Rolling Stone / Vogue Cover', outlet: 'Global Print', minPop: 40, energy: 12, cooldownWks: 10, cost: 5000, fans: 28000, hype: 18, prestige: 7, pop: 3, callout: 2, desc: 'Elevates brand equity & era cultural status.' },
  { id: 'snl', name: 'Saturday Night Live (SNL)', outlet: 'NBC Live', minPop: 48, energy: 22, cooldownWks: 16, cost: 0, fans: 45000, hype: 25, prestige: 6, pop: 3, salesBoost: 0.45, desc: 'Huge Week-1 pure sales & Hot 100 surge!' }
];

const SYNC_TYPES = [
  { kind: 'Netflix Hit Series', payoutMin: 35000, payoutMax: 140000, vis: 48, shazams: 42000, hype: 14, note: 'Running Up That Hill-style revival!' },
  { kind: 'Blockbuster Movie Trailer', payoutMin: 80000, payoutMax: 260000, vis: 55, shazams: 60000, hype: 16, note: 'Global cinema awareness spike.' },
  { kind: 'AAA Video Game (GTA / FC)', payoutMin: 60000, payoutMax: 190000, vis: 42, shazams: 35000, hype: 12, note: 'Long-tail streaming bump worldwide.' },
  { kind: 'Luxury Fragrance TV Ad', payoutMin: 95000, payoutMax: 320000, vis: 38, shazams: 28000, hype: 13, note: 'High prestige & European radio boost.' },
  { kind: 'Super Bowl Commercial', payoutMin: 180000, payoutMax: 520000, vis: 75, shazams: 120000, hype: 22, note: '120M+ live viewers hear your track!' }
];

const BEEF_RIVALS = ['Drake', 'Kendrick Lamar', 'Nicki Minaj', 'Travis Scott', 'The Weeknd', 'Doja Cat', 'Bad Bunny', 'Megan Thee Stallion', 'Playboi Carti', 'Sabrina Carpenter'];

const EXTRA_DSP_META = {
  spotify: { name: 'Spotify', artistApp: 'Spotify for Artists', color: '#1ed760', rateKey: 'spotify', unit: 'stream' },
  apple: { name: 'Apple Music', artistApp: 'Apple Music for Artists', color: '#ff4f64', rateKey: 'apple', unit: 'play' },
  youtube: { name: 'YouTube', artistApp: 'YouTube Studio', color: '#ff4444', rateKey: 'youtube', unit: 'view' },
  deezer: { name: 'Deezer', artistApp: 'Deezer for Creators', color: '#a238ff', rateKey: 'deezer', unit: 'stream' }
};

// ============================================================
// 3. STATE MIGRATION & INITIALIZATION
// ============================================================
function ensureExpansionState(s) {
  if (!s) return;
  s.meta.lastExportWeek ??= s.meta.week;
  s.meta.broadwayDone ??= false;
  s.meta.superBowlYears ||= [];
  s.industry.beef ||= { active: null, history: [] };
  s.industry.pressCooldowns ||= {};
  s.industry.syncOffers ||= [];
  s.industry.syncAccepted ||= [];
  s.industry.upcomingRivals ||= [];
  s.industry.biddingOffers ||= [];
  s.industry.records ||= {
    longestHot1Streak: 0,
    maxHot1s: 0,
    maxBB1s: 0,
    biggestStreamWeek: 0,
    biggestStreamWeekTitle: '—',
    biggestStreamDay: 0,
    biggestStreamDayTitle: '—',
    biggestAlbumWeek: 0,
    biggestAlbumWeekTitle: '—',
    biggestTourGross: 0,
    biggestTourName: '—',
    peakNetWorth: 0
  };
  s.industry.dspLedgerExtra ||= {};
  ['spotify', 'apple', 'youtube', 'deezer'].forEach(p => {
    s.industry.dspLedgerExtra[p] ||= { weeks: {}, months: {}, years: {}, totals: { streams: 0, gross: 0, net: 0 } };
  });
  s.industry.extraDspView ||= {
    spotify: { range: 'all', period: '' },
    apple: { range: 'all', period: '' },
    youtube: { range: 'all', period: '' },
    deezer: { range: 'all', period: '' }
  };
  s.industry.pressTab ||= 'beef';
  if (!s.industry.upcomingRivals.length) {
    seedUpcomingRival(s);
  }
}

function seedUpcomingRival(s) {
  if (!s) return;
  const targetWeek = s.meta.week + Math.floor(rand(2, 4));
  const stars = ['Taylor Swift', 'Bad Bunny', 'Drake', 'The Weeknd', 'Kendrick Lamar', 'Billie Eilish', 'Sabrina Carpenter', 'Ariana Grande', 'Travis Scott', 'Beyoncé'];
  const artist = stars[Math.floor(Math.random() * stars.length)];
  const fmt = Math.random() > 0.45 ? 'Album' : 'Single';
  const titles = ['AFTER HOURS II', 'VELVET EMPIRE', 'CROWN OF STATIC', 'ECLIPSE', 'STARLIGHT DIARIES', 'REDLINE', 'MIDNIGHT EDITION', 'NO MERCY'];
  s.industry.upcomingRivals.push({
    id: uid('riv_'),
    artist,
    title: titles[Math.floor(Math.random() * titles.length)],
    format: fmt,
    dropWeek: targetWeek,
    pts: fmt === 'Single' ? Math.round(rand(2600, 4600)) : 0,
    units: fmt === 'Album' ? Math.round(rand(95000, 260000)) : 0
  });
  s.industry.upcomingRivals = s.industry.upcomingRivals.slice(0, 3);
}

const _expOrigMigrate = migrateState;
migrateState = function(s) {
  s = _expOrigMigrate(s);
  ensureExpansionState(s);
  return s;
};

// ============================================================
// 4. WEALTH HUB CAREER PERKS (JETS, MANSIONS, CATALOG DRIFT)
// ============================================================
function getCareerAssetPerks() {
  const owned = (state && state.industry && state.industry.wealth && state.industry.wealth.ownedAssets) || {};
  let studioQualBonus = 0;
  let studioDiscountPct = 0;
  let tourOverheadPct = 0;
  let jetEnergyBonus = 0;
  let hasJet = false;

  const jetMap = {
    lx_cit: { oh: 15, en: 10 },
    lx_g650: { oh: 28, en: 20 },
    lx_global: { oh: 35, en: 25 },
    lx_a320: { oh: 45, en: 35 }
  };
  const mansionMap = {
    re_hollywood: { q: 2, disc: 15 },
    re_miami: { q: 2, disc: 18 },
    re_bev: { q: 3, disc: 22 },
    re_malibu: { q: 4, disc: 28 },
    re_belair: { q: 5, disc: 35 },
    re_island: { q: 6, disc: 40 }
  };

  Object.keys(owned).forEach(id => {
    if (jetMap[id]) {
      hasJet = true;
      tourOverheadPct = Math.max(tourOverheadPct, jetMap[id].oh);
      jetEnergyBonus = Math.max(jetEnergyBonus, jetMap[id].en);
    }
    if (mansionMap[id]) {
      studioQualBonus = Math.max(studioQualBonus, mansionMap[id].q);
      studioDiscountPct = Math.max(studioDiscountPct, mansionMap[id].disc);
    }
  });
  return { hasJet, studioQualBonus, studioDiscountPct, tourOverheadPct, jetEnergyBonus };
}

// Discount Studio costs & boost quality with owned mansions
const _expOrigCalcLiveQuality = calcLiveQualityRange;
calcLiveQualityRange = function() {
  const res = _expOrigCalcLiveQuality();
  const perks = getCareerAssetPerks();
  if (perks.studioQualBonus > 0 || perks.studioDiscountPct > 0) {
    res.minQ = clamp(res.minQ + perks.studioQualBonus, 22, 100);
    res.maxQ = clamp(res.maxQ + perks.studioQualBonus, res.minQ, 100);
    res.cost = Math.round(res.cost * (1 - perks.studioDiscountPct / 100));
  }
  return res;
};

// Apply private jet overhead discount & fatigue wipe on tour start
const _expOrigStartTourPresale = startTourPresale;
startTourPresale = function(tierId) {
  const hadTour = !!state.industry.activeTour;
  const perks = getCareerAssetPerks();
  if (perks.hasJet) state.industry.lastTourFinishedWeek = -99; // No tour fatigue with a private jet!
  _expOrigStartTourPresale(tierId);
  if (!hadTour && state.industry.activeTour && perks.tourOverheadPct > 0) {
    state.industry.activeTour.weeklyOverhead = Math.round(state.industry.activeTour.weeklyOverhead * (1 - perks.tourOverheadPct / 100));
    showToast(`✈️ Private Jet Perk: -${perks.tourOverheadPct}% tour overhead & zero fatigue!`);
  }
};

// ============================================================
// 5. UNIFIED DSP EARNINGS TRACKER (SPOTIFY, APPLE, YT, DEEZER)
// ============================================================
function getExtraDspTrackCut(trk, p) {
  if (p === 'youtube') return 1.0; // YT ad rev paid directly
  return typeof getDspTrackCut === 'function' ? getDspTrackCut(trk) : 1.0;
}

function syncExtraDspBaseline(p) {
  ensureExpansionState(state);
  const b = state.industry.dspLedgerExtra[p];
  const rate = PLATFORM_RATES[p];
  const liveStreams = state.catalog.tracks.reduce((sum, t) => sum + (t.platforms?.[p] || 0), 0);
  const liveGross = liveStreams * rate;
  const liveNet = state.catalog.tracks.reduce((sum, t) => sum + (t.platforms?.[p] || 0) * rate * getExtraDspTrackCut(t, p), 0);
  if (liveStreams > (b.totals.streams || 0)) {
    b.priorStreams = (b.priorStreams || 0) + (liveStreams - b.totals.streams);
    b.totals.streams = liveStreams;
    b.totals.gross = Math.max(b.totals.gross, liveGross);
    b.totals.net = Math.max(b.totals.net, liveNet);
  }
}

function renderExtraDspEarningsBox(p) {
  syncExtraDspBaseline(p);
  const meta = EXTRA_DSP_META[p];
  const b = state.industry.dspLedgerExtra[p];
  const view = state.industry.extraDspView[p];
  const rate = PLATFORM_RATES[p];
  const range = view.range || 'all';
  const bucket = range === 'week' ? b.weeks : range === 'month' ? b.months : range === 'year' ? b.years : null;
  const noun = range === 'week' ? 'Week' : range === 'month' ? 'Month' : range === 'year' ? 'Year' : 'All Time';
  const entries = bucket ? Object.values(bucket).sort((x, y) => String(y.key).localeCompare(String(x.key))) : [];
  let active = { streams: b.totals.streams, gross: b.totals.gross, net: b.totals.net };
  let label = 'All Time';
  if (range !== 'all') {
    if (entries.length) {
      const hit = entries.find(e => e.key === view.period) || entries[0];
      view.period = hit.key;
      active = hit; label = hit.label;
    } else {
      active = { streams: 0, gross: 0, net: 0 };
      label = `No ${noun.toLowerCase()}ly data yet`;
    }
  }
  const maxNet = entries.length ? Math.max(1, ...entries.map(e => e.net)) : 1;
  const fmt = typeof fmtMoneyExact === 'function' ? fmtMoneyExact : fmtMoney;

  return `
    <div class="exp-dsp-box" style="border-color:${meta.color}44;">
      <div class="card-hd" style="margin-bottom:12px;">
        <div>
          <div style="font-size:0.68rem;font-weight:800;letter-spacing:0.1em;color:${meta.color};text-transform:uppercase;">STREAMING REVENUE</div>
          <h3 style="margin-top:2px;">${meta.name} Earnings · ${esc(label)}</h3>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <select class="exp-dsp-sel" onchange="state.industry.extraDspView['${p}'].range=this.value;state.industry.extraDspView['${p}'].period='';saveCurrentSlot();renderAll();">
            <option value="all" ${range==='all'?'selected':''}>All Time</option>
            <option value="week" ${range==='week'?'selected':''}>Every Week</option>
            <option value="month" ${range==='month'?'selected':''}>Every Month</option>
            <option value="year" ${range==='year'?'selected':''}>Every Year</option>
          </select>
          ${range !== 'all' && entries.length ? `
            <select class="exp-dsp-sel" onchange="state.industry.extraDspView['${p}'].period=this.value;saveCurrentSlot();renderAll();">
              ${entries.map(e => `<option value="${esc(e.key)}" ${view.period===e.key?'selected':''}>${esc(e.label)} — ${fmt(e.net)}</option>`).join('')}
            </select>
          ` : ''}
        </div>
      </div>
      <div class="grid-3" style="gap:10px;">
        <div class="kpi"><div class="lbl">${noun} Earnings</div><div class="val mono" style="color:${meta.color};">${fmt(active.net)}</div><div class="sub mono">Gross: ${fmt(active.gross)}</div></div>
        <div class="kpi"><div class="lbl">${noun} ${meta.unit}s</div><div class="val mono">${fmtInt(active.streams)}</div></div>
        <div class="kpi"><div class="lbl">Effective Rate</div><div class="val mono" style="color:#10b981;">$${active.streams > 0 ? (active.net / active.streams).toFixed(4) : rate.toFixed(4)}</div><div class="sub">After splits</div></div>
      </div>
      <div style="font-size:0.71rem;color:#8b95a5;margin-top:8px;font-style:italic;">* ${meta.name} pays <strong>$${rate.toFixed(4)} per ${meta.unit}</strong> (gross rate before label contract splits, feature splits & recoupment).</div>
      ${range !== 'all' && entries.length ? `
        <div style="margin-top:12px;max-height:220px;overflow-y:auto;">
          ${entries.map(e => `
            <div class="exp-dsp-row ${view.period===e.key?'active':''}" onclick="state.industry.extraDspView['${p}'].period='${esc(e.key)}';saveCurrentSlot();renderAll();">
              <strong>${esc(e.label)}</strong>
              <div><div class="bar-bg" style="margin:0;height:6px;"><div class="bar-fill" style="width:${Math.max(4, Math.round((e.net / maxNet) * 100))}%;background:${meta.color};"></div></div></div>
              <span class="mono muted" style="text-align:right;">${fmtCompact(e.streams)}</span>
              <strong class="mono" style="text-align:right;color:${meta.color};">${fmt(e.net)}</strong>
            </div>
          `).join('')}
        </div>
      ` : ''}
    </div>
  `;
}

// ============================================================
// 6. BEEF & DISS TRACK SYSTEM
// ============================================================
function startBeef(rivalName, trackTitle = null) {
  ensureExpansionState(state);
  if (state.industry.beef.active) return showToast(`Already feuding with ${state.industry.beef.active.rival}!`);
  const rival = rivalName || BEEF_RIVALS[Math.floor(Math.random() * BEEF_RIVALS.length)];
  state.industry.beef.active = {
    id: uid('beef_'),
    rival,
    heat: 55,
    weeksActive: 0,
    responseDropped: false,
    startedDate: state.meta.date,
    sparkTrack: trackTitle || (state.catalog.tracks[0]?.title || 'Subtweet')
  };
  state.artist.hype = clamp(state.artist.hype + 18, 0, 100);
  if (state.catalog.tracks[0]) state.catalog.tracks[0].visBoost += 45;
  addCareerLog(`Beef Started vs ${rival}`, `"${trackTitle || 'Direct shot'}" sparked a viral feud!`);
  pushFeed('@PopBase', 'Pop Base', `🔥 RAP/POP FEUD: ${state.artist.name} just took shots at ${rival}${trackTitle ? ` on "${trackTitle}"` : ''}! Internet is in shambles!`, Math.round(state.artist.fans * 0.25) + 4200);
  saveCurrentSlot(); renderAll();
  showToast(`🔥 Feud ignited with ${rival}! +45 visibility boost!`);
}

function beefAction(kind) {
  const b = state.industry.beef.active;
  if (!b) return;
  if (kind === 'subtweet') {
    if (state.meta.difficulty !== 'Sandbox' && state.artist.energy < 6) return showToast('Need 6% energy.');
    if (state.meta.difficulty !== 'Sandbox') state.artist.energy -= 6;
    b.heat = clamp(b.heat + 18, 0, 100);
    state.artist.hype = clamp(state.artist.hype + 10, 0, 100);
    if (state.catalog.tracks[0]) state.catalog.tracks[0].visBoost += 26;
    pushFeed(auHandle(), state.artist.name, `They don't actually want smoke with me rn. Numbers don't lie. 👀`, Math.round(state.artist.fans * 0.2) + 2100);
    showToast(`🔥 Heat up to ${b.heat}%! Streams surging!`);
  } else if (kind === 'squash') {
    state.artist.reputation = clamp(state.artist.reputation + 8, 0, 100);
    state.artist.prestige = clamp(state.artist.prestige + 4, 0, 100);
    state.industry.beef.history.unshift({ rival: b.rival, peakHeat: b.heat, ended: 'Squashed', date: state.meta.date });
    state.industry.beef.active = null;
    addCareerLog(`Squashed Beef with ${b.rival}`, 'Publicly buried the hatchet. Reputation recovered!');
    pushFeed('@PopCrave', 'Pop Crave', `🤝 PEACE: ${state.artist.name} and ${b.rival} officially ended their feud.`, Math.round(state.artist.fans * 0.16) + 1600);
    showToast(`🤝 Squashed beef with ${b.rival}. +8 Reputation!`);
  } else if (kind === 'diss') {
    studioState.theme = 'Diss Track';
    setTab('studio');
    showToast(`🎙️ Studio set to "Diss Track" — drop it to strike ${b.rival}!`);
    return;
  }
  saveCurrentSlot(); renderAll();
}

// Auto-ignite beef when releasing a Diss Track!
const _expOrigPublish = publishProject;
publishProject = function(args) {
  _expOrigPublish(args);
  ensureExpansionState(state);
  const dissTrack = (args.tracks || []).find(t => t.theme === 'Diss Track');
  if (dissTrack) {
    if (!state.industry.beef.active) {
      startBeef(null, dissTrack.title);
    } else {
      const b = state.industry.beef.active;
      b.heat = clamp(b.heat + 25, 0, 100);
      const top = state.catalog.tracks[0];
      if (top) top.visBoost += 55;
      pushFeed('@PopBase', 'Pop Base', `🚨 DIRECT HIT: ${state.artist.name} dropped "${dissTrack.title}" targeting ${b.rival}!`, Math.round(state.artist.fans * 0.3) + 6000);
      showToast(`🔥 Direct Diss Track hit ${b.rival}! Heat ${b.heat}%!`);
    }
  }
};

// ============================================================
// 7. PRESS RUN, SYNC LICENSING & BROADWAY (TONY)
// ============================================================
function bookPressShow(showId) {
  ensureExpansionState(state);
  const sh = PRESS_SHOWS.find(x => x.id === showId);
  if (!sh) return;
  const cdUntil = state.industry.pressCooldowns[sh.id] || 0;
  if (state.meta.week < cdUntil) return showToast(`Available again in ${cdUntil - state.meta.week} week(s).`);
  if (state.artist.popularity < sh.minPop) return showToast(`Requires Popularity ${sh.minPop}/100.`);
  if (state.artist.cash < sh.cost) return showToast(`Need ${fmtMoney(sh.cost)}.`);
  if (state.meta.difficulty !== 'Sandbox' && state.artist.energy < sh.energy) return showToast(`Need ${sh.energy}% energy.`);

  state.artist.cash -= sh.cost;
  if (state.meta.difficulty !== 'Sandbox') state.artist.energy -= sh.energy;
  state.industry.pressCooldowns[sh.id] = state.meta.week + sh.cooldownWks;
  state.artist.fans += sh.fans;
  state.artist.hype = clamp(state.artist.hype + sh.hype, 0, 100);
  state.artist.prestige = clamp(state.artist.prestige + sh.prestige, 0, 100);
  state.artist.popularity = clamp(state.artist.popularity + sh.pop, 1, 100);
  const lead = state.catalog.tracks[0];
  if (lead) {
    lead.calloutScore = clamp((lead.calloutScore || 65) + (sh.callout || 0), 25, 100);
    lead.visBoost += sh.hype;
    if (sh.salesBoost) lead.firstWeekSalesBoost = Math.max(lead.firstWeekSalesBoost || 0, sh.salesBoost);
    if (sh.ytViews) lead.platforms.youtube = (lead.platforms.youtube || 0) + sh.ytViews;
  }
  addCareerLog(`Press: ${sh.name}`, `Gained +${fmtCompact(sh.fans)} fans, +${sh.hype} Hype, +${sh.prestige} Prestige.`);
  pushFeed('@PopBase', 'Pop Base', `🎙️ VIRAL MOMENT: ${state.artist.name} stopped by ${sh.name} (${sh.outlet})!`, Math.round(sh.fans * 1.4) + 900);
  saveCurrentSlot(); renderAll();
  showToast(`🎙️ Crushed ${sh.name}! +${fmtCompact(sh.fans)} fans!`);
}

function generateWeeklySyncOffer() {
  ensureExpansionState(state);
  if (!state.catalog.tracks.length || state.industry.syncOffers.length >= 3) return;
  if (Math.random() > 0.55) return;
  const tmpl = SYNC_TYPES[Math.floor(Math.random() * SYNC_TYPES.length)];
  // Favor older catalog tracks for realistic revival!
  const pool = state.catalog.tracks.length > 2 ? state.catalog.tracks.slice(1) : state.catalog.tracks;
  const trk = pool[Math.floor(Math.random() * pool.length)];
  const payout = Math.round(rand(tmpl.payoutMin, tmpl.payoutMax) * (0.6 + state.artist.popularity / 100));
  state.industry.syncOffers.unshift({
    id: uid('sync_'), kind: tmpl.kind, note: tmpl.note,
    trackId: trk.id, trackTitle: trk.title,
    payout, vis: tmpl.vis, shazams: tmpl.shazams, hype: tmpl.hype,
    expiresWeek: state.meta.week + 3
  });
}

function acceptSyncOffer(offerId) {
  const idx = state.industry.syncOffers.findIndex(o => o.id === offerId);
  if (idx < 0) return;
  const o = state.industry.syncOffers.splice(idx, 1)[0];
  const trk = state.catalog.tracks.find(t => t.id === o.trackId);
  state.artist.cash += o.payout;
  if (weekAcc) weekAcc.salesRev += o.payout;
  state.artist.hype = clamp(state.artist.hype + o.hype, 0, 100);
  if (trk) {
    trk.visBoost += o.vis;
    trk.shazams = (trk.shazams || 0) + o.shazams;
    trk.firstWeekStreamBoost = Math.max(trk.firstWeekStreamBoost || 0, 0.45);
    trk.recurrent = false; // Revive old hit!
  }
  state.industry.syncAccepted.unshift({ kind: o.kind, trackTitle: o.trackTitle, payout: o.payout, date: state.meta.date });
  addCareerLog(`Sync Deal: ${o.kind}`, `"${o.trackTitle}" licensed for ${fmtMoney(o.payout)} (+${fmtCompact(o.shazams)} Shazams)!`);
  pushFeed('@ChartData', 'Chart Data', `📺 SYNC REVIVAL: "${o.trackTitle}" by ${state.artist.name} explodes on Shazam after ${o.kind} placement!`, Math.round(o.shazams * 0.6));
  saveCurrentSlot(); renderAll();
  showToast(`💰 Licensed "${o.trackTitle}" for ${fmtMoney(o.payout)}!`);
}

function declineSyncOffer(offerId) {
  state.industry.syncOffers = state.industry.syncOffers.filter(o => o.id !== offerId);
  saveCurrentSlot(); renderAll();
}

function composeBroadwayScore() {
  if (state.meta.broadwayDone) return showToast('You already debuted your Broadway score this career!');
  if (state.artist.popularity < 35) return showToast('Requires Popularity 35/100 to land Broadway producers.');
  if (state.artist.cash < 120000) return showToast('Need $120,000 workshop production deposit.');
  state.artist.cash -= 120000;
  state.meta.broadwayDone = true;
  state.artist.prestige = clamp(state.artist.prestige + 10, 0, 100);
  addCareerLog('Broadway Musical Debut!', 'Composed an original score — now eligible for the Tony Award & EGOT!');
  pushFeed('@PopBase', 'Pop Base', `🎭 EGOT WATCH: ${state.artist.name} announces an original Broadway musical score!`, Math.round(state.artist.fans * 0.14) + 1200);
  saveCurrentSlot(); renderAll();
  showToast('🎭 Broadway Score debuted! You can now submit for the Tony Award!');
}

// ============================================================
// 8. INTERACTIVE AWARDS NIGHT + COMPLETE EGOT (TONY)
// ============================================================
let ceremonyState = null;

submitForAward = function(awardId) {
  ensureExpansionState(state);
  if (state.catalog.albums.length === 0 && state.catalog.tracks.length === 0) return showToast('Release music first!');
  if ((awardId === 'oscar' || awardId === 'emmy') && !state.catalog.albums.some(a => a.format === 'Soundtrack' || a.oscarEmmyEligible)) {
    return showToast('Release a Soundtrack first to compete at the Oscars & Emmys!');
  }
  if (awardId === 'tony' && !state.meta.broadwayDone) {
    return showToast('Compose a Broadway Score inside Press & Beef first!');
  }
  const key = awardId + '_' + state.meta.year;
  if (state.industry.submittedAwards[key]) return showToast('Already resolved for ' + state.meta.year + '!');

  const showNames = {
    grammy: 'Grammy Awards', vma: 'MTV VMAs', ama: 'American Music Awards',
    bbma: 'Billboard Music Awards', oscar: 'Academy Awards (Oscars)',
    emmy: 'Emmy Awards', tony: 'Tony Awards'
  };
  const catsByShow = {
    grammy: ['Album of the Year', 'Record of the Year', 'Song of the Year'],
    vma: ['Video of the Year', 'Artist of the Year'],
    ama: ['Favorite Artist', 'Favorite Song'],
    bbma: ['Top Artist', 'Top Hot 100 Song'],
    oscar: ['Best Original Song'],
    emmy: ['Outstanding Original Music'],
    tony: ['Best Original Score']
  };
  const topTrack = state.catalog.tracks[0];
  const topAlb = state.catalog.albums[0];
  const youWork = awardId === 'tony' ? `${state.artist.name}: The Musical` : (topAlb ? topAlb.title : topTrack.title);
  const rivals = ['Taylor Swift', 'Kendrick Lamar', 'Billie Eilish', 'SZA', 'Sabrina Carpenter', 'The Weeknd', 'Bad Bunny'];

  const categories = (catsByShow[awardId] || ['Best Release']).map(cat => {
    const winChance = clamp(0.28 + (state.artist.popularity / 160) + ((topTrack?.quality || 60) / 280), 0.25, 0.85);
    const shuffledRivals = [...rivals].sort(() => Math.random() - 0.5).slice(0, 3);
    const nominees = [
      { artist: state.artist.name, work: cat.includes('Album') && topAlb ? topAlb.title : (awardId === 'tony' ? youWork : (topTrack?.title || youWork)), isYou: true },
      ...shuffledRivals.map(r => ({ artist: r, work: 'Charting Release', isYou: false }))
    ];
    return { cat, nominees, won: false, revealed: false, winChance };
  });

  ceremonyState = { awardId, showName: showNames[awardId], year: state.meta.year, key, perfChoice: 'none', categories };
  renderCeremonyModal();
};

function setCeremonyPerf(choice) {
  if (!ceremonyState) return;
  ceremonyState.perfChoice = choice;
  renderCeremonyModal();
}

function revealCeremonyWinners() {
  if (!ceremonyState) return;
  const perfBonus = ceremonyState.perfChoice === 'mega' ? 0.14 : ceremonyState.perfChoice === 'acoustic' ? 0.08 : 0;
  if (ceremonyState.perfChoice === 'mega') {
    if (state.artist.cash < 50000) return showToast('Need $50K for Blockbuster Stage Production.');
    state.artist.cash -= 50000;
    state.artist.hype = clamp(state.artist.hype + 20, 0, 100);
    state.catalog.tracks.slice(0, 3).forEach(t => { t.visBoost += 45; });
  } else if (ceremonyState.perfChoice === 'acoustic') {
    state.artist.hype = clamp(state.artist.hype + 12, 0, 100);
    if (state.catalog.tracks[0]) state.catalog.tracks[0].visBoost += 26;
  }

  let wins = 0;
  const shortName = {
    grammy: 'Grammy Award', vma: 'MTV VMA', ama: 'American Music Award',
    bbma: 'Billboard Music Award', oscar: 'Academy Award (Oscar)',
    emmy: 'Emmy Award', tony: 'Tony Award'
  }[ceremonyState.awardId];

  ceremonyState.categories.forEach(c => {
    c.won = Math.random() < clamp(c.winChance + perfBonus, 0.25, 0.92);
    c.winnerIdx = c.won ? 0 : Math.floor(rand(1, c.nominees.length));
    c.revealed = true;
    if (c.won) {
      wins += 1;
      state.industry.awardsWon.unshift({ show: `${shortName} — ${c.cat}`, work: c.nominees[0].work, year: ceremonyState.year });
    }
  });
  state.industry.submittedAwards[ceremonyState.key] = true;
  if (wins > 0) {
    state.artist.prestige = clamp(state.artist.prestige + wins * 5, 0, 100);
    addCareerLog(`${ceremonyState.showName}: ${wins} Win(s)!`, `Took home ${wins} trophy(s) at the ${ceremonyState.year} ${ceremonyState.showName}!`);
    pushFeed('@PopBase', 'Pop Base', `🏆 ${ceremonyState.year} ${ceremonyState.showName.toUpperCase()}: ${state.artist.name} wins ${wins} award(s)!`, Math.round(state.artist.fans * 0.2) + 5000);
  }
  saveCurrentSlot(); renderCeremonyModal(); renderAll();
}

function renderCeremonyModal() {
  if (!ceremonyState) return;
  const revealed = ceremonyState.categories.every(c => c.revealed);
  openModal(`
    <div style="text-align:center;margin-bottom:16px;">
      <div class="badge badge-accent" style="margin-bottom:6px;">LIVE CEREMONY · ${ceremonyState.year}</div>
      <h2 style="font-size:1.7rem;">🏆 ${esc(ceremonyState.showName)}</h2>
      <p class="muted" style="font-size:0.82rem;">${revealed ? 'Official winners announced!' : 'Choose a live performance slot to boost win odds & tomorrow’s streams.'}</p>
    </div>
    ${!revealed ? `
      <div class="grid-3" style="gap:8px;margin-bottom:16px;">
        <button class="opt-card ${ceremonyState.perfChoice==='none'?'selected':''}" onclick="setCeremonyPerf('none')"><strong>Red Carpet Only</strong><div class="muted" style="font-size:0.72rem;">Free · No stream bonus</div></button>
        <button class="opt-card ${ceremonyState.perfChoice==='acoustic'?'selected':''}" onclick="setCeremonyPerf('acoustic')"><strong>Acoustic Live</strong><div class="muted" style="font-size:0.72rem;">Free · +8% odds & +26 Vis</div></button>
        <button class="opt-card ${ceremonyState.perfChoice==='mega'?'selected':''}" onclick="setCeremonyPerf('mega')"><strong>Mega Stage ($50K)</strong><div class="muted" style="font-size:0.72rem;">+14% odds & +45 Vis (3 songs)</div></button>
      </div>
    ` : ''}
    <div class="list-stack" style="margin-bottom:16px;">
      ${ceremonyState.categories.map(c => `
        <div class="card" style="padding:12px;">
          <div style="font-weight:800;font-size:0.86rem;color:var(--accent);margin-bottom:8px;">${esc(c.cat)}</div>
          <div class="list-stack" style="gap:6px;">
            ${c.nominees.map((n, ni) => {
              const isWin = c.revealed && ni === c.winnerIdx;
              return `<div class="exp-nom ${isWin?'winner':''} ${n.isYou?'you':''}">
                <div><strong>${esc(n.artist)}</strong> ${n.isYou?'<span class="badge badge-accent">YOU</span>':''}<div class="muted" style="font-size:0.72rem;">${esc(n.work)}</div></div>
                ${isWin ? `<span class="badge" style="background:#f59e0b;color:#160d00;">🏆 WINNER</span>` : ''}
              </div>`;
            }).join('')}
          </div>
        </div>
      `).join('')}
    </div>
    ${!revealed
      ? `<button class="btn" style="width:100%;" onclick="revealCeremonyWinners()">✨ Open The Envelopes →</button>`
      : `<button class="btn" style="width:100%;" onclick="closeModal()">Back to Career →</button>`}
  `);
}

// Upgrade Trophy Cabinet EGOT to track Tony too!
const _expOrigAwardsApp = renderSingleApp;

// ============================================================
// 9. SUPER BOWL HALFTIME, SPHERE RESIDENCY & ERAS WORLD TOUR
// ============================================================
function bookSuperBowl() {
  ensureExpansionState(state);
  if (state.artist.popularity < 68) return showToast('Requires Popularity 68/100.');
  if (state.meta.superBowlYears.includes(state.meta.year)) return showToast('Already headlined the Super Bowl this year!');
  state.meta.superBowlYears.push(state.meta.year);
  state.artist.hype = 100;
  state.artist.prestige = clamp(state.artist.prestige + 12, 0, 100);
  state.artist.fans += Math.round(state.artist.fans * 0.12 + 180000);
  state.artist.monthlyListeners += 2800000;
  state.catalog.tracks.slice(0, 6).forEach(t => {
    t.visBoost += 95;
    t.firstWeekStreamBoost = Math.max(t.firstWeekStreamBoost || 0, 0.85);
    t.recurrent = false;
  });
  addCareerLog(`Super Bowl ${state.meta.year} Halftime!`, '125M+ viewers watched live! Entire back catalog skyrocketed!');
  pushFeed('@billboardcharts', 'Billboard Charts', `🏈 ICONIC: ${state.artist.name} dominates the Super Bowl Halftime Show — streams surge across the entire catalog!`, 185000);
  saveCurrentSlot(); renderAll();
  showToast('🏈 SUPER BOWL LEGEND! Top 6 songs surged back onto the charts!');
}

function bookSpecialTour(kind) {
  if (state.industry.activeTour) return showToast('Finish or cancel your active tour first.');
  const perks = getCareerAssetPerks();
  if (kind === 'sphere') {
    if (state.artist.popularity < 58) return showToast('Requires Popularity 58/100 for Las Vegas Sphere.');
    if (state.artist.cash < 450000) return showToast('Need $450,000 residency production deposit.');
    state.artist.cash -= 450000;
    state.industry.activeTour = {
      id: uid('sph_'), name: `${state.meta.eraName}: Live at Sphere Vegas`, tierId: 'sphere', tierName: 'Vegas Residency',
      tourType: 'headline', region: 'North America', stage: 'active', presaleDaysLeft: 0,
      totalShows: 12, showsCompleted: 0, ticketPrice: 240, capacityPerShow: 18600, merchPerTicket: 38,
      weeklyOverhead: Math.round(80000 * (1 - perks.tourOverheadPct / 100)), venueCut: 0.2,
      ticketsSoldPresale: 12 * 12000, totalTicketsSold: 0, ticketRev: 0, merchRev: 0,
      grossRevenue: 0, netRevenue: -450000, socialBoost: 25, lastShowGross: 0, canceled: false
    };
    addCareerLog('Booked Sphere Residency!', '12-night iconic residency in Las Vegas!');
    showToast('🌐 Las Vegas Sphere Residency is LIVE!');
  } else if (kind === 'eras') {
    if (state.catalog.albums.length < 3) return showToast('Release at least 3 albums to launch an Eras World Tour!');
    if (state.artist.popularity < 65) return showToast('Requires Popularity 65/100.');
    if (state.artist.cash < 1500000) return showToast('Need $1.5M mega-production setup fee.');
    state.artist.cash -= 1500000;
    state.industry.activeTour = {
      id: uid('eras_'), name: `${state.artist.name}: The Eras World Tour`, tierId: 'eras', tierName: 'Eras Stadium Tour',
      tourType: 'headline', region: 'World', stage: 'presale', presaleDaysLeft: 7,
      totalShows: 16, showsCompleted: 0, ticketPrice: 225, capacityPerShow: 68000, merchPerTicket: 44,
      weeklyOverhead: Math.round(480000 * (1 - perks.tourOverheadPct / 100)), venueCut: 0.24,
      ticketsSoldPresale: 0, totalTicketsSold: 0, ticketRev: 0, merchRev: 0,
      grossRevenue: 0, netRevenue: -1500000, socialBoost: 45, lastShowGross: 0, canceled: false
    };
    addCareerLog('Announced The Eras World Tour!', '16-date stadium celebration across every era!');
    showToast('👑 The Eras World Tour Pre-Sale is LIVE!');
  }
  saveCurrentSlot(); renderAll();
}

// ============================================================
// 10. LABEL BIDDING WARS
// ============================================================
function openLabelBiddingWar() {
  ensureExpansionState(state);
  if (state.industry.labelContract) return showToast('Finish or terminate your current label contract first.');
  if (state.artist.popularity < 35) return showToast('Reach Popularity 35/100 to spark a Major Label Bidding War!');

  const topLabels = LABELS.filter(l => l.tier === 'Big 3 Major' || l.tier === 'Mid-Major' || l.tier === 'K-Pop Major');
  const picked = [...topLabels].sort(() => Math.random() - 0.5).slice(0, 3);
  state.industry.biddingOffers = picked.map((l, i) => {
    const keepMasters = i === 2 && state.artist.popularity >= 52;
    const advMult = keepMasters ? 0.72 : (1.15 + i * 0.14);
    const splitBonus = keepMasters ? 12 : (i === 1 ? 8 : 4);
    return {
      id: l.id, name: l.name, group: l.group, tier: l.tier,
      advance: Math.round(l.advance * advMult),
      split: Math.min(90, l.split + splitBonus),
      streamBonus: l.streamBonus + 8,
      keepMasters,
      albumsReq: l.albumsReq, singlesReq: l.singlesReq, mvsReq: l.mvReq
    };
  });
  openModal(`
    <h2 style="margin-bottom:4px;">⚔️ Major Label Bidding War</h2>
    <p class="muted" style="font-size:0.84rem;">3 labels are fighting to sign ${esc(state.artist.name)}! Choose your best leverage offer.</p>
    <div class="exp-bid-grid">
      ${state.industry.biddingOffers.map((o, idx) => `
        <div class="exp-bid-card ${o.keepMasters?'best':''}">
          <div>
            <span class="badge ${o.keepMasters?'badge-green':'badge-accent'}">${o.keepMasters?'KEEP MASTERS':o.tier}</span>
            <h3 style="margin-top:8px;">${esc(o.name)}</h3>
            <div class="muted" style="font-size:0.74rem;margin-bottom:10px;">${esc(o.group)}</div>
            <div class="mono" style="font-size:0.82rem;line-height:1.7;">
              Advance: <strong style="color:var(--green);">${fmtMoney(o.advance)}</strong><br/>
              Split: <strong>${o.split}%</strong><br/>
              Boost: <strong>+${o.streamBonus}%</strong><br/>
              Masters: <strong>${o.keepMasters?'YOU KEEP 100%':'Label Owned'}</strong>
            </div>
          </div>
          <button class="btn btn-sm" style="width:100%;" onclick="acceptBiddingOffer(${idx})">Sign Offer →</button>
        </div>
      `).join('')}
    </div>
    <button class="btn btn-ghost" style="width:100%;" onclick="closeModal()">Stay Independent</button>
  `);
}

function acceptBiddingOffer(idx) {
  const o = state.industry.biddingOffers[idx];
  if (!o) return;
  const signedDate = state.meta.date;
  state.artist.cash += o.advance;
  state.industry.labelContract = {
    id: o.id, name: o.name, group: o.group, tier: o.tier,
    streamBonus: o.streamBonus, split: o.split, freedom: 90,
    advance: o.advance, recoupBalance: o.advance, recoupedTotal: 0, completed: false,
    years: 3, signedDate, endDate: getLabelContractEndDate(signedDate, 3),
    albumsReq: o.albumsReq, albumsDone: 0, singlesReq: o.singlesReq, singlesDone: 0, mvsReq: o.mvsReq, mvsDone: 0,
    terminationFee: Math.round(o.advance * 0.45), keepMasters: o.keepMasters
  };
  state.industry.biddingOffers = [];
  addCareerLog(`Won Bidding War: ${o.name}`, `Signed for ${fmtMoney(o.advance)} (${o.split}% split, ${o.keepMasters?'Keep Masters':'Standard'}).`);
  closeModal(); saveCurrentSlot(); renderAll();
  showToast(`🏆 Signed with ${o.name} for ${fmtMoney(o.advance)}!`);
}

// ============================================================
// 11. NOTIFICATIONS / ALERTS DRAWER
// ============================================================
function getActiveAlerts() {
  ensureExpansionState(state);
  const alerts = [];
  const riaaReady = state.catalog.tracks.filter(t => RIAA_TIERS.some(r => !(t.certs || []).includes(r.name) && getTrackRiaaUnits(t) >= r.units)).length;
  if (riaaReady > 0) alerts.push({ icon: '🏆', title: `${riaaReady} RIAA Plaque(s) Ready`, desc: 'Claim your Gold, Platinum, or Diamond plaques!', go: "openAppDirect('riaa')" });
  if (state.industry.syncOffers.length > 0) alerts.push({ icon: '📺', title: `${state.industry.syncOffers.length} Sync Offer(s) Waiting`, desc: 'License songs to Netflix, trailers & ads!', go: "state.industry.pressTab='sync';openAppDirect('press')" });
  if (state.industry.upcomingRivals.length > 0) {
    const r = state.industry.upcomingRivals[0];
    alerts.push({ icon: '⚠️', title: `Rival Drop: ${r.artist}`, desc: `"${r.title}" (${r.format}) drops Week ${r.dropWeek}!`, go: "setTab('charts')" });
  }
  if (state.industry.beef.active) alerts.push({ icon: '🔥', title: `Active Beef vs ${state.industry.beef.active.rival}`, desc: `Heat ${state.industry.beef.active.heat}% — respond or squash!`, go: "state.industry.pressTab='beef';openAppDirect('press')" });
  if (state.catalog.preSaves.some(p => !p.editorialPitched)) alerts.push({ icon: '📈', title: 'Unpitched Pre-Save Ready', desc: 'Pitch to Spotify Editorial before release day!', go: "openAppDirect('spotify_artists')" });
  if (!state.industry.labelContract && state.artist.popularity >= 35) alerts.push({ icon: '⚔️', title: 'Label Bidding War Available', desc: 'Major labels want to compete for your signature!', go: 'openLabelBiddingWar()' });
  if ((state.meta.week - (state.meta.lastExportWeek || 0)) >= 12) alerts.push({ icon: '💾', title: 'Backup Save Reminder', desc: 'Export a JSON backup inside Profile!', go: "setTab('profile')" });
  return alerts;
}

function openAlertsModal() {
  const alerts = getActiveAlerts();
  openModal(`
    <h2 style="margin-bottom:12px;">🔔 Industry Alerts (${alerts.length})</h2>
    <div class="list-stack" style="margin-bottom:14px;">
      ${alerts.length ? alerts.map(al => `<div class="list-row" style="cursor:pointer;" onclick="closeModal();${al.go}"><div><strong>${al.icon} ${esc(al.title)}</strong><div class="muted" style="font-size:0.78rem;">${esc(al.desc)}</div></div><span class="badge">Go →</span></div>`).join('') : '<p class="muted">You’re all caught up!</p>'}
    </div>
    <button class="btn btn-ghost" style="width:100%;" onclick="closeModal()">Close</button>
  `);
}

// ============================================================
// 12. UPDATE PERSONAL RECORDS
// ============================================================
function updateCareerRecords() {
  ensureExpansionState(state);
  const r = state.industry.records;
  const hot1s = state.catalog.tracks.filter(t => t.peakHot100 === 1).length;
  const bb1s = state.catalog.albums.filter(a => a.peakBB200 === 1).length;
  r.maxHot1s = Math.max(r.maxHot1s, hot1s);
  r.maxBB1s = Math.max(r.maxBB1s, bb1s);
  state.catalog.tracks.forEach(t => {
    if ((t.lastClosedWeekStreams || 0) > r.biggestStreamWeek) { r.biggestStreamWeek = t.lastClosedWeekStreams; r.biggestStreamWeekTitle = t.title; }
    if ((t.todayStreams || 0) > r.biggestStreamDay) { r.biggestStreamDay = t.todayStreams; r.biggestStreamDayTitle = t.title; }
  });
  state.catalog.albums.forEach(a => {
    if ((a.weekUnits || 0) > r.biggestAlbumWeek) { r.biggestAlbumWeek = a.weekUnits; r.biggestAlbumWeekTitle = a.title; }
  });
  [...(state.industry.activeTour ? [state.industry.activeTour] : []), ...state.industry.pastTours].forEach(t => {
    if ((t.grossRevenue || 0) > r.biggestTourGross) { r.biggestTourGross = t.grossRevenue; r.biggestTourName = t.name; }
  });
  const nw = getPlayerForbesBreakdown().total;
  if (nw > r.peakNetWorth) r.peakNetWorth = nw;
}

// ============================================================
// 13. DAILY & WEEKLY HOOKS (EXTRA DSPs, BEEF, RIVALS, ENERGY FIX)
// ============================================================
const _expOrigStepOneDay = stepOneDay;
stepOneDay = function() {
  if (!state) return _expOrigStepOneDay();
  ensureExpansionState(state);
  const prevEnergy = state.artist.energy;
  const nextD = new Date(state.meta.date);
  nextD.setDate(nextD.getDate() + 1);
  const wkNum = state.meta.week;
  const wkKey = 'W' + String(wkNum).padStart(4, '0');
  const moKey = `${nextD.getFullYear()}-${String(nextD.getMonth() + 1).padStart(2, '0')}`;
  const yrKey = String(nextD.getFullYear());
  const wkLabel = `Week ${wkNum} (${nextD.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })})`;
  const moLabel = nextD.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });

  const before = {};
  state.catalog.tracks.forEach(t => {
    before[t.id] = {
      spotify: t.platforms?.spotify || 0,
      apple: t.platforms?.apple || 0,
      youtube: t.platforms?.youtube || 0,
      deezer: t.platforms?.deezer || 0,
      cut: typeof getDspTrackCut === 'function' ? getDspTrackCut(t) : 1
    };
  });

  const recap = _expOrigStepOneDay();

  // Log extra DSPs
  ['spotify', 'apple', 'youtube', 'deezer'].forEach(p => {
    const rate = PLATFORM_RATES[p];
    let addS = 0, addG = 0, addN = 0;
    state.catalog.tracks.forEach(t => {
      const prev = before[t.id];
      const dS = Math.max(0, (t.platforms?.[p] || 0) - (prev ? prev[p] : 0));
      if (dS > 0) {
        const g = dS * rate;
        addS += dS; addG += g; addN += g * (p === 'youtube' ? 1 : (prev ? prev.cut : 1));
      }
    });
    if (addS > 0) {
      const b = state.industry.dspLedgerExtra[p];
      b.totals.streams += addS; b.totals.gross += addG; b.totals.net += addN;
      const addRec = (bk, k, l) => { bk[k] ||= { key: k, label: l, streams: 0, gross: 0, net: 0 }; bk[k].streams += addS; bk[k].gross += addG; bk[k].net += addN; };
      addRec(b.weeks, wkKey, wkLabel); addRec(b.months, moKey, moLabel); addRec(b.years, yrKey, yrKey);
    }
  });

  // Track daily streaming peak
  state.catalog.tracks.forEach(t => {
    if ((t.todayStreams || 0) > state.industry.records.biggestStreamDay) {
      state.industry.records.biggestStreamDay = t.todayStreams;
      state.industry.records.biggestStreamDayTitle = t.title;
    }
  });

  // Friday close extras
  if (recap) {
    // 1. REALISTIC ENERGY FIX (Sandbox still 100, Realistic recovers +55 + private jet bonus)
    if (state.meta.difficulty !== 'Sandbox') {
      const perks = getCareerAssetPerks();
      const targetEn = clamp(prevEnergy + 55 + perks.jetEnergyBonus, 20, 100);
      state.artist.energy = targetEn;
    }

    // 2. Beef progression & Rival response diss track
    const beef = state.industry.beef.active;
    if (beef) {
      beef.weeksActive += 1;
      if (beef.heat >= 70 && Math.random() < 0.35) {
        state.artist.reputation = clamp(state.artist.reputation - 3, 0, 100);
      }
      if (!beef.responseDropped && beef.weeksActive >= 1) {
        beef.responseDropped = true;
        state.industry.npcTracks.push({
          id: uid('npc_diss_'), title: `Response (Diss)`, artist: beef.rival,
          pts: Math.round(rand(2200, 3800)), trend: 0.94, lastWeek: null, peak: 100, gLastWeek: null, gPeak: 200,
          woc: 1, streams: 3900000, ytdStreams: 3900000, sales: 650, radio: 420, mv: 400, coverColor: '#ef4444'
        });
        pushFeed('@PopBase', 'Pop Base', `🚨 RESPONSE TRACK: ${beef.rival} fires back at ${state.artist.name} with a scathing diss record!`, 42000);
        addCareerLog(`Rival Diss Response!`, `${beef.rival} fired back with a charting diss track!`);
      }
    }

    // 3. Spawn upcoming scheduled rival drops hitting THIS Friday
    const due = state.industry.upcomingRivals.filter(r => r.dropWeek <= state.meta.week);
    state.industry.upcomingRivals = state.industry.upcomingRivals.filter(r => r.dropWeek > state.meta.week);
    due.forEach(r => {
      if (r.format === 'Single') {
        state.industry.npcTracks.push({
          id: uid('npc_ev_'), title: r.title, artist: r.artist, pts: r.pts, trend: 0.96,
          lastWeek: null, peak: 100, gLastWeek: null, gPeak: 200, woc: 1,
          streams: r.pts * 1450, ytdStreams: r.pts * 1450, sales: Math.round(r.pts * 0.25), radio: Math.round(r.pts * 0.2), mv: 220, coverColor: '#e6b85c'
        });
      } else {
        state.industry.npcAlbums.push({
          id: uid('npca_ev_'), title: r.title, artist: r.artist, units: r.units, lastWeek: null, peak: 200, woc: 1, coverColor: '#3b82f6'
        });
      }
      pushFeed('@billboardcharts', 'Billboard Charts', `🚨 OUT NOW: ${r.artist} drops major ${r.format.toLowerCase()} "${r.title}"!`, 55000);
    });
    if (!state.industry.upcomingRivals.length) seedUpcomingRival(state);

    // 4. Sync Licensing offers
    state.industry.syncOffers = state.industry.syncOffers.filter(o => o.expiresWeek > state.meta.week);
    generateWeeklySyncOffer();

    // 5. Rival Catalog market drift
    if (state.industry.wealth?.ownedAssets) {
      Object.entries(state.industry.wealth.ownedAssets).forEach(([id, rec]) => {
        if (id.startsWith('cat_')) rec.value = Math.round(rec.value * rand(0.985, 1.022));
      });
    }

    // 6. Hot 100 #1 streak check + update records
    if (state.catalog.tracks.some(t => t.currentHot100 === 1)) {
      state.industry.records.longestHot1Streak = (state.industry.records.longestHot1Streak || 0) + 1;
    }
    updateCareerRecords();
  }
  return recap;
};

// Track export week so backup reminder clears
const _expOrigExport = exportCurrentSave;
exportCurrentSave = function() {
  if (state) { state.meta.lastExportWeek = state.meta.week; saveCurrentSlot(); }
  _expOrigExport();
  renderAll();
};

// ============================================================
// 14. UI PATCHES (HOME, STUDIO, TOPBAR, PROFILE, APPS)
// ============================================================
const _expOrigRenderAll = renderAll;
renderAll = function() {
  _expOrigRenderAll();
  if (!state) return;
  // Inject Alert Bell button into topbar
  const right = document.querySelector('.topbar-right');
  if (right && !document.getElementById('expAlertBtn')) {
    const btn = document.createElement('button');
    btn.id = 'expAlertBtn';
    btn.className = 'btn btn-ghost btn-sm exp-alert-btn';
    btn.onclick = openAlertsModal;
    right.prepend(btn);
  }
  const ab = document.getElementById('expAlertBtn');
  if (ab) {
    const n = getActiveAlerts().length;
    ab.innerHTML = `🔔 Alerts${n ? `<span class="exp-alert-dot">${n}</span>` : ''}`;
  }
};

const _expOrigRenderHome = renderHome;
renderHome = function() {
  ensureExpansionState(state);
  let html = _expOrigRenderHome();
  const rival = state.industry.upcomingRivals[0];
  const rivalBanner = rival ? `
    <div class="exp-banner-warn">
      <div><strong>⚠️ RUMOR ALERT:</strong> <strong>${esc(rival.artist)}</strong> is dropping <em>"${esc(rival.title)}"</em> (${rival.format}) in <strong>${Math.max(1, rival.dropWeek - state.meta.week)} week(s)</strong> (Week ${rival.dropWeek})!</div>
      <button class="btn btn-ghost btn-sm" onclick="setTab('studio')">Plan Release →</button>
    </div>` : '';
  const tonyDone = !!state.industry.submittedAwards['tony_' + state.meta.year];
  const tonyRow = `<div class="list-row"><div><strong>Tony Awards</strong><div class="muted" style="font-size:0.74rem;">${tonyDone?'Cycle Resolved':state.meta.broadwayDone?'Eligible (Broadway)':'Needs Broadway Score'}</div></div><button class="btn btn-sm ${tonyDone?'btn-ghost':''}" ${tonyDone||!state.meta.broadwayDone?'disabled':''} onclick="submitForAward('tony')">${tonyDone?'Done':state.meta.broadwayDone?'Submit':'Locked'}</button></div>`;
  html = rivalBanner + html;
  html = html.replace(/(submitForAward\('emmy'\).*?<\/div>)/s, `$1${tonyRow}`);
  return html;
};

const _expOrigRenderStudio = renderStudio;
renderStudio = function() {
  let html = _expOrigRenderStudio();
  const perks = getCareerAssetPerks();
  if (perks.studioQualBonus > 0 || perks.studioDiscountPct > 0) {
    const pBar = `<div class="exp-banner-perk">🏡 <strong>Mansion Home Studio Perk Active:</strong> <span>+${perks.studioQualBonus} Quality Bonus</span> · <span>-${perks.studioDiscountPct}% Production Cost</span></div>`;
    html = pBar + html;
  }
  return html;
};

const _expOrigRenderProfile = renderProfile;
renderProfile = function() {
  let html = _expOrigRenderProfile();
  const weeksSince = state.meta.week - (state.meta.lastExportWeek || 0);
  if (weeksSince >= 10) {
    html = `<div class="exp-banner-warn"><div><strong>💾 Save Backup Reminder:</strong> It’s been ${weeksSince} weeks since your last JSON export.</div><button class="btn btn-sm" onclick="exportCurrentSave()">Export Backup Now</button></div>` + html;
  }
  return html;
};

const _expOrigRenderSingleApp = renderSingleApp;
renderSingleApp = function(id) {
  ensureExpansionState(state);
  const a = state.artist;

  // ---------- PRESS & BEEF APP ----------
  if (id === 'press') {
    const tab = state.industry.pressTab || 'beef';
    const beef = state.industry.beef.active;
    const syncs = state.industry.syncOffers || [];
    let body = '';
    if (tab === 'beef') {
      body = `
        ${beef ? `
          <div class="exp-beef-card" style="margin-bottom:16px;">
            <div class="card-hd" style="margin-bottom:8px;">
              <div><span class="badge badge-red">ACTIVE FEUD</span><h2 style="margin-top:6px;">${esc(a.name)} vs ${esc(beef.rival)}</h2><div class="muted" style="font-size:0.8rem;">Sparked by "${esc(beef.sparkTrack)}" · Week ${beef.weeksActive + 1}</div></div>
              <strong class="mono" style="font-size:1.35rem;color:#fca5a5;">HEAT ${beef.heat}%</strong>
            </div>
            <div class="exp-heat-bar" style="margin-bottom:14px;"><div class="exp-heat-fill" style="width:${beef.heat}%;"></div></div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              <button class="btn btn-danger btn-sm" onclick="beefAction('subtweet')">Subtweet (+18 Heat · 6% En)</button>
              <button class="btn btn-sm" onclick="beefAction('diss')">🎙️ Drop Diss Track</button>
              <button class="btn btn-ghost btn-sm" onclick="beefAction('squash')">🤝 Squash Beef (+8 Rep)</button>
            </div>
          </div>
        ` : `
          <div class="card" style="margin-bottom:16px;">
            <div class="card-hd"><h3>Start a Viral Music Feud</h3><span class="muted">Or record a "Diss Track" in Studio</span></div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
              <select id="expBeefRival" style="max-width:240px;">${BEEF_RIVALS.map(r => `<option value="${esc(r)}">${esc(r)}</option>`).join('')}</select>
              <button class="btn btn-danger btn-sm" onclick="startBeef(document.getElementById('expBeefRival').value)">🔥 Call Out Rival</button>
            </div>
          </div>
        `}
        <div class="card"><div class="card-hd"><h3>Past Feuds (${state.industry.beef.history.length})</h3></div>
          <div class="list-stack">${state.industry.beef.history.map(h => `<div class="list-row"><strong>vs ${esc(h.rival)}</strong><span class="badge">${esc(h.ended)} · Peak ${h.peakHeat}% Heat</span></div>`).join('') || '<p class="muted">No past feuds yet.</p>'}</div>
        </div>`;
    } else if (tab === 'press') {
      body = `
        <div class="grid-2">${PRESS_SHOWS.map(sh => {
          const cd = Math.max(0, (state.industry.pressCooldowns[sh.id] || 0) - state.meta.week);
          const locked = a.popularity < sh.minPop || cd > 0;
          return `<div class="card" style="display:flex;flex-direction:column;justify-content:space-between;gap:10px;">
            <div>
              <div style="display:flex;justify-content:space-between;"><span class="badge badge-accent">${sh.outlet}</span><span class="mono muted" style="font-size:0.74rem;">Pop ${sh.minPop}+</span></div>
              <h3 style="margin-top:6px;">${sh.name}</h3>
              <p class="muted" style="font-size:0.78rem;margin:4px 0 8px;">${sh.desc}</p>
              <div class="mono muted" style="font-size:0.74rem;">+${fmtCompact(sh.fans)} fans · +${sh.hype} Hype · +${sh.prestige} Prestige · -${sh.energy}% En${sh.cost ? ` · ${fmtMoney(sh.cost)}` : ''}</div>
            </div>
            <button class="btn btn-sm" ${locked?'disabled':''} onclick="bookPressShow('${sh.id}')">${cd > 0 ? `Cooldown (${cd}w)` : a.popularity < sh.minPop ? `Need Pop ${sh.minPop}` : 'Book Appearance →'}</button>
          </div>`;
        }).join('')}</div>
        <div class="card" style="margin-top:16px;border-color:rgba(245,158,11,0.4);">
          <div class="card-hd" style="margin-bottom:0;">
            <div><span class="badge badge-accent">EGOT PATHWAY</span><h3 style="margin-top:4px;">🎭 Compose Original Broadway Musical Score</h3><div class="muted" style="font-size:0.78rem;">Unlocks the <strong>Tony Award</strong> so you can complete 4/4 EGOT! (Req Pop 35+ · $120K)</div></div>
            <button class="btn btn-sm" ${state.meta.broadwayDone||a.popularity<35?'disabled':''} onclick="composeBroadwayScore()">${state.meta.broadwayDone?'Premiered ✓':'Debut Score'}</button>
          </div>
        </div>`;
    } else {
      body = `
        <div class="card" style="margin-bottom:16px;">
          <div class="card-hd"><h3>Incoming Sync Licensing Offers (${syncs.length})</h3><span class="muted">New offers arrive weekly</span></div>
          <div class="list-stack">${syncs.length ? syncs.map(o => `
            <div class="list-row">
              <div><strong>📺 ${esc(o.kind)}</strong> — <em>"${esc(o.trackTitle)}"</em><div class="muted" style="font-size:0.76rem;">${esc(o.note)} · +${fmtCompact(o.shazams)} Shazams · Expires W${o.expiresWeek}</div></div>
              <div style="display:flex;gap:6px;align-items:center;"><strong class="mono" style="color:var(--green);">${fmtMoney(o.payout)}</strong><button class="btn btn-sm" onclick="acceptSyncOffer('${o.id}')">Accept</button><button class="btn btn-ghost btn-sm" onclick="declineSyncOffer('${o.id}')">Pass</button></div>
            </div>`).join('') : '<p class="muted">No offers waiting right now — advance to Friday for fresh TV/film licensing pitches!</p>'}</div>
        </div>
        <div class="card"><div class="card-hd"><h3>Past Sync Placements (${state.industry.syncAccepted.length})</h3></div>
          <div class="list-stack">${state.industry.syncAccepted.map(s => `<div class="list-row"><span><strong>${esc(s.kind)}</strong> · "${esc(s.trackTitle)}"</span><strong class="mono" style="color:var(--green);">${fmtMoney(s.payout)}</strong></div>`).join('') || '<p class="muted">None yet.</p>'}</div>
        </div>`;
    }
    return `${auBackBar('Press & Beef')}
      <div class="card" style="background:linear-gradient(120deg,#1f1215,var(--surface));border-color:rgba(239,68,68,0.35);">
        <div class="card-hd" style="margin-bottom:0;">
          <div><h2>🎙️ Press Run, Beef & Sync Hub</h2><div class="muted" style="font-size:0.82rem;">TV appearances, viral feuds, Broadway EGOT scores & movie/TV licensing.</div></div>
          <div class="pill-tabs">
            ${[['beef','🔥 Beef'],['press','📺 Press Run'],['sync',`💰 Sync (${syncs.length})`]].map(([k,nm]) => `<button class="pill-tab ${tab===k?'active':''}" onclick="state.industry.pressTab='${k}';renderAll();">${nm}</button>`).join('')}
          </div>
        </div>
      </div>${body}`;
  }

  // ---------- CHART RECORDS APP ----------
  if (id === 'records') {
    updateCareerRecords();
    const r = state.industry.records;
    const cards = [
      ['Longest Hot 100 #1 Run', `${r.longestHot1Streak} wks`, 'Total weeks atop the Hot 100'],
      ['Most #1 Singles', `${r.maxHot1s}`, 'Billboard Hot 100 chart-toppers'],
      ['Most #1 Albums', `${r.maxBB1s}`, 'Billboard 200 #1 projects'],
      ['Biggest Streaming Week', fmtCompact(r.biggestStreamWeek), r.biggestStreamWeekTitle],
      ['Biggest Single Day', fmtCompact(r.biggestStreamDay), r.biggestStreamDayTitle],
      ['Biggest Album Week', `${fmtCompact(r.biggestAlbumWeek)} units`, r.biggestAlbumWeekTitle],
      ['Highest-Grossing Tour', fmtMoney(r.biggestTourGross), r.biggestTourName],
      ['Peak Forbes Net Worth', fmtCompact(r.peakNetWorth), 'All-time career high']
    ];
    return `${auBackBar('Chart Records')}
      <div class="card" style="background:linear-gradient(120deg,#1f1707,var(--surface));border-color:rgba(230,184,92,0.4);">
        <h2>🥇 All-Time Career Records & Milestones</h2>
        <div class="muted" style="font-size:0.82rem;">Live record book tracking ${esc(a.name)}'s biggest moments.</div>
      </div>
      <div class="exp-rec-grid">${cards.map(([lbl, val, sub]) => `<div class="exp-rec-card"><div class="muted" style="font-size:0.7rem;font-weight:800;text-transform:uppercase;letter-spacing:0.06em;">${lbl}</div><div class="exp-rec-val">${esc(val)}</div><div class="muted" style="font-size:0.78rem;">${esc(sub)}</div></div>`).join('')}</div>`;
  }

  // ---------- DEEZER FOR CREATORS ----------
  if (id === 'deezer_artists') {
    const totalDz = state.catalog.tracks.reduce((s, t) => s + (t.platforms?.deezer || 0), 0);
    return `${auBackBar('Deezer for Creators', `<button class="btn btn-ghost btn-sm" onclick="openAppDirect('deezer')">Open Deezer →</button>`)}
      <div class="exp-dz-art">
        <div class="dz-nav"><div class="dz-wordmark"><span style="color:#a238ff;">💜</span> deezer <span class="badge" style="background:#a238ff;color:#fff;margin-left:6px;">FOR CREATORS</span></div><span class="mono" style="font-size:0.76rem;color:#d8b4fe;">Flow Analytics</span></div>
        <div style="padding:22px;">
          <div class="grid-3" style="gap:12px;">
            <div class="kpi"><div class="lbl">Deezer Fans</div><div class="val mono">${fmtCompact(a.fans)}</div></div>
            <div class="kpi"><div class="lbl">Lifetime Streams</div><div class="val mono" style="color:#d8b4fe;">${fmtCompact(totalDz)}</div></div>
            <div class="kpi"><div class="lbl">Flow Rate</div><div class="val mono" style="color:#10b981;">$0.0055</div><div class="sub">per stream</div></div>
          </div>
          ${renderExtraDspEarningsBox('deezer')}
        </div>
      </div>`;
  }

  // ---------- TIKTOK FOR ARTISTS ----------
  if (id === 'tiktok_artists') {
    const clips = state.industry.tiktokClips || [];
    const totalViews = clips.reduce((s, c) => s + (c.views || 0), 0);
    const totalLikes = clips.reduce((s, c) => s + (c.likes || 0), 0);
    const soundUses = Math.max(100, state.catalog.tracks.reduce((s, t) => s + Math.round((t.totalStreams || 0) / 85), 0));
    const preSavesTotal = state.catalog.preSaves.reduce((s, p) => s + (p.count || 0), 0);
    return `${auBackBar('TikTok for Artists', `<button class="btn btn-ghost btn-sm" onclick="openAppDirect('tiktok')">Open TikTok →</button>`)}
      <div class="exp-tt-art">
        <div class="exp-tt-head">
          <div><div style="font-size:0.72rem;font-weight:800;color:#25f4ee;letter-spacing:0.1em;">TIKTOK FOR ARTISTS</div><h2 style="margin-top:4px;">${esc(a.name)} · Creator & Sound Hub</h2></div>
          <button class="btn btn-sm" style="background:#fe2c55;color:#fff;" onclick="openAppDirect('tiktok')">+ Post Clip</button>
        </div>
        <div style="padding:20px;display:flex;flex-direction:column;gap:16px;">
          <div class="grid-4">
            <div class="kpi"><div class="lbl">Followers</div><div class="val mono">${fmtCompact(a.fans * 1.25)}</div></div>
            <div class="kpi"><div class="lbl">Sound Creations</div><div class="val mono" style="color:#25f4ee;">${fmtCompact(soundUses)}</div></div>
            <div class="kpi"><div class="lbl">Clip Views</div><div class="val mono">${fmtCompact(totalViews)}</div><div class="sub">${fmtCompact(totalLikes)} likes</div></div>
            <div class="kpi"><div class="lbl">Pre-Save Pipeline</div><div class="val mono" style="color:#fe2c55;">${fmtCompact(preSavesTotal)}</div></div>
          </div>
          <div class="card"><div class="card-hd"><h3>Top Viral Sounds by Track</h3></div>
            <div class="list-stack">${state.catalog.tracks.slice(0, 6).map(t => `<div class="list-row"><strong>♪ ${esc(t.title)}</strong><span class="mono" style="color:#25f4ee;">${fmtCompact(Math.max(40, Math.round((t.totalStreams || 0) / 85)))} videos</span></div>`).join('') || '<p class="muted">Drop a track to track fan creations!</p>'}</div>
          </div>
        </div>
      </div>`;
  }

  // Fallback & enhance existing apps!
  let html = _expOrigRenderSingleApp(id);

  // Inject unified revenue dropdowns into Spotify/Apple/YouTube artist portals
  if (id === 'spotify_artists') html += renderExtraDspEarningsBox('spotify');
  else if (id === 'apple_artists') html += renderExtraDspEarningsBox('apple');
  else if (id === 'youtube_studio') html += renderExtraDspEarningsBox('youtube');

  // Inject Private Jet perk banner + Sphere Residency + Super Bowl + Eras Tour into Ticketmaster
  if (id === 'touring') {
    const perks = getCareerAssetPerks();
    const sbDone = state.meta.superBowlYears.includes(state.meta.year);
    const specialCard = `
      ${perks.hasJet ? `<div class="exp-banner-perk" style="margin-bottom:12px;">✈️ <strong>Private Jet Active:</strong> -${perks.tourOverheadPct}% weekly tour overhead · Zero tour fatigue · +${perks.jetEnergyBonus} Friday energy recovery!</div>` : ''}
      <div class="card" style="margin-bottom:16px;border-color:rgba(230,184,92,0.4);">
        <div class="card-hd"><h3>🌟 Iconic Milestones & Special Tours</h3></div>
        <div class="grid-3">
          <div class="list-row" style="flex-direction:column;align-items:flex-start;"><strong>🏈 Super Bowl Halftime</strong><div class="muted" style="font-size:0.74rem;">Pop 68+ · Revives top 6 tracks!</div><button class="btn btn-sm" style="width:100%;" ${sbDone||a.popularity<68?'disabled':''} onclick="bookSuperBowl()">${sbDone?'Played This Year':'Accept Offer'}</button></div>
          <div class="list-row" style="flex-direction:column;align-items:flex-start;"><strong>🌐 Vegas Sphere Residency</strong><div class="muted" style="font-size:0.74rem;">12 nights · $450K · Pop 58+</div><button class="btn btn-sm" style="width:100%;" ${!!state.industry.activeTour||a.popularity<58?'disabled':''} onclick="bookSpecialTour('sphere')">Book Residency</button></div>
          <div class="list-row" style="flex-direction:column;align-items:flex-start;"><strong>👑 The Eras World Tour</strong><div class="muted" style="font-size:0.74rem;">3+ Albums · 68K cap · $1.5M</div><button class="btn btn-sm" style="width:100%;" ${!!state.industry.activeTour||state.catalog.albums.length<3||a.popularity<65?'disabled':''} onclick="bookSpecialTour('eras')">Launch Eras Tour</button></div>
        </div>
      </div>`;
    html = html.replace('</h2></div>', `</h2></div>${specialCard}`);
  }

  // Inject Label Bidding War button into Labels app
  if (id === 'labels' && !state.industry.labelContract) {
    html = html.replace('</h2></div>', `</h2></div><div class="exp-banner-perk" style="margin-bottom:12px;">⚔️ <strong>Major Label Bidding War:</strong> ${a.popularity >= 35 ? 'Competing labels are ready to bid!' : 'Unlocks at Popularity 35/100.'} <button class="btn btn-sm" ${a.popularity<35?'disabled':''} onclick="openLabelBiddingWar()">Start Bidding War →</button></div>`);
  }

  // Light up Tony Award inside Awards EGOT tracker
  if (id === 'awards' && (state.industry.awardsWon || []).some(w => (w.show || '').toLowerCase().includes('tony'))) {
    html = html.replace(`<div style="font-size:0.74rem;font-weight:700;">Tony </div>`, `<div style="font-size:0.74rem;font-weight:700;">Tony ✓</div>`);
    html = html.replace(`border-color:var(--border);background:var(--surface-2);">\n            <div style="font-size:1.55rem;font-weight:900;color:var(--muted);font-family:'Outfit',sans-serif;">T</div>`, `border-color:#f59e0b;background:rgba(245,158,11,0.14);">\n            <div style="font-size:1.55rem;font-weight:900;color:#fbbf24;font-family:'Outfit',sans-serif;">T</div>`);
  }

  return html;
};
