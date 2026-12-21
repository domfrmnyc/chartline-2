// ============================================================
// CHARTLINE — PHASE 2: EXECUTIVE TEAM & MANAGEMENT CO.
// Full 8-role executive team + own Management Company representing
// the real-world artists from ai-world.js. Runs cleanly on CLBus.
// Load RIGHT AFTER ai-world.js in index.html.
// ============================================================

(function injectExecCss() {
  if (document.getElementById('cl-exec-css')) return;
  const s = document.createElement('style');
  s.id = 'cl-exec-css';
  s.textContent = `
    .ex-role-grid { display:grid; grid-template-columns:repeat(auto-fill,minmax(275px,1fr)); gap:12px; }
    .ex-role-card { background:var(--surface-2); border:1px solid var(--border); border-radius:14px; padding:15px; display:flex; flex-direction:column; justify-content:space-between; gap:10px; }
    .ex-role-card.filled { border-color:rgba(16,185,129,0.45); background:linear-gradient(155deg,var(--surface-2),rgba(16,185,129,0.06)); }
    .ex-rating-bar { width:100%; height:5px; background:rgba(255,255,255,0.08); border-radius:99px; overflow:hidden; margin-top:4px; }
    .ex-rating-fill { height:100%; border-radius:99px; }
    .ex-cand-grid { display:grid; grid-template-columns:repeat(auto-fit,minmax(220px,1fr)); gap:10px; margin-top:10px; }
    .ex-client-card { background:var(--surface-2); border:1px solid var(--border-strong); border-radius:14px; padding:15px; display:flex; flex-direction:column; gap:10px; }
    .ex-tier { font-size:0.62rem; font-weight:800; padding:2px 7px; border-radius:6px; text-transform:uppercase; letter-spacing:0.05em; }
    .ex-tier.indie { background:rgba(148,163,184,0.2); color:#cbd5e1; }
    .ex-tier.major { background:rgba(59,130,246,0.2); color:#93c5fd; }
    .ex-tier.elite { background:rgba(230,184,92,0.22); color:#f5d07a; }
    .ex-perk-strip { display:grid; grid-template-columns:repeat(auto-fit,minmax(150px,1fr)); gap:8px; }
  `;
  document.head.appendChild(s);
})();

const EXEC_ROLES = [
  { id: 'manager',  name: 'Personal Manager',     icon: '🤝', desc: 'Overall strategy, hype & deal leverage', perkLabel: 'Weekly Hype & Fan Growth' },
  { id: 'agent',    name: 'Music Agent',          icon: '🎟️', desc: 'Tours, festivals & live booking fees', perkLabel: 'Tour Booking Cash Bonus' },
  { id: 'lawyer',   name: 'Entertainment Lawyer', icon: '⚖️', desc: 'Contracts, buyouts & legal defense', perkLabel: 'Legal Shield & Fee Cuts' },
  { id: 'publicist',name: 'Publicist',            icon: '📣', desc: 'Media, press runs & reputation defense', perkLabel: 'Rep Recovery & PR Shield' },
  { id: 'biz_mgr',  name: 'Business Manager',     icon: '💼', desc: 'Finances, taxes & expense optimization', perkLabel: 'Weekly Expense Rebates' },
  { id: 'ar_exec',  name: 'A&R Executive',        icon: '🎧', desc: 'Hit songs, demos & studio development', perkLabel: 'Vault Quality Boost' },
  { id: 'tour_mgr', name: 'Tour Manager',         icon: '🚌', desc: 'Show pacing, crew & live merch sales', perkLabel: 'Tour Merch & Energy Buffer' },
  { id: 'creative', name: 'Creative Director',    icon: '🎨', desc: 'Era visuals, rollouts & brand image', perkLabel: 'Catalog Vis & Brand Equity' }
];

