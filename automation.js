// Automation controls and the redesigned artist merchandise storefront.
function setAutomation(key, value) {
  state.industry.automation ||= {};
  state.industry.automation[key] = value;
  if (key === 'labelAutopilot' && state.industry.ownedLabel) state.industry.ownedLabel.roster.forEach(artist => { artist.autoReleaseEnabled = !!value; });
  saveCurrentSlot(true);
  renderAll();
}

function runChartlineWeeklyAutomation() {
  const a = state.industry.automation || {};
  const tracks = state.catalog?.tracks || [];
  if (!Array.isArray(state.industry.feed)) state.industry.feed = [];
  if (a.labelAutopilot && state.industry.ownedLabel) {
    state.industry.ownedLabel.roster.forEach(artist => { artist.autoReleaseEnabled = true; });
  }
  if (a.promoAutopilot) {
    const track = tracks.find(t => t.id === a.weeklyPromoTrackId && (t.type === 'Single' || t.isFocusSingle)) || tracks.find(t => t.type === 'Single' || t.isFocusSingle);
    const budget = Math.max(0, Number(a.weeklyPromoBudget) || 0);
    if (track && budget > 0 && state.artist.cash >= budget) {
      state.artist.cash -= budget;
      track.visBoost = clamp((track.visBoost || 0) + clamp(Math.round(budget / 2500), 4, 40), 0, 100);
      track.hype = clamp((track.hype || 0) + 3, 0, 100);
      addCareerLog('Weekly promo autopilot', `${track.title} received ${fmtMoney(budget)} in campaign spend.`);
      pushFeed('@ChartlinePromo', 'Chartline Promo', `📣 ${state.artist.name}'s team is pushing “${track.title}” this week.`, Math.round(state.artist.fans * 0.02));
    }
  }
  if (a.fanbaseAutopost) {
    const track = [...tracks].sort((x, y) => (y.weekStreams || 0) - (x.weekStreams || 0))[0];
    if (track && track.weekStreams > 0) {
      pushFeed('@FanCam', `${state.artist.name} updates`, `the way “${track.title}” is still pulling streams… the fans showed up again this week 💿`, Math.max(120, Math.round(state.artist.fans * 0.01)));
    }
  }
}

function setMerchStoreFilter(filter) {
  window.chartlineMerchFilter = filter;
  renderAll();
}

function updateMerchDropTemplate() {
  const tmpl = MERCH_DROP_TEMPLATES.find(t => t.id === document.getElementById('merchTmpl')?.value);
  if (!tmpl) return;
  const albumWrap = document.getElementById('merchAlbumWrap');
  const trackWrap = document.getElementById('merchTrackWrap');
  if (albumWrap) albumWrap.hidden = tmpl.chartTarget === 'track';
  if (trackWrap) trackWrap.hidden = tmpl.chartTarget !== 'track';
  const price = document.getElementById('merchDropPrice');
  if (price) price.value = tmpl.defaultPrice;
  const name = document.getElementById('merchDropName');
  if (name && !name.value.trim()) name.placeholder = tmpl.name;
}

function toggleMerchAutoRestock(dropId) {
  const drop = state.industry.merchStore.drops.find(d => d.id === dropId);
  if (!drop || !drop.limited) return;
  drop.autoRestock = !drop.autoRestock;
  saveCurrentSlot(); renderAll();
}

