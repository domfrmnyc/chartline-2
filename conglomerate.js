// ============================================================
// CHARTLINE — PHASE 3: ENTERTAINMENT CONGLOMERATE (conglomerate.js)
// Parent Holding Company unifying Record Label, Publishing Co.,
// Management Co., Film Studio, Brand Empire & Touring Co. with
// Division CEOs, Operating Budgets, Acquisitions, Partnerships,
// Equity Sales & Corporate/Personal Financial Statements.
// Runs cleanly on CLBus. Load RIGHT AFTER exec-team.js.
// ============================================================

(function injectCorpCss() {
  if (document.getElementById('cl-corp-css')) return;
  const s = document.createElement('style');
  s.id = 'cl-corp-css';
  s.textContent = `
    .cp-hero { background:linear-gradient(125deg,#0f172a 0%,#14110b 58%,rgba(230,184,92,0.18) 100%); border:1px solid rgba(230,184,92,0.45); border-radius:16px; padding:22px; }
    .cp-org-root { background:linear-gradient(135deg,#2a2110,#13161f); border:2px solid var(--accent); border-radius:14px; padding:16px 20px; text-align:center; max-width:380px; margin:0 auto 14px; }
    .cp-org-line { width:2px; height:18px; background:rgba(230,184,92,0.45); margin:0 auto; }
    .cp-div-grid { display:grid; grid-template-columns:repeat(auto-fill,minmax(265px,1fr)); gap:12px; }
    .cp-div-card { background:var(--surface-2); border:1px solid var(--border); border-radius:14px; padding:15px; display:flex; flex-direction:column; justify-content:space-between; gap:10px; }
    .cp-div-card.active { border-color:rgba(16,185,129,0.45); background:linear-gradient(155deg,var(--surface-2),rgba(16,185,129,0.06)); }
    .cp-stmt { background:#0c0f15; border:1px solid var(--border-strong); border-radius:14px; padding:18px; }
    .cp-stmt-row { display:flex; justify-content:space-between; padding:8px 0; border-bottom:1px solid rgba(255,255,255,0.06); font-size:0.84rem; }
    .cp-stmt-row.total { border-top:2px solid rgba(230,184,92,0.45); border-bottom:none; padding-top:12px; margin-top:4px; font-weight:800; font-size:0.96rem; }
  `;
  document.head.appendChild(s);
})();

const CORP_DIVISIONS = [
  { id: 'label',      name: 'Record Label',     icon: '👑', desc: 'Artists, masters & global releases' },
  { id: 'publishing', name: 'Publishing Co.',   icon: '📜', desc: 'Songwriting rights & sync catalogs' },
  { id: 'management', name: 'Management Co.',   icon: '👔', desc: 'Real-world artist representation' },
  { id: 'film',       name: 'Film Studio',      icon: '🎬', desc: 'Concert films, docs & OSTs' },
  { id: 'fashion',    name: 'Brand & Fashion',  icon: '💄', desc: 'Beauty, apparel & luxury retail' },
  { id: 'touring',    name: 'Touring Co.',      icon: '🎟️', desc: 'Arenas, residencies & live events' }
];

const CORP_CEO_NAMES = ['Victoria Thorne','Julian Vance','Natasha Lin','Omar Hassan','Caroline Sterling','David Park','Sofia Laurent','Marcus Reid','Amara Okafor','Daniel Cho','Helena Cruz','Grant Miller'];