const EXEC_FIRST = ['Elena','Marcus','Devon','Claire','Kenji','Priya','Hannah','Jordan','Sophia','Toby','Maya','Andre','Camille','Rafael','Nadia','Lucas','Tessa','Damon','Sienna','Owen','Zara','Caleb'];
const EXEC_LAST = ['Vance','Sterling','Brooks','Moreau','Sato','Nair','Reyes','Mercer','Alvarez','Jenkins','Holloway','Keller','Park','Okafor','Bennett','Diaz','Sinclair','Kovacs','Chen','Monroe'];

const EXEC_UI = { tab: 'team', browseRole: null };

function execGenCandidate(roleId, forcedTier = null) {
  const tier = forcedTier || (Math.random() < 0.25 ? 'Elite' : Math.random() < 0.6 ? 'Major' : 'Indie');
  const salaryMap = { Indie: [3500, 7500], Major: [14000, 28000], Elite: [42000, 85000] };
  const expMap = { Indie: [2, 6], Major: [7, 14], Elite: [15, 28] };
  const rateMap = { Indie: [52, 68], Major: [70, 84], Elite: [86, 98] };
  const repMap = { Indie: [45, 65], Major: [66, 82], Elite: [84, 98] };
  const s = salaryMap[tier], e = expMap[tier], r = rateMap[tier], rp = repMap[tier];
  return {
    id: uid('ex_'),
    roleId,
    name: `${EXEC_FIRST[Math.floor(Math.random() * EXEC_FIRST.length)]} ${EXEC_LAST[Math.floor(Math.random() * EXEC_LAST.length)]}`,
    tier,
    experience: Math.floor(rand(e[0], e[1] + 1)),
    salary: Math.round(rand(s[0], s[1]) / 500) * 500,
    reputation: Math.floor(rand(rp[0], rp[1] + 1)),
    performance: Math.floor(rand(r[0], r[1] + 1)),
    lastPaidWeek: 0
  };
}

function ensureExecTeam(s) {
  if (!s) return;
  s.industry.execTeam ||= {
    roles: {},        // { manager: candidateObj, ... }
    candidates: {},   // { manager: [3 candidates], ... }
    totalPayroll: 0,
    lastPayrollWeek: s.meta.week || 1,
    company: null     // { name, foundedDate, totalRevenue, totalProfit, totalPayroll, clients: [] }
  };
  const et = s.industry.execTeam;
  et.roles ||= {};
  et.candidates ||= {};
  EXEC_ROLES.forEach(role => {
    if (!Array.isArray(et.candidates[role.id]) || !et.candidates[role.id].length) {
      et.candidates[role.id] = [
        execGenCandidate(role.id, 'Indie'),
        execGenCandidate(role.id, 'Major'),
        execGenCandidate(role.id, 'Elite')
      ];
    }
  });
}

// Public bonus helper so Phase 3, 5, 8 can read executive stats cleanly!
window.CLExec = {
  getBonuses() {
    ensureExecTeam(state);
    const r = state.industry.execTeam.roles;
    const score = (id) => r[id] ? (r[id].performance / 100) : 0;
    return {
      manager: score('manager'),
      agent: score('agent'),
      lawyer: score('lawyer'),
      publicist: score('publicist'),
      bizMgr: score('biz_mgr'),
      arExec: score('ar_exec'),
      tourMgr: score('tour_mgr'),
      creative: score('creative'),
      payrollMonthly: Object.values(r).reduce((sum, e) => sum + (e?.salary || 0), 0),
      companyVal: state.industry.execTeam.company ? execGetCompanyVal() : 0
    };
  },
  getTeamCount() {
    ensureExecTeam(state);
    return Object.keys(state.industry.execTeam.roles).filter(k => !!state.industry.execTeam.roles[k]).length;
  }
};

function execGetCompanyVal() {
  const c = state?.industry?.execTeam?.company;
  if (!c) return 0;
  const clientBonus = c.clients.reduce((sum, cl) => sum + Math.round((cl.listeners || 0) * 0.045), 0);
  return Math.round(350000 + Math.max(0, c.totalProfit * 3.5) + clientBonus);
}