function renderMerchStore() {
  const store = state.industry.merchStore;
  const drops = store.drops || [];
  const filter = window.chartlineMerchFilter || 'all';
  const visible = drops.filter(d => filter === 'all' || (filter === 'music' ? d.chartTarget === 'album' || d.chartTarget === 'track' || (!d.chartTarget && d.chartEligible) : d.category === filter));
  const musicCount = drops.filter(d => d.chartTarget === 'album' || d.chartTarget === 'track' || (!d.chartTarget && d.chartEligible)).length;
  const activeCount = drops.filter(d => d.active).length;
  const albums = state.catalog.albums || [];
  const tracks = (state.catalog.tracks || []).filter(t => t.type === 'Single' || t.isFocusSingle);
  const money = fmtMoney(store.totalRevenue || 0);
  return `<section class="merch-shell">
    <header class="merch-hero"><div><div class="merch-kicker">CHARTLINE COMMERCE / ARTIST STORE</div><h2>Your merch, in every format.</h2><p>Build drops, move physical copies, and track the money and chart impact from one storefront.</p></div><div class="merch-hero-mark">✳</div></header>
    <div class="merch-metrics"><article><span>Lifetime revenue</span><strong>${money}</strong><small>${fmtInt(store.totalUnitsSold || 0)} units sold</small></article><article><span>Net profit</span><strong>${fmtMoney(store.totalProfit || 0)}</strong><small>After production costs</small></article><article><span>Last tracking week</span><strong>${fmtMoney(store.lastWeekRevenue || 0)}</strong><small>${fmtInt(store.lastWeekUnits || 0)} units moved</small></article><article><span>Chart contributions</span><strong>${fmtInt(store.lastWeekChartUnits || 0)} / ${fmtInt(store.lastWeekHot100Units || 0)}</strong><small>Billboard 200 / Hot 100 physical</small></article></div>
    <div class="merch-builder"><div class="merch-builder-head"><div><div class="merch-kicker">DROP DESIGNER</div><h3>Launch a new product</h3></div><span class="merch-pill">${activeCount} active drops</span></div>
      <div class="merch-form-grid"><label>Product format<select id="merchTmpl" onchange="updateMerchDropTemplate()">${MERCH_DROP_TEMPLATES.map(t => `<option value="${t.id}">${esc(t.name)} · ${t.chartTarget === 'track' ? 'Hot 100' : t.chartEligible ? 'Album charts' : t.category}</option>`).join('')}</select></label>
      <label>Drop name<input id="merchDropName" placeholder="Name your edition" maxlength="70"></label>
      <label id="merchAlbumWrap">Attached album<select id="merchDropAlbum"><option value="">Choose an album</option>${albums.map(x => `<option value="${x.id}">${esc(x.title)}</option>`).join('')}</select></label>
      <label id="merchTrackWrap" hidden>Attached single<select id="merchDropTrack"><option value="">Choose a single</option>${tracks.map(x => `<option value="${x.id}">${esc(x.title)}</option>`).join('')}</select></label>
      <label>Retail price<input id="merchDropPrice" type="number" min="5" max="400" value="16"></label><label>First run size<input id="merchDropStock" type="number" min="0" max="100000" step="1000" value="5000"><small>Set to 0 for an open pre-order</small></label>
      <button class="btn merch-launch" onclick="createMerchDrop()">Launch storefront drop <span>↗</span></button></div>
      <div class="merch-chart-note">Physical single sales count toward the Hot 100. Album editions count toward Billboard 200.</div>
    </div>
    <div class="merch-toolbar"><div><div class="merch-kicker">YOUR CATALOG</div><h3>Storefront drops <span>${drops.length}</span></h3></div><div class="merch-filters"><button class="${filter==='all'?'selected':''}" onclick="setMerchStoreFilter('all')">All</button><button class="${filter==='music'?'selected':''}" onclick="setMerchStoreFilter('music')">Chart eligible · ${musicCount}</button><button class="${filter==='Apparel'?'selected':''}" onclick="setMerchStoreFilter('Apparel')">Apparel</button><button class="${filter==='Accessory'?'selected':''}" onclick="setMerchStoreFilter('Accessory')">Accessories</button></div></div>
    <div class="merch-drop-grid">${visible.length ? visible.map(d => { const target = d.chartTarget || (d.chartEligible ? 'album' : null); const kind = target === 'track' ? 'Hot 100 physical' : target === 'album' ? 'Billboard 200' : (d.category || 'Artist merch'); return `<article class="merch-drop-card"><div class="merch-drop-art ${target==='track'?'single-art':target==='album'?'album-art':'apparel-art'}"><span>${target==='track'?'7″':target==='album'?'LP':'✦'}</span><em>${esc((d.name||'Drop').slice(0,2).toUpperCase())}</em><small>${esc(kind)}</small></div><div class="merch-drop-info"><div class="merch-drop-title"><div><h4>${esc(d.name)}</h4><span>${esc(d.category || 'Merch')}</span></div><b class="${d.active?'live':'paused'}">${d.active?'LIVE':d.limited && d.remainingStock<=0?'SOLD OUT':'PAUSED'}</b></div><div class="merch-drop-stats"><div><span>Sold</span><strong>${fmtInt(d.unitsSold || 0)}</strong></div><div><span>Revenue</span><strong>${fmtMoney(d.revenue || 0)}</strong></div><div><span>Net</span><strong>${fmtMoney(d.profit || 0)}</strong></div></div>${d.limited?`<div class="merch-stock"><div><span>Stock</span><b>${fmtInt(d.remainingStock)}/${fmtInt(d.stock)}</b></div><i><b style="width:${Math.max(0,Math.min(100,((d.remainingStock||0)/Math.max(1,d.stock||0))*100))}%"></b></i></div>`:'<div class="merch-open-order">Open pre-order · produced to demand</div>'}<div class="merch-drop-controls"><label>Price <input type="number" value="${d.price}" min="${d.unitCost+1}" max="400" onchange="setMerchDropPrice('${d.id}',this.value)"></label>${d.limited?`<button class="btn btn-ghost btn-sm" onclick="toggleMerchAutoRestock('${d.id}')">${d.autoRestock?'Auto-restock on':'Auto-restock off'}</button>${d.remainingStock<1500?`<button class="btn btn-ghost btn-sm" onclick="restockMerchDrop('${d.id}',5000)">Restock +5K</button>`:''}`:''}<button class="btn btn-ghost btn-sm" onclick="toggleMerchDrop('${d.id}')">${d.active?'Pause':'Resume'}</button></div></div></article>`; }).join('') : `<div class="merch-empty"><span>✳</span><h3>Your storefront is ready.</h3><p>Choose a format above to launch your first drop.</p></div>`}</div>
    <div class="merch-automation-callout"><div><div class="merch-kicker">STORE OPERATIONS</div><strong>Weekly restock budget</strong><p>Automatic restocking is set up in Automation. Limited drops marked Auto-restock will refill when they sell out, within the weekly budget.</p></div><button class="btn btn-ghost" onclick="setTab('automation')">Open automation →</button></div>
  </section>`;
}

