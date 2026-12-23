// ============================================================
// CHARTLINE — PHASE 6: ADVANCED FANBASE SIMULATION (fanbase.js)
// Casual Listeners · Dedicated Fans · Superfans · Fan Loyalty ·
// Paid Fan-Club Subscriptions · Community Events · Regional
// Demographics & Real-World Artist Fanbase Comparison.
// Runs cleanly on CLBus. Load RIGHT AFTER world-tour.js.
// ============================================================

(function injectFanCss() {
  if (document.getElementById('cl-fan-css')) return;
  const s = document.createElement('style');
  s.id = 'cl-fan-css';
  s.textContent = `
    .fn-hero { background:linear-gradient(125deg,#1c0f24 0%,#12131d 55%,rgba(236,72,153,0.18) 100%); border:1px solid rgba(236,72,153,0.4); border-radius:16px; padding:22px; }
    .fn-seg-bar { display:flex; height:14px; border-radius:999px; overflow:hidden; background:#1f2937; margin:12px 0; }
    .fn-seg-cas { background:#64748b; }
    .fn-seg-ded { background:#3b82f6; }
    .fn-seg-sup { background:linear-gradient(90deg,#ec4899,#f43f5e); }
    .fn-seg-legend { display:grid; grid-template-columns:repeat(auto-fit,minmax(170px,1fr)); gap:10px; }
    .fn-seg-box { background:var(--surface-2); border:1px solid var(--border); border-radius:12px; padding:12px 14px; }
    .fn-evt-grid { display:grid; grid-template-columns:repeat(auto-fill,minmax(250px,1fr)); gap:12px; }
    .fn-evt-card { background:var(--surface-2); border:1px solid var(--border); border-radius:14px; padding:15px; display:flex; flex-direction:column; justify-content:space-between; gap:10px; }
  `;
  document.head.appendChild(s);
})();

const FAN_EVENTS = [
  { id:'ev_listen', name:'Secret Listening Party',     cost:4000,  en:10, cd:4, supBonus:2,  dedBonus:1, loy:5, hype:12, fans:2800,  desc:'Intimate early preview converting Dedicated fans into die-hard Superfans.' },
  { id:'ev_popup',  name:'Signed Vinyl Pop-Up Shop',   cost:12000, en:12, cd:5, supBonus:2,  dedBonus:1, loy:4, hype:10, fans:3200,  cashBack:28000, desc:'Limited physical meetup driving instant cash & collector loyalty.' },
  { id:'ev_qa',     name:'Global Fan Q&A Livestream',  cost:0,     en:8,  cd:3, supBonus:1,  dedBonus:3, loy:3, hype:8,  fans:6500,  desc:'Free livestream converting Casual listeners into Dedicated followers.' },
  { id:'ev_meet',   name:'International Meet & Greet', cost:18000, en:16, cd:6, supBonus:3,  dedBonus:2, loy:7, hype:14, fans:8500,  prestige:3, regBoost:3, desc:'Boosts regional popularity, prestige & fan-club signups.' },
  { id:'ev_presale',name:'Fan-Club Early Access Drop', cost:2500,  en:6,  cd:4, supBonus:2,  dedBonus:2, loy:5, hype:15, fans:4000,  desc:'Exclusive codes rewarding loyal stans with early merch & ticket access.' }
];

const FAN_UI = { tab: 'overview' };

function ensureFanState(s) {
  if (!s) return;
  s.industry.stanLoyalty ??= 52;
  s.industry.fanSim ||= {
    dedicatedPct: 24,  // % of total fans
    superfanPct: 6,    // % of total fans
    club: null,        // { name, price, members, totalRev, foundedDate }
    eventCooldowns: {},
    eventsHosted: 0,
    totalClubRev: 0,
    totalLoyaltyBonus: 0
  };
  const fs = s.industry.fanSim;
  fs.dedicatedPct = clamp(fs.dedicatedPct ?? 24, 10, 48);
  fs.superfanPct = clamp(fs.superfanPct ?? 6, 2, 28);
  fs.eventCooldowns ||= {};
}