// Actions: Hire / Fire / Raise / Scout
function execHire(roleId, candId) {
  ensureExecTeam(state);
  const et = state.industry.execTeam;
  const list = et.candidates[roleId] || [];
  const cand = list.find(c => c.id === candId);
  if (!cand) return;
  if (state.artist.cash < cand.salary) return showToast(`Need ${fmtMoney(cand.salary)} for first month’s salary.`);
  state.artist.cash -= cand.salary;
  et.totalPayroll += cand.salary;
  et.roles[roleId] = { ...cand, hiredDate: state.meta.date };
  et.candidates[roleId] = list.filter(c => c.id !== candId);
  if (!et.candidates[roleId].length) et.candidates[roleId].push(execGenCandidate(roleId, 'Major'));
  EXEC_UI.browseRole = null;
  const rName = EXEC_ROLES.find(x => x.id === roleId)?.name || roleId;
  addCareerLog(`Hired ${rName}`, `${cand.name} (${cand.tier} · Rating ${cand.performance}) joined your executive team!`);
  saveCurrentSlot(); renderAll();
  showToast(`👔 Hired ${cand.name} as ${rName}!`);
}

function execFire(roleId) {
  ensureExecTeam(state);
  const emp = state.industry.execTeam.roles[roleId];
  if (!emp) return;
  delete state.industry.execTeam.roles[roleId];
  addCareerLog(`Departed: ${emp.name}`, `Left your executive team.`);
  saveCurrentSlot(); renderAll();
  showToast(`Released ${emp.name}.`);
}

function execGiveRaise(roleId) {
  ensureExecTeam(state);
  const emp = state.industry.execTeam.roles[roleId];
  if (!emp) return;
  if (emp.performance >= 99) return showToast(`${emp.name} is already operating at peak 99/100!`);
  const bonus = Math.round(emp.salary * 0.5);
  if (state.artist.cash < bonus) return showToast(`Need ${fmtMoney(bonus)} signing bonus.`);
  state.artist.cash -= bonus;
  emp.salary = Math.round(emp.salary * 1.15);
  emp.performance = clamp(emp.performance + 5, 1, 99);
  emp.reputation = clamp(emp.reputation + 3, 1, 99);
  saveCurrentSlot(); renderAll();
  showToast(`📈 Gave ${emp.name} a raise! Performance now ${emp.performance}/100.`);
}

function execRefreshPool(roleId) {
  if (state.artist.cash < 5000) return showToast('Need $5,000 headhunter fee.');
  state.artist.cash -= 5000;
  state.industry.execTeam.candidates[roleId] = [
    execGenCandidate(roleId, 'Indie'),
    execGenCandidate(roleId, 'Major'),
    execGenCandidate(roleId, 'Elite')
  ];
  saveCurrentSlot(); renderAll();
  showToast('🔎 Fresh candidates scouted!');
}

// Actions: Own Management Company
function execFoundCompany() {
  ensureExecTeam(state);
  if (state.industry.execTeam.company) return;
  const name = (document.getElementById('exCompName')?.value || '').trim();
  if (!name) return showToast('Enter a management company name.');
  if (state.artist.cash < 350000) return showToast('Need $350,000 startup capital.');
  state.artist.cash -= 350000;
  state.industry.execTeam.company = {
    name, foundedDate: state.meta.date, totalRevenue: 0, totalProfit: 0, totalPayroll: 0, clients: []
  };
  addCareerLog(`Founded ${name}`, 'Launched your own Artist Management Company!');
  if (typeof pushFeed === 'function') {
    pushFeed('@PopBase', 'Pop Base', `💼 EXEC MOVE: ${state.artist.name} launches "${name}", signing real-world artists!`, Math.round(state.artist.fans * 0.12) + 1200);
  }
  saveCurrentSlot(); renderAll();
  showToast(`🏢 Founded "${name}"!`);
}