const CORP_ACQUISITIONS = [
  { id: 'acq_indie_pub', name: 'Sunset Indie Publishing House', type: 'Publishing', cost: 2800000, wkProfit: 32000, val: 3600000, desc: 'Owns catalog rights tied to indie/alt hits by Lana Del Rey & Chappell Roan.' },
  { id: 'acq_vinyl',     name: 'GoldPress Vinyl Manufacturing', type: 'Distribution', cost: 4500000, wkProfit: 52000, val: 5800000, desc: 'High-margin 180g vinyl plant serving Taylor Swift, Billie Eilish & Sabrina Carpenter eras.' },
  { id: 'acq_tour',      name: 'Apex Arena Promotion Group',    type: 'Touring', cost: 8500000, wkProfit: 96000, val: 11200000, desc: 'Regional booking powerhouse routing stadium shows for Bruno Mars & Bad Bunny.' },
  { id: 'acq_mgmt',      name: 'Northstar Boutique Talent Agency', type: 'Management', cost: 6200000, wkProfit: 74000, val: 8400000, desc: 'Represents rising pop & R&B songwriters and crossover acts.' },
  { id: 'acq_film',      name: 'Lumina Music Film Distributor', type: 'Film Studio', cost: 11000000, wkProfit: 128000, val: 14500000, desc: 'Global theatrical & streaming distributor for concert films & documentaries.' },
  { id: 'acq_beauty',    name: 'Maison Aurelia Beauty Lab',     type: 'Fashion', cost: 15000000, wkProfit: 185000, val: 21000000, desc: 'Prestige fragrance & beauty lab supplying celebrity lines like Rihanna & Ariana Grande.' },
  { id: 'acq_major_pub', name: 'Meridian Global Music Rights',  type: 'Publishing', cost: 32000000, wkProfit: 380000, val: 44000000, desc: 'Trophy publishing fund spanning global hip-hop, Latin & pop standards.' }
];

const CORP_PARTNERSHIPS = [
  { id: 'prt_dsp',    name: 'Spotify & Apple Global Alliance', cost: 1200000, wkBoost: 24000, desc: 'Priority playlisting & cross-subsidiary marketing lift.' },
  { id: 'prt_liven',  name: 'Live Nation Preferred Venue Deal', cost: 2500000, wkBoost: 45000, desc: 'Lower hold fees & preferred stadium routing dates.' },
  { id: 'prt_retail', name: 'LVMH / Sephora Retail Network',   cost: 3800000, wkBoost: 68000, desc: 'Accelerates luxury brand & merch global shelf reach.' },
  { id: 'prt_film',   name: 'Netflix / A24 First-Look Deal',   cost: 3000000, wkBoost: 54000, desc: 'Guaranteed upfront funding for docs, series & OSTs.' }
];

const CORP_UI = { tab: 'overview' };

function ensureCorpState(s) {
  if (!s) return;
  s.industry.conglomerate ||= null;
}

function corpStartupCost() {
  const discount = (state?.industry?.ownedLabel || state?.industry?.execTeam?.company) ? 500000 : 1000000;
  return discount;
}

function corpEnsureDivs(c) {
  c.divisions ||= {};
  CORP_DIVISIONS.forEach(d => {
    c.divisions[d.id] ||= { ceo: null, budget: 0, revenue: 0, profit: 0 };
  });
  c.acquisitions ||= [];
  c.partnerships ||= [];
  c.equitySoldPct ??= 0;
  c.equityRaised ||= 0;
  c.totalRevenue ||= 0;
  c.totalExpenses ||= 0;
  c.totalPayroll ||= 0;
  c.totalProfit ||= 0;
  c.lastWkProfit ??= 0;
}

