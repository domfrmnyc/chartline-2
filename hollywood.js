// ============================================================
// CHARTLINE — PHASE 7: ACTING, FILM & TV PRODUCTION (hollywood.js)
// Acting roles w/ real-world co-stars, Film & TV studio,
// distribution, soundtrack bidding, TV hosting & IMDb credits.
// Runs cleanly on CLBus. Load AFTER fanbase.js.
// ============================================================

(function injectHollyCss() {
  if (document.getElementById('cl-holly-css')) return;
  const s = document.createElement('style');
  s.id = 'cl-holly-css';
  s.textContent = `
    .hw-hero { background:linear-gradient(125deg,#1c1917 0%,#260c11 55%,rgba(245,158,11,0.18) 100%); border:1px solid rgba(245,158,11,0.42); border-radius:16px; padding:22px; }
    .hw-grid { display:grid; grid-template-columns:repeat(auto-fill,minmax(270px,1fr)); gap:12px; }
    .hw-card { background:var(--surface-2); border:1px solid var(--border); border-radius:14px; padding:16px; display:flex; flex-direction:column; justify-content:space-between; gap:10px; }
    .hw-rt { display:inline-flex; align-items:center; gap:4px; font-family:'JetBrains Mono',monospace; font-size:0.74rem; font-weight:800; padding:2px 8px; border-radius:6px; background:rgba(16,185,129,0.18); color:#6ee7b7; }
    .hw-rt.rotten { background:rgba(239,68,68,0.18); color:#fca5a5; }
  `;
  document.head.appendChild(s);
})();

const HW_ROLES = [
  { id:'indie_drama', title:'A24 Indie Drama Lead',       type:'Film',     minPop:15, pay:120000, en:18, prest:8,  fans:18000, oscar:true },
  { id:'romcom',      title:'Streaming Romantic Comedy',  type:'Film',     minPop:25, pay:280000, en:16, prest:4,  fans:34000, oscar:false },
  { id:'hbo_series',  title:'Prestige TV Series (S1)',    type:'TV',       minPop:30, pay:420000, en:24, prest:9,  fans:52000, oscar:true },
  { id:'voice_anim',  title:'Animated Blockbuster Voice', type:'Film',     minPop:20, pay:210000, en:10, prest:5,  fans:28000, oscar:false },
  { id:'musical_mov', title:'Major Movie Musical Lead',   type:'Film',     minPop:45, pay:650000, en:26, prest:11, fans:75000, oscar:true },
  { id:'action_epic', title:'Summer Action Blockbuster',  type:'Film',     minPop:55, pay:1400000,en:28, prest:7,  fans:110000,oscar:true }
];

const HW_STUDIO_SLATE = [
  { id:'thriller',   name:'Low-Budget Thriller',       cost:250000,  mult:1.9, minPop:20, type:'Film' },
  { id:'docuseries', name:'Music Icon Docuseries',     cost:450000,  mult:2.1, minPop:25, type:'TV' },
  { id:'prestige',   name:'Awards-Season Drama',       cost:900000,  mult:2.3, minPop:40, type:'Film' },
  { id:'scifi_epic', name:'Global Franchise Film',     cost:2500000, mult:2.7, minPop:60, type:'Film' }
];

const HW_HOST_GIGS = [
  { id:'snl_host',   name:'Host & Musical Guest (SNL)',  pay:75000,  en:18, prest:6, hype:18, fans:38000, minPop:35, cd:12 },
  { id:'judge',      name:'TV Singing Show Judge (S1)',  pay:480000, en:20, prest:5, hype:14, fans:55000, minPop:42, cd:20 },
  { id:'awards_host',name:'Host Major Awards Telecast',  pay:220000, en:16, prest:8, hype:20, fans:45000, minPop:52, cd:24 }
];

const HW_UI = { tab: 'acting' };

function ensureHollyState(s) {
  if (!s) return;
  s.industry.hollywood ||= {
    actingSkill: 22,
    credits: [],      // [{ title, role, type, coStar, rating, pay, boxOffice, year }]
    studio: null,     // { name, foundedDate, totalBoxOffice, totalProfit, productions: [] }
    hostCooldowns: {},
    soundtrackWon: 0
  };
  s.industry.hollywood.credits ||= [];
  s.industry.hollywood.hostCooldowns ||= {};
}

