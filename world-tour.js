// ============================================================
// CHARTLINE — PHASE 5: TICKETMASTER PRO & WORLD TOUR PLANNER
// Replaces the Ticketmaster UI in-place via CLBus (zero lost
// saves!) with a crisp #026cdf Ticketmaster layout, 20-city
// planner, GA/Premium/VIP pricing, staffing, sponsors, real-
// world opening acts, live city-by-city boxscore + Festivals,
// Super Bowl, Sphere, Eras Tour, Setlist & Past Tours tabs.
// Load RIGHT AFTER publishing.js in index.html.
// ============================================================

(function injectWtCss() {
  if (document.getElementById('cl-wt-css')) return;
  const s = document.createElement('style');
  s.id = 'cl-wt-css';
  s.textContent = `
    .tm-shell { background:#0c111b; border:1px solid rgba(2,108,223,0.4); border-radius:16px; overflow:hidden; box-shadow:0 18px 46px rgba(0,0,0,0.45); }
    .tm-bar { background:linear-gradient(90deg,#026cdf 0%,#0153b3 100%); padding:14px 22px; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px; }
    .tm-logo { font-family:'Outfit',sans-serif; font-weight:900; font-style:italic; font-size:1.5rem; letter-spacing:-0.04em; color:#fff; line-height:1; }
    .tm-tabs { display:flex; gap:6px; flex-wrap:wrap; padding:12px 20px; background:#0f172a; border-bottom:1px solid rgba(255,255,255,0.08); }
    .tm-tab { background:rgba(255,255,255,0.06); border:1px solid rgba(255,255,255,0.08); color:#cbd5e1; padding:7px 14px; border-radius:999px; font-size:0.8rem; font-weight:700; cursor:pointer; transition:0.12s; }
    .tm-tab:hover { color:#fff; border-color:rgba(2,108,223,0.6); }
    .tm-tab.active { background:#026cdf; border-color:#026cdf; color:#fff; }
    .tm-body { padding:20px; display:flex; flex-direction:column; gap:16px; }
    .tm-hero { background:radial-gradient(circle at 85% 18%,rgba(2,108,223,0.38),transparent 52%),linear-gradient(135deg,#0f172a,#090d16); border:1px solid rgba(2,108,223,0.4); border-radius:14px; padding:20px; }
    .tm-city-grid { display:grid; grid-template-columns:repeat(auto-fill,minmax(200px,1fr)); gap:8px; }
    .tm-city { background:#131b2c; border:1px solid rgba(255,255,255,0.08); border-radius:11px; padding:11px 12px; cursor:pointer; text-align:left; color:#f8fafc; transition:0.12s; display:flex; flex-direction:column; gap:4px; }
    .tm-city:hover { border-color:rgba(2,108,223,0.6); background:#18233a; }
    .tm-city.selected { border-color:#3b82f6; background:linear-gradient(145deg,rgba(2,108,223,0.28),#131b2c); box-shadow:0 0 0 1px #3b82f6 inset; }
    .tm-staff-grid { display:grid; grid-template-columns:repeat(auto-fit,minmax(190px,1fr)); gap:8px; }
    .tm-box-hdr, .tm-box-row { display:grid; grid-template-columns:1.35fr 0.95fr 0.9fr 0.8fr 0.8fr 0.85fr 92px; gap:10px; align-items:center; padding:10px 12px; font-size:0.78rem; border-bottom:1px solid rgba(255,255,255,0.06); }
    .tm-box-hdr { font-size:0.65rem; font-weight:800; color:#94a3b8; text-transform:uppercase; letter-spacing:0.06em; background:#0b101a; }
    .tm-box-row.done { background:rgba(16,185,129,0.04); }
    .tm-summary { background:linear-gradient(115deg,#0c213d,#0f172a); border:1px solid rgba(2,108,223,0.55); border-radius:14px; padding:16px 18px; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:14px; }
    .tm-btn { background:#026cdf; color:#fff; border:none; border-radius:9px; padding:9px 16px; font-weight:800; font-size:0.84rem; cursor:pointer; display:inline-flex; align-items:center; justify-content:center; gap:6px; }
    .tm-btn:hover:not(:disabled) { background:#1d80ef; }
    .tm-btn:disabled { opacity:0.4; cursor:not-allowed; }
    @media(max-width:860px){ .tm-box-hdr,.tm-box-row { grid-template-columns:1.3fr 1fr 0.9fr 82px; } .tm-hide { display:none; } }
    .tm-spec-grid { display:grid; grid-template-columns:repeat(auto-fit,minmax(240px,1fr)); gap:12px; }
    .tm-spec-card { background:#121928; border:1px solid rgba(255,255,255,0.1); border-radius:14px; padding:16px; display:flex; flex-direction:column; justify-content:space-between; gap:12px; }
    .tm-spec-card.gold { border-color:rgba(230,184,92,0.5); background:linear-gradient(155deg,#1d1a10,#121928); }
  `;
  document.head.appendChild(s);
})();

