// ============================================================
// UI NAVIGATION & SHELL RENDERER
// ============================================================
function setTab(tab) {
  activeTab = tab;
  if (tab !== 'apps') activeAppId = null;
  document.querySelectorAll('.nav-item').forEach(b => b.classList.toggle('active', b.dataset.tab === tab));
  renderAll();
}

function openAppDirect(appId) {
  activeTab = 'apps';
  activeAppId = appId;
  document.querySelectorAll('.nav-item').forEach(b => b.classList.toggle('active', b.dataset.tab === 'apps'));
  renderAll();
}

function renderAll() {
  if (!state) return;
  const a = state.artist;
  const avHtml = fbImg(a.photoUrl, a.name[0]);
  document.getElementById('sideAvatar').innerHTML = avHtml;
  document.getElementById('topAvatar').innerHTML = avHtml;
  document.getElementById('sideName').textContent = a.name;
  document.getElementById('sideSub').textContent = `${a.genre} · Slot ${currentSlot + 1}`;
  document.getElementById('topName').textContent = a.name;
  document.getElementById('topCash').textContent = fmtMoney(a.cash);
  document.getElementById('topDate').textContent = `${fmtDateStr(state.meta.date)} · Week ${state.meta.week}`;
  document.getElementById('topLabelTag').textContent = state.industry.labelContract ? state.industry.labelContract.name : 'Independent';
  document.getElementById('recapBtn').style.display = state.industry.lastWeeklyRecap ? 'inline-flex' : 'none';

  const qMap = { week: '+1 Week (Fri)', month: '+1 Month', year: '+1 Year' };
  document.getElementById('quickAdvanceBtn').textContent = qMap[state.meta.quickStep] || '+1 Week (Fri)';

  const mc = document.getElementById('mainContent');
  if (activeTab === 'home') mc.innerHTML = renderHome();
  else if (activeTab === 'studio') mc.innerHTML = renderStudio();
  else if (activeTab === 'radio') mc.innerHTML = renderRadio();
  else if (activeTab === 'charts') mc.innerHTML = renderCharts();
  else if (activeTab === 'apps') mc.innerHTML = activeAppId ? renderSingleApp(activeAppId) : renderAppsGrid();
  else if (activeTab === 'profile') mc.innerHTML = renderProfile();
}

function renderPreSaveCampaigns() {
  const campaigns = state.catalog.preSaves || [];
  if (!campaigns.length) return '';
  return `
    <div class="card" style="margin:16px 0; border-color:rgba(230,184,92,0.5); background:linear-gradient(120deg, var(--surface), rgba(230,184,92,0.06));">
      <div class="card-hd">
        <h3 style="color:var(--accent);">⏱ Countdown & Pre-Saves (${campaigns.length})</h3>
        <span class="muted">Pitch in Spotify for Artists & post on socials to grow pre-saves</span>
      </div>
      <div class="grid-2">
        ${campaigns.map(campaign => {
          campaign.promos ||= {};
          const target = Math.max(1000, Math.round(state.artist.fans * 0.5));
          const progress = Math.min(100, Math.round((campaign.count / target) * 100));
          const daysLeft = Math.max(0, Math.ceil((new Date(campaign.releaseDate) - new Date(state.meta.date)) / 86400000));
          return `
            <div class="card" style="padding:14px; border-color:var(--border); background:var(--surface);">
              <div style="display:flex; justify-content:space-between; gap:10px; align-items:flex-start;">
                <strong>${esc(campaign.format)}: ${esc(campaign.title)}</strong>
                <span class="mono" style="color:var(--accent);">In ${daysLeft}d</span>
              </div>
              <div style="display:flex; justify-content:space-between; gap:10px; margin-top:10px;">
                <span class="muted mono" style="font-size:0.78rem;">${fmtDateStr(campaign.releaseDate)}</span>
                <strong class="mono" style="color:var(--accent);">${fmtCompact(campaign.count)} Pre-Saves</strong>
              </div>
              <div class="bar-bg" style="margin:10px 0 12px;"><div class="bar-fill" style="width:${progress}%; background:var(--accent);"></div></div>
              <div style="display:flex; justify-content:space-between; align-items:center; gap:10px; flex-wrap:wrap; margin-bottom:10px;">
                <span class="muted" style="font-size:0.76rem;">+${Math.round(getPreSaveLaunchBoost(campaign) * 100)}% launch boost${campaign.editorialPitched ? ' · 📈 Editorial Pitched' : ''}</span>
                <span class="badge">${progress}% of ${fmtCompact(target)}</span>
              </div>
              <div class="grid-2" style="gap:6px;">
                ${PRE_SAVE_PROMOS.map(promo => {
                  const used = !!campaign.promos[promo.id];
                  const noCash = state.artist.cash < promo.cost;
                  const noEnergy = promo.energy > 0 && state.meta.difficulty !== 'Sandbox' && state.artist.energy < promo.energy;
                  return `<button class="btn btn-ghost btn-sm" ${used || noCash || noEnergy ? 'disabled' : ''} onclick="usePreSavePromo('${campaign.id}','${promo.id}')">${used ? `${promo.name} · Done` : promo.name}</button>`;
                }).join('')}
              </div>
            </div>
          `;
        }).join('')}
      </div>
    </div>
  `;
}