function corpGetLiveDivStats() {
  const s = state;
  const pubVal = (s.industry.publishing || []).reduce((sum, p) => sum + (p.totalEarned || 0) * 2, 0) +
    s.catalog.tracks.filter(t => t.ownsMasters).reduce((sum, t) => sum + Math.round((t.totalStreams || 0) * 0.008), 0);
  const lblVal = s.industry.ownedLabel ? (500000 + Math.max(0, (s.industry.ownedLabel.totalProfit || 0) * 4) + (s.industry.ownedLabel.roster?.length || 0) * 1500000) : 0;
  const mgmtVal = s.industry.execTeam?.company ? (typeof execGetCompanyVal === 'function' ? execGetCompanyVal() : 350000) : 0;
  const filmVal = (s.industry.films || []).reduce((sum, f) => sum + Math.max(150000, f.gross || 0), 0);
  const brandVal = (s.industry.brands || []).reduce((sum, b) => sum + (b.valuation || 0), 0);
  const tourVal = (s.industry.pastTours || []).reduce((sum, t) => sum + Math.round(Math.max(0, t.grossRevenue || 0) * 0.18), 0) +
    (s.industry.activeTour ? Math.round((s.industry.activeTour.grossRevenue || 0) * 0.25) : 0);

  return {
    label:      { active: !!s.industry.ownedLabel, val: lblVal, sub: s.industry.ownedLabel ? `${s.industry.ownedLabel.roster?.length || 0} artists` : 'Found in CEO Label' },
    publishing: { active: pubVal > 0 || (s.industry.publishing?.length || 0) > 0, val: pubVal, sub: `${s.industry.publishing?.length || 0} sold credits` },
    management: { active: !!s.industry.execTeam?.company, val: mgmtVal, sub: s.industry.execTeam?.company ? `${s.industry.execTeam.company.clients?.length || 0} real clients` : 'Found in Exec Team' },
    film:       { active: (s.industry.films?.length || 0) > 0, val: filmVal, sub: `${s.industry.films?.length || 0} film(s)` },
    fashion:    { active: (s.industry.brands?.length || 0) > 0, val: brandVal, sub: `${s.industry.brands?.length || 0} brand(s)` },
    touring:    { active: (s.industry.pastTours?.length || 0) > 0 || !!s.industry.activeTour, val: tourVal, sub: `${s.industry.pastTours?.length || 0} completed tour(s)` }
  };
}

function corpGetValuation() {
  const c = state?.industry?.conglomerate;
  if (!c) return 0;
  corpEnsureDivs(c);
  const ds = corpGetLiveDivStats();
  const divSum = Object.values(ds).reduce((s, x) => s + x.val, 0);
  const acqSum = c.acquisitions.reduce((s, a) => s + (a.val || 0), 0);
  const prtBonus = c.partnerships.length * 1800000;
  const profMult = Math.max(0, c.totalProfit * 2.5);
  return Math.round(1000000 + divSum + acqSum + prtBonus + profMult);
}

window.CLCorp = {
  getGroup() { return state?.industry?.conglomerate || null; },
  getValuation: corpGetValuation,
  getOwnerStakeValue() {
    const c = state?.industry?.conglomerate;
    if (!c) return 0;
    return Math.round(corpGetValuation() * ((100 - (c.equitySoldPct || 0)) / 100));
  }
};

// Actions
function corpFound() {
  ensureCorpState(state);
  if (state.industry.conglomerate) return;
  const name = (document.getElementById('cpFoundName')?.value || '').trim();
  if (!name) return showToast('Enter a parent company name.');
  const cost = corpStartupCost();
  if (state.artist.cash < cost) return showToast(`Need ${fmtMoney(cost)} holding company capital.`);
  state.artist.cash -= cost;
  const c = {
    name, foundedDate: state.meta.date,
    equitySoldPct: 0, equityRaised: 0,
    totalRevenue: 0, totalExpenses: 0, totalPayroll: 0, totalProfit: 0, lastWkProfit: 0,
    lastPayrollWeek: state.meta.week,
    divisions: {}, acquisitions: [], partnerships: []
  };
  corpEnsureDivs(c);
  state.industry.conglomerate = c;
  state.artist.prestige = clamp(state.artist.prestige + 8, 0, 100);
  addCareerLog(`Founded ${name}`, 'Launched Parent Entertainment Conglomerate!');
  if (typeof pushFeed === 'function') {
    pushFeed('@PopBase', 'Pop Base', `🏛️ BILLIONAIRE MOVE: ${state.artist.name} launches parent entertainment group "${name}"!`, Math.round(state.artist.fans * 0.16) + 4500);
  }
  saveCurrentSlot(); renderAll();
  showToast(`🏛️ "${name}" is officially incorporated!`);
}