const WT_VENUES = {
  club:    { id: 'club',    name: 'Club',    cap: 1100,  setup: 12000,  baseGa: 35,  basePrem: 65,  baseVip: 140, travel: 2200,  minPop: 5 },
  theater: { id: 'theater', name: 'Theater', cap: 3800,  setup: 48000,  baseGa: 65,  basePrem: 115, baseVip: 240, travel: 7500,  minPop: 18 },
  arena:   { id: 'arena',   name: 'Arena',   cap: 17500, setup: 220000, baseGa: 115, basePrem: 210, baseVip: 460, travel: 34000, minPop: 38 },
  stadium: { id: 'stadium', name: 'Stadium', cap: 58000, setup: 780000, baseGa: 165, basePrem: 310, baseVip: 690, travel: 92000, minPop: 62 }
};

const WT_CITIES = [
  { id:'nyc',    city:'New York',    country:'USA', region:'North America', flag:'🇺🇸', arena:'Madison Square Garden', stadium:'MetLife Stadium', demandMult:1.18 },
  { id:'la',     city:'Los Angeles', country:'USA', region:'North America', flag:'🇺🇸', arena:'Kia Forum',             stadium:'SoFi Stadium',    demandMult:1.16 },
  { id:'chi',    city:'Chicago',     country:'USA', region:'North America', flag:'🇺🇸', arena:'United Center',         stadium:'Soldier Field',   demandMult:1.06 },
  { id:'mia',    city:'Miami',       country:'USA', region:'North America', flag:'🇺🇸', arena:'Kaseya Center',         stadium:'Hard Rock Stad.', demandMult:1.08 },
  { id:'atl',    city:'Atlanta',     country:'USA', region:'North America', flag:'🇺🇸', arena:'State Farm Arena',      stadium:'Mercedes-Benz',   demandMult:1.07 },
  { id:'tor',    city:'Toronto',     country:'CAN', region:'North America', flag:'🇨🇦', arena:'Scotiabank Arena',      stadium:'Rogers Centre',   demandMult:1.10 },
  { id:'lon',    city:'London',      country:'UK',  region:'Europe',        flag:'🇬🇧', arena:'The O2',                stadium:'Wembley Stadium', demandMult:1.18 },
  { id:'par',    city:'Paris',       country:'FRA', region:'Europe',        flag:'🇫🇷', arena:'Accor Arena',           stadium:'Stade de France', demandMult:1.12 },
  { id:'ber',    city:'Berlin',      country:'GER', region:'Europe',        flag:'🇩🇪', arena:'Uber Arena',            stadium:'Olympiastadion',  demandMult:1.00 },
  { id:'ams',    city:'Amsterdam',   country:'NLD', region:'Europe',        flag:'🇳🇱', arena:'Ziggo Dome',            stadium:'Johan Cruijff',   demandMult:1.04 },
  { id:'mad',    city:'Madrid',      country:'ESP', region:'Europe',        flag:'🇪🇸', arena:'WiZink Center',         stadium:'Bernabéu',        demandMult:1.06 },
  { id:'dub',    city:'Dublin',      country:'IRL', region:'Europe',        flag:'🇮🇪', arena:'3Arena',                stadium:'Croke Park',      demandMult:1.05 },
  { id:'cdmx',   city:'Mexico City', country:'MEX', region:'Latin America', flag:'🇲🇽', arena:'Palacio Deportes',      stadium:'Estadio GNP',     demandMult:1.16 },
  { id:'sao',    city:'São Paulo',   country:'BRA', region:'Latin America', flag:'🇧🇷', arena:'Farmasi Arena',         stadium:'Allianz Parque',  demandMult:1.14 },
  { id:'bue',    city:'Buenos Aires',country:'ARG', region:'Latin America', flag:'🇦🇷', arena:'Movistar Arena',        stadium:'River Plate',     demandMult:1.04 },
  { id:'tok',    city:'Tokyo',       country:'JPN', region:'Asia',          flag:'🇯🇵', arena:'Saitama Super',         stadium:'Tokyo Dome',      demandMult:1.15 },
  { id:'seo',    city:'Seoul',       country:'KOR', region:'Asia',          flag:'🇰🇷', arena:'KSPO Dome',             stadium:'Goyang Stadium',  demandMult:1.12 },
  { id:'bkk',    city:'Bangkok',     country:'THA', region:'Asia',          flag:'🇹🇭', arena:'Impact Arena',          stadium:'Rajamangala',     demandMult:1.02 },
  { id:'sgp',    city:'Singapore',   country:'SGP', region:'Asia',          flag:'🇸🇬', arena:'Indoor Stadium',        stadium:'National Stadium',demandMult:1.08 },
  { id:'syd',    city:'Sydney',      country:'AUS', region:'Oceania',       flag:'🇦🇺', arena:'Qudos Bank Arena',      stadium:'Accor Stadium',   demandMult:1.08 }
];

const WT_STAFF = [
  { id:'security', name:'Elite Security Team',    costPerShow: 4500,  fillBonus: 0.04, merchBonus: 2,  hype: 2 },
  { id:'dancers',  name:'Backup Dancers & Choreo',costPerShow: 7500,  fillBonus: 0.07, merchBonus: 4,  hype: 5 },
  { id:'crew',     name:'Full Stage Crew & Sound',costPerShow: 9000,  fillBonus: 0.06, merchBonus: 5,  hype: 4 },
  { id:'pyro',     name:'Pyro, Lasers & LED Rig', costPerShow: 14000, fillBonus: 0.09, merchBonus: 7,  hype: 8 }
];