function renderAutomationHub() {
  const a = state.industry.automation || {};
  const roster = state.industry.ownedLabel?.roster || [];
  const singles = state.catalog.tracks.filter(t => t.type === 'Single' || t.isFocusSingle);
  const presaves = state.catalog.preSaves || [];
  return `<section class="automation-page"><header class="automation-hero"><div><div class="merch-kicker">CHARTLINE / AUTOMATION</div><h2>Let the team handle the routine.</h2><p>Choose what runs in the background. Your weekly recaps keep a record of the activity.</p></div><span>✳</span></header><div class="automation-grid">
    <article class="automation-card"><div class="automation-card-icon">↻</div><div class="automation-card-copy"><div class="merch-kicker">SAVE SYSTEM</div><h3>Automatic saves</h3><p>Keep this career saved locally as you play and sync it through your connected cloud save.</p><button class="btn btn-sm" onclick="saveCurrentSlot(true);showToast('Career saved.');">Save this career now</button></div><label class="automation-switch"><input type="checkbox" ${a.autoSave!==false?'checked':''} onchange="setAutomation('autoSave',this.checked)"><span></span></label></article>
    <article class="automation-card"><div class="automation-card-icon">▤</div><div class="automation-card-copy"><div class="merch-kicker">RELEASE DESK</div><h3>Release planner</h3><p>Your scheduled pre-save campaigns are already on the calendar and launch on their release date.</p><strong class="automation-status">${presaves.length} scheduled ${presaves.length===1?'release':'releases'}</strong><button class="btn btn-ghost btn-sm" onclick="openReleaseModal(null)">Plan a release</button></div><label class="automation-switch"><input type="checkbox" ${a.releasePlanner!==false?'checked':''} onchange="setAutomation('releasePlanner',this.checked)"><span></span></label></article>
    <article class="automation-card"><div class="automation-card-icon">◎</div><div class="automation-card-copy"><div class="merch-kicker">OWNED LABEL</div><h3>Label autopilot</h3><p>Keep roster release schedules running automatically for artists on your label.</p><strong class="automation-status">${roster.length} roster ${roster.length===1?'artist':'artists'}</strong></div><label class="automation-switch"><input type="checkbox" ${a.labelAutopilot?'checked':''} onchange="setAutomation('labelAutopilot',this.checked)"></label></article>
    <article class="automation-card"><div class="automation-card-icon">▣</div><div class="automation-card-copy"><div class="merch-kicker">MERCH OPERATIONS</div><h3>Auto-restock</h3><p>Refill limited drops marked Auto-restock when they sell out. Restock costs come from your cash and weekly cap.</p><label class="automation-number">Weekly cap ($)<input type="number" min="0" step="5000" value="${a.merchRestockBudget||25000}" onchange="setAutomation('merchRestockBudget',Math.max(0,Number(this.value)||0))"></label><strong class="automation-status">${fmtMoney(a.merchRestockBudget||25000)} weekly limit</strong></div><label class="automation-switch"><input type="checkbox" ${a.autoRestockMerch?'checked':''} onchange="setAutomation('autoRestockMerch',this.checked)"><span></span></label></article>
    <article class="automation-card"><div class="automation-card-icon">↗</div><div class="automation-card-copy"><div class="merch-kicker">WEEKLY CAMPAIGN</div><h3>Promo autopilot</h3><p>Spend the selected weekly budget on one single. A campaign only runs when your cash covers it.</p><select class="automation-select" onchange="setAutomation('weeklyPromoTrackId',this.value)"><option value="">Choose a single</option>${singles.map(t=>`<option value="${t.id}" ${a.weeklyPromoTrackId===t.id?'selected':''}>${esc(t.title)}</option>`).join('')}</select><label class="automation-number">Weekly budget ($)<input type="number" min="0" step="2500" value="${a.weeklyPromoBudget||25000}" onchange="setAutomation('weeklyPromoBudget',Math.max(0,Number(this.value)||0))"></label></div><label class="automation-switch"><input type="checkbox" ${a.promoAutopilot?'checked':''} onchange="setAutomation('promoAutopilot',this.checked)"><span></span></label></article>
    <article class="automation-card"><div class="automation-card-icon">♡</div><div class="automation-card-copy"><div class="merch-kicker">FAN COMMUNITY</div><h3>Weekly fan update</h3><p>Post one short in-world update about your most streamed track after each tracking week.</p><strong class="automation-status">Uses in-game social feed</strong></div><label class="automation-switch"><input type="checkbox" ${a.fanbaseAutopost?'checked':''} onchange="setAutomation('fanbaseAutopost',this.checked)"><span></span></label></article>
  </div></section>`;
}