function execSignClient(artistId) {
  ensureExecTeam(state);
  const comp = state.industry.execTeam.company;
  if (!comp) return showToast('Found your Management Company first!');
  const real = CLBus.getRealArtists().find(a => a.id === artistId);
  if (!real) return showToast('Real-world artist not found.');
  if (comp.clients.some(c => c.artistId === artistId)) return showToast(`Already managing ${real.name}!`);
  const fee = Math.round(clamp(real.listeners * 0.004, 40000, 450000));
  if (state.artist.cash < fee) return showToast(`Need ${fmtMoney(fee)} client acquisition fee.`);
  state.artist.cash -= fee;
  const comm = real.pop >= 92 ? 12 : real.pop >= 86 ? 15 : 18;
  comp.clients.unshift({
    artistId: real.id, name: real.name, genre: real.genre, color: real.color,
    commissionPct: comm, listeners: real.listeners, totalEarned: 0,
    signedDate: state.meta.date, lastActionWeek: 0
  });
  real.manager = comp.name;
  addCareerLog(`Signed Client: ${real.name}`, `Now managed by ${comp.name} at ${comm}% commission!`);
  saveCurrentSlot(); renderAll();
  showToast(`🤝 ${real.name} signed with ${comp.name} (${comm}% commission)!`);
}

function execDropClient(artistId) {
  const comp = state.industry.execTeam.company;
  if (!comp) return;
  const cl = comp.clients.find(c => c.artistId === artistId);
  comp.clients = comp.clients.filter(c => c.artistId !== artistId);
  const real = CLBus.getRealArtists().find(a => a.id === artistId);
  if (real) real.manager = 'Independent Mgmt';
  saveCurrentSlot(); renderAll();
  if (cl) showToast(`Released ${cl.name} from roster.`);
}

function execClientAction(artistId, kind) {
  const comp = state.industry.execTeam.company;
  const cl = comp?.clients.find(c => c.artistId === artistId);
  const real = CLBus.getRealArtists().find(a => a.id === artistId);
  if (!cl || !real) return;
  if (state.meta.week - (cl.lastActionWeek || 0) < 3) return showToast(`Wait ${3 - (state.meta.week - cl.lastActionWeek)} more week(s) for next client pitch.`);
  cl.lastActionWeek = state.meta.week;

  if (kind === 'brand') {
    const deal = Math.round(real.listeners * 0.0045 * rand(0.85, 1.35));
    const comm = Math.round(deal * (cl.commissionPct / 100));
    state.artist.cash += comm;
    comp.totalRevenue += comm; comp.totalProfit += comm; cl.totalEarned += comm;
    real.netWorth += (deal - comm);
    saveCurrentSlot(); renderAll();
    showToast(`💼 Landed brand deal for ${real.name}! Your ${cl.commissionPct}% cut: +${fmtMoney(comm)}!`);
  } else {
    real.listeners = Math.min(135000000, Math.round(real.listeners * 1.05));
    real.pop = clamp(real.pop + 1, 50, 99);
    cl.listeners = real.listeners;
    saveCurrentSlot(); renderAll();
    showToast(`📣 Press push boosted ${real.name}'s listeners to ${fmtCompact(real.listeners)}!`);
  }
}