// ============================================================
// HOME, STUDIO, RADIO
// ============================================================
function renderHome() {
  const a = state.artist;
  const lead = state.catalog.tracks[0];
  const rival = state.industry.hot100.find(e => !e.isPlayer) || { title: 'Mirage Avenue', artist: 'Kairo', pts: 4200 };
  const yourChart = state.industry.hot100.find(e => e.isPlayer);
  const tour = state.industry.activeTour;
  const forbes = getPlayerForbesBreakdown();

  return `
    <div class="card" style="background:linear-gradient(120deg, var(--surface) 45%, var(--accent-soft)); border-color:var(--border-strong);">
      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:14px;">
        <div style="display:flex; align-items:center; gap:14px;">
          <div class="cover-art" style="background:${lead ? lead.coverColor : 'var(--accent)'}; color:#09090d;">
            ${fbImg(lead && lead.coverUrl, (lead ? lead.title : state.meta.eraName)[0])}
          </div>
          <div>
            <div class="badge badge-accent">CURRENT ERA · ${esc(state.meta.eraName)}</div>
            <h2 style="margin-top:4px;">${lead ? esc(lead.title) : 'Ready for Debut'}${lead && lead.featuredArtist ? ` <span class="muted" style="font-size:0.85rem;">(feat. ${esc(lead.featuredArtist)})</span>` : ''}</h2>
            <div class="muted mono" style="font-size:0.8rem;">${lead ? `${fmtCompact(lead.totalStreams)} total streams` : 'Record your first track in the Studio'} · Net Worth ${fmtCompact(forbes.total)}</div>
          </div>
        </div>
        <div style="display:flex; gap:8px; flex-wrap:wrap;">
          <button class="btn btn-ghost btn-sm" onclick="setTab('studio')">🎙️ Studio</button>
          <button class="btn btn-ghost btn-sm" onclick="openAppDirect('spotify_artists')">📈 Artist Stats</button>
          <button class="btn btn-sm" onclick="openAppDirect('touring')">🎟️ Touring</button>
        </div>
      </div>
      ${tour ? `
        <div class="list-row" style="margin-top:14px; border-color:rgba(59,130,246,0.35); background:rgba(59,130,246,0.08);">
          <div>
            <span class="badge badge-blue">${tour.stage === 'presale' ? 'TICKETMASTER PRE-SALE' : 'ON TOUR'} · ${esc(tour.region)}</span>
            <strong style="margin-left:8px;">${esc(tour.name)}</strong>
            <span class="muted mono" style="font-size:0.78rem; margin-left:8px;">${tour.stage === 'presale' ? `${fmtInt(tour.ticketsSoldPresale)} pre-sale tix · ${tour.presaleDaysLeft}d left` : `${tour.showsCompleted}/${tour.totalShows} shows · Net ${fmtMoney(tour.netRevenue || 0)}`}</span>
          </div>
          <button class="btn btn-ghost btn-sm" onclick="openAppDirect('touring')">Boxscore →</button>
        </div>
      ` : ''}
    </div>

    ${renderPreSaveCampaigns()}

    <div class="grid-4">
      <div class="kpi"><div class="lbl">Cash Balance</div><div class="val mono" style="color:var(--green);">${fmtMoney(a.cash)}</div><div class="sub mono">${state.meta.lastDayRev >= 0 ? '+' : ''}${fmtMoney(state.meta.lastDayRev)} last day</div></div>
      <div class="kpi"><div class="lbl">Energy</div><div class="val mono">${a.energy}%</div><div class="bar-bg"><div class="bar-fill" style="width:${Math.max(0, a.energy)}%; background:var(--green);"></div></div></div>
      <div class="kpi"><div class="lbl">Monthly Listeners</div><div class="val mono">${fmtCompact(a.monthlyListeners)}</div><div class="sub">${fmtCompact(a.fans)} ${esc(a.fandom)}</div></div>
      <div class="kpi"><div class="lbl">Global Popularity</div><div class="val mono">${a.popularity} <span class="muted" style="font-size:0.85rem;">/ 100</span></div><div class="sub">Hype ${a.hype} · Prestige ${a.prestige}</div></div>
    </div>

    <div class="home-split">
      <div style="display:flex; flex-direction:column; gap:16px;">
        <div class="card">
          <div class="card-hd"><h3>Chart Battle for #1 · Billboard Hot 100</h3><span class="badge badge-accent">${yourChart ? `Current #${yourChart.position}` : 'Uncharted'}</span></div>
          <div class="grid-2" style="gap:10px; margin-bottom:12px;">
            <div class="list-row"><div><div class="muted" style="font-size:0.7rem;">YOUR TOP SONG</div><strong>${yourChart ? esc(yourChart.title) : (lead ? esc(lead.title) : 'None')}</strong></div><div class="mono" style="font-weight:700;">${yourChart ? fmtInt(yourChart.pts) : 0} pts</div></div>
            <div class="list-row"><div><div class="muted" style="font-size:0.7rem;">TOP RIVAL</div><strong>${esc(rival.title)} (${esc(rival.artist)})</strong></div><div class="mono" style="font-weight:700; color:var(--accent);">${fmtInt(rival.pts)} pts</div></div>
          </div>
          <div style="display:flex; gap:8px; flex-wrap:wrap;">
            <button class="btn btn-ghost btn-sm" onclick="triggerChartPromo('discount')">$0.69 Discount ($2.5K)</button>
            <button class="btn btn-ghost btn-sm" onclick="triggerChartPromo('remix')">Sped Up / Slowed ($5K)</button>
            <button class="btn btn-ghost btn-sm" onclick="triggerChartPromo('signed')">Signed Copies ($15K)</button>
          </div>
        </div>

        <div class="card">
          <div class="card-hd"><h3>Release Spotlight</h3><span class="badge">${lead && lead.peakHot100 ? `Peak #${lead.peakHot100}` : 'Catalog'}</span></div>
          ${!lead ? `<p class="muted">No active release yet. Record & drop a track in Studio!</p>` : `
            <div style="display:flex; gap:14px; align-items:center; margin-bottom:14px;">
              <div class="cover-art" style="width:68px; height:68px; background:${lead.coverColor}; color:#09090d;">${fbImg(lead.coverUrl, lead.title[0])}</div>
              <div>
                <div class="muted" style="font-size:0.75rem;">${esc(lead.type)} · Quality ${lead.quality}/100</div>
                <h3>${esc(lead.title)}</h3>
                <div class="muted mono" style="font-size:0.78rem;">Today ${fmtCompact(lead.todayStreams)} · Total ${fmtCompact(lead.totalStreams)}</div>
              </div>
            </div>
            <div class="grid-4">
              <div class="list-row" style="flex-direction:column; align-items:flex-start;"><span class="muted" style="font-size:0.7rem;">SPOTIFY</span><strong class="mono">${fmtCompact(lead.platforms.spotify)}</strong></div>
              <div class="list-row" style="flex-direction:column; align-items:flex-start;"><span class="muted" style="font-size:0.7rem;">APPLE MUSIC</span><strong class="mono">${fmtCompact(lead.platforms.apple)}</strong></div>
              <div class="list-row" style="flex-direction:column; align-items:flex-start;"><span class="muted" style="font-size:0.7rem;">YOUTUBE</span><strong class="mono">${fmtCompact(lead.platforms.youtube)}</strong></div>
              <div class="list-row" style="flex-direction:column; align-items:flex-start;"><span class="muted" style="font-size:0.7rem;">ASIA</span><strong class="mono">${fmtCompact(lead.platforms.asia)}</strong></div>
            </div>
          `}
        </div>

        <div class="card">
          <div class="card-hd"><h3>Industry Calendar (${state.meta.year})</h3><span class="muted" style="font-size:0.78rem;">FYC Award Submissions</span></div>
          <div class="grid-2" style="gap:10px;">
            ${[['grammy','Grammy Awards'],['vma','MTV VMAs'],['ama','American Music Awards'],['bbma','Billboard Music Awards']].map(([id, nm]) => {
              const done = !!state.industry.submittedAwards[id + '_' + state.meta.year];
              return `<div class="list-row">
                <div><strong>${nm}</strong><div class="muted" style="font-size:0.74rem;">${done ? 'Cycle Resolved' : 'Eligible'}</div></div>
                <button class="btn btn-sm ${done ? 'btn-ghost' : ''}" ${done ? 'disabled' : ''} onclick="submitForAward('${id}')">${done ? 'Done' : 'Submit'}</button>
              </div>`;
            }).join('')}
          </div>
        </div>
      </div>

      <div style="display:flex; flex-direction:column; gap:16px;">
        <div class="card">
          <div class="card-hd"><h3>Regional Popularity</h3></div>
          <div class="list-stack">
            ${Object.entries(a.regions).map(([reg, val]) => `
              <div><div style="display:flex; justify-content:space-between; font-size:0.8rem;"><span>${reg}</span><strong class="mono">${val}%</strong></div><div class="bar-bg"><div class="bar-fill" style="width:${val}%;"></div></div></div>
            `).join('')}
          </div>
        </div>

        <div class="card">
          <div class="card-hd"><h3>Career Log</h3></div>
          <div class="list-stack" style="max-height:310px; overflow-y:auto;">
            ${state.industry.careerLog.slice(0, 8).map(l => `
              <div class="list-row" style="flex-direction:column; align-items:flex-start; gap:4px;">
                <div style="display:flex; width:100%; justify-content:space-between; font-size:0.8rem;"><strong>${esc(l.title)}</strong><span class="muted mono" style="font-size:0.7rem;">${fmtDateStr(l.date).slice(5)}</span></div>
                <div class="muted" style="font-size:0.78rem;">${esc(l.desc)}</div>
              </div>
            `).join('')}
          </div>
        </div>
      </div>
    </div>
  `;
}

function renderStudio() {
  const calc = calcLiveQualityRange();
  return `
    <div class="card">
      <div class="card-hd">
        <div><h2>Recording & Mixing Studio</h2><div class="muted" style="font-size:0.82rem;">Craft singles, book featured artists, stack your vault, and launch your next era.</div></div>
        <button class="btn" onclick="openReleaseModal(null)">🚀 Launch Project (${state.catalog.unreleased.length})</button>
      </div>
      <div class="grid-3">
        <div class="list-row" style="flex-direction:column; align-items:flex-start;"><span class="muted" style="font-size:0.7rem;">LIVE QUALITY METER</span><strong class="mono" style="font-size:1.2rem; color:var(--green);">${calc.minQ}–${calc.maxQ} / 100</strong></div>
        <div class="list-row" style="flex-direction:column; align-items:flex-start;"><span class="muted" style="font-size:0.7rem;">ARTIST ENERGY</span><strong class="mono" style="font-size:1.2rem;">${state.artist.energy}%</strong></div>
        <div class="list-row" style="flex-direction:column; align-items:flex-start;"><span class="muted" style="font-size:0.7rem;">SESSION COST${studioState.mode === 'batch' ? ` (${calc.batchCount} TRACKS)` : ''}</span><strong id="studioCostVal" class="mono" style="font-size:1.2rem; color:var(--accent);">${fmtMoney(calc.cost)}</strong></div>
      </div>
    </div>

    <div class="home-split">
      <div class="card">
        <div class="card-hd">
          <h3>Write & Record Song</h3>
          <div class="pill-tabs">
            <button class="pill-tab ${studioState.mode === 'single' ? 'active' : ''}" onclick="studioState.mode='single'; renderAll();">Single Track</button>
            <button class="pill-tab ${studioState.mode === 'batch' ? 'active' : ''}" onclick="studioState.mode='batch'; renderAll();">Batch (Per Line)</button>
          </div>
        </div>
        ${studioState.mode === 'single' ? `
          <div style="margin-bottom:12px;">
            <label>Import From Spotify Link (Optional)</label>
            <div style="display:flex; gap:8px; align-items:center;">
              <input id="spStudioLink" placeholder="https://open.spotify.com/track/..." />
              <button type="button" class="btn btn-ghost btn-sm" onclick="importSpotifyToStudio()">Import</button>
              <span id="spStudioPreview">${studioState.pendingCoverUrl ? `<img src="${esc(studioState.pendingCoverUrl)}" style="width:42px;height:42px;border-radius:6px;object-fit:cover;">` : ''}</span>
            </div>
          </div>
          <div style="margin-bottom:12px;"><label>Track Title</label><input id="trkTitleInput" value="${esc(studioState.title)}" oninput="studioState.title=this.value" placeholder="e.g., Midnight Neon" /></div>
        ` : `<div style="margin-bottom:12px;"><label>Tracklist (One per line)</label><textarea id="batchInput" rows="4" oninput="studioState.batchText=this.value; const el=document.getElementById('studioCostVal'); if(el) el.textContent=fmtMoney(calcLiveQualityRange().cost);" placeholder="Midnight Neon - 3:18&#10;Velvet Sky - 2:54">${esc(studioState.batchText)}</textarea></div>`}
        <div class="grid-3" style="margin-bottom:14px;">
          <div><label>Genre</label><select onchange="studioState.genre=this.value">${['Pop','Hip-Hop/Rap','R&B','Indie/Alt','Latin','K-Pop','Country'].map(g => `<option ${studioState.genre===g?'selected':''}>${g}</option>`).join('')}</select></div>
          <div><label>Theme</label><select onchange="studioState.theme=this.value">${['Standard','Love / Romance','Club Anthem','Heartbreak','Diss Track'].map(t => `<option ${studioState.theme===t?'selected':''}>${t}</option>`).join('')}</select></div>
          <div><label>Duration</label><div style="display:flex; gap:6px;"><input type="number" min="1" max="9" value="${studioState.mins}" onchange="studioState.mins=Number(this.value)" /><input type="number" min="0" max="59" value="${studioState.secs}" onchange="studioState.secs=Number(this.value)" /></div></div>
        </div>
        ${studioState.mode === 'single' ? `
          <div style="margin-bottom:14px;">
            <label>Featured Artist / Collaboration (Optional)</label>
            <select onchange="studioState.featureId=this.value; renderAll();">
              ${FEATURE_ARTISTS.map(f => `<option value="${f.id}" ${studioState.featureId===f.id?'selected':''}>${esc(f.name)}${f.fee ? ` · ${fmtMoney(f.fee)} (${f.split}% split · +${f.boost} hype · ${f.region})` : ''}</option>`).join('')}
            </select>
          </div>
        ` : ''}
        <label>Production Investment</label>
        <div class="opt-grid" style="margin-bottom:14px;">
          ${PROD_TIERS.map(p => `<button class="opt-card ${studioState.prodId === p.id ? 'selected' : ''}" onclick="studioState.prodId='${p.id}'; renderAll();"><div style="display:flex; justify-content:space-between;"><strong>${p.name}</strong><span class="mono" style="color:var(--accent);">${fmtMoney(p.cost)}</span></div><div class="muted" style="font-size:0.74rem; margin-top:4px;">-${p.energy}% Energy · +${p.bonus} Qual</div></button>`).join('')}
        </div>
        <label>Super Producer (Optional)</label>
        <div class="opt-grid" style="margin-bottom:14px;">
          ${SUPER_PRODUCERS.map(s => `<button class="opt-card ${studioState.superProdId === s.id ? 'selected' : ''}" onclick="studioState.superProdId='${s.id}'; renderAll();"><div style="display:flex; justify-content:space-between;"><strong>${s.name}</strong><span class="mono" style="color:var(--accent);">${fmtMoney(s.fee)}</span></div><div class="muted" style="font-size:0.74rem; margin-top:4px;">Floor ${s.floor}+ · +${s.bonus} Qual</div></button>`).join('')}
        </div>
        <label>Songwriters & Lyric Room</label>
        <div class="opt-grid" style="margin-bottom:16px;">
          ${SONGWRITERS.map(w => `<button class="opt-card ${studioState.writerId === w.id ? 'selected' : ''}" onclick="studioState.writerId='${w.id}'; renderAll();"><div style="display:flex; justify-content:space-between;"><strong>${w.name}</strong><span class="mono" style="color:var(--accent);">${fmtMoney(w.fee)}</span></div><div class="muted" style="font-size:0.74rem; margin-top:4px;">+${w.bonus} Qual</div></button>`).join('')}
        </div>
        <button class="btn" style="width:100%;" onclick="recordStudio()">Record Track(s)</button>
      </div>

      <div style="display:flex; flex-direction:column; gap:16px;">
        <div class="card">
          <div class="card-hd"><h3>Train Skills</h3><button class="btn btn-ghost btn-sm" onclick="restArtist()">😴 Rest (+35%)</button></div>
          <div class="list-stack">
            ${['vocals','songwriting','charisma'].map(sk => `<div class="list-row"><div><strong style="text-transform:capitalize;">${sk}</strong><div class="muted mono">${state.artist.skills[sk]}/100</div></div><button class="btn btn-ghost btn-sm" onclick="trainSkill('${sk}')">Train ($1.2K)</button></div>`).join('')}
          </div>
        </div>
        <div class="card">
          <div class="card-hd"><h3>Unreleased Vault</h3><span class="badge">${state.catalog.unreleased.length} tracks</span></div>
          <div class="list-stack" style="max-height:360px; overflow-y:auto;">
            ${state.catalog.unreleased.length === 0 ? `<p class="muted">No unreleased tracks yet.</p>` : state.catalog.unreleased.map(u => `<div class="list-row"><div><strong>${esc(u.title)}</strong>${u.featuredArtist ? ` <span class="badge badge-blue">feat. ${esc(u.featuredArtist)}</span>` : ''}<div class="muted" style="font-size:0.76rem;">${esc(u.producer)} · Q: <span class="mono" style="color:var(--green);">${u.quality}</span></div></div><button class="btn btn-sm" onclick="openReleaseModal('${u.id}')">Release</button></div>`).join('')}
          </div>
        </div>
      </div>
    </div>
  `;
}

function renderRadio() {
  const singles = state.catalog.tracks.filter(t => t.type === 'Single');
  const albums = state.catalog.albums;
  const campaigns = state.industry.radioCampaigns || [];
  const activeFor = (type, id) => campaigns.find(c => c.remainingWeeks > 0 &&
    (type === 'album' ? c.parentAlbumId === id : c.targetType === 'track' && c.targetId === id)
  );

  const campaignCard = (type, id, title, subtitle, albumTracks = [], trkObj = null) => {
    const active = activeFor(type, id);
    const activeSubtitle = active
      ? `${type === 'album' ? ` · Lead single: ${esc(active.title)}` : ''} · ${esc(active.formatName)} · ${esc(active.phase)}`
      : '';
    const leadTrack = type === 'album' ? albumTracks[0] : (trkObj || state.catalog.tracks.find(t => t.id === id));
    const recommendedFormat = getRecommendedRadioFormat(leadTrack?.genre || state.artist.genre);
    const formatSelectId = `radioFormat_${type}_${id}`;
    return `
      <div class="list-row">
        <div>
          <strong>${esc(title)}</strong>${leadTrack ? ` <span class="badge">Callout ${leadTrack.calloutScore}/100 · Burnout ${leadTrack.radioBurnout || 0}%</span>` : ''}
          <div class="muted" style="font-size:0.76rem;">${esc(subtitle)}${active ? `${activeSubtitle} · ${active.tierName} · ${active.remainingWeeks}w left` : ''}</div>
        </div>
        ${active ? `
          <span class="badge badge-green">${fmtCompact(active.audience)} aud · ${fmtCompact(active.spins)} spins/wk</span>
        ` : `
          <div>
            <select id="${formatSelectId}" style="margin-bottom:8px;">
              ${RADIO_FORMATS.map(f => `<option value="${f.id}" ${f.id === recommendedFormat ? 'selected' : ''}>${esc(f.name)} · ${Math.round(getRadioFormatFit(leadTrack?.genre || state.artist.genre, f.id) * 100)}% fit</option>`).join('')}
            </select>
            ${type === 'album' ? `<select id="radioLead_${id}" style="margin-bottom:8px;" onchange="updateLeadRadioFormat('${id}')" ${albumTracks.length ? '' : 'disabled'}>
              ${albumTracks.map(t => `<option value="${t.id}">${esc(t.title)}</option>`).join('')}
            </select>` : ''}
            <div class="pill-tabs">
            ${RADIO_TIERS.map(tier => `
              <button class="btn btn-sm ${tier.id === 'top40' ? '' : 'btn-ghost'}"
                onclick="${type === 'album'
                  ? `startRadioCampaign(document.getElementById('radioLead_${id}').value,'${tier.id}','${id}',document.getElementById('${formatSelectId}').value)`
                  : `startRadioCampaign('${id}','${tier.id}',null,document.getElementById('${formatSelectId}').value)`}"
                ${state.artist.cash < tier.cost || (type === 'album' && !albumTracks.length) ? 'disabled' : ''}>
                ${esc(tier.name)} · ${fmtMoney(tier.cost)}
              </button>
            `).join('')}
            </div>
          </div>
        `}
      </div>
    `;
  };

  return `
    <div class="card" style="background:linear-gradient(120deg, var(--surface) 40%, rgba(236,72,153,0.12));">
      <div class="card-hd" style="margin-bottom:0;">
        <div>
          <div class="badge badge-accent" style="margin-bottom:6px;">RADIO PROMOTION</div>
          <h2>Radio Servicing & Callout Research</h2>
          <div class="muted" style="font-size:0.84rem;">Deep album cuts no longer get free Day-1 radio—service official singles to radio formats. High Callout scores sustain Power Rotation!</div>
        </div>
        <div class="kpi" style="min-width:180px;"><div class="lbl">Active Reach</div><div class="val mono">${fmtCompact(campaigns.reduce((sum, c) => sum + c.audience, 0))}</div><div class="sub">weekly radio audience · Label ×${getRadioLabelMultiplier().toFixed(2)}</div></div>
      </div>
    </div>

    <div class="grid-2">
      <div class="card">
        <div class="card-hd"><h3>Singles</h3><span class="badge">${singles.length} released</span></div>
        <div class="list-stack" style="max-height:420px; overflow-y:auto;">
          ${singles.length ? singles.map(t => campaignCard('track', t.id, t.title, `Single · Q:${t.quality} · ${fmtCompact(t.totalStreams)} streams`, [], t)).join('') : '<p class="muted">Release a single from the Studio first.</p>'}
        </div>
      </div>
      <div class="card">
        <div class="card-hd"><h3>Albums (Lead Single Push)</h3><span class="badge">${albums.length} released</span></div>
        <div class="list-stack" style="max-height:420px; overflow-y:auto;">
          ${albums.length ? albums.map(a => {
            const albumTracks = state.catalog.tracks.filter(t => t.albumId === a.id);
            return campaignCard('album', a.id, a.title, `Album · ${a.trackCount} tracks · ${fmtCompact(a.totalUnits)} units`, albumTracks);
          }).join('') : '<p class="muted">Release an album from the Studio first.</p>'}
        </div>
      </div>
    </div>
  `;
}

// ============================================================
// REALISTIC BILLBOARD.COM CHARTS UI
// ============================================================
function renderCharts() {
  const playerCharting = state.industry.hot100.filter(e => e.isPlayer);
  const tickerText = playerCharting.length ? playerCharting.map(e => `#${e.position} ${esc(e.title)} (PK #${e.peak})`).join(' · ') : 'No active Hot 100 entries yet — release a track and advance to Friday!';

  let bodyHtml = '';
  if (chartSubTab === 'official' || chartSubTab === 'predictions') {
    const isPred = chartSubTab === 'predictions';
    const list = isPred
      ? getPredictedChartList(chartBoard)
      : (chartBoard === 'bb200' ? state.industry.bb200 : chartBoard === 'global200' ? state.industry.global200 : chartBoard === 'artist100' ? state.industry.artist100 : state.industry.hot100);

    const boardMeta = {
      hot100: { name: 'Billboard Hot 100™', sub: state.meta.year >= 2026 ? '2026 Rules: Paid/Ad Stream Tiers · Radio · Sales (US)' : 'Streaming · Radio · Sales' },
      bb200: { name: 'Billboard 200™', sub: 'Album Equivalent Units · Physical Vinyl/CD/Merch + Streams + TEA' },
      global200: { name: 'Billboard Global 200™', sub: 'Worldwide Streaming & Video Activity Across All Regions' },
      artist100: { name: 'Billboard Artist 100™', sub: 'Combined Multi-Metric Artist Consumption' }
    }[chartBoard];

    const topOne = list[0];
    const renderMoveBadge = (r) => {
      if (!r.lastWeek) return `<span class="bb-move new">NEW</span>`;
      const diff = r.lastWeek - r.position;
      if (diff > 0) return `<span class="bb-move up">▲ ${diff}</span>`;
      if (diff < 0) return `<span class="bb-move down">▼ ${Math.abs(diff)}</span>`;
      return `<span class="bb-move same">—</span>`;
    };

    bodyHtml = `
      <div class="bb-shell">
        <div class="bb-top-nav">
          <div style="display:flex; align-items:center; gap:14px;">
            <span class="bb-wordmark">billboard</span>
            <span style="font-size:0.72rem; font-weight:800; color:#64748b; text-transform:uppercase; letter-spacing:0.08em;">${isPred ? 'MID-WEEK PREDICTIONS' : 'OFFICIAL CHARTS'}</span>
          </div>
          <div class="bb-board-tabs">
            ${[['hot100','Hot 100'],['bb200','Billboard 200'],['global200','Global 200'],['artist100','Artist 100']].map(([id, nm]) =>
              `<button class="bb-board-tab ${chartBoard === id ? 'active' : ''}" onclick="chartBoard='${id}'; expandedChartKey=null; renderAll();">${nm}</button>`
            ).join('')}
          </div>
        </div>

        <div class="bb-masthead">
          <div>
            <div class="bb-chart-kicker">${isPred ? 'LIVE PROJECTED PACE' : `WEEK OF ${fmtDateStr(state.meta.date).toUpperCase()}`}</div>
            <div class="bb-chart-title">${boardMeta.name}</div>
            <div style="font-size:0.8rem; color:#cbd5e1; margin-top:4px;">${boardMeta.sub}</div>
          </div>
          <div class="mono" style="font-size:0.8rem; color:#93c5fd;">${list.length} RANKED ENTRIES</div>
        </div>

        ${topOne && chartBoard !== 'artist100' ? `
          <div class="bb-hero-1" onclick="expandedChartKey = expandedChartKey==='0' ? null : '0'; renderAll();">
            <div class="bb-hero-rank">1</div>
            <div class="bb-art" style="width:86px; height:86px; border-radius:6px; background:${topOne.coverColor || '#0f172a'}; font-size:1.8rem;">
              ${fbImg(topOne.coverUrl, (topOne.title || '1')[0])}
            </div>
            <div>
              <div style="font-size:0.7rem; font-weight:800; color:#1a48c4; letter-spacing:0.08em; margin-bottom:3px;">#1 THIS WEEK ${topOne.isPlayer ? '· YOUR RELEASE' : topOne.isRoster ? '· YOUR LABEL ROSTER' : ''}</div>
              <div class="bb-title" style="font-size:1.35rem;">${esc(topOne.title)}</div>
              <div class="bb-artist" style="font-size:0.95rem;">${esc(topOne.artist)}</div>
              <div style="display:flex; gap:14px; margin-top:8px; font-size:0.76rem; color:#334155;" class="mono">
                <span>LW: <strong>${topOne.lastWeek || 'NEW'}</strong></span>
                <span>PEAK: <strong>#${topOne.peak}</strong></span>
                <span>WKS: <strong>${topOne.woc}</strong></span>
              </div>
            </div>
            <div style="text-align:right;">
              ${renderMoveBadge(topOne)}
              <div class="mono" style="font-weight:800; font-size:1.1rem; color:#0f172a; margin-top:6px;">${fmtInt(chartBoard === 'bb200' ? topOne.units : topOne.pts)}</div>
              <div style="font-size:0.68rem; color:#64748b; text-transform:uppercase;">${chartBoard === 'bb200' ? 'Chart Units' : 'Points'}</div>
            </div>
          </div>
        ` : ''}

        <div class="bb-list-hdr" style="${chartBoard === 'artist100' ? 'grid-template-columns:64px 1fr 120px;' : ''}">
          <div style="text-align:center;">THIS WK</div>
          ${chartBoard === 'artist100' ? `<div>ARTIST</div><div style="text-align:right;">POINTS</div>` : `
            <div></div><div>TITLE / ARTIST</div><div style="text-align:center;">TREND</div>
            <div style="text-align:center;">LW</div><div style="text-align:center;">PEAK</div><div style="text-align:center;">WKS</div><div style="text-align:right;">${chartBoard === 'bb200' ? 'UNITS' : 'PTS'}</div>
          `}
        </div>

        <div style="max-height:68vh; overflow-y:auto;">
          ${list.map((r, i) => {
            if (chartBoard === 'artist100') {
              return `<div class="bb-row ${r.isPlayer ? 'you' : ''}" style="grid-template-columns:64px 1fr 120px;">
                <div class="bb-rank">${r.position}</div>
                <div class="bb-title">${esc(r.artist)} ${r.isPlayer ? '<span class="bb-you-tag">YOU</span>' : ''}</div>
                <div class="bb-stat-cell" style="text-align:right;">${fmtInt(r.pts)} pts</div>
              </div>`;
            }
            const isExpanded = expandedChartKey === String(i);
            return `
              <div class="bb-row ${r.isPlayer ? 'you' : ''}" onclick="expandedChartKey = expandedChartKey==='${i}' ? null : '${i}'; renderAll();">
                <div class="bb-rank">${r.position}</div>
                <div class="bb-art" style="background:${r.coverColor || '#1e293b'};">${fbImg(r.coverUrl, (r.title || 'M')[0])}</div>
                <div style="min-width:0;">
                  <div class="bb-title">${esc(r.title)} ${r.isPlayer ? '<span class="bb-you-tag">YOU</span>' : r.isRoster ? '<span class="bb-you-tag" style="background:#059669;">ROSTER</span>' : ''}</div>
                  <div class="bb-artist">${esc(r.artist)}</div>
                </div>
                <div class="bb-hide-sm" style="text-align:center;">${renderMoveBadge(r)}</div>
                <div class="bb-stat-cell bb-hide-sm">${r.lastWeek || '—'}</div>
                <div class="bb-stat-cell bb-hide-sm">#${r.peak}</div>
                <div class="bb-stat-cell bb-hide-sm">${r.woc}</div>
                <div class="bb-stat-cell" style="text-align:right;">${fmtInt(chartBoard === 'bb200' ? r.units : r.pts)}</div>
              </div>
              ${isExpanded ? `
                <div style="padding:12px 24px; background:#f1f5f9; border-bottom:1px solid #cbd5e1; font-size:0.8rem; color:#1e293b; display:flex; flex-wrap:wrap; gap:18px;" class="mono">
                  ${chartBoard === 'bb200'
                    ? `<span>Total Units: <strong>${fmtInt(r.units)}</strong></span>${r.isPlayer ? `<span>Physical/Merch Sales: <strong>${fmtInt(r.physicalSales || 0)}</strong></span>` : ''}`
                    : `<span>Streams: <strong>${fmtCompact(r.streams || 0)}</strong></span><span>Pure Sales: <strong>${fmtInt(r.sales || 0)}</strong></span><span>Radio Aud: <strong>${fmtCompact(r.radio || 0)}</strong></span><span>YouTube MV: <strong>${fmtCompact(r.mv || 0)}</strong></span>`
                  }
                </div>
              ` : ''}
            `;
          }).join('')}
        </div>
      </div>
    `;
  } else if (chartSubTab === 'presaves') {
    bodyHtml = `<div class="card"><div class="card-hd"><h3>Top Global Pre-Saves</h3></div><div class="list-stack">${state.catalog.preSaves.length === 0 ? `<p class="muted">No scheduled Pre-Saves.</p>` : state.catalog.preSaves.map((ps, i) => `<div class="list-row"><div><span class="mono">#${i + 1}</span> <strong>${esc(ps.title)}</strong> <span class="badge">${ps.format}</span><div class="muted" style="font-size:0.75rem;">Drops ${fmtDateStr(ps.releaseDate)}</div></div><strong class="mono" style="color:var(--green);">${fmtCompact(ps.count)} pre-saves</strong></div>`).join('')}</div></div>`;
  } else if (chartSubTab === 'yearend') {
    const yeAll = [
      ...state.industry.npcTracks.map(n => ({ title: n.title, artist: n.artist, ytd: n.ytdStreams || n.streams || 0, isPlayer: false })),
      ...state.catalog.tracks.map(t => ({ title: t.title, artist: state.artist.name, ytd: t.ytdStreams || t.totalStreams || 0, isPlayer: true }))
    ].filter(x => x.ytd > 0).sort((a, b) => b.ytd - a.ytd).slice(0, 100);
    bodyHtml = `<div class="card"><div class="card-hd"><h3>Year-End Hot 100 · ${state.meta.year}</h3><span class="muted mono" style="font-size:0.78rem;">${yeAll.length} songs</span></div><div class="list-stack" style="max-height:70vh; overflow-y:auto;">${yeAll.map((r, i) => `<div class="list-row ${r.isPlayer ? 'you-row' : ''}"><div><strong class="mono" style="margin-right:10px;">#${i + 1}</strong> <strong>${esc(r.title)}</strong> ${r.isPlayer ? '<span class="badge badge-accent">YOU</span>' : ''} <span class="muted">· ${esc(r.artist)}</span></div><span class="mono">${fmtCompact(r.ytd)} streams</span></div>`).join('')}</div></div>`;
  } else {
    const items = catalogFilter === 'albums' ? state.catalog.albums : catalogFilter === 'singles' ? state.catalog.tracks.filter(t => t.type === 'Single') : [...state.catalog.albums, ...state.catalog.tracks];
    bodyHtml = `<div class="card"><div class="card-hd"><h3>Official Catalog (${items.length})</h3><div class="pill-tabs">${['all','singles','albums'].map(f => `<button class="pill-tab ${catalogFilter===f?'active':''}" onclick="catalogFilter='${f}'; renderAll();">${f.toUpperCase()}</button>`).join('')}</div></div><div class="list-stack">${items.length === 0 ? `<p class="muted">No releases yet.</p>` : items.map(it => { const units = Math.floor((it.totalStreams || 0) / 150) + (it.totalSales || 0); const cert = units >= 10000000 ? '💎 Diamond' : units >= 1000000 ? '💿 Platinum' : units >= 500000 ? '🥇 Gold' : ''; return `<div class="list-row"><div><strong>${esc(it.title)}</strong> <span class="badge">${it.type || 'Album'}</span> ${cert ? `<span class="badge badge-accent">${cert}</span>` : ''}<div class="muted" style="font-size:0.75rem;">Peak: ${it.peakHot100 ? '#' + it.peakHot100 : it.peakBB200 ? '#' + it.peakBB200 : '—'} · Q: ${it.quality}</div></div><div style="display:flex; align-items:center; gap:10px;">${it.trackCount && !it.deluxeAdded ? `<button class="btn btn-ghost btn-sm" onclick="openDeluxeModal('${it.id}')">+ Deluxe</button>` : ''}<div class="mono" style="text-align:right;"><div><strong>${fmtCompact(it.totalStreams || 0)}</strong> streams</div><div style="color:var(--green); font-size:0.78rem;">${fmtMoney(it.totalRev || 0)}</div></div></div></div>`; }).join('')}</div></div>`;
  }

  return `<div class="ticker mono"><span class="badge badge-accent">LIVE</span><span>${tickerText}</span></div><div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px;"><h2>Charts & Predictions</h2><div class="pill-tabs">${[['official','Official Billboard'],['predictions','Live Predictions'],['presaves','Top Pre-Saves'],['yearend','Year-End'],['catalog','My Catalog']].map(([id, nm]) => `<button class="pill-tab ${chartSubTab===id?'active':''}" onclick="chartSubTab='${id}'; renderAll();">${nm}</button>`).join('')}</div></div>${bodyHtml}`;
}