function corpHireCeo(divId) {
  const c = state.industry.conglomerate;
  if (!c) return;
  corpEnsureDivs(c);
  const salary = 25000;
  if (state.artist.cash < salary) return showToast(`Need ${fmtMoney(salary)} signing retainer.`);
  state.artist.cash -= salary;
  const ceoName = CORP_CEO_NAMES[Math.floor(Math.random() * CORP_CEO_NAMES.length)];
  const rating = Math.floor(rand(78, 96));
  c.divisions[divId].ceo = { name: ceoName, salary, rating, hiredDate: state.meta.date };
  c.totalPayroll += salary;
  saveCurrentSlot(); renderAll();
  showToast(`👔 Appointed ${ceoName} (Rating ${rating}/100) as Division CEO!`);
}

function corpFireCeo(divId) {
  const c = state.industry.conglomerate;
  if (!c?.divisions?.[divId]?.ceo) return;
  const nm = c.divisions[divId].ceo.name;
  c.divisions[divId].ceo = null;
  saveCurrentSlot(); renderAll();
  showToast(`Released ${nm}.`);
}

function corpSetBudget(divId, val) {
  const c = state.industry.conglomerate;
  if (!c) return;
  corpEnsureDivs(c);
  c.divisions[divId].budget = clamp(Number(val) || 0, 0, 250000);
  saveCurrentSlot(); renderAll();
}

function corpAcquire(acqId) {
  const c = state.industry.conglomerate;
  const def = CORP_ACQUISITIONS.find(a => a.id === acqId);
  if (!c || !def) return;
  corpEnsureDivs(c);
  if (c.acquisitions.some(a => a.id === acqId)) return showToast('Already acquired!');
  if (state.artist.cash < def.cost) return showToast(`Need ${fmtMoney(def.cost)} acquisition capital.`);
  state.artist.cash -= def.cost;
  c.acquisitions.unshift({ ...def, acquiredDate: state.meta.date });
  c.totalExpenses += def.cost;
  state.artist.prestige = clamp(state.artist.prestige + 6, 0, 100);
  addCareerLog(`Acquisition: ${def.name}`, `Purchased for ${fmtMoney(def.cost)} (+${fmtMoney(def.wkProfit)}/wk)!`);
  saveCurrentSlot(); renderAll();
  showToast(`🏢 Acquired ${def.name}!`);
}

function corpSignPartner(prtId) {
  const c = state.industry.conglomerate;
  const def = CORP_PARTNERSHIPS.find(p => p.id === prtId);
  if (!c || !def) return;
  corpEnsureDivs(c);
  if (c.partnerships.some(p => p.id === prtId)) return showToast('Partnership already active!');
  if (state.artist.cash < def.cost) return showToast(`Need ${fmtMoney(def.cost)}.`);
  state.artist.cash -= def.cost;
  c.partnerships.unshift({ ...def, signedDate: state.meta.date });
  addCareerLog(`Partnership: ${def.name}`, `Strategic alliance formed!`);
  saveCurrentSlot(); renderAll();
  showToast(`🤝 Partnered with ${def.name}!`);
}

function corpSellEquity(pct) {
  const c = state.industry.conglomerate;
  if (!c) return;
  if ((c.equitySoldPct || 0) + pct > 49) return showToast('Keep at least 51% majority control!');
  const cash = Math.round(corpGetValuation() * (pct / 100));
  c.equitySoldPct = (c.equitySoldPct || 0) + pct;
  c.equityRaised = (c.equityRaised || 0) + cash;
  state.artist.cash += cash;
  addCareerLog(`Sold ${pct}% Equity`, `Raised ${fmtMoney(cash)} from private equity investors.`);
  saveCurrentSlot(); renderAll();
  showToast(`💰 Sold ${pct}% stake for ${fmtMoney(cash)}!`);
}