// Weekly simulation via CLBus (zero monkey-patching!)
function execTickWeekly(s) {
  ensureExecTeam(s);
  const et = s.industry.execTeam;
  const b = window.CLExec.getBonuses();

  // Apply Executive Team weekly career buffs
  if (b.manager > 0) {
    s.artist.hype = clamp(Math.round(s.artist.hype + b.manager * 3), 10, 100);
    s.artist.fans += Math.round(b.manager * 1800);
  }
  if (b.publicist > 0 && s.artist.reputation < 95) {
    s.artist.reputation = clamp(Math.round(s.artist.reputation + b.publicist * 2.5), 1, 100);
  }
  if (b.creative > 0 && s.catalog.tracks[0]) {
    s.catalog.tracks[0].visBoost = Math.min(60, (s.catalog.tracks[0].visBoost || 0) + Math.round(b.creative * 8));
  }
  if (b.arExec > 0 && s.catalog.unreleased.length > 0 && Math.random() < b.arExec * 0.5) {
    const trk = s.catalog.unreleased[0];
    if (trk.quality < 96) trk.quality = Math.min(96, trk.quality + 1);
  }
  if (b.bizMgr > 0) {
    const rebate = Math.round(b.bizMgr * (1800 + s.artist.popularity * 120));
    s.artist.cash += rebate;
  }
  if (s.industry.activeTour?.stage === 'active') {
    if (b.agent > 0) s.artist.cash += Math.round(b.agent * 6500);
    if (b.tourMgr > 0) {
      s.artist.cash += Math.round(b.tourMgr * 4200);
      s.artist.energy = clamp(s.artist.energy + Math.round(b.tourMgr * 10), 0, 100);
    }
  }

  // Monthly Executive Payroll (every 4 weeks)
  if ((s.meta.week - (et.lastPayrollWeek || 0)) >= 4) {
    et.lastPayrollWeek = s.meta.week;
    const pay = b.payrollMonthly;
    if (pay > 0) {
      s.artist.cash -= pay;
      et.totalPayroll += pay;
      if (et.company) et.company.totalPayroll += pay;
    }
  }

  // Management Company Monthly Commissions from Real-World Clients
  if (et.company && et.company.clients.length > 0) {
    let wkComm = 0;
    et.company.clients.forEach(cl => {
      const real = CLBus.getArtistByName(cl.name);
      if (real) cl.listeners = real.listeners;
      const tourMult = real?.activeTour ? 1.85 : 1.0;
      const clientGrossWk = Math.round((cl.listeners || 10000000) * 0.00055 * tourMult);
      const cut = Math.round(clientGrossWk * (cl.commissionPct / 100));
      cl.totalEarned += cut;
      wkComm += cut;
    });
    s.artist.cash += wkComm;
    et.company.totalRevenue += wkComm;
    et.company.totalProfit += wkComm;
  }
}