function fanGetBreakdown() {
  ensureFanState(state);
  const fs = state.industry.fanSim;
  const total = Math.max(100, state.artist.fans || 100);
  const supPct = clamp(fs.superfanPct, 2, 28);
  const dedPct = clamp(fs.dedicatedPct, 10, 48);
  const casPct = Math.max(20, 100 - supPct - dedPct);
  const superfans = Math.round(total * (supPct / 100));
  const dedicated = Math.round(total * (dedPct / 100));
  const casuals = Math.max(0, total - superfans - dedicated);
  const loy = Math.round(state.industry.stanLoyalty || 52);
  return {
    total, casuals, dedicated, superfans,
    casPct, dedPct, supPct, loyalty: loy,
    streamMult: (0.9 + (dedPct * 0.008) + (supPct * 0.015)).toFixed(2),
    merchMult: (0.85 + (supPct * 0.04) + (loy * 0.006)).toFixed(2),
    ticketMult: (0.88 + (dedPct * 0.006) + (supPct * 0.025)).toFixed(2)
  };
}

window.CLFans = {
  getStats: fanGetBreakdown,
  getClubMembers() { return state?.industry?.fanSim?.club?.members || 0; }
};

// Actions
function fanLaunchClub() {
  ensureFanState(state);
  const fs = state.industry.fanSim;
  if (fs.club) return;
  const name = (document.getElementById('fnClubName')?.value || '').trim() || `${state.artist.fandom} Official Club`;
  const price = Number(document.getElementById('fnClubPrice')?.value) || 9;
  const setup = 10000;
  if (state.artist.cash < setup) return showToast(`Need ${fmtMoney(setup)} platform setup fee.`);
  state.artist.cash -= setup;
  const b = fanGetBreakdown();
  const starterMembers = Math.max(15, Math.round(b.superfans * (price === 4 ? 0.09 : price === 9 ? 0.055 : 0.025)));
  fs.club = { name, price, members: starterMembers, totalRev: 0, foundedDate: state.meta.date };
  state.industry.stanLoyalty = clamp((state.industry.stanLoyalty || 52) + 6, 0, 100);
  addCareerLog(`Fan-Club Launched: ${name}`, `Opened at $${price}/mo with ${fmtInt(starterMembers)} founding members!`);
  saveCurrentSlot(); renderAll();
  showToast(`🫶 "${name}" launched with ${fmtInt(starterMembers)} founding members!`);
}

function fanSetClubPrice(price) {
  const club = state?.industry?.fanSim?.club;
  if (!club) return;
  club.price = Number(price) || 9;
  saveCurrentSlot(); renderAll();
  showToast(`Updated fan-club tier to $${club.price}/mo.`);
}

function fanHostEvent(evId) {
  ensureFanState(state);
  const fs = state.industry.fanSim;
  const ev = FAN_EVENTS.find(e => e.id === evId);
  if (!ev) return;
  const cdUntil = fs.eventCooldowns[ev.id] || 0;
  if (state.meta.week < cdUntil) return showToast(`Available again in ${cdUntil - state.meta.week} week(s).`);
  if (state.artist.cash < ev.cost) return showToast(`Need ${fmtMoney(ev.cost)}.`);
  if (state.meta.difficulty !== 'Sandbox' && state.artist.energy < ev.en) return showToast(`Need ${ev.en}% energy.`);

  state.artist.cash -= ev.cost;
  if (state.meta.difficulty !== 'Sandbox') state.artist.energy -= ev.en;
  if (ev.cashBack) state.artist.cash += Math.round(ev.cashBack * (0.7 + state.artist.popularity / 100));
  fs.eventCooldowns[ev.id] = state.meta.week + ev.cd;
  fs.eventsHosted += 1;
  fs.superfanPct = clamp(fs.superfanPct + ev.supBonus, 2, 28);
  fs.dedicatedPct = clamp(fs.dedicatedPct + ev.dedBonus, 10, 48);
  state.industry.stanLoyalty = clamp((state.industry.stanLoyalty || 52) + ev.loy, 0, 100);
  state.artist.hype = clamp(state.artist.hype + ev.hype, 0, 100);
  state.artist.fans += Math.round(ev.fans * (0.65 + state.artist.popularity / 80));
  if (ev.prestige) state.artist.prestige = clamp(state.artist.prestige + ev.prestige, 0, 100);
  if (ev.regBoost) {
    Object.keys(state.artist.regions).forEach(r => {
      state.artist.regions[r] = clamp(state.artist.regions[r] + Math.floor(rand(1, ev.regBoost + 1)), 1, 100);
    });
  }
  addCareerLog(`Community Event: ${ev.name}`, `Converted fans (+${ev.supBonus}% superfans, +${ev.loy} Loyalty)!`);
  if (typeof pushFeed === 'function') pushFeed('@PopCrave', 'Pop Crave', `🫶 ${state.artist.name} hosted "${ev.name}" for ${state.artist.fandom}!`, Math.round(state.artist.fans * 0.08) + 600);
  saveCurrentSlot(); renderAll();
  showToast(`🎉 "${ev.name}" smashed! Superfans +${ev.supBonus}%, Loyalty +${ev.loy}!`);
}