// ============================================================
// APPS ECOSYSTEM
// ============================================================
function renderAppsGrid() {
  const shown = appsFilter === 'all' ? APPS_LIST : APPS_LIST.filter(a => a.cat.toLowerCase() === appsFilter);
  const c = state.industry.labelContract;
  return `
    <div class="card" style="background:linear-gradient(120deg, var(--surface) 40%, rgba(59,130,246,0.12));">
      <div class="card-hd" style="margin-bottom:0;">
        <div>
          <div class="badge badge-blue" style="margin-bottom:6px;">EXECUTIVE SUITE</div>
          <h2>Music Industry Ecosystem & Apps</h2>
          <div class="muted" style="font-size:0.84rem;">Deal: <strong>${c ? esc(c.name) : 'Independent'}</strong> · Brands: <strong>${state.industry.brands.length}</strong> · Net Worth: <strong class="mono" style="color:var(--green);">${fmtCompact(getPlayerForbesBreakdown().total)}</strong></div>
        </div>
        <div class="pill-tabs">${['all','analytics','streaming','social','charts','career'].map(f => `<button class="pill-tab ${appsFilter===f?'active':''}" onclick="appsFilter='${f}'; renderAll();">${f.toUpperCase()}</button>`).join('')}</div>
      </div>
    </div>
    <div class="apps-grid">
      ${shown.map(app => `<button class="app-tile" onclick="activeAppId='${app.id}'; renderAll();"><div class="app-icon" style="background:${app.bg}; color:${app.fg};">${app.icon}</div><strong style="font-size:0.86rem;">${app.name}</strong><span class="muted" style="font-size:0.7rem;">${app.cat}</span></button>`).join('')}
    </div>
  `;
}