function hwTrainActing() {
  ensureHollyState(state);
  const hw = state.industry.hollywood;
  if (hw.actingSkill >= 100) return showToast('Acting skill already maxed at 100/100!');
  if (state.artist.cash < 2500) return showToast('Need $2,500 coaching fee.');
  if (state.meta.difficulty !== 'Sandbox' && state.artist.energy < 10) return showToast('Need 10% energy.');
  state.artist.cash -= 2500;
  if (state.meta.difficulty !== 'Sandbox') state.artist.energy -= 10;
  hw.actingSkill = clamp(hw.actingSkill + 6, 1, 100);
  saveCurrentSlot(); renderAll();
  showToast(`🎭 Acting Skill leveled up to ${hw.actingSkill}/100!`);
}

function hwTakeRole(roleId) {
  ensureHollyState(state);
  const r = HW_ROLES.find(x => x.id === roleId);
  if (!r) return;
  if (state.artist.popularity < r.minPop) return showToast(`Requires Popularity ${r.minPop}/100.`);
  if (state.meta.difficulty !== 'Sandbox' && state.artist.energy < r.en) return showToast(`Need ${r.en}% energy.`);

  const hw = state.industry.hollywood;
  if (state.meta.difficulty !== 'Sandbox') state.artist.energy -= r.en;
  const coStars = CLBus.getRealArtists();
  const coStar = coStars.length ? coStars[Math.floor(Math.random() * coStars.length)].name : 'Lady Gaga';
  const pay = Math.round(r.pay * (0.75 + hw.actingSkill / 120));
  const rating = clamp(Math.round(45 + hw.actingSkill * 0.48 + rand(-8, 12)), 28, 99);
  const boxOffice = r.type === 'Film' ? Math.round(pay * rand(8, 22)) : 0;

  state.artist.cash += pay;
  state.artist.fans += r.fans;
  state.artist.hype = clamp(state.artist.hype + 12, 0, 100);
  state.artist.prestige = clamp(state.artist.prestige + (rating >= 75 ? r.prest : Math.round(r.prest * 0.4)), 0, 100);
  hw.actingSkill = clamp(hw.actingSkill + 3, 1, 100);

  hw.credits.unshift({ title: r.title, role: 'Star / Lead', type: r.type, coStar, rating, pay, boxOffice, year: state.meta.year });
  if (r.oscar && rating >= 74) {
    state.catalog.albums.unshift({
      id: uid('hwost_'), title: `${r.title} (Motion Picture)`, format: 'Soundtrack', eraName: 'Hollywood Era',
      coverUrl: '', coverColor: '#d97706', releaseDate: state.meta.date, releaseWeek: state.meta.week,
      quality: rating, trackCount: 1, ownsMasters: true, releasedUnder: 'Hollywood Studio', contractSplit: 100,
      mastersSold: false, oscarEmmyEligible: true, weekStreams: 0, totalStreams: 0, weekUnits: 0, totalUnits: 0,
      totalRev: pay, weekPhysicalSales: 0, totalPhysicalSales: 0, deluxeAdded: false, cohesionScore: 95,
      peakBB200: null, lastWeekBB200: null, prevWeekBB200: null, woc: 0
    });
  }
  addCareerLog(`Acting Role: ${r.title}`, `Co-starred w/ ${coStar} · ${rating}% RT · Paid ${fmtMoney(pay)}!`);
  if (typeof pushFeed === 'function') pushFeed('@PopBase', 'Pop Base', `🎥 HOLLYWOOD: ${state.artist.name} & ${coStar} star in "${r.title}" (${rating}% Rotten Tomatoes)!`, Math.round(r.fans * 1.1) + 2000);
  saveCurrentSlot(); renderAll();
  showToast(`🎥 "${r.title}" scored ${rating}%! +${fmtMoney(pay)}!`);
}

function hwFoundStudio() {
  ensureHollyState(state);
  if (state.industry.hollywood.studio) return;
  const name = (document.getElementById('hwStudioName')?.value || '').trim();
  if (!name) return showToast('Enter a production company name.');
  if (state.artist.cash < 500000) return showToast('Need $500,000 startup capital.');
  state.artist.cash -= 500000;
  state.industry.hollywood.studio = { name, foundedDate: state.meta.date, totalBoxOffice: 0, totalProfit: 0, productions: [] };
  addCareerLog(`Founded ${name}`, 'Launched Film & TV Production Company!');
  saveCurrentSlot(); renderAll();
  showToast(`🎬 "${name}" is officially open for production!`);
}