// Weekly Fanbase Simulation via CLBus
function fanTickWeekly(s, recap) {
  ensureFanState(s);
  const fs = s.industry.fanSim;

  // Natural conversion drift based on community activity & touring
  const hasActiveCommunity = (s.industry.community?.discordMembers || 0) > 0 || !!fs.club || !!s.industry.activeTour || !!s.industry.worldTour;
  if (hasActiveCommunity && Math.random() < 0.45) {
    fs.dedicatedPct = clamp(fs.dedicatedPct + 0.35, 10, 48);
    fs.superfanPct = clamp(fs.superfanPct + 0.15, 2, 28);
  }

  // Official Fan-Club Recurring Weekly Revenue (1/4 of monthly price)
  const b = fanGetBreakdown();
  if (fs.club) {
    const rateFactor = fs.club.price === 4 ? 0.11 : fs.club.price === 9 ? 0.068 : 0.032;
    const targetMembers = Math.max(20, Math.round(b.superfans * rateFactor * (0.65 + b.loyalty / 120)));
    fs.club.members = Math.round(fs.club.members * 0.78 + targetMembers * 0.22);
    const wkClub = Math.round(fs.club.members * (fs.club.price / 4));
    s.artist.cash += wkClub;
    fs.club.totalRev += wkClub;
    fs.totalClubRev += wkClub;
    // The weekly recap is created just before CLBus runs this hook; add the
    // fan-club payout to that same recap and its saved income-history entry.
    if (recap && wkClub > 0) {
      recap.salesRev = (Number(recap.salesRev) || 0) + wkClub;
      recap.communityRev = (Number(recap.communityRev) || 0) + wkClub;
      recap.totalEarned = (Number(recap.totalEarned) || 0) + wkClub;
      recap.incomeBreakdown ||= {};
      recap.incomeBreakdown.community = (Number(recap.incomeBreakdown.community) || 0) + wkClub;
      const history = s.industry.incomeHistory || [];
      const savedRecap = history[history.length - 1];
      if (savedRecap && savedRecap.week === recap.week && savedRecap.date === recap.date) {
        savedRecap.totalEarned = (Number(savedRecap.totalEarned) || 0) + wkClub;
        savedRecap.incomeBreakdown ||= {};
        savedRecap.incomeBreakdown.community = (Number(savedRecap.incomeBreakdown.community) || 0) + wkClub;
      }
    }
  }

  // Real Superfan Bonus (represents higher merch/vinyl/ticket conversion!)
  const superfanBonus = Math.min(85000, Math.round(b.superfans * 0.0022 * (b.loyalty / 75)));
  if (superfanBonus > 0) {
    s.artist.cash += superfanBonus;
    fs.totalLoyaltyBonus += superfanBonus;
  }
}