function corpBuybackEquity(pct) {
  const c = state.industry.conglomerate;
  if (!c || (c.equitySoldPct || 0) < pct) return;
  const cost = Math.round(corpGetValuation() * (pct / 100) * 1.15);
  if (state.artist.cash < cost) return showToast(`Need ${fmtMoney(cost)} to buy back ${pct}% equity.`);
  state.artist.cash -= cost;
  c.equitySoldPct -= pct;
  saveCurrentSlot(); renderAll();
  showToast(`👑 Bought back ${pct}% stake for ${fmtMoney(cost)}!`);
}

// Weekly Conglomerate Simulation via CLBus
function corpTickWeekly(s) {
  const c = s?.industry?.conglomerate;
  if (!c) return;
  corpEnsureDivs(c);

  let wkRev = 0, wkExp = 0;

  // Acquisitions & Partnerships weekly earnings
  c.acquisitions.forEach(a => {
    const rev = Math.round(a.wkProfit * rand(0.9, 1.16));
    wkRev += rev;
    a.val = Math.round(a.val * rand(0.996, 1.008));
  });
  c.partnerships.forEach(p => {
    wkRev += Math.round(p.wkBoost * rand(0.92, 1.12));
  });

  // Division CEOs + Operating Budgets ROI
  CORP_DIVISIONS.forEach(d => {
    const dv = c.divisions[d.id];
    const hasCeo = !!dv.ceo;
    if (dv.budget > 0) {
      const mult = hasCeo ? (1.12 + dv.ceo.rating / 320) : 0.92;
      const ret = Math.round(dv.budget * mult * rand(0.88, 1.18));
      dv.revenue += ret;
      dv.profit += (ret - dv.budget);
      wkRev += ret;
      wkExp += dv.budget;
    } else if (hasCeo) {
      const bonus = Math.round(14000 * (dv.ceo.rating / 85));
      dv.revenue += bonus;
      dv.profit += bonus;
      wkRev += bonus;
    }
  });

  // Monthly CEO payroll (every 4 weeks)
  if (s.meta.week - (c.lastPayrollWeek || 0) >= 4) {
    c.lastPayrollWeek = s.meta.week;
    const pay = CORP_DIVISIONS.reduce((sum, d) => sum + (c.divisions[d.id]?.ceo?.salary || 0), 0);
    if (pay > 0) {
      wkExp += pay;
      c.totalPayroll += pay;
    }
  }

  const net = wkRev - wkExp;
  const ownerNet = Math.round(net * ((100 - (c.equitySoldPct || 0)) / 100));
  s.artist.cash += ownerNet;
  c.totalRevenue += wkRev;
  c.totalExpenses += wkExp;
  c.totalProfit += net;
  c.lastWkProfit = ownerNet;
}