function hwGreenlight(slateId) {
  const hw = state.industry.hollywood;
  const st = hw.studio;
  const def = HW_STUDIO_SLATE.find(x => x.id === slateId);
  if (!st || !def) return;
  if (state.artist.popularity < def.minPop) return showToast(`Requires Popularity ${def.minPop}/100.`);
  if (state.artist.cash < def.cost) return showToast(`Need ${fmtMoney(def.cost)} production budget.`);
  const dist = document.getElementById('hwDistChoice')?.value || 'Netflix Streaming';
  state.artist.cash -= def.cost;
  const customTitle = (document.getElementById('hwProdTitle')?.value || '').trim() || `${state.artist.name} Presents: ${def.name}`;
  const rating = clamp(Math.round(58 + state.artist.prestige * 0.3 + rand(-10, 14)), 35, 98);
  const gross = Math.round(def.cost * def.mult * (0.72 + rating / 180) * (dist.includes('IMAX') ? 1.25 : 1.0));
  st.productions.unshift({
    id: uid('prod_'), title: customTitle, type: def.type, dist, rating,
    budget: def.cost, gross, earned: 0, weeksLeft: 6, year: state.meta.year
  });
  hw.credits.unshift({ title: customTitle, role: 'Exec. Producer', type: def.type, coStar: dist, rating, pay: 0, boxOffice: gross, year: state.meta.year });
  saveCurrentSlot(); renderAll();
  showToast(`🎬 Greenlit "${customTitle}" (${dist})! Earnings roll in over 6 weeks!`);
}

function hwBookHost(gigId) {
  ensureHollyState(state);
  const g = HW_HOST_GIGS.find(x => x.id === gigId);
  if (!g) return;
  const cd = state.industry.hollywood.hostCooldowns[g.id] || 0;
  if (state.meta.week < cd) return showToast(`Cooldown: ${cd - state.meta.week}w remaining.`);
  if (state.artist.popularity < g.minPop) return showToast(`Requires Popularity ${g.minPop}/100.`);
  if (state.meta.difficulty !== 'Sandbox' && state.artist.energy < g.en) return showToast(`Need ${g.en}% energy.`);
  state.artist.cash += g.pay;
  state.artist.fans += g.fans;
  state.artist.hype = clamp(state.artist.hype + g.hype, 0, 100);
  state.artist.prestige = clamp(state.artist.prestige + g.prest, 0, 100);
  if (state.meta.difficulty !== 'Sandbox') state.artist.energy -= g.en;
  state.industry.hollywood.hostCooldowns[g.id] = state.meta.week + g.cd;
  state.industry.hollywood.credits.unshift({ title: g.name, role: 'Host', type: 'TV', coStar: 'Live Broadcast', rating: 86, pay: g.pay, boxOffice: 0, year: state.meta.year });
  saveCurrentSlot(); renderAll();
  showToast(`📺 Hosted "${g.name}"! +${fmtMoney(g.pay)}!`);
}

function hwBidSoundtrack() {
  ensureHollyState(state);
  const bid = Number(document.getElementById('hwOstBid')?.value) || 0;
  if (bid < 50000) return showToast('Minimum bid is $50,000.');
  if (state.artist.cash < bid) return showToast('Insufficient cash for bid.');
  const rivals = CLBus.getRealArtists();
  const rival = rivals.length ? rivals[Math.floor(Math.random() * rivals.length)].name : 'The Weeknd';
  const winOdds = clamp(0.32 + state.artist.popularity / 180 + bid / 900000, 0.25, 0.9);
  state.artist.cash -= bid;
  if (Math.random() < winOdds) {
    const payout = Math.round(bid * rand(2.1, 3.2));
    state.artist.cash += payout;
    state.industry.hollywood.soundtrackWon += 1;
    state.artist.prestige = clamp(state.artist.prestige + 6, 0, 100);
    addCareerLog(`Won Soundtrack Bid vs ${rival}!`, `Earned ${fmtMoney(payout)} film soundtrack contract!`);
    showToast(`🏆 Beat ${rival} for the movie soundtrack! +${fmtMoney(payout)}!`);
  } else {
    showToast(`Outbid by ${rival}! Better luck on the next studio pitch.`);
  }
  saveCurrentSlot(); renderAll();
}