// App Renderer
function renderExecTeamApp() {
  ensureExecTeam(state);
  const et = state.industry.execTeam;
  const b = window.CLExec.getBonuses();
  const filledCount = window.CLExec.getTeamCount();
  const comp = et.company;

  let body = '';
  if (EXEC_UI.tab === 'team') {
    const browse = EXEC_UI.browseRole ? EXEC_ROLES.find(r => r.id === EXEC_UI.browseRole) : null;
    body = `
      ${browse ? `
        <div class="card" style="border-color:var(--accent);">
          <div class="card-hd">
            <div><h3>${browse.icon} Hire ${browse.name}</h3><div class="muted" style="font-size:0.78rem;">${browse.desc}</div></div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              <button class="btn btn-ghost btn-sm" onclick="execRefreshPool('${browse.id}')">🔎 Scout Fresh ($5K)</button>
              <button class="btn btn-ghost btn-sm" onclick="EXEC_UI.browseRole=null;renderAll();">Close</button>
            </div>
          </div>
          <div class="ex-cand-grid">
            ${(et.candidates[browse.id] || []).map(c => `<div class="list-row" style="flex-direction:column;align-items:flex-start;gap:8px;">
              <div style="display:flex;width:100%;justify-content:space-between;align-items:center;">
                <strong>${esc(c.name)}</strong><span class="ex-tier ${c.tier.toLowerCase()}">${c.tier}</span>
              </div>
              <div class="mono muted" style="font-size:0.74rem;line-height:1.55;">
                Salary: <strong style="color:var(--accent);">${fmtMoney(c.salary)}/mo</strong><br/>
                Exp: ${c.experience} yrs · Rep: ${c.reputation} · Perf: <strong>${c.performance}/100</strong>
              </div>
              <button class="btn btn-sm" style="width:100%;" ${state.artist.cash<c.salary?'disabled':''} onclick="execHire('${browse.id}','${c.id}')">Hire (${fmtMoney(c.salary)})</button>
            </div>`).join('')}
          </div>
        </div>
      ` : ''}

      <div class="ex-role-grid">
        ${EXEC_ROLES.map(r => {
          const emp = et.roles[r.id];
          return `<div class="ex-role-card ${emp?'filled':''}">
            <div>
              <div style="display:flex;justify-content:space-between;align-items:center;">
                <strong style="font-size:0.94rem;">${r.icon} ${r.name}</strong>
                ${emp ? `<span class="ex-tier ${emp.tier.toLowerCase()}">${emp.tier}</span>` : `<span class="badge">VACANT</span>`}
              </div>
              <div class="muted" style="font-size:0.73rem;margin-top:3px;">${r.desc}</div>
              ${emp ? `
                <div style="margin-top:10px;padding-top:10px;border-top:1px solid rgba(255,255,255,0.08);">
                  <div style="display:flex;justify-content:space-between;font-size:0.84rem;"><strong>${esc(emp.name)}</strong><span class="mono" style="color:var(--accent);">${fmtMoney(emp.salary)}/mo</span></div>
                  <div class="mono muted" style="font-size:0.72rem;margin-top:4px;">Exp ${emp.experience}y · Rep ${emp.reputation} · Perf ${emp.performance}/100</div>
                  <div class="ex-rating-bar"><div class="ex-rating-fill" style="width:${emp.performance}%;background:${emp.performance>=85?'#10b981':emp.performance>=68?'#3b82f6':'#f59e0b'};"></div></div>
                </div>
              ` : `<div class="muted" style="font-size:0.74rem;margin-top:10px;">Perk: ${r.perkLabel}</div>`}
            </div>
            <div style="display:flex;gap:6px;flex-wrap:wrap;">
              <button class="btn btn-sm" style="flex:1;" onclick="EXEC_UI.browseRole='${r.id}';renderAll();">${emp?'Replace':'Browse Candidates'}</button>
              ${emp ? `<button class="btn btn-ghost btn-sm" onclick="execGiveRaise('${r.id}')">Raise</button><button class="btn btn-danger btn-sm" onclick="execFire('${r.id}')">✕</button>` : ''}
            </div>
          </div>`;
        }).join('')}
      </div>`;
  } else {
    // Management Company Tab
    if (!comp) {
      body = `<div class="card" style="border-color:var(--accent);">
        <h2>🏢 Found Your Own Artist Management Company</h2>
        <p class="muted" style="font-size:0.84rem;margin:6px 0 14px;">Sign real-world artists from Music World (Taylor Swift, Drake, SZA, Sabrina Carpenter, Kendrick Lamar, Bad Bunny, Billie Eilish & more), earn weekly commissions, and pitch brand/press deals for them! Requires <strong>$350,000</strong>.</p>
        <div style="display:flex;gap:10px;max-width:460px;flex-wrap:wrap;">
          <input id="exCompName" placeholder="e.g., Vance Talent Group" style="flex:1;min-width:200px;" />
          <button class="btn" onclick="execFoundCompany()">Launch Company ($350K)</button>
        </div>
      </div>`;
    } else {
      const signedIds = new Set(comp.clients.map(c => c.artistId));
      const pool = CLBus.getRealArtists().filter(a => !signedIds.has(a.id)).slice(0, 18);
      body = `
        <div class="grid-4">
          <div class="kpi"><div class="lbl">Company</div><div class="val" style="font-size:1.1rem;">${esc(comp.name)}</div></div>
          <div class="kpi"><div class="lbl">Signed Clients</div><div class="val mono">${comp.clients.length}</div></div>
          <div class="kpi"><div class="lbl">Total Revenue</div><div class="val mono" style="color:var(--green);">${fmtMoney(comp.totalRevenue)}</div></div>
          <div class="kpi"><div class="lbl">Est. Valuation</div><div class="val mono" style="color:var(--accent);">${fmtCompact(execGetCompanyVal())}</div></div>
        </div>
        <div class="card">
          <div class="card-hd"><h3>Active Real-World Roster (${comp.clients.length})</h3></div>
          <div class="ex-role-grid">${comp.clients.length ? comp.clients.map(cl => `
            <div class="ex-client-card">
              <div style="display:flex;justify-content:space-between;align-items:center;">
                <div><strong>${esc(cl.name)}</strong><div class="muted" style="font-size:0.72rem;">${esc(cl.genre)} · ${cl.commissionPct}% comm.</div></div>
                <span class="mono" style="color:var(--green);font-weight:800;font-size:0.84rem;">${fmtMoney(cl.totalEarned)}</span>
              </div>
              <div class="muted mono" style="font-size:0.72rem;">${fmtCompact(cl.listeners)} monthly listeners</div>
              <div style="display:flex;gap:6px;flex-wrap:wrap;">
                <button class="btn btn-sm" onclick="execClientAction('${cl.artistId}','brand')">Brand Deal</button>
                <button class="btn btn-ghost btn-sm" onclick="execClientAction('${cl.artistId}','press')">Press Push</button>
                <button class="btn btn-danger btn-sm" onclick="execDropClient('${cl.artistId}')">Drop</button>
              </div>
            </div>`).join('') : '<p class="muted">Sign real-world artists below to start collecting management commissions!</p>'}</div>
        </div>
        <div class="card">
          <div class="card-hd"><h3>Recruit Real-World Artists</h3><span class="muted">Live from Music World</span></div>
          <div class="list-stack" style="max-height:360px;overflow-y:auto;">
            ${pool.map(a => {
              const fee = Math.round(clamp(a.listeners * 0.004, 40000, 450000));
              const comm = a.pop >= 92 ? 12 : a.pop >= 86 ? 15 : 18;
              return `<div class="list-row">
                <div><strong>${esc(a.name)}</strong> <span class="badge">${esc(a.genre)}</span><div class="muted" style="font-size:0.74rem;">${fmtCompact(a.listeners)} listeners · Current Mgmt: ${esc(a.manager)}</div></div>
                <button class="btn btn-sm" ${state.artist.cash<fee?'disabled':''} onclick="execSignClient('${a.id}')">Sign (${fmtMoney(fee)} · ${comm}%)</button>
              </div>`;
            }).join('')}
          </div>
        </div>`;
    }
  }

  return `${CLBus.backBar('Exec Team & Management Co.')}
    <div class="card" style="background:linear-gradient(120deg,#111827,var(--surface));border-color:rgba(230,184,92,0.4);">
      <div class="card-hd" style="margin-bottom:10px;">
        <div>
          <div class="badge badge-accent" style="margin-bottom:6px;">PHASE 2 · LEADERSHIP</div>
          <h2>👔 Executive Team & Talent Agency</h2>
          <div class="muted" style="font-size:0.82rem;">${filledCount}/8 seats filled · Monthly Payroll: <strong class="mono" style="color:var(--accent);">${fmtMoney(b.payrollMonthly)}</strong></div>
        </div>
        <div class="pill-tabs">
          <button class="pill-tab ${EXEC_UI.tab==='team'?'active':''}" onclick="EXEC_UI.tab='team';renderAll();">Executive Team (${filledCount}/8)</button>
          <button class="pill-tab ${EXEC_UI.tab==='company'?'active':''}" onclick="EXEC_UI.tab='company';renderAll();">Management Co.${comp?` (${comp.clients.length})`:''}</button>
        </div>
      </div>
    </div>${body}`;
}

CLBus.onMigrate(ensureExecTeam);
CLBus.onWeek(execTickWeekly);
CLBus.registerApp({
  id: 'exec_team', name: 'Exec Team', cat: 'Career', icon: '👔',
  bg: 'linear-gradient(135deg,#1e293b,#e6b85c)', fg: '#0b0c10', afterId: 'management'
}, renderExecTeamApp);