// App Renderer
function renderConglomerateApp() {
  ensureCorpState(state);
  const c = state.industry.conglomerate;

  if (!c) {
    const cost = corpStartupCost();
    return `${CLBus.backBar('Entertainment Conglomerate')}
      <div class="cp-hero">
        <div class="badge badge-accent" style="margin-bottom:8px;">PHASE 3 · HOLDING COMPANY</div>
        <h2 style="font-size:1.75rem;">🏛️ Found Your Parent Entertainment Group</h2>
        <p class="muted" style="font-size:0.86rem;margin:6px 0 16px;">Unify your Record Label, Publishing Co., Management Co., Film Studio, Fashion/Beauty Brand & Touring Co. under one corporate empire — appoint CEOs, acquire competing companies, sell equity, and read full financial statements.</p>
        <div style="display:flex;gap:10px;max-width:480px;flex-wrap:wrap;">
          <input id="cpFoundName" placeholder="e.g., Vance Entertainment Group" style="flex:1;min-width:200px;" />
          <button class="btn" ${state.artist.cash<cost?'disabled':''} onclick="corpFound()">Incorporate (${fmtMoney(cost)})</button>
        </div>
        ${cost === 500000 ? `<div style="font-size:0.74rem;color:var(--green);margin-top:8px;">✓ Existing Label / Mgmt Co. discount applied (-$500K)!</div>` : ''}
      </div>`;
  }

  corpEnsureDivs(c);
  const ds = corpGetLiveDivStats();
  const val = corpGetValuation();
  const ownerPct = 100 - (c.equitySoldPct || 0);
  let body = '';

  if (CORP_UI.tab === 'overview') {
    body = `
      <div class="card">
        <div class="cp-org-root">
          <div class="badge badge-accent" style="margin-bottom:4px;">PARENT COMPANY · ${ownerPct}% OWNED</div>
          <h3>${esc(c.name)}</h3>
          <div class="mono muted" style="font-size:0.78rem;margin-top:4px;">Valuation: <strong style="color:var(--accent);">${fmtMoney(val)}</strong></div>
        </div>
        <div class="cp-org-line"></div>
        <div class="cp-div-grid" style="margin-top:10px;">
          ${CORP_DIVISIONS.map(d => {
            const st = ds[d.id];
            const dv = c.divisions[d.id];
            return `<div class="cp-div-card ${st.active?'active':''}">
              <div>
                <div style="display:flex;justify-content:space-between;align-items:center;">
                  <strong>${d.icon} ${d.name}</strong>
                  <span class="badge ${st.active?'badge-green':''}">${st.active?'ACTIVE':'READY'}</span>
                </div>
                <div class="muted" style="font-size:0.74rem;margin-top:4px;">${d.desc} · ${esc(st.sub)}</div>
              </div>
              <div class="mono" style="display:flex;justify-content:space-between;font-size:0.78rem;padding-top:8px;border-top:1px solid rgba(255,255,255,0.06);">
                <span>${dv.ceo ? `CEO: ${esc(dv.ceo.name.split(' ')[0])}` : 'No CEO'}</span>
                <strong style="color:var(--accent);">${fmtCompact(st.val)}</strong>
              </div>
            </div>`;
          }).join('')}
        </div>
      </div>`;
  } else if (CORP_UI.tab === 'divisions') {
    body = `<div class="cp-div-grid">
      ${CORP_DIVISIONS.map(d => {
        const dv = c.divisions[d.id];
        return `<div class="cp-div-card ${dv.ceo?'active':''}">
          <div>
            <strong>${d.icon} ${d.name}</strong>
            <div class="muted" style="font-size:0.74rem;margin:3px 0 8px;">${d.desc}</div>
            <div class="mono" style="font-size:0.76rem;margin-bottom:8px;">
              ${dv.ceo ? `CEO: <strong>${esc(dv.ceo.name)}</strong> (${dv.ceo.rating}/100 · ${fmtMoney(dv.ceo.salary)}/mo)` : '<span class="muted">No CEO appointed</span>'}
            </div>
            <label>Weekly Operating Budget ($)</label>
            <input type="number" step="5000" min="0" max="250000" value="${dv.budget || 0}" onchange="corpSetBudget('${d.id}', this.value)" />
            <div class="mono muted" style="font-size:0.72rem;margin-top:6px;">Div. Net Profit: <strong style="color:${dv.profit>=0?'var(--green)':'var(--red)'};">${fmtMoney(dv.profit)}</strong></div>
          </div>
          <div style="display:flex;gap:6px;">
            ${dv.ceo
              ? `<button class="btn btn-danger btn-sm" style="flex:1;" onclick="corpFireCeo('${d.id}')">Release CEO</button>`
              : `<button class="btn btn-sm" style="flex:1;" ${state.artist.cash<25000?'disabled':''} onclick="corpHireCeo('${d.id}')">Appoint CEO ($25K)</button>`}
          </div>
        </div>`;
      }).join('')}
    </div>`;
  } else if (CORP_UI.tab === 'deals') {
    body = `
      <div class="card">
        <div class="card-hd"><h3>Capital & Equity Control (${ownerPct}% Yours · ${c.equitySoldPct}% Investors)</h3></div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button class="btn btn-sm" ${c.equitySoldPct+10>49?'disabled':''} onclick="corpSellEquity(10)">Sell 10% (${fmtCompact(val*0.1)})</button>
          <button class="btn btn-sm" ${c.equitySoldPct+20>49?'disabled':''} onclick="corpSellEquity(20)">Sell 20% (${fmtCompact(val*0.2)})</button>
          <button class="btn btn-ghost btn-sm" ${c.equitySoldPct<10?'disabled':''} onclick="corpBuybackEquity(10)">Buy Back 10% (${fmtCompact(val*0.1*1.15)})</button>
        </div>
      </div>
      <div class="card">
        <div class="card-hd"><h3>M&A Acquisitions (${c.acquisitions.length}/${CORP_ACQUISITIONS.length})</h3></div>
        <div class="list-stack">${CORP_ACQUISITIONS.map(a => {
          const owned = c.acquisitions.some(x => x.id === a.id);
          return `<div class="list-row">
            <div style="flex:1;min-width:220px;"><strong>${esc(a.name)}</strong> <span class="badge">${a.type}</span><div class="muted" style="font-size:0.74rem;">${esc(a.desc)} · +${fmtMoney(a.wkProfit)}/wk</div></div>
            <button class="btn btn-sm ${owned?'btn-ghost':''}" ${owned||state.artist.cash<a.cost?'disabled':''} onclick="corpAcquire('${a.id}')">${owned?'Owned ✓':`Acquire (${fmtCompact(a.cost)})`}</button>
          </div>`;
        }).join('')}</div>
      </div>
      <div class="card">
        <div class="card-hd"><h3>Strategic Partnerships</h3></div>
        <div class="list-stack">${CORP_PARTNERSHIPS.map(p => {
          const has = c.partnerships.some(x => x.id === p.id);
          return `<div class="list-row">
            <div style="flex:1;min-width:220px;"><strong>🤝 ${esc(p.name)}</strong><div class="muted" style="font-size:0.74rem;">${esc(p.desc)} · +${fmtMoney(p.wkBoost)}/wk</div></div>
            <button class="btn btn-sm ${has?'btn-ghost':''}" ${has||state.artist.cash<p.cost?'disabled':''} onclick="corpSignPartner('${p.id}')">${has?'Active ✓':`Sign (${fmtCompact(p.cost)})`}</button>
          </div>`;
        }).join('')}</div>
      </div>`;
  } else {
    // Financial Statements
    const f = getPlayerForbesBreakdown();
    body = `<div class="grid-2">
      <div class="cp-stmt">
        <h3 style="margin-bottom:12px;">🏛️ Corporate Income Statement</h3>
        <div class="cp-stmt-row"><span>Total Revenue</span><strong class="mono" style="color:var(--green);">${fmtMoney(c.totalRevenue)}</strong></div>
        <div class="cp-stmt-row"><span>Operating & M&A Outlays</span><strong class="mono" style="color:var(--red);">-${fmtMoney(c.totalExpenses)}</strong></div>
        <div class="cp-stmt-row"><span>Executive CEO Payroll</span><strong class="mono">${fmtMoney(c.totalPayroll)}</strong></div>
        <div class="cp-stmt-row"><span>Equity Raised (Investors)</span><strong class="mono">${fmtMoney(c.equityRaised)}</strong></div>
        <div class="cp-stmt-row"><span>Retained Ownership</span><strong class="mono">${ownerPct}%</strong></div>
        <div class="cp-stmt-row"><span>Last Week Owner Cashflow</span><strong class="mono" style="color:${c.lastWkProfit>=0?'var(--green)':'var(--red)'};">${fmtMoney(c.lastWkProfit)}</strong></div>
        <div class="cp-stmt-row total"><span>Group Valuation</span><span class="mono" style="color:var(--accent);">${fmtMoney(val)}</span></div>
      </div>
      <div class="cp-stmt">
        <h3 style="margin-bottom:12px;">👤 Personal Balance Sheet</h3>
        <div class="cp-stmt-row"><span>Liquid Cash</span><strong class="mono" style="color:var(--green);">${fmtMoney(f.cash)}</strong></div>
        <div class="cp-stmt-row"><span>Masters & Catalog Rights</span><strong class="mono">${fmtMoney(f.catalogVal)}</strong></div>
        <div class="cp-stmt-row"><span>Stocks Portfolio</span><strong class="mono">${fmtMoney(f.stocksVal || 0)}</strong></div>
        <div class="cp-stmt-row"><span>Real Estate, Jets & Catalogs</span><strong class="mono">${fmtMoney(f.totalAssets || (f.realEstateVal || 0) + (f.luxuryVal || 0) + (f.acqCatalogsVal || 0))}</strong></div>
        <div class="cp-stmt-row"><span>Brand Empire Equity</span><strong class="mono">${fmtMoney(f.brandsVal)}</strong></div>
        <div class="cp-stmt-row"><span>Conglomerate Stake (${ownerPct}%)</span><strong class="mono">${fmtMoney(window.CLCorp.getOwnerStakeValue())}</strong></div>
        <div class="cp-stmt-row total"><span>Total Net Worth (Est.)</span><span class="mono" style="color:var(--accent);">${fmtMoney(f.total)}</span></div>
      </div>
    </div>`;
  }

  return `${CLBus.backBar('Entertainment Conglomerate')}
    <div class="cp-hero">
      <div class="card-hd" style="margin-bottom:12px;">
        <div>
          <div class="badge badge-accent" style="margin-bottom:6px;">PARENT HOLDING GROUP</div>
          <h2>🏛️ ${esc(c.name)}</h2>
          <div class="muted" style="font-size:0.82rem;">Ownership: <strong>${ownerPct}%</strong> · Acquisitions: <strong>${c.acquisitions.length}</strong> · Group Value: <strong class="mono" style="color:var(--accent);">${fmtCompact(val)}</strong></div>
        </div>
        <div class="pill-tabs">
          ${[['overview','Org Tree'],['divisions','CEOs & Budgets'],['deals','M&A & Equity'],['statements','Financials']].map(([k,nm]) => `<button class="pill-tab ${CORP_UI.tab===k?'active':''}" onclick="CORP_UI.tab='${k}';renderAll();">${nm}</button>`).join('')}
        </div>
      </div>
      <div class="grid-4">
        <div class="kpi"><div class="lbl">Group Valuation</div><div class="val mono" style="color:var(--accent);">${fmtCompact(val)}</div></div>
        <div class="kpi"><div class="lbl">Weekly Owner Profit</div><div class="val mono" style="color:${c.lastWkProfit>=0?'var(--green)':'var(--red)'};">${fmtMoney(c.lastWkProfit)}</div></div>
        <div class="kpi"><div class="lbl">Acquisitions</div><div class="val mono">${c.acquisitions.length}</div></div>
        <div class="kpi"><div class="lbl">Your Stake</div><div class="val mono">${ownerPct}%</div></div>
      </div>
    </div>${body}`;
}

CLBus.onMigrate(ensureCorpState);
CLBus.onWeek(corpTickWeekly);
CLBus.registerApp({
  id: 'conglomerate', name: 'Conglomerate', cat: 'Career', icon: '🏛️',
  bg: 'linear-gradient(135deg,#1c1917,#d9a51b)', fg: '#0b0c10', afterId: 'exec_team'
}, renderConglomerateApp);