function renderSingleApp(id) {
  const app = APPS_LIST.find(a => a.id === id);
  const a = state.artist;
  const topTracks = [...state.catalog.tracks].sort((x, y) => y.totalStreams - x.totalStreams);
  const nowPlaying = state.catalog.tracks.find(t => t.id === playingTrackId) || topTracks[0] || null;
  const tour = state.industry.activeTour;
  let inner = '';

  if (id === 'spotify_artists') {
    const totalSp = state.catalog.tracks.reduce((s, t) => s + (t.platforms.spotify || 0), 0);
    const totalSaves = state.catalog.tracks.reduce((s, t) => s + (t.saves || 0), 0);
    const liveListening = Math.max(12, Math.round(a.monthlyListeners / 2200 + state.artist.hype * 3));
    const saveRate = totalSp > 0 ? ((totalSaves / totalSp) * 100).toFixed(1) : '0.0';
    inner = `
      <div class="s4a-shell">
        <div class="s4a-head">
          <div>
            <div style="font-size:0.74rem; font-weight:800; color:#1ed760; letter-spacing:0.08em;">SPOTIFY FOR ARTISTS</div>
            <h2 style="color:#fff; margin-top:4px;">${esc(a.name)} · Audience & Catalog</h2>
          </div>
          <div style="background:rgba(30,215,96,0.12); border:1px solid rgba(30,215,96,0.35); padding:8px 14px; border-radius:99px;" class="mono">
            <span class="s4a-live-dot"></span><strong>${fmtInt(liveListening)}</strong> listening now
          </div>
        </div>
        <div style="padding:20px; display:flex; flex-direction:column; gap:18px;">
          <div class="grid-4">
            <div class="kpi"><div class="lbl">Monthly Listeners</div><div class="val mono">${fmtCompact(a.monthlyListeners)}</div></div>
            <div class="kpi"><div class="lbl">Spotify Streams</div><div class="val mono" style="color:#1ed760;">${fmtCompact(totalSp)}</div></div>
            <div class="kpi"><div class="lbl">Total Saves</div><div class="val mono">${fmtCompact(totalSaves)}</div><div class="sub">${saveRate}% save rate</div></div>
            <div class="kpi"><div class="lbl">Followers</div><div class="val mono">${fmtCompact(a.fans)}</div></div>
          </div>

          <div class="grid-2">
            <div class="card">
              <div class="card-hd"><h3>Editorial Playlist Pitching</h3><span class="badge badge-green">Upcoming Releases</span></div>
              ${state.catalog.preSaves.length === 0 ? `<p class="muted">Schedule a Pre-Save in Studio to pitch your track to Today's Top Hits & New Music Friday!</p>` : `
                <div class="list-stack">${state.catalog.preSaves.map(ps => `
                  <div class="list-row">
                    <div><strong>${esc(ps.title)}</strong><div class="muted" style="font-size:0.75rem;">Drops ${fmtDateStr(ps.releaseDate)}</div></div>
                    <button class="btn btn-sm" style="background:#1ed760; color:#000;" ${ps.editorialPitched ? 'disabled' : ''} onclick="pitchSpotifyEditorial('${ps.id}')">${ps.editorialPitched ? 'Pitched ✓' : 'Pitch to Editors'}</button>
                  </div>
                `).join('')}</div>
              `}
            </div>
            <div class="card">
              <div class="card-hd"><h3>Source of Streams</h3></div>
              <div class="list-stack">
                <div><div style="display:flex; justify-content:space-between; font-size:0.8rem;"><span>Active Listener Profile & Library</span><strong class="mono">46%</strong></div><div class="bar-bg"><div class="bar-fill" style="width:46%; background:#1ed760;"></div></div></div>
                <div><div style="display:flex; justify-content:space-between; font-size:0.8rem;"><span>Algorithmic (Radio, Autoplay, Discover)</span><strong class="mono">34%</strong></div><div class="bar-bg"><div class="bar-fill" style="width:34%; background:#3b82f6;"></div></div></div>
                <div><div style="display:flex; justify-content:space-between; font-size:0.8rem;"><span>Editorial & Listener Playlists</span><strong class="mono">20%</strong></div><div class="bar-bg"><div class="bar-fill" style="width:20%; background:#a855f7;"></div></div></div>
              </div>
            </div>
          </div>

          <div class="card">
            <div class="card-hd"><h3>Song Performance</h3><button class="btn btn-ghost btn-sm" onclick="openAppDirect('wrapped')">🎁 View Wrapped</button></div>
            <div class="list-stack">${topTracks.slice(0, 8).map((t, i) => `
              <div class="list-row">
                <div><strong class="mono">#${i + 1}</strong> <strong>${esc(t.title)}</strong><div class="muted" style="font-size:0.74rem;">${fmtCompact(t.saves)} saves · ${fmtCompact(t.playlistReach || 0)} playlist reach</div></div>
                <strong class="mono" style="color:#1ed760;">${fmtInt(t.platforms.spotify)} streams</strong>
              </div>
            `).join('') || '<p class="muted">No Spotify streams yet.</p>'}</div>
          </div>
        </div>
      </div>
    `;
  } else if (id === 'apple_artists') {
    const totalAp = state.catalog.tracks.reduce((s, t) => s + (t.platforms.apple || 0), 0);
    const totalShazams = state.catalog.tracks.reduce((s, t) => s + (t.shazams || 0), 0);
    const totalSpins = (state.industry.radioCampaigns || []).reduce((s, c) => s + (c.spins || 0), 0);
    inner = `
      <div class="card" style="background:linear-gradient(135deg, #2a1017, #151518); border-color:rgba(250,36,60,0.4); margin-bottom:16px;">
        <div class="card-hd" style="margin-bottom:0;">
          <div><div style="color:#ff4f64; font-size:0.74rem; font-weight:800; letter-spacing:0.08em;">APPLE MUSIC FOR ARTISTS</div><h2>${esc(a.name)} · Insights & Shazam</h2></div>
          <span class="badge" style="background:#0088ff; color:#fff;">Shazam Sync Active</span>
        </div>
      </div>
      <div class="grid-4" style="margin-bottom:16px;">
        <div class="kpi"><div class="lbl">Apple Music Plays</div><div class="val mono" style="color:#ff4f64;">${fmtCompact(totalAp)}</div><div class="sub">High-payout tier ($0.0072/play)</div></div>
        <div class="kpi"><div class="lbl">Shazams</div><div class="val mono" style="color:#38bdf8;">${fmtCompact(totalShazams)}</div><div class="sub">Discovery tags</div></div>
        <div class="kpi"><div class="lbl">Weekly Radio Spins</div><div class="val mono">${fmtCompact(totalSpins)}</div></div>
        <div class="kpi"><div class="lbl">Top Market</div><div class="val" style="font-size:1.1rem;">${esc(Object.entries(a.regions).sort((x, y) => y[1] - x[1])[0][0])}</div></div>
      </div>
      <div class="card">
        <div class="card-hd"><h3>Top Tracks on Apple Music & Shazam</h3></div>
        <div class="list-stack">${topTracks.slice(0, 8).map(t => `
          <div class="list-row">
            <div><strong>${esc(t.title)}</strong><div class="muted" style="font-size:0.74rem;">${fmtCompact(t.shazams)} Shazams · ${t.featuredArtist ? `feat. ${esc(t.featuredArtist)}` : esc(t.genre)}</div></div>
            <strong class="mono" style="color:#ff4f64;">${fmtCompact(t.platforms.apple)} plays</strong>
          </div>
        `).join('') || '<p class="muted">No Apple Music plays yet.</p>'}</div>
      </div>
    `;
  } else if (id === 'youtube_studio') {
    const totalViews = state.industry.videos.reduce((s, v) => s + v.totalViews, 0) + state.catalog.tracks.reduce((s, t) => s + (t.platforms.youtube || 0), 0);
    const totalYtRev = Math.round(totalViews * PLATFORM_RATES.youtube);
    inner = `
      <div class="card" style="background:#181818; border-color:rgba(255,0,0,0.35); margin-bottom:16px;">
        <div class="card-hd" style="margin-bottom:0;">
          <div><div style="color:#ff4444; font-size:0.74rem; font-weight:800;">YOUTUBE STUDIO</div><h2>${esc(a.name)}VEVO Channel Analytics</h2></div>
          <button class="btn btn-sm" onclick="openAppDirect('youtube')">Open Channel →</button>
        </div>
      </div>
      <div class="grid-4" style="margin-bottom:16px;">
        <div class="kpi"><div class="lbl">Subscribers</div><div class="val mono">${fmtCompact(a.fans * 1.4)}</div></div>
        <div class="kpi"><div class="lbl">Total Channel Views</div><div class="val mono" style="color:#ff4444;">${fmtCompact(totalViews)}</div></div>
        <div class="kpi"><div class="lbl">Est. AdSense Rev</div><div class="val mono" style="color:var(--green);">${fmtMoney(totalYtRev)}</div></div>
        <div class="kpi"><div class="lbl">Official MVs</div><div class="val mono">${state.industry.videos.length}</div></div>
      </div>
      <div class="card">
        <div class="card-hd"><h3>Music Video Performance</h3></div>
        <div class="list-stack">${state.industry.videos.map(v => `
          <div class="list-row"><div><strong>${esc(v.title)}</strong><div class="muted" style="font-size:0.74rem;">${esc(v.tier)} · +${fmtCompact(v.dailyViews)}/day</div></div><strong class="mono">${fmtCompact(v.totalViews)} views</strong></div>
        `).join('') || '<p class="muted">No official Music Videos shot yet.</p>'}</div>
      </div>
    `;
  } else if (id === 'wrapped') {
    const ytdStreams = state.catalog.tracks.reduce((s, t) => s + (t.ytdStreams || 0), 0);
    const ytdTop = [...state.catalog.tracks].sort((x, y) => (y.ytdStreams || 0) - (x.ytdStreams || 0))[0];
    const archive = state.meta.wrappedArchive || [];
    inner = `
      <div class="wrapped-card" style="margin-bottom:16px;">
        <div class="badge" style="background:#1ed760; color:#000; margin-bottom:8px;">LIVE ${state.meta.year} ARTIST WRAPPED PREVIEW</div>
        <h2 style="font-size:1.8rem;">${esc(a.name)} · ${state.meta.year} Year in Music</h2>
        <div class="grid-4" style="margin-top:16px;">
          <div class="kpi"><div class="lbl">${state.meta.year} Streams</div><div class="val mono" style="color:#1ed760;">${fmtCompact(ytdStreams)}</div></div>
          <div class="kpi"><div class="lbl">Minutes Streamed</div><div class="val mono">${fmtCompact(ytdStreams * 3.15)}</div></div>
          <div class="kpi"><div class="lbl">Top 1% Superfans</div><div class="val mono">${fmtCompact(Math.max(100, Math.round(a.fans * 0.01)))}</div></div>
          <div class="kpi"><div class="lbl">#1 Song of ${state.meta.year}</div><div class="val" style="font-size:1rem;">${ytdTop ? esc(ytdTop.title) : '—'}</div></div>
        </div>
      </div>
      <div class="card">
        <div class="card-hd"><h3>Past Yearly Wrapped Archive (${archive.length})</h3><span class="muted">Auto-generated every New Year</span></div>
        <div class="list-stack">${archive.length === 0 ? `<p class="muted">Advance past December into a new year to unlock your first completed Yearly Wrapped card!</p>` : archive.map(w => `
          <div class="list-row" style="flex-direction:column; align-items:flex-start; gap:8px;">
            <div style="display:flex; width:100%; justify-content:space-between;">
              <strong>🎁 ${w.year} Official Wrapped</strong>
              <strong class="mono" style="color:#1ed760;">${fmtCompact(w.totalStreams)} streams</strong>
            </div>
            <div class="muted" style="font-size:0.8rem;">
              Top Song: <strong>${w.topSong ? esc(w.topSong.title) : '—'}</strong> · Top Album: <strong>${w.topAlbum ? esc(w.topAlbum.title) : '—'}</strong> · Peak Hot 100: <strong>${w.peakHot100 ? '#' + w.peakHot100 : '—'}</strong> · Regions: ${w.topRegions.join(', ')}
            </div>
          </div>
        `).join('')}</div>
      </div>
    `;
  } else if (id === 'forbes') {
    const f = getPlayerForbesBreakdown();
    const list = [
      ...FORBES_CELEBRITIES.map(c => ({ name: c.name, role: c.role, netWorth: c.netWorth, isPlayer: false })),
      { name: a.name, role: `Music${state.industry.ownedLabel ? ` · ${state.industry.ownedLabel.name}` : ''}${state.industry.brands.length ? ` · ${state.industry.brands[0].name}` : ''}`, netWorth: f.total, isPlayer: true }
    ].sort((x, y) => y.netWorth - x.netWorth);
    const rank = list.findIndex(x => x.isPlayer) + 1;

    inner = `
      <div class="forbes-shell">
        <div class="forbes-head">
          <div>
            <div class="forbes-logo">Forbes</div>
            <div style="color:var(--accent); font-size:0.76rem; font-weight:700; letter-spacing:0.08em; margin-top:4px;">REAL-TIME MUSICIAN & CELEBRITY BILLIONAIRES LIST</div>
          </div>
          <div style="text-align:right;">
            <div class="muted" style="font-size:0.7rem;">YOUR FORBES RANK</div>
            <div class="mono" style="font-size:1.5rem; font-weight:800; color:var(--accent);">#${rank} · ${fmtCompact(f.total)}</div>
          </div>
        </div>
        <div style="padding:18px;">
          <div class="grid-4" style="margin-bottom:16px;">
            <div class="kpi"><div class="lbl">Liquid Cash</div><div class="val mono" style="color:var(--green);">${fmtCompact(f.cash)}</div></div>
            <div class="kpi"><div class="lbl">Masters Valuation</div><div class="val mono">${fmtCompact(f.catalogVal)}</div></div>
            <div class="kpi"><div class="lbl">Label Valuation</div><div class="val mono">${fmtCompact(f.labelVal)}</div></div>
            <div class="kpi"><div class="lbl">Brand Empire</div><div class="val mono">${fmtCompact(f.brandsVal)}</div></div>
          </div>
          <div class="list-stack">
            ${list.map((c, i) => `
              <div class="list-row ${c.isPlayer ? 'you-row' : ''}" style="${c.isPlayer ? 'border-color:var(--accent);' : ''}">
                <div style="display:flex; align-items:center; gap:12px;">
                  <strong class="mono" style="font-size:1.1rem; min-width:34px;">#${i + 1}</strong>
                  <div><strong>${esc(c.name)}</strong> ${c.isPlayer ? '<span class="badge badge-accent">YOU</span>' : ''} ${c.netWorth >= 1e9 ? '<span class="badge badge-green">BILLIONAIRE</span>' : ''}<div class="muted" style="font-size:0.76rem;">${esc(c.role)}</div></div>
                </div>
                <strong class="mono" style="font-size:1.05rem; color:${c.isPlayer ? 'var(--accent)' : 'var(--text)'};">$${fmtCompact(c.netWorth)}</strong>
              </div>
            `).join('')}
          </div>
        </div>
      </div>
    `;
  } else if (id === 'brands') {
    const brands = state.industry.brands || [];
    inner = `
      <div class="card" style="margin-bottom:16px; background:linear-gradient(120deg, var(--surface) 40%, rgba(190,24,93,0.16));">
        <div class="card-hd"><h3>Found Your Own Consumer Brand</h3><span class="muted">Makeup, Fashion, Fragrance, Skincare & Beverages</span></div>
        <div class="grid-3" style="gap:10px; margin-bottom:12px;">
          <div><label>Brand Name</label><input id="brandNameInput" placeholder="e.g., Nova Beauty / Haus of Vance" /></div>
          <div><label>Category & Startup Cost</label><select id="brandCatSelect">${BRAND_CATEGORIES.map(c => `<option value="${c.id}">${c.name} (${fmtMoney(c.startup)})</option>`).join('')}</select></div>
          <div style="display:flex; align-items:flex-end;"><button class="btn" style="width:100%;" onclick="foundBrand()">Launch Brand →</button></div>
        </div>
      </div>

      ${brands.length === 0 ? `<div class="card"><p class="muted">Launch a makeup, fashion, fragrance, skincare, or beverage brand above to build billionaire equity on Forbes!</p></div>` : brands.map(b => {
        const retail = BRAND_RETAIL_TIERS.find(r => r.id === b.retailTierId) || BRAND_RETAIL_TIERS[0];
        const nextRetail = BRAND_RETAIL_TIERS[BRAND_RETAIL_TIERS.findIndex(r => r.id === b.retailTierId) + 1];
        return `
          <div class="card" style="margin-bottom:16px; border-color:rgba(236,72,153,0.35);">
            <div class="card-hd">
              <div><span class="badge badge-accent">${esc(b.category)}</span> <h3 style="margin-top:4px;">${esc(b.name)}</h3><div class="muted" style="font-size:0.78rem;">Retail: <strong>${retail.name}</strong> · Brand Equity ${b.brandEquity}/100</div></div>
              <div style="text-align:right;"><div class="muted" style="font-size:0.7rem;">EST. VALUATION</div><strong class="mono" style="font-size:1.25rem; color:var(--green);">${fmtMoney(b.valuation)}</strong></div>
            </div>
            <div class="grid-3" style="margin-bottom:14px;">
              <div class="list-row"><span>Total Profit</span><strong class="mono">${fmtMoney(b.totalProfit)}</strong></div>
              <div class="list-row"><span>Weekly Marketing</span><input type="number" step="5000" value="${b.marketingBudget}" style="max-width:120px;" onchange="setBrandMarketing('${b.id}', this.value)" /></div>
              <div class="list-row"><span>Retail Expansion</span>${nextRetail ? `<button class="btn btn-sm" onclick="upgradeBrandRetail('${b.id}')">${nextRetail.name} (${fmtMoney(nextRetail.upgradeCost)})</button>` : '<span class="badge badge-green">Max Global</span>'}</div>
            </div>
            <div style="display:flex; gap:8px; flex-wrap:wrap; margin-bottom:12px;">
              <input id="bpName_${b.id}" placeholder="New Product Name (e.g., Velvet Lip Oil)" style="flex:2; min-width:180px;" />
              <input id="bpPrice_${b.id}" type="number" value="36" min="12" max="500" style="max-width:95px;" />
              <button class="btn btn-sm" onclick="launchBrandProduct('${b.id}')">+ Launch SKU ($25K)</button>
            </div>
            <div class="list-stack">${b.products.map(p => `<div class="list-row"><div><strong>${esc(p.name)}</strong> <span class="muted mono">$${p.price}</span></div><div class="mono">${fmtCompact(p.unitsSold)} sold · <strong style="color:var(--green);">${fmtMoney(p.totalProfit)}</strong></div></div>`).join('')}</div>
          </div>
        `;
      }).join('')}
    `;
  } else if (id === 'merch_store') {
    const store = state.industry.merchStore;
    const drops = store.drops || [];
    inner = `
      <div class="grid-4" style="margin-bottom:16px;">
        <div class="kpi"><div class="lbl">Last Week Revenue</div><div class="val mono">${fmtMoney(store.lastWeekRevenue)}</div></div>
        <div class="kpi"><div class="lbl">Last Week Units</div><div class="val mono">${fmtInt(store.lastWeekUnits)}</div></div>
        <div class="kpi"><div class="lbl">Billboard 200 Units</div><div class="val mono">${fmtInt(store.lastWeekChartUnits)}</div></div>
        <div class="kpi"><div class="lbl">Lifetime Profit</div><div class="val mono" style="color:var(--green);">${fmtMoney(store.totalProfit)}</div></div>
      </div>

      <div class="card" style="margin-bottom:16px;">
        <div class="card-hd"><h3>Design & Launch Custom Merch / Vinyl Drop</h3><span class="badge badge-accent">Storefront Creator</span></div>
        <div class="grid-3" style="gap:10px; margin-bottom:10px;">
          <div><label>Item Type</label><select id="merchTmpl">${MERCH_DROP_TEMPLATES.map(t => `<option value="${t.id}">${t.name} ($${t.defaultPrice} · ${t.chartEligible ? 'BB200 Eligible' : 'Apparel'})</option>`).join('')}</select></div>
          <div><label>Custom Drop Name</label><input id="merchDropName" placeholder="e.g., Midnight Neon Signed Vinyl" /></div>
          <div><label>Attach Album (for Physical Music)</label><select id="merchDropAlbum"><option value="">General Artist Merch</option>${state.catalog.albums.map(alb => `<option value="${alb.id}">${esc(alb.title)}</option>`).join('')}</select></div>
        </div>
        <div class="grid-3" style="gap:10px; align-items:end;">
          <div><label>Retail Price ($)</label><input id="merchDropPrice" type="number" min="8" max="400" value="38" /></div>
          <div><label>Edition Size (0 = Open Pre-Order)</label><input id="merchDropStock" type="number" min="0" max="100000" step="1000" value="5000" /></div>
          <button class="btn" onclick="createMerchDrop()">Launch Merch Drop →</button>
        </div>
      </div>

      <div class="card">
        <div class="card-hd"><h3>Active & Past Storefront Drops (${drops.length})</h3></div>
        <div class="list-stack">
          ${drops.length === 0 ? `<p class="muted">No merch drops created yet. Launch signed vinyls, deluxe box sets, or tour hoodies above!</p>` : drops.map(d => `
            <div class="list-row">
              <div style="flex:1; min-width:200px;">
                <strong>${esc(d.name)}</strong> <span class="badge">${d.category}</span> ${d.chartEligible ? '<span class="badge badge-blue">BB200</span>' : ''} ${!d.active ? '<span class="badge badge-red">Paused / Sold Out</span>' : ''}
                <div class="muted mono" style="font-size:0.74rem; margin-top:4px;">${fmtInt(d.unitsSold)} sold · Profit: ${fmtMoney(d.profit)}${d.limited ? ` · Stock: ${fmtInt(d.remainingStock)}/${fmtInt(d.stock)}` : ' · Open Pre-Order'}</div>
              </div>
              <div style="display:flex; gap:6px; align-items:center; flex-wrap:wrap;">
                <input type="number" value="${d.price}" min="${d.unitCost + 1}" max="400" style="width:82px;" onchange="setMerchDropPrice('${d.id}', this.value)" />
                ${d.limited && d.remainingStock < 1500 ? `<button class="btn btn-sm" onclick="restockMerchDrop('${d.id}', 5000)">Restock +5K</button>` : ''}
                <button class="btn btn-ghost btn-sm" onclick="toggleMerchDrop('${d.id}')">${d.active ? 'Pause' : 'Resume'}</button>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  } else if (id === 'touring') {
    if (tour) {
      const totalCap = tour.totalShows * tour.capacityPerShow;
      const pct = Math.min(100, Math.round((tour.totalTicketsSold / Math.max(1, totalCap)) * 100));
      inner = `
        <div class="card" style="border-color:#026cdf; background:linear-gradient(120deg, #0b1629, var(--surface)); margin-bottom:16px;">
          <div class="card-hd">
            <div><span class="badge badge-blue">${tour.stage === 'presale' ? 'PRE-SALE ACTIVE' : 'ON TOUR'} · ${esc(tour.region)}</span><h2 style="margin-top:6px;">${esc(tour.name)}</h2><div class="muted" style="font-size:0.82rem;">${esc(tour.tierName)} · Overhead ${fmtMoney(tour.weeklyOverhead || 0)}/wk · Venue Cut ${Math.round((tour.venueCut || 0) * 100)}%</div></div>
            <div style="display:flex; gap:8px;">
              ${tour.stage === 'presale' ? `<button class="btn btn-sm" style="background:#026cdf; color:#fff;" onclick="kickoffTourNow()">Kick Off General Sale →</button>` : ''}
              <button class="btn btn-danger btn-sm" onclick="cancelTour()">Cancel</button>
            </div>
          </div>
          <div class="bar-bg" style="height:8px; margin-bottom:14px;"><div class="bar-fill" style="width:${pct}%; background:#026cdf;"></div></div>
          <div class="grid-4">
            <div class="kpi"><div class="lbl">Gross Boxscore</div><div class="val mono">${fmtMoney(tour.grossRevenue)}</div></div>
            <div class="kpi"><div class="lbl">Net Tour Profit</div><div class="val mono" style="color:${(tour.netRevenue || 0) >= 0 ? 'var(--green)' : 'var(--red)'};">${fmtMoney(tour.netRevenue || 0)}</div></div>
            <div class="kpi"><div class="lbl">Tickets Filled</div><div class="val mono">${fmtInt(tour.totalTicketsSold)} (${pct}%)</div></div>
            <div class="kpi"><div class="lbl">Shows</div><div class="val mono">${tour.showsCompleted} / ${tour.totalShows}</div></div>
          </div>
        </div>
      `;
    } else {
      const fatigued = (state.meta.week - (state.industry.lastTourFinishedWeek || -20)) <= 8;
      inner = `
        ${fatigued ? `<div class="warn-banner" style="margin-bottom:14px;">⚠️ Tour Fatigue Active: You recently wrapped a headline tour. Starting another within 8 weeks applies a -18% ticket demand penalty.</div>` : ''}
        <div class="card" style="margin-bottom:16px;">
          <div class="card-hd"><h3>Headline Tours (Regional Routing & Net Boxscore)</h3></div>
          <div class="grid-3" style="gap:12px; margin-bottom:14px;">
            <div><label>Tour Name</label><input id="tourNameInput" value="${esc(state.meta.eraName)} Tour" /></div>
            <div><label>Region / Leg</label><select id="tourRegionSelect">${TOUR_REGIONS.map(r => `<option value="${r}">${r}${r !== 'World' ? ` (${state.artist.regions[r]}% pop)` : ''}</option>`).join('')}</select></div>
            <div><label>Shows</label><input id="tourShowsInput" type="number" min="6" max="24" value="10" /></div>
          </div>
          <div class="grid-2">
            ${TOUR_TIERS.map(t => {
              const ok = a.popularity >= t.minPop && a.cash >= t.cost;
              return `<div class="list-row" style="flex-direction:column; align-items:flex-start;">
                <div style="display:flex; width:100%; justify-content:space-between;"><strong>${t.name}</strong><span class="mono" style="color:var(--accent);">${fmtMoney(t.cost)} setup</span></div>
                <div class="muted mono" style="font-size:0.74rem;">Cap ${fmtInt(t.cap)} · $${t.price} · Overhead ${fmtMoney(t.weeklyOverhead)}/wk · Min Pop ${t.minPop}</div>
                <button class="btn btn-sm" style="width:100%; background:#026cdf; color:#fff;" ${!ok ? 'disabled' : ''} onclick="startTourPresale('${t.id}')">${a.popularity < t.minPop ? `Need Pop ${t.minPop}` : a.cash < t.cost ? `Need ${fmtMoney(t.cost)}` : 'Start Ticket Pre-Sale →'}</button>
              </div>`;
            }).join('')}
          </div>
        </div>
        <div class="grid-2" style="margin-bottom:16px;">
          <div class="card">
            <div class="card-hd"><h3>Festival Bookings</h3><span class="muted">Instant gig (-20% Energy)</span></div>
            <div class="list-stack">${FESTIVALS.map(f => `<div class="list-row"><div><strong>${f.name}</strong> <span class="badge">${f.region}</span><div class="muted" style="font-size:0.74rem;">Pay ${fmtMoney(f.fee)} · +${fmtCompact(f.fanGain)} fans · Pop ${f.minPop}+</div></div><button class="btn btn-sm" ${a.popularity < f.minPop ? 'disabled' : ''} onclick="bookFestival('${f.id}')">Book</button></div>`).join('')}</div>
          </div>
          <div class="card">
            <div class="card-hd"><h3>Opening Act Slots</h3><span class="muted">Early/Mid-Career Ladder</span></div>
            <div class="list-stack">${OPENING_ACT_SLOTS.map(s => `<div class="list-row"><div><strong>${s.name}</strong><div class="muted" style="font-size:0.74rem;">${s.shows} shows · ${fmtMoney(s.payoutPerShow)}/show · Pop ${s.minPop}–${s.maxPop}</div></div><button class="btn btn-sm" ${a.popularity < s.minPop || a.popularity > s.maxPop ? 'disabled' : ''} onclick="bookOpeningSlot('${s.id}')">Join Tour</button></div>`).join('')}</div>
          </div>
        </div>
      `;
    }
    inner += `<div class="card"><div class="card-hd"><h3>Past Tours (${state.industry.pastTours.length})</h3></div><div class="list-stack">${state.industry.pastTours.map(pt => `<div class="list-row"><div><strong>${esc(pt.name)}</strong> <span class="badge">${pt.tierName}</span><div class="muted" style="font-size:0.75rem;">${pt.showsCompleted ?? pt.totalShows}/${pt.totalShows} shows · ${fmtInt(pt.totalTicketsSold)} tix</div></div><strong class="mono" style="color:${(pt.netRevenue ?? pt.grossRevenue) >= 0 ? 'var(--green)' : 'var(--red)'};">Net ${fmtMoney(pt.netRevenue ?? pt.grossRevenue)}</strong></div>`).join('') || '<p class="muted">No completed tours yet.</p>'}</div></div>`;
  } else if (id === 'labels') {
    const c = state.industry.labelContract;
    const items = [...state.catalog.albums.map(al => ({ ...al, kind: 'album' })), ...state.catalog.tracks.filter(t => t.type === 'Single').map(t => ({ ...t, kind: 'track' }))];
    inner = `
      ${c ? `<div class="card" style="margin-bottom:16px; border-color:var(--accent);">
        <div class="card-hd"><div><span class="badge badge-accent">${c.completed ? 'COMMITMENTS FULFILLED' : 'ACTIVE CONTRACT'} · ${c.tier}</span><h3 style="margin-top:6px;">${esc(c.name)} (${esc(c.group)})</h3><div class="muted" style="font-size:0.78rem;">Expires ${fmtDateStr(c.endDate)}</div></div><button class="btn btn-danger btn-sm" onclick="terminateLabel()">${c.terminationFee === 0 ? 'Leave Free' : `Buyout (${fmtMoney(c.terminationFee)})`}</button></div>
        <div class="list-row" style="margin-bottom:12px;">
          <div><strong>Advance Recoupment Status</strong><div class="muted" style="font-size:0.75rem;">${c.recoupBalance > 0 ? `Royalties go toward repaying your ${fmtMoney(c.advance)} advance` : '✅ Fully Recouped! Earning full contract split.'}</div></div>
          <strong class="mono" style="color:${c.recoupBalance > 0 ? 'var(--accent)' : 'var(--green)'};">${c.recoupBalance > 0 ? fmtMoney(c.recoupBalance) + ' left' : 'RECOUPED'}</strong>
        </div>
        <div class="grid-3"><div class="list-row"><span>Albums</span><strong class="mono">${c.albumsDone}/${c.albumsReq}</strong></div><div class="list-row"><span>Singles</span><strong class="mono">${c.singlesDone}/${c.singlesReq}</strong></div><div class="list-row"><span>MVs</span><strong class="mono">${c.mvsDone}/${c.mvsReq}</strong></div></div>
      </div>` : ''}
      <div class="card" style="margin-bottom:16px;"><div class="card-hd"><h3>Masters & Catalog Rights (${items.length})</h3></div><div class="list-stack">${items.map(it => { const val = getMasterValuation(it); const buyout = Math.round(val * 1.25); return `<div class="list-row"><div><strong>${esc(it.title)}</strong> <span class="badge">${it.mastersSold ? 'Sold' : it.ownsMasters ? '100% Yours' : 'Label Owns'}</span><div class="muted" style="font-size:0.74rem;">${fmtCompact(it.totalStreams)} streams</div></div>${it.mastersSold ? '<span class="muted">Sold</span>' : it.ownsMasters ? `<button class="btn btn-ghost btn-sm" onclick="sellMaster('${it.kind}','${it.id}')">Sell (${fmtMoney(val)})</button>` : `<button class="btn btn-sm" onclick="buyBackMaster('${it.kind}','${it.id}')">Buy Back (${fmtMoney(buyout)})</button>`}</div>`; }).join('') || '<p class="muted">Release music first.</p>'}</div></div>
      <div class="grid-3">${LABELS.map(l => { const met = a.monthlyListeners >= l.minListeners && a.popularity >= l.minPop && a.fans >= l.minFans; return `<div class="card"><div class="badge" style="margin-bottom:8px;">${l.tier}</div><h3>${l.name}</h3><div class="muted" style="font-size:0.76rem; margin-bottom:10px;">${l.group}</div><div class="mono" style="font-size:0.8rem; margin-bottom:12px;">Advance: <strong style="color:var(--green);">${fmtMoney(l.advance)}</strong><br/>Split: ${l.split}% · Boost: +${l.streamBonus}%<br/><span class="muted">Req: ${fmtCompact(l.minListeners)} listeners · Pop ${l.minPop}</span></div><button class="btn btn-sm" style="width:100%;" ${(!met || !!c) ? 'disabled' : ''} onclick="signLabel('${l.id}')">${c ? 'Contract Active' : met ? 'Negotiate Deal' : 'Locked'}</button></div>`; }).join('')}</div>
    `;
  } else if (id === 'ceo_label') {
    const o = state.industry.ownedLabel;
    const parentLabel = o ? IMPRINT_PARTNERS.find(label => label.id === o.partnerLabelId) : null;
    inner = !o ? `<div class="card"><h2>Found Your Own Record Label</h2><p class="muted" style="margin:6px 0 16px;">Sign artists who auto-release singles & albums onto Billboard charts (and still let you push manual drops), release your own music with 100% masters +${OWN_LABEL_STREAM_BONUS}% boost. Requires $500,000.</p><div style="display:flex; gap:10px; max-width:460px;"><input id="ceoLblName" placeholder="e.g., Moonlight Records" /><button class="btn" onclick="foundCeoLabel()">Found ($500K)</button></div></div>` : `
      <div class="grid-3" style="margin-bottom:16px;"><div class="kpi"><div class="lbl">Label Name</div><div class="val">${esc(o.name)}</div></div><div class="kpi"><div class="lbl">Roster</div><div class="val mono">${o.roster.length} artists</div></div><div class="kpi"><div class="lbl">Net Profit</div><div class="val mono" style="color:var(--green);">${fmtMoney(o.totalProfit)}</div></div></div>
      <div class="grid-2" style="margin-bottom:16px;">
        <div class="card"><div class="card-hd"><h3>Weekly Budgets</h3></div><div style="margin-bottom:12px;"><label>Marketing ($/wk)</label><input type="number" step="5000" value="${o.marketingBudget}" onchange="setCeoBudget('marketingBudget', this.value)" /></div><div><label>Playlist Pitch ($/wk)</label><input type="number" step="5000" value="${o.playlistBudget}" onchange="setCeoBudget('playlistBudget', this.value)" /></div></div>
        <div class="card"><div class="card-hd"><h3>Imprint Partnership</h3><span class="badge ${parentLabel ? 'badge-green' : ''}">${parentLabel ? esc(parentLabel.name) : 'Independent'}</span></div><p class="muted" style="font-size:0.8rem; margin-bottom:12px;">${parentLabel ? `Roster gets +${parentLabel.streamBonus}% streams.` : 'Partner with a major label for distribution power.'}</p><button class="btn btn-sm" onclick="openLabelPartnershipModal()">${parentLabel ? 'Change Parent Label' : 'Partner with Major'}</button></div>
      </div>
      <div class="card" style="margin-bottom:16px;"><div class="card-hd"><h3>Available Roster (${CEO_LABEL_ARTISTS.length})</h3></div><div class="list-stack">${CEO_LABEL_ARTISTS.map((artist, idx) => { const signed = o.roster.some(r => r.artistId === artist.id || r.name === artist.name); return `<div class="list-row"><div><strong>${esc(artist.name)}</strong> <span class="muted">(${esc(artist.genre)})</span><div class="muted" style="font-size:0.75rem;">Fee ${fmtMoney(artist.fee)} · ${fmtCompact(artist.daily)} base/day</div></div><button class="btn btn-sm" ${signed ? 'disabled' : ''} onclick="negotiateRosterArtist(${idx})">${signed ? 'Signed' : `Sign (${fmtMoney(artist.fee)})`}</button></div>`; }).join('')}</div></div>
      <div class="card"><div class="card-hd"><h3>Signed Roster (${o.roster.length})</h3><span class="muted">Auto-releases & charts on Billboard + manual drops</span></div>
        <div class="list-stack">${o.roster.map((artist, idx) => `
          <div class="card" style="padding:14px; background:var(--surface-2);">
            <div class="card-hd"><div><h3>${esc(artist.name)}</h3><div class="muted" style="font-size:0.76rem;">${fmtCompact(artist.totalStreams)} streams · Split ${artist.labelSplit}/${artist.artistSplit}</div></div><button class="btn btn-ghost btn-sm" onclick="toggleRosterAutoRelease(${idx})">Auto-Release: ${artist.autoReleaseEnabled !== false ? 'ON' : 'OFF'}</button></div>
            <div style="display:flex; gap:8px; align-items:flex-end; flex-wrap:wrap; margin-bottom:10px;">
              <div style="width:140px;"><label>Promo ($)</label><input id="rosterPromoBudget_${idx}" type="number" step="5000" value="${artist.promoBudget || 0}" /></div>
              <div style="width:120px;"><label>Schedule</label><select id="rosterPromoCadence_${idx}"><option value="weekly" ${artist.promoCadence!=='monthly'?'selected':''}>Weekly</option><option value="monthly" ${artist.promoCadence==='monthly'?'selected':''}>Monthly</option></select></div>
              <button class="btn btn-ghost btn-sm" onclick="updateRosterPromo(${idx})">Update Promo</button>
              <button class="btn btn-sm" onclick="openRosterReleaseModal(${idx}, 'Single')">Manual Single</button>
              <button class="btn btn-ghost btn-sm" onclick="openRosterReleaseModal(${idx}, 'Album')">Manual Album</button>
            </div>
            <div class="muted" style="font-size:0.74rem;">Recent: ${(artist.releases || []).slice(0, 3).map(r => `${esc(r.title)} (${r.format}${r.isAuto ? ', Auto' : ''})`).join(' · ') || 'Upcoming auto-drop scheduled'}</div>
          </div>
        `).join('') || '<p class="muted">No artists signed yet.</p>'}</div>
      </div>
    `;
  } else if (id === 'management') {
    const management = state.industry.management;
    const manager = MANAGER_TIERS.find(t => t.id === management.managerId);
    const hireLocked = management.lastHiredMonth === getManagementMonthKey();
    inner = `
      ${manager ? `<div class="card" style="margin-bottom:16px; border-color:#8b5cf6;"><div class="card-hd"><div><span class="badge" style="background:#8b5cf6; color:#fff;">ACTIVE MANAGER</span><h3 style="margin-top:6px;">${manager.name}</h3></div><button class="btn btn-danger btn-sm" onclick="endManagerContract()">End Contract</button></div><div class="grid-3"><div class="list-row"><span>Retainer</span><strong class="mono">${fmtMoney(manager.monthlyFee)}/mo</strong></div><div class="list-row"><span>Radio Pitches</span><strong class="mono">${management.radioPitches}/${manager.radioPitches}</strong></div><div class="list-row"><span>Brand Deals</span><strong class="mono">${management.brandDeals}/${manager.brandDeals}</strong></div></div></div>` : ''}
      <div class="card" style="margin-bottom:16px;"><div class="card-hd"><h3>Manager Tiers</h3></div><div class="grid-2">${MANAGER_TIERS.map(t => `<div class="list-row" style="flex-direction:column; align-items:flex-start;"><strong>${t.name} · ${fmtMoney(t.monthlyFee)}/mo</strong><div class="muted" style="font-size:0.76rem;">${t.radioPitches} radio pitches · ${t.brandDeals} brand deals/mo</div><button class="btn btn-sm" style="width:100%;" ${manager || hireLocked || a.cash < t.monthlyFee ? 'disabled' : ''} onclick="hireManager('${t.id}')">${manager?.id === t.id ? 'Current' : 'Hire'}</button></div>`).join('')}</div></div>
      <div class="card"><div class="card-hd"><h3>Brand Deals</h3></div><div class="list-stack">${BRAND_DEALS.map(brand => { const ok = a.popularity >= brand.minPop && a.monthlyListeners >= brand.minListeners; const active = management.activeBrandDeals.find(d => d.brandId === brand.id); return `<div class="list-row"><div><strong>${esc(brand.name)}</strong><div class="muted" style="font-size:0.74rem;">Req Pop ${brand.minPop} · ${fmtCompact(brand.minListeners)} listeners</div></div><button class="btn btn-sm" ${!manager || !ok || active || management.brandDeals >= (manager?.brandDeals || 0) ? 'disabled' : ''} onclick="signBrandDeal('${brand.id}')">${active ? 'Active' : `Sign (${fmtMoney(getBrandDealPayout(brand))}/mo)`}</button></div>`; }).join('')}</div></div>
    `;
  } else if (id === 'spotify') {
    const latest = state.catalog.tracks[0];
    const discoItems = spDiscoFilter === 'albums' ? state.catalog.albums : spDiscoFilter === 'singles' ? state.catalog.tracks.filter(t => t.type === 'Single') : [...state.catalog.albums, ...state.catalog.tracks.filter(t => t.type === 'Single')];
    inner = `
      <div class="sp-shell">
        <div class="sp-hero"><div class="sp-portrait">${fbImg(a.photoUrl, a.name[0])}</div><div><div class="sp-verified"><span class="sp-check">✓</span> Verified Artist</div><h1 style="font-size:clamp(2rem,4vw,3rem); color:#fff;">${esc(a.name)}</h1><div class="mono" style="color:#e4e4e7; margin-top:8px;">${fmtInt(a.monthlyListeners)} monthly listeners</div></div></div>
        <div class="sp-controls"><button class="sp-play" onclick="playTrack('${latest ? latest.id : ''}','Spotify')">▶</button><button class="sp-follow ${spFollowing ? 'on' : ''}" onclick="spFollowing=!spFollowing; renderAll();">${spFollowing ? 'FOLLOWING' : 'FOLLOW'} · ${fmtCompact(a.fans)}</button><button class="sp-chip" onclick="openAppDirect('spotify_artists')">📈 Artist Stats</button></div>
        <div class="sp-body">
          <div class="sp-two">
            <div><h3 style="color:#fff; margin-bottom:10px;">Popular</h3>${topTracks.slice(0, 6).map((t, i) => `<div class="sp-track-row ${playingTrackId===t.id?'playing':''}" onclick="playTrack('${t.id}','Spotify')"><span class="mono muted">${i+1}</span><div class="cover-art" style="width:40px;height:40px;background:${t.coverColor};">${fbImg(t.coverUrl, t.title[0])}</div><div><div class="sp-t-name" style="color:#fff; font-weight:600;">${esc(t.title)}</div><div class="muted" style="font-size:0.72rem;">${t.featuredArtist ? `feat. ${esc(t.featuredArtist)}` : esc(t.type)}</div></div><span class="mono muted">${fmtInt(t.platforms.spotify)}</span><button class="sp-like ${t.liked?'liked':''}" onclick="toggleLikeTrack('${t.id}',event)">${t.liked?'♥':'♡'}</button><span class="mono muted">${fmtDur(t.duration)}</span></div>`).join('') || '<p class="muted">No releases yet.</p>'}</div>
            <div class="sp-about"><strong style="color:#fff;">About</strong><div class="mono" style="font-size:1.2rem; font-weight:800; color:#fff; margin-top:6px;">${fmtInt(a.monthlyListeners)}</div><div class="muted" style="font-size:0.76rem;">monthly listeners · ${fmtCompact(a.fans)} ${esc(a.fandom)}</div></div>
          </div>
          <div><div style="display:flex; justify-content:space-between; margin-bottom:12px;"><h3 style="color:#fff;">Discography</h3><div style="display:flex; gap:6px;">${[['all','Popular'],['albums','Albums'],['singles','Singles']].map(([f, nm]) => `<button class="sp-chip ${spDiscoFilter===f?'active':''}" onclick="spDiscoFilter='${f}'; renderAll();">${nm}</button>`).join('')}</div></div><div class="sp-disco-grid">${discoItems.slice(0, 8).map(it => `<div class="sp-card" onclick="${it.trackCount ? `playAlbum('${it.id}','Spotify')` : `playTrack('${it.id}','Spotify')`}"><div class="sp-card-art" style="background:${it.coverColor};">${fbImg(it.coverUrl, it.title[0])}</div><div style="font-weight:700; color:#fff;">${esc(it.title)}</div><div class="muted" style="font-size:0.72rem;">${it.trackCount ? 'Album' : 'Single'}</div></div>`).join('')}</div></div>
        </div>
        ${nowPlaying ? `<div class="sp-bar"><div style="color:#fff; font-weight:700;">▶ ${esc(nowPlaying.title)}</div><div class="mono muted">${fmtDur(nowPlaying.duration)}</div></div>` : ''}
      </div>
    `;
  } else if (id === 'apple_music') {
    const latest = state.catalog.albums[0] || state.catalog.tracks[0];
    inner = `
      <div class="am-shell">
        <div class="am-hero"><div style="display:flex; align-items:center; gap:18px;"><div class="am-avatar">${fbImg(a.photoUrl, a.name[0])}</div><div><div style="color:#ff4f64; font-size:0.74rem; font-weight:700;">APPLE MUSIC</div><h1 style="color:#fff;">${esc(a.name)}</h1><div class="muted">${esc(a.genre)} · ${fmtCompact(a.monthlyListeners)} Monthly</div></div></div><div style="display:flex; gap:8px;"><button class="am-btn" onclick="playTrack('${topTracks[0]?topTracks[0].id:''}','Apple Music')">▶ Play</button><button class="am-btn am-btn-soft" onclick="openAppDirect('apple_artists')">📊 For Artists</button></div></div>
        <div class="am-body">
          ${latest ? `<div class="am-latest"><div class="cover-art" style="width:86px;height:86px;background:${latest.coverColor};">${fbImg(latest.coverUrl, latest.title[0])}</div><div><div style="color:#fff; font-weight:700;">${esc(latest.title)}</div><div style="margin-top:6px;"><span class="am-badge">LOSSLESS</span> <span class="am-badge">DOLBY ATMOS</span></div></div></div>` : ''}
          <div class="am-songs-grid">${topTracks.slice(0, 8).map((t, i) => `<div class="am-song-row" onclick="playTrack('${t.id}','Apple Music')"><span class="am-star">${i<3?'★':''}</span><div class="cover-art" style="width:40px;height:40px;background:${t.coverColor};">${fbImg(t.coverUrl, t.title[0])}</div><div style="flex:1;"><div style="color:#fff; font-weight:600;">${esc(t.title)}</div><div class="muted mono" style="font-size:0.72rem;">${fmtCompact(t.platforms.apple)} plays</div></div></div>`).join('') || '<p class="muted">No songs yet.</p>'}</div>
        </div>
      </div>
    `;
  } else if (['tidal', 'deezer', 'soundcloud'].includes(id)) {
    const pTracks = [...topTracks].sort((x, y) => (y.platforms[id] || 0) - (x.platforms[id] || 0));
    inner = `<div class="card"><div class="card-hd"><h3>${app.name}</h3><span class="mono">${fmtMoney(PLATFORM_RATES[id])}/stream</span></div><div class="list-stack">${pTracks.map((t, i) => `<div class="list-row"><div><strong>#${i+1} ${esc(t.title)}</strong></div><strong class="mono">${fmtCompact(t.platforms[id] || 0)} plays</strong></div>`).join('') || '<p class="muted">No streams yet.</p>'}</div></div>`;
  } else if (id === 'youtube') {
    const eligible = state.catalog.tracks.filter(t => !t.hasMV);
    inner = `
      <div class="yt-shell">
        <div class="card" style="margin-bottom:16px; background:#181818;"><div class="card-hd"><h3>Shoot Official Music Video</h3><button class="btn btn-ghost btn-sm" onclick="openAppDirect('youtube_studio')">🎬 YouTube Studio</button></div><div class="list-stack">${eligible.map(t => `<div class="list-row"><div><strong>${esc(t.title)}</strong></div><div style="display:flex; gap:6px; flex-wrap:wrap;">${MV_TIERS.map(m => `<button class="btn btn-ghost btn-sm" onclick="shootMV('${t.id}','${m.id}')">${m.name} (${fmtMoney(m.cost)})</button>`).join('')}</div></div>`).join('') || '<p class="muted">No tracks waiting for MVs.</p>'}</div></div>
        <div class="yt-grid">${state.industry.videos.map(v => `<div class="yt-card"><div class="yt-thumb"><strong>${esc(v.title)}</strong><span class="yt-pill mono">${v.duration || '3:15'}</span></div><div style="padding:12px;"><div class="muted mono" style="font-size:0.76rem;">${fmtCompact(v.totalViews)} views</div></div></div>`).join('')}</div>
      </div>
    `;
  } else if (['tiktok', 'instagram', 'twitter', 'discord', 'patreon', 'twitch'].includes(id)) {
    const cooled = state.industry.socialCooldowns[id] >= state.meta.week;
    inner = `
      <div class="card" style="margin-bottom:16px;"><div class="card-hd"><h3>${app.name} Promo</h3><span class="badge">${cooled ? 'Posted This Week' : 'Ready'}</span></div><button class="btn" ${cooled ? 'disabled' : ''} onclick="postSocial('${id}')">Publish Update (8% Energy)</button></div>
      <div class="card"><div class="card-hd"><h3>Timeline</h3></div><div class="list-stack">${state.industry.feed.slice(0, 10).map(f => `<div class="list-row" style="flex-direction:column; align-items:flex-start;"><div><strong>${esc(f.name)}</strong> <span class="muted">${esc(f.handle)}</span></div><div>${esc(f.text)}</div><div class="muted mono" style="font-size:0.72rem;">♥ ${fmtCompact(f.likes)}</div></div>`).join('')}</div></div>
    `;
  } else if (id === 'distribution') {
    inner = `<div class="card"><div class="card-hd"><h3>Digital Distribution Push (${fmtMoney(DISTRIBUTION_PUSH_COST)})</h3></div><div class="list-stack">${state.catalog.tracks.map(t => `<div class="list-row"><div><strong>${esc(t.title)}</strong><div class="muted" style="font-size:0.74rem;">${t.distributionWeeks > 0 ? `${t.distributionWeeks}w left` : 'Inactive'}</div></div><button class="btn btn-sm" ${t.distributionWeeks > 0 || a.cash < DISTRIBUTION_PUSH_COST ? 'disabled' : ''} onclick="launchDistributionPush('${t.id}')">${t.distributionWeeks > 0 ? 'Active' : 'Boost +15%'}</button></div>`).join('') || '<p class="muted">Release music first.</p>'}</div></div>`;
  } else if (id === 'riaa') {
    inner = `<div class="list-stack">${state.catalog.tracks.map(t => { const u = getTrackRiaaUnits(t); return `<div class="card"><div class="card-hd"><strong>${esc(t.title)}</strong><span class="mono">${fmtCompact(u)} units</span></div><div class="grid-3">${RIAA_TIERS.map(tier => { const done = (t.certs || []).includes(tier.name); const ok = u >= tier.units; return `<button class="btn btn-sm ${done ? 'btn-ghost' : ''}" ${done || !ok || a.cash < getRiaaCertificationCost(tier) ? 'disabled' : ''} onclick="certifyTrack('${t.id}','${tier.id}')">${tier.icon} ${tier.name} ${done ? '✓' : `(${fmtMoney(getRiaaCertificationCost(tier))})`}</button>`; }).join('')}</div></div>`; }).join('') || '<div class="card"><p class="muted">Release music to earn RIAA plaques.</p></div>'}</div>`;
  } else if (id === 'critics') {
    inner = `<div class="card"><div class="card-hd"><h3>Metacritic & Pitchfork</h3></div><div class="list-stack">${state.industry.reviews.map(r => `<div class="list-row"><div><strong>${esc(r.title)}</strong><div class="muted" style="font-size:0.76rem;">${esc(r.verdict)}</div></div><span class="badge ${r.score >= 80 ? 'badge-green' : 'badge-accent'} mono">${r.score}/100</span></div>`).join('') || '<p class="muted">Release an Album to get reviewed.</p>'}</div></div>`;
  } else if (id === 'awards') {
    inner = `<div class="card"><div class="card-hd"><h3>Trophy Cabinet (${state.industry.awardsWon.length})</h3></div><div class="list-stack">${state.industry.awardsWon.map(w => `<div class="list-row"><strong>🏆 ${esc(w.show)} — ${esc(w.work)}</strong><span class="badge badge-accent">${w.year}</span></div>`).join('') || '<p class="muted">Submit eligible music from Home!</p>'}</div></div>`;
  } else if (id === 'security') {
    const s = state.industry.security, dw = state.industry.deepWeb;
    inner = `<div class="grid-2"><div class="card"><div class="card-hd"><h3>Drive Security</h3></div><div class="list-stack"><div class="list-row"><strong>Encryption ${s.encryption}/2</strong><button class="btn btn-sm" ${s.encryption>=2?'disabled':''} onclick="upgradeSecurity('enc')">$5K</button></div><div class="list-row"><strong>2FA</strong><button class="btn btn-sm" ${s.twoFA?'disabled':''} onclick="upgradeSecurity('2fa')">${s.twoFA?'On':'$2K'}</button></div><div class="list-row"><strong>Offline Vault</strong><button class="btn btn-sm" ${s.vault?'disabled':''} onclick="upgradeSecurity('vault')">${s.vault?'On':'$25K'}</button></div></div></div><div class="card"><div class="card-hd"><h3>Deep Web</h3><span class="badge badge-red">Risk ${dw.suspicion}%</span></div><div class="list-stack"><div class="list-row"><strong>Bots</strong><button class="btn btn-danger btn-sm" onclick="buyDeepWeb('bots')">$8K</button></div><div class="list-row"><strong>Payola</strong><button class="btn btn-danger btn-sm" onclick="buyDeepWeb('payola')">$15K</button></div>${(dw.bots||dw.payola)?`<button class="btn btn-ghost btn-sm" onclick="stopDeepWeb()">Shut Down</button>`:''}</div></div></div>`;
  }

  return `<div style="display:flex; align-items:center; gap:12px;"><button class="btn btn-ghost btn-sm" onclick="activeAppId=null; renderAll();">← Apps</button><h2>${app.icon} ${app.name}</h2></div>${inner}`;
}

