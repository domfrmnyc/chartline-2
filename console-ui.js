// Chartline Studio Console presentation layer.
(function () {
  const icons = {
    home:'<path d="M3 10.5 12 3l9 7.5v9a1.5 1.5 0 0 1-1.5 1.5h-5v-7h-5v7h-5A1.5 1.5 0 0 1 3 19.5z"/>',
    studio:'<rect x="9" y="2" width="6" height="13" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v4m-4 0h8"/>',
    radio:'<rect x="3" y="8" width="18" height="13" rx="3"/><path d="m6 8 11-6M7 12h10M7 16h.01"/><circle cx="16.5" cy="16" r="2"/>',
    charts:'<path d="M4 20h17M7 17v-5m5 5V5m5 12V9"/>',
    income:'<path d="M3 7h18M5 3h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z"/><path d="M8 12h8m-8 4h5"/>',
    label:'<path d="M4 4h16v16H4zM8 8h8m-8 4h5"/>',
    automation:'<path d="M12 8v4l3 2"/><circle cx="12" cy="12" r="9"/><path d="M12 3v2m9 7h-2"/>' ,
    apps:'<rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/>',
    profile:'<circle cx="12" cy="8" r="4"/><path d="M4 21v-2a8 8 0 0 1 16 0v2"/>',
    cash:'<rect x="3" y="6" width="18" height="13" rx="2"/><circle cx="12" cy="12.5" r="2.5"/><path d="M6 10h.01m12 5h.01"/>',
    energy:'<path d="m13 2-9 12h7l-1 8 10-13h-8z"/>',
    listeners:'<path d="M3 13v-2a9 9 0 0 1 18 0v2"/><rect x="3" y="12" width="4" height="8" rx="2"/><rect x="17" y="12" width="4" height="8" rx="2"/>',
    popularity:'<path d="m3 17 6-6 4 4 8-10m-6 0h6v6"/>',
    play:'<path d="m8 5 12 7-12 7z"/>',
    save:'<path d="M4 3h13l4 4v14H3V3zM7 3v6h9V3M7 21v-8h10v8"/>'
  };
  const names = {home:'Home',studio:'Studio',radio:'Radio',automation:'Automation',charts:'Charts',income:'Income',label:'Label',apps:'Apps',profile:'Profile'};
  const titles = {
    studio:['Recording studio','Write, record and prepare your next release.'],
    radio:['Radio desk','Manage airplay and radio campaigns.'],
    charts:['Charts','Explore rankings and your release performance.'],
    income:['Income','Review weekly, monthly and yearly earnings by source.'],
    label:['Label desk','Build a roster, guide releases and grow your music company.'],
    automation:['Automation','Set up hands-off career tools and weekly routines.'],
    apps:['App library','Your music industry tools, platforms and services.'],
    profile:['Artist profile','Manage your career settings and legacy.']
  };
  function icon(name) {
    return '<svg class="console-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (icons[name] || '') + '</svg>';
  }
  document.querySelectorAll('.nav-item[data-tab]').forEach(el => {
    const tab = el.dataset.tab;
    el.innerHTML = icon(tab) + '<span>' + names[tab] + '</span>';
  });
  const saveButton = document.querySelector('.console-save-button');
  if (saveButton) saveButton.innerHTML = icon('save') + '<span>Saves / Menu</span>';
  function recordArt() {
    const rings = Array.from({length:42},(_,i) => '<circle cx="190" cy="142" r="' + (32+i*2.12).toFixed(2) + '" fill="none" stroke="' + (i%4 === 0 ? '#777e73' : '#535a51') + '" stroke-opacity="' + (i%4 === 0 ? '.42' : '.30') + '" stroke-width=".65"/>').join('');
    const wave = Array.from({length:100},(_,i) => {
      const y = 2 + Math.abs(Math.sin(i*.19)*Math.cos(i*.075)*14) + Math.abs(Math.sin(i*.51)*4);
      return '<path d="M' + (i*4+3) + ' ' + (257-y).toFixed(1) + 'v' + (2*y).toFixed(1) + '"/>';
    }).join('');
    return '<svg class="console-record-art" viewBox="0 0 400 290" aria-hidden="true">' +
      '<defs><radialGradient id="cl-disc"><stop stop-color="#303731"/><stop offset=".7" stop-color="#1a201c"/><stop offset="1" stop-color="#111613"/></radialGradient>' +
      '<linearGradient id="cl-shine" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#b9c3af" stop-opacity=".02"/><stop offset=".48" stop-color="#c5d0b7" stop-opacity=".19"/><stop offset=".55" stop-color="#c5d0b7" stop-opacity=".03"/><stop offset="1" stop-color="#000" stop-opacity=".2"/></linearGradient></defs>' +
      '<g class="console-art-grid" fill="none" stroke="currentColor" stroke-width=".7">' +
      Array.from({length:12},(_,i) => '<path d="M' + (i*35) + ' 0v290"/>').join('') +
      Array.from({length:9},(_,i) => '<path d="M0 ' + (i*35) + 'h400"/>').join('') + '</g>' +
      '<circle cx="190" cy="145" r="124" fill="#080b09" opacity=".7"/>' +
      '<circle cx="190" cy="142" r="122" fill="url(#cl-disc)" stroke="#60695c" stroke-width="1.5"/>' + rings +
      '<path d="M190 142 87 77a122 122 0 0 1 57-49zM190 142l104 63a122 122 0 0 1-57 49z" fill="url(#cl-shine)"/>' +
      '<circle cx="190" cy="142" r="29" fill="var(--accent)" stroke="#101410" stroke-width="2"/>' +
      '<circle cx="190" cy="142" r="22" fill="none" stroke="#101410" stroke-opacity=".45"/>' +
      '<path d="M179 142h4l3-8 5 16 4-12 3 4h5" fill="none" stroke="#101410" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<g stroke="var(--accent)" stroke-width="1" opacity=".65">' + wave + '</g>' +
      '<path d="M335 25h22m-11-11v22M38 211h14m-7-7v14" stroke="var(--accent)" stroke-width="1" opacity=".65"/></svg>';
  }
  const oldHome = renderHome;
  renderHome = function () {
    const original = oldHome();
    const split = original.indexOf('<div class="home-split">');
    const a = state.artist, lead = state.catalog.tracks[0], tour = state.industry.activeTour;
    const metrics = [
      ['cash','Cash balance',fmtMoney(a.cash),'Last day ' + fmtMoney(state.meta.lastDayRev || 0),null],
      ['energy','Energy',a.energy + '%','Session capacity',a.energy],
      ['listeners','Monthly listeners',fmtCompact(a.monthlyListeners),fmtCompact(a.fans) + ' ' + a.fandom,null],
      ['popularity','Popularity',a.popularity + ' / 100','Hype ' + a.hype + ' · Prestige ' + a.prestige,a.popularity]
    ];
    return '<section class="console-hero">' +
      '<div class="console-hero-copy"><div class="console-kicker"><span class="console-live-dot"></span> CAREER OVERVIEW</div>' +
      '<h1>' + esc(a.name) + '</h1><p class="console-hero-era">' + esc(state.meta.eraName) + ' <span>·</span> ' + esc(a.genre) + '</p>' +
      '<div class="console-now"><span class="console-micro">CURRENT RELEASE</span><strong>' + (lead ? esc(lead.title) : 'No releases yet') + '</strong>' +
      (lead ? '<span class="console-now-detail">' + fmtCompact(lead.totalStreams) + ' total streams</span>' : '<span class="console-now-detail">Start your first studio session</span>') + '</div>' +
      '<div class="console-hero-actions"><button class="btn" onclick="setTab(\'studio\')">' + icon('studio') + ' Open studio</button>' +
      '<button class="btn btn-ghost" onclick="openReleaseModal(null)">Launch release</button></div></div>' +
      '<div class="console-art-panel"><div class="console-art-label"><span>CHARTLINE AUDIO</span><span>33⅓ RPM</span></div>' + recordArt() +
      '<div class="console-art-foot"><span>SESSION DECK</span><span>● READY</span></div></div></section>' +
      '<div class="console-metrics">' + metrics.map(([ic,label,value,sub,progress]) =>
        '<div class="console-metric"><div class="console-metric-top"><span>' + esc(label) + '</span>' + icon(ic) + '</div>' +
        '<strong>' + esc(value) + '</strong><div class="console-metric-sub">' + esc(sub) + '</div>' +
        (progress == null ? '' : '<div class="console-meter"><i style="width:' + Math.max(0,Math.min(100,progress)) + '%"></i></div>') + '</div>').join('') + '</div>' +
      (tour ? '<div class="console-tour"><span class="console-kicker">TOUR ACTIVITY</span><strong>' + esc(tour.name) + '</strong><span class="muted">' +
        (tour.stage === 'presale' ? 'Presale · ' + tour.presaleDaysLeft + ' days left' : tour.showsCompleted + '/' + tour.totalShows + ' shows') +
        '</span><button class="btn btn-ghost btn-sm" onclick="openAppDirect(\'touring\')">Touring</button></div>' : '') +
      renderPreSaveCampaigns() + (split >= 0 ? original.slice(split) : original);
  };
  const oldStudio = renderStudio;
  renderStudio = function () {
    const original = oldStudio(), split = original.indexOf('<div class="home-split">');
    if (split < 0) return original;
    const q = calcLiveQualityRange(), energy = state.artist.energy;
    return '<section class="console-session-strip"><div class="console-session-title"><div class="console-kicker">SESSION MONITOR</div>' +
      '<strong>Live session</strong></div><div class="console-session-readings">' +
      '<div><span>Quality range</span><strong>' + q.minQ + '–' + q.maxQ + '</strong></div>' +
      '<div><span>Artist energy</span><strong>' + energy + '%</strong><div class="console-meter"><i style="width:' + Math.max(0,Math.min(100,energy)) + '%"></i></div></div>' +
      '<div><span>Session cost</span><strong id="studioCostVal">' + fmtMoney(q.cost) + '</strong></div></div>' +
      '<div class="console-session-actions"><button class="btn" onclick="openReleaseModal(null)">Launch project</button>' +
      '<button class="btn btn-ghost" onclick="openAddSongsToAlbumModal(\'\')">Add singles to album</button></div></section>' +
      original.slice(split);
  };
  const originalRender = renderAll;
  renderAll = function () {
    const result = originalRender();
    if (!state) return result;
    const main = document.getElementById('mainContent');
    if (main) { main.dataset.view = activeTab; main.dataset.app = activeAppId || ''; }
    const crumb = document.getElementById('consoleCrumb');
    const app = activeTab === 'apps' && activeAppId ? APPS_LIST.find(x => x.id === activeAppId) : null;
    if (crumb) crumb.textContent = app ? app.name : activeTab === 'home' ? 'Overview' : names[activeTab] || 'Workspace';
    const heading = document.getElementById('consolePageHeading');
    if (heading) {
      heading.hidden = activeTab === 'home';
      if (!heading.hidden) {
        const info = app ? [app.name,app.cat + ' workspace'] : titles[activeTab] || ['Workspace',''];
        heading.innerHTML = '<div><div class="console-kicker">CHARTLINE / ' + esc(app ? 'APP WORKSPACE' : 'WORKSPACE') + '</div><h1>' + esc(info[0]) + '</h1><p>' + esc(info[1]) + '</p></div>' + (activeTab === 'studio' ? '<button class="btn btn-ghost" onclick="openAppDirect(&quot;artist_workshop&quot;)">Artist Workshop</button>' : '');
      }
    }
    document.querySelectorAll('.nav-item[data-tab]').forEach(el => {
      if (el.dataset.tab === activeTab) el.setAttribute('aria-current','page');
      else el.removeAttribute('aria-current');
    });
    return result;
  };
})();