// App Renderer
function renderFanbaseApp() {
  ensureFanState(state);
  const a = state.artist;
  const fs = state.industry.fanSim;
  const b = fanGetBreakdown();
  let body = '';

  if (FAN_UI.tab === 'overview') {
    body = `
      <div class="card">
        <div class="card-hd" style="margin-bottom:4px;"><h3>Fan Segment Breakdown</h3><span class="mono" style="color:#f472b6;font-weight:800;">Loyalty ${b.loyalty}%</span></div>
        <div class="fn-seg-bar">
          <div class="fn-seg-cas" style="width:${b.casPct}%;"></div>
          <div class="fn-seg-ded" style="width:${b.dedPct}%;"></div>
          <div class="fn-seg-sup" style="width:${b.supPct}%;"></div>
        </div>
        <div class="fn-seg-legend">
          <div class="fn-seg-box"><span class="badge">CASUAL</span><div class="val mono" style="font-size:1.25rem;margin-top:4px;">${fmtCompact(b.casuals)}</div><div class="muted" style="font-size:0.74rem;">${b.casPct.toFixed(1)}% · Discovery reach</div></div>
          <div class="fn-seg-box" style="border-color:rgba(59,130,246,0.4);"><span class="badge badge-blue">DEDICATED</span><div class="val mono" style="font-size:1.25rem;margin-top:4px;color:#93c5fd;">${fmtCompact(b.dedicated)}</div><div class="muted" style="font-size:0.74rem;">${b.dedPct.toFixed(1)}% · Repeat listeners</div></div>
          <div class="fn-seg-box" style="border-color:rgba(236,72,153,0.5);"><span class="badge" style="background:rgba(236,72,153,0.22);color:#f9a8d4;">SUPERFANS</span><div class="val mono" style="font-size:1.25rem;margin-top:4px;color:#f472b6;">${fmtCompact(b.superfans)}</div><div class="muted" style="font-size:0.74rem;">${b.supPct.toFixed(1)}% · Vinyl & VIP buyers</div></div>
        </div>
      </div>
      <div class="grid-3">
        <div class="kpi"><div class="lbl">Stream Conversion</div><div class="val mono" style="color:var(--green);">${b.streamMult}×</div><div class="sub">Driven by repeat listeners</div></div>
        <div class="kpi"><div class="lbl">Merch / Vinyl Demand</div><div class="val mono" style="color:#f472b6;">${b.merchMult}×</div><div class="sub">Driven by Superfans</div></div>
        <div class="kpi"><div class="lbl">Live Ticket Strength</div><div class="val mono" style="color:var(--accent);">${b.ticketMult}×</div><div class="sub">Total bonus paid: ${fmtCompact(fs.totalLoyaltyBonus)}</div></div>
      </div>`;
  } else if (FAN_UI.tab === 'club') {
    if (!fs.club) {
      body = `<div class="card" style="border-color:rgba(236,72,153,0.45);">
        <h2>🎟️ Launch Your Official Fan-Club</h2>
        <p class="muted" style="font-size:0.84rem;margin:6px 0 14px;">Give ${esc(a.fandom)} a paid subscription club with early presales, exclusive updates & recurring weekly income. ($10,000 setup)</p>
        <div class="grid-2" style="gap:10px;max-width:520px;margin-bottom:12px;">
          <div><label>Club Name</label><input id="fnClubName" value="${esc(a.fandom)} Official Club" /></div>
          <div><label>Monthly Membership Price</label><select id="fnClubPrice"><option value="4">$4/mo (High Volume)</option><option value="9" selected>$9/mo (Balanced)</option><option value="19">$19/mo (VIP Collectors)</option></select></div>
        </div>
        <button class="btn" onclick="fanLaunchClub()">Launch Fan-Club ($10K) →</button>
      </div>`;
    } else {
      const mrr = fs.club.members * fs.club.price;
      body = `<div class="grid-4">
        <div class="kpi"><div class="lbl">Club Name</div><div class="val" style="font-size:1rem;">${esc(fs.club.name)}</div></div>
        <div class="kpi"><div class="lbl">Paid Members</div><div class="val mono" style="color:#f472b6;">${fmtInt(fs.club.members)}</div></div>
        <div class="kpi"><div class="lbl">Est. Monthly Income</div><div class="val mono" style="color:var(--green);">${fmtMoney(mrr)}/mo</div></div>
        <div class="kpi"><div class="lbl">Lifetime Earned</div><div class="val mono" style="color:var(--accent);">${fmtMoney(fs.totalClubRev)}</div></div>
      </div>
      <div class="card">
        <div class="card-hd"><h3>Membership Pricing Tier</h3><span class="badge badge-green">Current: $${fs.club.price}/mo</span></div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          ${[4, 9, 19].map(p => `<button class="btn ${fs.club.price===p?'':'btn-ghost'} btn-sm" onclick="fanSetClubPrice(${p})">$${p}/mo</button>`).join('')}
        </div>
      </div>`;
    }
  } else if (FAN_UI.tab === 'events') {
    body = `<div class="fn-evt-grid">${FAN_EVENTS.map(ev => {
      const cd = Math.max(0, (fs.eventCooldowns[ev.id] || 0) - state.meta.week);
      return `<div class="fn-evt-card">
        <div>
          <div style="display:flex;justify-content:space-between;align-items:center;"><strong>${ev.name}</strong><span class="mono muted" style="font-size:0.7rem;">-${ev.en}% En</span></div>
          <p class="muted" style="font-size:0.76rem;margin:6px 0;">${ev.desc}</p>
          <div class="mono" style="font-size:0.72rem;color:#f472b6;">+${ev.supBonus}% Superfans · +${ev.dedBonus}% Ded · +${ev.loy} Loyalty${ev.cost?` · ${fmtMoney(ev.cost)}`:' · Free'}</div>
        </div>
        <button class="btn btn-sm" ${cd>0||a.cash<ev.cost?'disabled':''} onclick="fanHostEvent('${ev.id}')">${cd>0?`Cooldown (${cd}w)`:`Host Event →`}</button>
      </div>`;
    }).join('')}</div>`;
  } else {
    // International & Real-World Artist Comparison
    const regSum = Math.max(1, Object.values(a.regions).reduce((s, v) => s + v, 0));
    const rivals = [
      ...CLBus.getRealArtists().map(r => ({ name: r.name, fans: r.fans, genre: r.genre, isYou: false })),
      { name: a.name, fans: a.fans, genre: a.genre, isYou: true }
    ].sort((x, y) => y.fans - x.fans);
    const rank = rivals.findIndex(r => r.isYou) + 1;
    body = `
      <div class="card">
        <div class="card-hd"><h3>International Fanbase Distribution</h3><span class="mono muted">${fmtCompact(b.total)} total</span></div>
        <div class="list-stack">${Object.entries(a.regions).sort((x, y) => y[1] - x[1]).map(([reg, val]) => {
          const cnt = Math.round(b.total * (val / regSum));
          return `<div><div style="display:flex;justify-content:space-between;font-size:0.82rem;"><span>${reg}</span><strong class="mono">${fmtCompact(cnt)} (${val}%)</strong></div><div class="bar-bg"><div class="bar-fill" style="width:${val}%;background:linear-gradient(90deg,#a855f7,#ec4899);"></div></div></div>`;
        }).join('')}</div>
      </div>
      <div class="card">
        <div class="card-hd"><h3>Global Fanbase Leaderboard</h3><span class="badge badge-accent">Your Rank: #${rank}</span></div>
        <div class="list-stack" style="max-height:360px;overflow-y:auto;">${rivals.slice(0, 15).map((r, i) => `<div class="list-row ${r.isYou?'you-row':''}">
          <div><strong class="mono" style="margin-right:8px;">#${i+1}</strong><strong>${esc(r.name)}</strong> ${r.isYou?'<span class="badge badge-accent">YOU</span>':''} <span class="muted" style="font-size:0.72rem;">· ${esc(r.genre)}</span></div>
          <strong class="mono">${fmtCompact(r.fans)}</strong>
        </div>`).join('')}</div>
      </div>`;
  }

  return `${CLBus.backBar('Fanbase & Community')}
    <div class="fn-hero">
      <div class="card-hd" style="margin-bottom:0;">
        <div>
          <div class="badge" style="background:rgba(236,72,153,0.22);color:#f9a8d4;margin-bottom:6px;">PHASE 6 · FAN DEMOGRAPHICS</div>
          <h2>🫶 ${esc(a.fandom)} · Audience Intelligence</h2>
          <div class="muted" style="font-size:0.82rem;">Total: <strong>${fmtCompact(b.total)}</strong> · Superfans: <strong style="color:#f472b6;">${fmtCompact(b.superfans)}</strong> · Loyalty: <strong>${b.loyalty}%</strong></div>
        </div>
        <div class="pill-tabs">
          ${[['overview','Segments'],['club','Fan-Club'],['events','Events'],['global','Global & Rivals']].map(([k,nm]) => `<button class="pill-tab ${FAN_UI.tab===k?'active':''}" onclick="FAN_UI.tab='${k}';renderAll();">${nm}</button>`).join('')}
        </div>
      </div>
    </div>${body}`;
}

CLBus.onMigrate(ensureFanState);
CLBus.onWeek(fanTickWeekly);
CLBus.registerApp({
  id: 'fanbase', name: 'Fanbase', cat: 'Social', icon: '🫶',
  bg: 'linear-gradient(135deg,#831843,#ec4899)', fg: '#ffffff', afterId: 'discord'
}, renderFanbaseApp);