const WT_SPONSORS = [
  { id:'none',    name:'No Sponsor',    pay: 0,       minPop: 0 },
  { id:'redbull', name:'Red Bull',      pay: 85000,   minPop: 15 },
  { id:'adidas',  name:'Adidas',        pay: 220000,  minPop: 30 },
  { id:'coke',    name:'Coca-Cola',     pay: 450000,  minPop: 42 },
  { id:'samsung', name:'Samsung',       pay: 900000,  minPop: 55 },
  { id:'nike',    name:'Nike Global',   pay: 1800000, minPop: 70 }
];

const WT_PLANNER = {
  tab: 'tour',
  name: '',
  venueId: 'arena',
  cities: ['nyc', 'la', 'lon', 'par', 'tok', 'cdmx'],
  ga: 115, prem: 210, vip: 460,
  staff: { security: true, dancers: false, crew: true, pyro: false },
  sponsorId: 'none',
  openerId: ''
};

function ensureWorldTour(s) {
  if (!s) return;
  s.industry.worldTour ??= null;
}

function wtVenueLabel(city, vId) {
  if (vId === 'stadium') return city.stadium;
  if (vId === 'arena') return city.arena;
  if (vId === 'theater') return `${city.city} Theater`;
  return `${city.city} Music Hall`;
}

function wtEstCityDemand(city, v, ga, prem, vip, staffObj, openerBonus = 0) {
  const regPop = state.artist.regions[city.region] || state.artist.popularity || 15;
  const baseFill = 0.28 + (regPop / 95) * 0.72 + (state.artist.hype / 260) + openerBonus;
  const staffBoost = WT_STAFF.reduce((sum, st) => sum + (staffObj[st.id] ? st.fillBonus : 0), 0);
  const priceRatio = ((ga / v.baseGa) * 0.55) + ((prem / v.basePrem) * 0.30) + ((vip / v.baseVip) * 0.15);
  const elasticity = priceRatio <= 1 ? (1 + (1 - priceRatio) * 0.22) : Math.pow(1 / priceRatio, 1.35);
  return clamp(baseFill * city.demandMult * (1 + staffBoost) * elasticity, 0.22, 1.0);
}

function wtCalcPerks() {
  const jet = typeof getCareerAssetPerks === 'function' ? getCareerAssetPerks() : { tourOverheadPct: 0, hasJet: false };
  const ex = (typeof window.CLExec === 'object' && window.CLExec.getBonuses) ? window.CLExec.getBonuses() : { agent: 0, tourMgr: 0 };
  const merchExtra = typeof getTourMerchPerTicketBonus === 'function' ? getTourMerchPerTicketBonus() : 0;
  return { jetPct: jet.tourOverheadPct || 0, hasJet: !!jet.hasJet, agent: ex.agent || 0, tourMgr: ex.tourMgr || 0, merchExtra };
}

function wtSetVenue(vId) {
  const v = WT_VENUES[vId];
  if (!v) return;
  WT_PLANNER.venueId = vId;
  WT_PLANNER.ga = v.baseGa;
  WT_PLANNER.prem = v.basePrem;
  WT_PLANNER.vip = v.baseVip;
  renderAll();
}

function wtToggleCity(cid) {
  const idx = WT_PLANNER.cities.indexOf(cid);
  if (idx >= 0) WT_PLANNER.cities.splice(idx, 1);
  else if (WT_PLANNER.cities.length < 18) WT_PLANNER.cities.push(cid);
  else return showToast('Max 18 stops per tour leg.');
  renderAll();
}

function wtLaunchTour() {
  ensureWorldTour(state);
  if (state.industry.worldTour || state.industry.activeTour) return showToast('Finish or cancel your active tour first.');
  const v = WT_VENUES[WT_PLANNER.venueId];
  if (state.artist.popularity < v.minPop) return showToast(`Requires Popularity ${v.minPop}/100 for ${v.name} venues.`);
  if (WT_PLANNER.cities.length < 2) return showToast('Select at least 2 cities!');

  const sponsor = WT_SPONSORS.find(x => x.id === WT_PLANNER.sponsorId) || WT_SPONSORS[0];
  const opener = WT_PLANNER.openerId ? CLBus.getRealArtists().find(a => a.id === WT_PLANNER.openerId) : null;
  const openerFee = opener ? Math.round(clamp(opener.listeners * 0.0018, 15000, 180000)) : 0;
  const netSetup = Math.max(0, v.setup + openerFee - (state.artist.popularity >= sponsor.minPop ? sponsor.pay : 0));
  if (state.artist.cash < netSetup) return showToast(`Need ${fmtMoney(netSetup)} upfront after sponsor credit.`);

  const sponsorPay = state.artist.popularity >= sponsor.minPop ? sponsor.pay : 0;
  state.artist.cash += sponsorPay - v.setup - openerFee;
  const tourName = (WT_PLANNER.name || '').trim() || `${state.meta.eraName} World Tour`;

  const stops = WT_PLANNER.cities.map(cid => {
    const c = WT_CITIES.find(x => x.id === cid);
    return {
      cityId: c.id, city: c.city, country: c.country, region: c.region, flag: c.flag,
      venue: wtVenueLabel(c, v.id), cap: v.cap, played: false,
      tickets: 0, fillPct: 0, ticketGross: 0, merch: 0, costs: 0, net: 0
    };
  });

  state.industry.worldTour = {
    id: uid('wt_'), name: tourName, venueId: v.id, venueTier: v.name,
    ga: Math.max(15, Number(WT_PLANNER.ga) || v.baseGa),
    prem: Math.max(25, Number(WT_PLANNER.prem) || v.basePrem),
    vip: Math.max(50, Number(WT_PLANNER.vip) || v.baseVip),
    staff: { ...WT_PLANNER.staff },
    sponsorName: sponsorPay > 0 ? sponsor.name : null, sponsorPay,
    openerName: opener ? opener.name : null, openerBonus: opener ? 0.09 : 0,
    stops, showsPlayed: 0, totalTickets: 0, gross: 0, merchTotal: 0, costsTotal: 0,
    net: sponsorPay - v.setup - openerFee,
    startedDate: state.meta.date
  };

  state.artist.hype = clamp(state.artist.hype + 16, 0, 100);
  addCareerLog(`World Tour Launched: ${tourName}`, `${stops.length} ${v.name} dates${opener ? ` w/ ${opener.name}` : ''}${sponsorPay ? ` · ${sponsor.name}` : ''}!`);
  if (typeof pushFeed === 'function') pushFeed('@Ticketmaster', 'Ticketmaster', `🎟️ ON SALE NOW: ${state.artist.name}'s "${tourName}" (${stops.length} global cities${opener ? ` w/ ${opener.name}` : ''})!`, Math.round(state.artist.fans * 0.2) + 2500);
  saveCurrentSlot(); renderAll();
  showToast(`🚀 "${tourName}" launched across ${stops.length} cities!`);
}