function hwTickWeekly(s) {
  const st = s?.industry?.hollywood?.studio;
  if (!st || !st.productions.length) return;
  st.productions.forEach(p => {
    if (p.weeksLeft > 0) {
      const slice = Math.round(p.gross / 6);
      s.artist.cash += slice;
      p.earned += slice;
      st.totalBoxOffice += slice;
      st.totalProfit += (slice - Math.round(p.budget / 6));
      p.weeksLeft -= 1;
    }
  });
}

function renderHollywoodApp() {
  ensureHollyState(state);
  const hw = state.industry.hollywood;
  const st = hw.studio;
  let body = '';

  if (HW_UI.tab === 'acting') {
    body = `<div class="hw-grid">${HW_ROLES.map(r => `<div class="hw-card">
      <div>
        <div style="display:flex;justify-content:space-between;align-items:center;"><span class="badge ${r.oscar?'badge-accent':''}">${r.type}${r.oscar?' · Oscar/Emmy':''}</span><span class="mono muted" style="font-size:0.7rem;">Pop ${r.minPop}+</span></div>
        <h3 style="margin-top:6px;">${r.title}</h3>
        <div class="mono muted" style="font-size:0.74rem;margin-top:6px;">Est. Pay: <strong style="color:var(--green);">${fmtMoney(Math.round(r.pay*(0.75+hw.actingSkill/120)))}</strong> · +${fmtCompact(r.fans)} fans · -${r.en}% En</div>
      </div>
      <button class="btn btn-sm" ${state.artist.popularity<r.minPop?'disabled':''} onclick="hwTakeRole('${r.id}')">Accept Role →</button>
    </div>`).join('')}</div>`;
  } else if (HW_UI.tab === 'studio') {
    if (!st) {
      body = `<div class="card" style="border-color:rgba(245,158,11,0.45);">
        <h2>🎬 Launch Your Film & TV Production Company</h2>
        <p class="muted" style="font-size:0.84rem;margin:6px 0 14px;">Executive-produce movies, docuseries, and prestige TV with Netflix, A24, or IMAX distribution! ($500,000 setup)</p>
        <div style="display:flex;gap:10px;max-width:460px;flex-wrap:wrap;">
          <input id="hwStudioName" placeholder="e.g., Moonlight Pictures" style="flex:1;min-width:200px;" />
          <button class="btn" ${state.artist.cash<500000?'disabled':''} onclick="hwFoundStudio()">Launch Studio ($500K)</button>
        </div>
      </div>`;
    } else {
      body = `
        <div class="grid-3">
          <div class="kpi"><div class="lbl">Studio</div><div class="val" style="font-size:1.05rem;">${esc(st.name)}</div></div>
          <div class="kpi"><div class="lbl">Total Box Office</div><div class="val mono" style="color:var(--accent);">${fmtMoney(st.totalBoxOffice)}</div></div>
          <div class="kpi"><div class="lbl">Studio Net Profit</div><div class="val mono" style="color:${st.totalProfit>=0?'var(--green)':'var(--red)'};">${fmtMoney(st.totalProfit)}</div></div>
        </div>
        <div class="card">
          <div class="grid-2" style="gap:10px;margin-bottom:12px;">
            <div><label>Project Title</label><input id="hwProdTitle" placeholder="e.g., Starlight Chronicles" /></div>
            <div><label>Distribution Partner</label><select id="hwDistChoice"><option>Netflix Streaming</option><option>A24 Limited Release</option><option>Global Theatrical IMAX</option></select></div>
          </div>
          <div class="hw-grid">${HW_STUDIO_SLATE.map(d => `<div class="hw-card"><div><strong>${d.name}</strong> <span class="badge">${d.type}</span><div class="mono muted" style="font-size:0.74rem;margin-top:4px;">Budget ${fmtMoney(d.cost)} · Pop ${d.minPop}+</div></div><button class="btn btn-sm" ${state.artist.popularity<d.minPop||state.artist.cash<d.cost?'disabled':''} onclick="hwGreenlight('${d.id}')">Greenlight →</button></div>`).join('')}</div>
        </div>
        <div class="card"><div class="card-hd"><h3>Active & Past Productions (${st.productions.length})</h3></div>
          <div class="list-stack">${st.productions.map(p => `<div class="list-row"><div><strong>${esc(p.title)}</strong> <span class="hw-rt ${p.rating<60?'rotten':''}">🍅 ${p.rating}%</span><div class="muted" style="font-size:0.72rem;">${esc(p.dist)} · ${p.weeksLeft?`${p.weeksLeft}w paying out`:'Completed'}</div></div><strong class="mono" style="color:var(--green);">${fmtMoney(p.earned)} / ${fmtMoney(p.gross)}</strong></div>`).join('') || '<p class="muted">No productions yet.</p>'}</div>
        </div>`;
    }
  } else if (HW_UI.tab === 'hosting') {
    body = `
      <div class="hw-grid">${HW_HOST_GIGS.map(g => {
        const cd = Math.max(0, (hw.hostCooldowns[g.id] || 0) - state.meta.week);
        return `<div class="hw-card"><div><strong>📺 ${g.name}</strong><div class="mono muted" style="font-size:0.74rem;margin-top:4px;">Pay ${fmtMoney(g.pay)} · +${fmtCompact(g.fans)} fans · Pop ${g.minPop}+</div></div><button class="btn btn-sm" ${cd>0||state.artist.popularity<g.minPop?'disabled':''} onclick="hwBookHost('${g.id}')">${cd>0?`Cooldown (${cd}w)`:'Book Gig →'}</button></div>`;
      }).join('')}</div>
      <div class="card">
        <div class="card-hd"><h3>🎬 Movie Soundtrack Bidding War</h3><span class="badge badge-accent">${hw.soundtrackWon} won</span></div>
        <p class="muted" style="font-size:0.8rem;margin-bottom:10px;">Bid against real-world artists to secure a blockbuster motion picture soundtrack contract!</p>
        <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
          <input id="hwOstBid" type="number" step="25000" min="50000" value="150000" style="max-width:200px;" />
          <button class="btn btn-sm" onclick="hwBidSoundtrack()">Submit Studio Bid →</button>
        </div>
      </div>`;
  } else {
    body = `<div class="card"><div class="card-hd"><h3>IMDb Filmography & Credits (${hw.credits.length})</h3></div>
      <div class="list-stack">${hw.credits.length ? hw.credits.map(c => `<div class="list-row">
        <div><strong>${esc(c.title)}</strong> <span class="badge">${esc(c.type)}</span> <span class="hw-rt ${c.rating<60?'rotten':''}">🍅 ${c.rating}%</span><div class="muted" style="font-size:0.72rem;">${esc(c.role)} · w/ ${esc(c.coStar)} · ${c.year}</div></div>
        <strong class="mono" style="color:var(--green);">${c.boxOffice?`BO ${fmtCompact(c.boxOffice)}`:fmtMoney(c.pay)}</strong>
      </div>`).join('') : '<p class="muted">No acting or film credits yet.</p>'}</div>
    </div>`;
  }

  return `${CLBus.backBar('Hollywood · Film & TV')}
    <div class="hw-hero">
      <div class="card-hd" style="margin-bottom:0;">
        <div>
          <div class="badge badge-accent" style="margin-bottom:6px;">PHASE 7 · ENTERTAINMENT</div>
          <h2>🎥 Hollywood · Acting, Film & TV</h2>
          <div class="muted" style="font-size:0.82rem;">Acting Skill: <strong class="mono" style="color:var(--accent);">${hw.actingSkill}/100</strong> · Credits: <strong>${hw.credits.length}</strong></div>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
          <button class="btn btn-ghost btn-sm" onclick="hwTrainActing()">Coach Acting ($2.5K)</button>
          <div class="pill-tabs">
            ${[['acting','Acting'],['studio','Film Studio'],['hosting','Hosting & OST'],['credits','Filmography']].map(([k,nm]) => `<button class="pill-tab ${HW_UI.tab===k?'active':''}" onclick="HW_UI.tab='${k}';renderAll();">${nm}</button>`).join('')}
          </div>
        </div>
      </div>
    </div>${body}`;
}

CLBus.onMigrate(ensureHollyState);
CLBus.onWeek(hwTickWeekly);
CLBus.registerApp({
  id: 'hollywood', name: 'Hollywood', cat: 'Career', icon: '🎥',
  bg: 'linear-gradient(135deg,#7f1d1d,#d97706)', fg: '#ffffff', afterId: 'vault_hub'
}, renderHollywoodApp);