function renderProfile() {
  return `
    <div class="card">
      <div class="card-hd"><h3>Interface & Time Controls</h3><button class="btn btn-ghost btn-sm" onclick="exportCurrentSave()">Export Save JSON</button></div>
      <div style="margin-bottom:16px;"><label>Quick Time-Step Mode</label><div class="pill-tabs">${[['week','+1 Week (Fri)'],['month','+1 Month'],['year','+1 Year']].map(([id, nm]) => `<button class="pill-tab ${state.meta.quickStep===id?'active':''}" onclick="state.meta.quickStep='${id}'; saveCurrentSlot(); renderAll();">${nm}</button>`).join('')}</div></div>
      <div><label>Interface Theme Accent</label><div class="pill-tabs">${THEMES.map(t => `<button class="pill-tab ${state.meta.theme===t.id?'active':''}" onclick="state.meta.theme='${t.id}'; applyTheme('${t.id}'); saveCurrentSlot(); renderAll();"><span style="display:inline-block;width:10px;height:10px;border-radius:99px;background:${t.hex};margin-right:5px;"></span>${t.name}</button>`).join('')}</div></div>
    </div>
    <div class="card">
      <div class="card-hd"><h3>Strategic Hiatus & Comeback Era</h3></div>
      <p class="muted" style="font-size:0.84rem; margin-bottom:12px;">Step away to reset energy to 100% and unlock a massive Comeback Era hype surge.</p>
      <div style="display:flex; gap:10px; flex-wrap:wrap;"><button class="btn btn-ghost" onclick="startHiatus(6)">6-Month Hiatus (+35%)</button><button class="btn" onclick="startHiatus(12)">1-Year Hiatus (+65%)</button></div>
    </div>
    <div class="card">
      <div class="card-hd"><h3>Legacy Era Scrapbook</h3><span class="muted">${state.catalog.albums.length} Albums · ${state.industry.pastTours.length} Tours · ${state.industry.awardsWon.length} Awards</span></div>
      <div class="grid-4">${state.catalog.albums.length === 0 ? `<p class="muted">Release albums to build your Era Timeline.</p>` : state.catalog.albums.map(alb => `<div class="list-row" style="flex-direction:column; align-items:flex-start;"><div class="cover-art" style="width:100%; height:120px; background:${alb.coverColor}; color:#09090d;">${fbImg(alb.coverUrl, alb.title)}</div><strong>${esc(alb.title)}</strong><div class="muted mono" style="font-size:0.74rem;">${esc(alb.eraName)} · PK #${alb.peakBB200 || '—'}</div>${!alb.deluxeAdded ? `<button class="btn btn-ghost btn-sm" style="width:100%;" onclick="openDeluxeModal('${alb.id}')">+ Launch Deluxe</button>` : ''}</div>`).join('')}</div>
    </div>
  `;
}

renderLauncher();