function wtPlayShows(count = 1) {
  const wt = state.industry.worldTour;
  if (!wt) return;
  const v = WT_VENUES[wt.venueId];
  const perks = wtCalcPerks();
  let played = 0;

  for (let k = 0; k < count; k++) {
    const stop = wt.stops.find(s => !s.played);
    if (!stop) break;
    const cityDef = WT_CITIES.find(c => c.id === stop.cityId);
    const fill = wtEstCityDemand(cityDef, v, wt.ga, wt.prem, wt.vip, wt.staff, wt.openerBonus || 0);
    const actualFill = clamp(fill * rand(0.92, 1.05), 0.2, 1.0);
    const tix = Math.round(stop.cap * actualFill);
    const gaT = Math.round(tix * 0.68), prT = Math.round(tix * 0.24), vpT = tix - gaT - prT;
    const tGross = Math.round(gaT * wt.ga + prT * wt.prem + vpT * wt.vip);
    const staffBonusMerch = WT_STAFF.reduce((sum, st) => sum + (wt.staff[st.id] ? st.merchBonus : 0), 0);
    const merch = Math.round(tix * (14 + staffBonusMerch + perks.merchExtra));
    const travel = Math.round(v.travel * (1 - perks.jetPct / 100));
    const staffCost = WT_STAFF.reduce((sum, st) => sum + (wt.staff[st.id] ? st.costPerShow : 0), 0);
    const venueCut = Math.round(tGross * 0.20);
    const agentBonus = Math.round(tGross * perks.agent * 0.04);
    const costs = travel + staffCost + venueCut;
    const net = tGross + merch + agentBonus - costs;

    stop.played = true;
    stop.tickets = tix;
    stop.fillPct = Math.round(actualFill * 100);
    stop.ticketGross = tGross;
    stop.merch = merch;
    stop.costs = costs;
    stop.net = net;

    wt.showsPlayed += 1;
    wt.totalTickets += tix;
    wt.gross += (tGross + merch);
    wt.merchTotal += merch;
    wt.costsTotal += costs;
    wt.net += net;
    state.artist.cash += net;
    state.artist.fans += Math.round(tix * 0.08);
    if (state.artist.regions[stop.region] !== undefined) {
      state.artist.regions[stop.region] = clamp(state.artist.regions[stop.region] + 2, 1, 100);
    }
    played += 1;
  }

  if (wt.showsPlayed >= wt.stops.length) {
    state.industry.pastTours.unshift({
      id: wt.id, name: wt.name, tierName: `${wt.venueTier} World Tour`, region: 'World',
      totalShows: wt.stops.length, showsCompleted: wt.stops.length,
      totalTicketsSold: wt.totalTickets, grossRevenue: wt.gross, netRevenue: wt.net,
      finishedDate: state.meta.date, cityStops: wt.stops
    });
    addCareerLog(`World Tour Wrapped: ${wt.name}`, `${wt.stops.length} cities · ${fmtMoney(wt.gross)} gross (${fmtMoney(wt.net)} net)!`);
    if (typeof pushFeed === 'function') pushFeed('@TouringData', 'Touring Data', `🎤 FINAL BOXSCORE: ${state.artist.name}'s "${wt.name}" wraps with ${fmtMoney(wt.gross)} across ${wt.stops.length} cities!`, Math.round(wt.totalTickets * 0.12) + 2500);
    state.industry.worldTour = null;
    state.industry.lastTourFinishedWeek = state.meta.week;
    showToast(`🏆 "${wt.name}" WRAPPED! Final Gross: ${fmtMoney(wt.gross)}!`);
  } else if (played > 0) {
    showToast(`🎤 Played ${played} city stop(s)! Keep the streak going!`);
  }
  saveCurrentSlot(); renderAll();
}

function wtCancelTour() {
  const wt = state.industry.worldTour;
  if (!wt) return;
  if (!confirm(`Cancel "${wt.name}"?`)) return;
  state.industry.pastTours.unshift({
    id: wt.id, name: wt.name, tierName: `${wt.venueTier} World Tour`, region: 'World',
    totalShows: wt.stops.length, showsCompleted: wt.showsPlayed,
    totalTicketsSold: wt.totalTickets, grossRevenue: wt.gross, netRevenue: wt.net,
    canceled: true, finishedDate: state.meta.date
  });
  state.industry.worldTour = null;
  saveCurrentSlot(); renderAll();
  showToast(`Canceled "${wt.name}".`);
}

function wtTickWeekly(s) {
  if (s?.industry?.worldTour) {
    wtPlayShows(2);
  }
}

// Unified Ticketmaster Pro Renderer
function renderTicketmasterPro() {
  ensureWorldTour(state);
  const a = state.artist;
  const wt = state.industry.worldTour;
  const legacy = state.industry.activeTour;
  const perks = wtCalcPerks();
  let body = '';

  if (WT_PLANNER.tab === 'tour') {
    if (wt) {
      const capTotal = wt.stops.reduce((s, x) => s + x.cap, 0);
      const pct = Math.round((wt.totalTickets / Math.max(1, capTotal)) * 100);
      body = `
        <div class="tm-hero">
          <div class="card-hd" style="margin-bottom:12px;">
            <div>
              <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:6px;">
                <span class="badge badge-blue">LIVE WORLD TOUR</span>
                <span class="badge">${esc(wt.venueTier)}</span>
                ${wt.sponsorName ? `<span class="badge badge-green">Presented by ${esc(wt.sponsorName)}</span>` : ''}
                ${wt.openerName ? `<span class="badge badge-accent">w/ ${esc(wt.openerName)}</span>` : ''}
              </div>
              <h2 style="font-size:1.65rem;">${esc(wt.name)}</h2>
              <div class="muted" style="font-size:0.8rem;margin-top:3px;">GA $${wt.ga} · Prem $${wt.prem} · VIP $${wt.vip}${perks.hasJet ? ` · ✈️ Jet -${perks.jetPct}% travel` : ''}</div>
            </div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              <button class="tm-btn" onclick="wtPlayShows(1)">Play Next City →</button>
              <button class="btn btn-danger btn-sm" onclick="wtCancelTour()">Cancel</button>
            </div>
          </div>
          <div class="bar-bg" style="height:8px;margin-bottom:14px;"><div class="bar-fill" style="width:${Math.round((wt.showsPlayed/wt.stops.length)*100)}%;background:#026cdf;"></div></div>
          <div class="grid-4">
            <div class="kpi"><div class="lbl">Gross Boxscore</div><div class="val mono">${fmtMoney(wt.gross)}</div></div>
            <div class="kpi"><div class="lbl">Net Profit</div><div class="val mono" style="color:${wt.net>=0?'var(--green)':'var(--red)'};">${fmtMoney(wt.net)}</div></div>
            <div class="kpi"><div class="lbl">Tickets Sold</div><div class="val mono">${fmtCompact(wt.totalTickets)} (${pct}%)</div></div>
            <div class="kpi"><div class="lbl">Shows Completed</div><div class="val mono">${wt.showsPlayed} / ${wt.stops.length}</div></div>
          </div>
        </div>
        <div class="card" style="padding:0;overflow:hidden;">
          <div class="tm-box-hdr"><div>City / Venue</div><div class="tm-hide">Tickets</div><div class="tm-hide">Gross</div><div class="tm-hide">Merch</div><div class="tm-hide">Costs</div><div>Net</div><div>Status</div></div>
          <div style="max-height:420px;overflow-y:auto;">
            ${wt.stops.map(s => `<div class="tm-box-row ${s.played?'done':''}">
              <div><strong>${s.flag} ${esc(s.city)}</strong><div class="muted" style="font-size:0.7rem;">${esc(s.venue)}</div></div>
              <div class="mono tm-hide">${s.played ? `${fmtCompact(s.tickets)} (${s.fillPct}%)` : fmtCompact(s.cap)}</div>
              <div class="mono tm-hide">${s.played ? fmtCompact(s.ticketGross) : '—'}</div>
              <div class="mono tm-hide">${s.played ? fmtCompact(s.merch) : '—'}</div>
              <div class="mono tm-hide" style="color:var(--red);">${s.played ? '-' + fmtCompact(s.costs) : '—'}</div>
              <strong class="mono" style="color:${s.net>=0?'var(--green)':'var(--red)'};">${s.played ? fmtCompact(s.net) : '—'}</strong>
              <div>${s.played ? (s.fillPct >= 96 ? '<span class="badge badge-green">SOLD OUT</span>' : '<span class="badge">PLAYED</span>') : '<span class="badge badge-blue">NEXT</span>'}</div>
            </div>`).join('')}
          </div>
        </div>`;
    } else if (legacy) {
      const cap = legacy.totalShows * legacy.capacityPerShow;
      const pct = Math.min(100, Math.round((legacy.totalTicketsSold / Math.max(1, cap)) * 100));
      body = `<div class="tm-hero">
        <div class="card-hd">
          <div><span class="badge badge-blue">${legacy.stage==='presale'?'PRE-SALE ACTIVE':'ACTIVE TOUR'} · ${esc(legacy.region)}</span><h2 style="margin-top:6px;">${esc(legacy.name)}</h2><div class="muted" style="font-size:0.8rem;">${esc(legacy.tierName)}</div></div>
          <div style="display:flex;gap:8px;">
            ${legacy.stage==='presale'?`<button class="tm-btn" onclick="kickoffTourNow()">Kick Off General Sale →</button>`:''}
            <button class="btn btn-danger btn-sm" onclick="cancelTour()">Cancel</button>
          </div>
        </div>
        <div class="bar-bg" style="height:8px;margin-bottom:14px;"><div class="bar-fill" style="width:${pct}%;background:#026cdf;"></div></div>
        <div class="grid-4">
          <div class="kpi"><div class="lbl">Gross Boxscore</div><div class="val mono">${fmtMoney(legacy.grossRevenue)}</div></div>
          <div class="kpi"><div class="lbl">Net Profit</div><div class="val mono" style="color:${(legacy.netRevenue||0)>=0?'var(--green)':'var(--red)'};">${fmtMoney(legacy.netRevenue||0)}</div></div>
          <div class="kpi"><div class="lbl">Tickets Filled</div><div class="val mono">${fmtCompact(legacy.totalTicketsSold)} (${pct}%)</div></div>
          <div class="kpi"><div class="lbl">Shows</div><div class="val mono">${legacy.showsCompleted} / ${legacy.totalShows}</div></div>
        </div>
      </div>`;
    } else {
      // Full City-by-City World Tour Planner!
      const v = WT_VENUES[WT_PLANNER.venueId];
      const sp = WT_SPONSORS.find(x => x.id === WT_PLANNER.sponsorId) || WT_SPONSORS[0];
      const op = WT_PLANNER.openerId ? CLBus.getRealArtists().find(x => x.id === WT_PLANNER.openerId) : null;
      const opFee = op ? Math.round(clamp(op.listeners * 0.0018, 15000, 180000)) : 0;
      const spPay = a.popularity >= sp.minPop ? sp.pay : 0;
      const upfront = Math.max(0, v.setup + opFee - spPay);

      let estGross = 0;
      WT_PLANNER.cities.forEach(cid => {
        const c = WT_CITIES.find(x => x.id === cid);
        const f = wtEstCityDemand(c, v, WT_PLANNER.ga, WT_PLANNER.prem, WT_PLANNER.vip, WT_PLANNER.staff, op ? 0.09 : 0);
        const tix = v.cap * f;
        estGross += tix * (WT_PLANNER.ga * 0.68 + WT_PLANNER.prem * 0.24 + WT_PLANNER.vip * 0.08 + 16);
      });

      const realOpeners = CLBus.getRealArtists().filter(x => x.pop <= 92).slice(0, 14);
      body = `
        <div class="tm-hero">
          <div class="grid-3" style="gap:12px;">
            <div><label>Tour Name</label><input value="${esc(WT_PLANNER.name)}" placeholder="${esc(state.meta.eraName)} World Tour" oninput="WT_PLANNER.name=this.value" /></div>
            <div><label>Tour Sponsor</label><select onchange="WT_PLANNER.sponsorId=this.value;renderAll();">${WT_SPONSORS.map(s => `<option value="${s.id}" ${WT_PLANNER.sponsorId===s.id?'selected':''}>${esc(s.name)}${s.pay?` (+${fmtCompact(s.pay)} · Pop ${s.minPop}+)`:''}</option>`).join('')}</select></div>
            <div><label>Opening Act (Real Artist)</label><select onchange="WT_PLANNER.openerId=this.value;renderAll();"><option value="">No Opener</option>${realOpeners.map(r => `<option value="${r.id}" ${WT_PLANNER.openerId===r.id?'selected':''}>${esc(r.name)} (${fmtMoney(Math.round(clamp(r.listeners*0.0018,15000,180000)))})</option>`).join('')}</select></div>
          </div>
          <div style="margin-top:14px;">
            <label>Venue Size Tier</label>
            <div class="grid-4" style="gap:8px;">
              ${Object.values(WT_VENUES).map(vn => `<button class="tm-city ${WT_PLANNER.venueId===vn.id?'selected':''}" onclick="wtSetVenue('${vn.id}')">
                <div style="display:flex;justify-content:space-between;width:100%;"><strong>${vn.name}</strong><span class="mono muted" style="font-size:0.7rem;">Pop ${vn.minPop}+</span></div>
                <div class="mono" style="font-size:0.74rem;color:#93c5fd;">${fmtInt(vn.cap)} cap · ${fmtCompact(vn.setup)} setup</div>
              </button>`).join('')}
            </div>
          </div>
          <div class="grid-3" style="gap:12px;margin-top:14px;">
            <div><label>GA Ticket ($)</label><input type="number" min="15" max="400" value="${WT_PLANNER.ga}" onchange="WT_PLANNER.ga=Number(this.value)||${v.baseGa};renderAll();" /></div>
            <div><label>Premium / Lower Bowl ($)</label><input type="number" min="25" max="700" value="${WT_PLANNER.prem}" onchange="WT_PLANNER.prem=Number(this.value)||${v.basePrem};renderAll();" /></div>
            <div><label>VIP Soundcheck ($)</label><input type="number" min="50" max="1500" value="${WT_PLANNER.vip}" onchange="WT_PLANNER.vip=Number(this.value)||${v.baseVip};renderAll();" /></div>
          </div>
          <div style="margin-top:14px;">
            <label>Tour Staffing & Stage Production</label>
            <div class="tm-staff-grid">
              ${WT_STAFF.map(st => {
                const on = !!WT_PLANNER.staff[st.id];
                return `<button class="tm-city ${on?'selected':''}" onclick="WT_PLANNER.staff['${st.id}']=!WT_PLANNER.staff['${st.id}'];renderAll();">
                  <strong>${on?'✓ ':''}${st.name}</strong>
                  <div class="mono muted" style="font-size:0.7rem;">${fmtMoney(st.costPerShow)}/show · +${Math.round(st.fillBonus*100)}% fill</div>
                </button>`;
              }).join('')}
            </div>
          </div>
        </div>

        <div class="card">
          <div class="card-hd" style="margin-bottom:10px;">
            <div><h3>Select Tour Cities (${WT_PLANNER.cities.length} / 18 stops)</h3><div class="muted" style="font-size:0.76rem;">Demand scales with your real regional popularity & ticket pricing.</div></div>
            <div style="display:flex;gap:6px;">
              <button class="btn btn-ghost btn-sm" onclick="WT_PLANNER.cities=WT_CITIES.slice(0,12).map(c=>c.id);renderAll();">Quick 12 Cities</button>
              <button class="btn btn-ghost btn-sm" onclick="WT_PLANNER.cities=[];renderAll();">Clear</button>
            </div>
          </div>
          <div class="tm-city-grid">
            ${WT_CITIES.map(c => {
              const sel = WT_PLANNER.cities.includes(c.id);
              const dPct = Math.round(wtEstCityDemand(c, v, WT_PLANNER.ga, WT_PLANNER.prem, WT_PLANNER.vip, WT_PLANNER.staff, op ? 0.09 : 0) * 100);
              return `<button class="tm-city ${sel?'selected':''}" onclick="wtToggleCity('${c.id}')">
                <div style="display:flex;justify-content:space-between;width:100%;align-items:center;"><strong>${c.flag} ${c.city}</strong><span class="mono" style="font-size:0.7rem;color:${dPct>=85?'#34d399':dPct>=60?'#93c5fd':'#fbbf24'};">${dPct}%</span></div>
                <div class="muted" style="font-size:0.68rem;">${esc(wtVenueLabel(c, v.id))}</div>
              </button>`;
            }).join('')}
          </div>
        </div>

        <div class="tm-summary">
          <div class="mono" style="display:flex;gap:22px;flex-wrap:wrap;font-size:0.84rem;">
            <div><div class="muted" style="font-size:0.66rem;">STOPS</div><strong>${WT_PLANNER.cities.length} cities</strong></div>
            <div><div class="muted" style="font-size:0.66rem;">EST. GROSS</div><strong style="color:#60a5fa;">${fmtCompact(estGross)}</strong></div>
            <div><div class="muted" style="font-size:0.66rem;">UPFRONT NET</div><strong style="color:${a.cash>=upfront?'#34d399':'#f87171'};">${fmtMoney(upfront)}</strong></div>
          </div>
          <button class="tm-btn" ${a.popularity<v.minPop||WT_PLANNER.cities.length<2||a.cash<upfront?'disabled':''} onclick="wtLaunchTour()">🚀 Launch World Tour →</button>
        </div>`;
    }
  } else if (WT_PLANNER.tab === 'specials') {
    const sbDone = (state.meta.superBowlYears || []).includes(state.meta.year);
    const busy = !!wt || !!legacy;
    body = `
      <div class="tm-spec-grid">
        <div class="tm-spec-card gold"><div><span class="badge badge-accent">ICONIC EVENT</span><h3 style="margin-top:8px;">🏈 Super Bowl Halftime</h3><p class="muted" style="font-size:0.78rem;margin-top:4px;">125M+ live viewers! Revives your top 6 catalog tracks. (Pop 68+)</p></div><button class="tm-btn" ${sbDone||a.popularity<68?'disabled':''} onclick="bookSuperBowl()">${sbDone?'Played This Year':'Accept Offer'}</button></div>
        <div class="tm-spec-card"><div><span class="badge badge-blue">RESIDENCY</span><h3 style="margin-top:8px;">🌐 Las Vegas Sphere</h3><p class="muted" style="font-size:0.78rem;margin-top:4px;">12 nights · 18.6K cap · $450K setup · Zero travel fatigue. (Pop 58+)</p></div><button class="tm-btn" ${busy||a.popularity<58?'disabled':''} onclick="bookSpecialTour('sphere')">Book Residency</button></div>
        <div class="tm-spec-card gold"><div><span class="badge badge-accent">LEGACY STADIUM</span><h3 style="margin-top:8px;">👑 The Eras World Tour</h3><p class="muted" style="font-size:0.78rem;margin-top:4px;">16 stadium dates · 68K cap · $1.5M setup · 3+ albums & Pop 65+.</p></div><button class="tm-btn" ${busy||state.catalog.albums.length<3||a.popularity<65?'disabled':''} onclick="bookSpecialTour('eras')">Launch Eras Tour</button></div>
      </div>
      <div class="grid-2">
        <div class="card"><div class="card-hd"><h3>Festivals</h3><span class="muted">-20% Energy</span></div>
          <div class="list-stack">${FESTIVALS.map(f => `<div class="list-row"><div><strong>${esc(f.name)}</strong> <span class="badge">${esc(f.region)}</span><div class="muted" style="font-size:0.72rem;">${fmtMoney(f.fee)} · +${fmtCompact(f.fanGain)} fans · Pop ${f.minPop}+</div></div><button class="tm-btn" style="padding:6px 12px;font-size:0.76rem;" ${busy||a.popularity<f.minPop?'disabled':''} onclick="bookFestival('${f.id}')">Book</button></div>`).join('')}</div>
        </div>
        <div class="card"><div class="card-hd"><h3>Opening Act Slots</h3><span class="muted">Build Early Buzz</span></div>
          <div class="list-stack">${OPENING_ACT_SLOTS.map(s => `<div class="list-row"><div><strong>${esc(s.name)}</strong><div class="muted" style="font-size:0.72rem;">${s.shows} shows · ${fmtMoney(s.payoutPerShow)}/show · Pop ${s.minPop}–${s.maxPop}</div></div><button class="tm-btn" style="padding:6px 12px;font-size:0.76rem;" ${busy||a.popularity<s.minPop||a.popularity>s.maxPop?'disabled':''} onclick="bookOpeningSlot('${s.id}')">Join</button></div>`).join('')}</div>
        </div>
      </div>`;
  } else if (WT_PLANNER.tab === 'setlist') {
    const sl = state.industry.tourSetlist || {};
    const opts = (sel) => `<option value="">None</option>` + state.catalog.tracks.slice(0, 25).map(t => `<option value="${t.id}" ${sel===t.id?'selected':''}>${esc(t.title)}</option>`).join('');
    body = `<div class="card">
      <div class="card-hd"><h3>🎤 Live Tour Setlist Builder</h3>${legacy?.stage==='active'?`<button class="tm-btn" onclick="bringSurpriseGuest()">🌟 Bring Surprise Guest</button>`:''}</div>
      <p class="muted" style="font-size:0.82rem;margin-bottom:14px;">These 3 featured songs receive weekly live stream & visibility boosts whenever you're on tour.</p>
      <div class="grid-3" style="gap:12px;margin-bottom:14px;">
        <div><label>Opening Song</label><select id="ftSetOpen">${opts(sl.openerId)}</select></div>
        <div><label>Acoustic Surprise Song</label><select id="ftSetAcoust">${opts(sl.acousticId)}</select></div>
        <div><label>Encore Closer</label><select id="ftSetEncore">${opts(sl.encoreId)}</select></div>
      </div>
      <button class="tm-btn" onclick="saveTourSetlist()">Save Setlist →</button>
    </div>`;
  } else {
    body = `<div class="card"><div class="card-hd"><h3>Past Tours Boxscore Archive (${state.industry.pastTours.length})</h3><button class="btn btn-ghost btn-sm" onclick="openAppDirect('vault_hub')">🎬 Concert Films</button></div>
      <div class="list-stack">${state.industry.pastTours.length ? state.industry.pastTours.map(pt => `<div class="list-row">
        <div><strong>${esc(pt.name)}</strong> <span class="badge">${esc(pt.tierName || 'Tour')}</span>${pt.canceled?' <span class="badge badge-red">Canceled</span>':''}
        <div class="muted mono" style="font-size:0.74rem;">${pt.showsCompleted ?? pt.totalShows}/${pt.totalShows} shows · ${fmtCompact(pt.totalTicketsSold || 0)} tickets · Gross ${fmtMoney(pt.grossRevenue || 0)}</div></div>
        <strong class="mono" style="color:${(pt.netRevenue??pt.grossRevenue)>=0?'var(--green)':'var(--red)'};">Net ${fmtMoney(pt.netRevenue ?? pt.grossRevenue)}</strong>
      </div>`).join('') : '<p class="muted">No completed tours yet — launch your first World Tour in Tab 1!</p>'}</div>
    </div>`;
  }

  return `${CLBus.backBar('Ticketmaster')}
    <div class="tm-shell">
      <div class="tm-bar">
        <div style="display:flex;align-items:center;gap:12px;">
          <span class="tm-logo">ticketmaster</span>
          <span style="font-size:0.7rem;font-weight:800;letter-spacing:0.1em;color:rgba(255,255,255,0.85);">WORLD TOUR & BOXSCORE</span>
        </div>
        <div class="mono" style="font-size:0.78rem;color:#dbeafe;">${wt ? `LIVE: ${wt.showsPlayed}/${wt.stops.length} stops` : legacy ? `LIVE: ${legacy.showsCompleted}/${legacy.totalShows}` : `${a.popularity}/100 Pop`}</div>
      </div>
      <div class="tm-tabs">
        ${[['tour', wt||legacy ? 'Live Boxscore' : 'Plan World Tour'],['specials','Festivals & Specials'],['setlist','Setlist'],['past',`Past Tours (${state.industry.pastTours.length})`]].map(([k,nm]) => `<button class="tm-tab ${WT_PLANNER.tab===k?'active':''}" onclick="WT_PLANNER.tab='${k}';renderAll();">${nm}</button>`).join('')}
      </div>
      <div class="tm-body">${body}</div>
    </div>`;
}

CLBus.onMigrate(ensureWorldTour);
CLBus.onWeek(wtTickWeekly);
CLBus.registerApp({
  id: 'touring', name: 'Ticketmaster', cat: 'Career', icon: '🎟️',
  bg: '#026cdf', fg: '#ffffff'
}, renderTicketmasterPro);
