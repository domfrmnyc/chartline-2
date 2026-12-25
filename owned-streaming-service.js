// CHARTLINE — owned streaming platform management app
(function addOwnedStreamingServiceApp() {
  if (typeof APPS_LIST !== 'undefined' && !APPS_LIST.some(app => app.id === 'owned_streaming_service')) {
    APPS_LIST.push({ id: 'owned_streaming_service', name: 'Streamline', cat: 'Career', icon: '▶', bg: 'linear-gradient(135deg,#ec4899,#a72f80)', fg: '#fff' });
  }

  const css = document.createElement('style');
  css.textContent = `
    .cl-dsp { background:#101014; color:#f5f4f7; border:1px solid #292832; border-radius:22px; overflow:hidden; }
    .cl-dsp * { box-sizing:border-box; }
    .cl-dsp-head { padding:25px 26px 18px; display:flex; justify-content:space-between; align-items:flex-start; gap:16px; }
    .cl-dsp-head h2 { margin:0 0 5px; font-size:1.65rem; }
    .cl-dsp-head p { margin:0;color:#a6a3ad;font-size:.86rem; }
    .cl-dsp-date { border:1px solid #36343d;border-radius:999px;padding:9px 13px;color:#ddd;background:#18171d;font-size:.78rem;white-space:nowrap; }
    .cl-dsp-stats { display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:13px;padding:0 26px 18px; }
    .cl-dsp-stat { background:#19181f;border:1px solid #292832;border-radius:16px;padding:16px;min-height:87px; }
    .cl-dsp-stat span {display:block;color:#aaa7b0;font-size:.75rem;margin-top:7px}
    .cl-dsp-stat strong {font-size:1.3rem;letter-spacing:-.03em}
    .cl-dsp-grid { display:grid;grid-template-columns:1.65fr 1fr;gap:13px;padding:0 26px 18px; }
    .cl-dsp-card {background:#19181f;border:1px solid #292832;border-radius:17px;padding:17px;min-width:0}
    .cl-dsp-card h3 {margin:0 0 13px;font-size:.94rem}
    .cl-dsp-chart {height:170px;position:relative;border-bottom:1px solid #48444f;background:repeating-linear-gradient(to bottom,transparent 0,transparent 41px,#292832 42px);}
    .cl-dsp-chart svg {width:100%;height:100%;overflow:visible}
    .cl-dsp-chart-labels {display:flex;justify-content:space-between;color:#8f8b97;font-size:.67rem;padding-top:8px}
    .cl-dsp-row {display:flex;align-items:center;gap:11px;padding:8px 0;border-bottom:1px solid #2a2931}
    .cl-dsp-row:last-child {border-bottom:0}
    .cl-dsp-rank {width:17px;color:#999;font-size:.78rem}
    .cl-dsp-cover {width:37px;height:37px;border-radius:8px;display:grid;place-items:center;background:linear-gradient(135deg,#f472b6,#5b2462);font-size:1rem;flex:none}
    .cl-dsp-song {min-width:0;flex:1}
    .cl-dsp-song strong,.cl-dsp-song span {display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
    .cl-dsp-song strong {font-size:.78rem}
    .cl-dsp-song span {color:#97939e;font-size:.68rem;margin-top:3px}
    .cl-dsp-change {font-size:.68rem;color:#59d99b}
    .cl-dsp-lower {display:grid;grid-template-columns:1fr 1fr 1fr;gap:13px;padding:0 26px 25px}
    .cl-dsp-meter {height:7px;background:#35333d;border-radius:99px;overflow:hidden;margin:7px 0}
    .cl-dsp-meter i {display:block;height:100%;background:#e84b9a;border-radius:99px}
    .cl-dsp-muted {color:#a6a3ad;font-size:.76rem}
    .cl-dsp-action {display:flex;gap:8px;flex-wrap:wrap;margin-top:14px}
    .cl-dsp-actions .btn {font-size:.78rem}
    .cl-dsp-news {padding:9px 0;border-bottom:1px solid #2a2931;font-size:.75rem}
    .cl-dsp-news:last-child {border-bottom:0}
    @media(max-width:760px){.cl-dsp-head{padding:19px 16px 14px}.cl-dsp-stats{grid-template-columns:repeat(2,minmax(0,1fr));padding:0 16px 14px}.cl-dsp-grid{grid-template-columns:1fr;padding:0 16px 14px}.cl-dsp-lower{grid-template-columns:1fr;padding:0 16px 18px}.cl-dsp-stat{padding:12px}.cl-dsp-stat strong{font-size:1.08rem}}
  `;
  document.head.appendChild(css);

  function serviceState() {
    state.industry.ownedStreamingService ||= {
      launched:false, name:'Streamline', quality:55, subscribers:0, lifetimeStreams:0,
      lifetimeProfit:0, lastWeekStreams:0, lastWeekProfit:0, promoWeeks:0,
      history:[], news:[]
    };
    const s=state.industry.ownedStreamingService;
    s.history ||= []; s.news ||= []; s.quality ??= 55; s.promoWeeks ??= 0; s.streamRate ??= 0.60; s.artistCatalogShare ??= 0.10; s.plan ||= 'standard';
    return s;
  }
  function serviceNews(title, detail) {
    const s=serviceState();
    s.news.unshift({title,detail,date:state.meta.date});
    s.news=s.news.slice(0,8);
  }
  window.launchOwnedStreamingService = function() {
    const s=serviceState();
    const input=document.getElementById('clDspName');
    const name=(input?.value||'').trim().slice(0,32);
    const fee=250000;
    if(s.launched){showToast('Your streaming service is already live.');return;}
    if(state.artist.cash<fee){showToast('You need $250,000 to build and launch your service.');return;}
    state.artist.cash-=fee;s.name=name||'Streamline';s.launched=true;s.launchDate=state.meta.date;
    serviceNews('Service launched',s.name+' is now live and accepting subscribers.');
    saveCurrentSlot(true);renderAll();
  };
  window.setOwnedStreamingServicePlan = function(planId) {
    const s=serviceState();
    if(!['free','standard','premium'].includes(planId))return;
    s.plan=planId;
    serviceNews('Subscription plan changed',({free:'Free with ads',standard:'Standard · $9.99/month',premium:'Premium · $14.99/month'})[planId]+' is now active.');
    saveCurrentSlot(true);renderAll();
  };
  window.promoteOwnedStreamingService = function() {
    const s=serviceState(), cost=50000;
    if(!s.launched)return;
    if(state.artist.cash<cost){showToast('You need $50,000 for this campaign.');return;}
    state.artist.cash-=cost;s.promoWeeks=4;
    serviceNews('Launch campaign started','A four-week promotion is bringing new listeners to '+s.name+'.');
    saveCurrentSlot(true);renderAll();
  };
  window.upgradeOwnedStreamingService = function() {
    const s=serviceState(), cost=100000;
    if(!s.launched)return;
    if(s.quality>=100){showToast('Your platform quality is already maxed out.');return;}
    if(state.artist.cash<cost){showToast('You need $100,000 for the platform upgrade.');return;}
    state.artist.cash-=cost;s.quality=Math.min(100,s.quality+10);
    serviceNews('Platform upgraded','Service quality improved to '+s.quality+'/100.');
    saveCurrentSlot(true);renderAll();
  };
  window.renameOwnedStreamingService = function() {
    const s=serviceState(), input=document.getElementById('clDspRename');
    const name=(input?.value||'').trim().slice(0,32);
    if(name){s.name=name;serviceNews('Brand updated','Your service is now called '+name+'.');saveCurrentSlot(true);renderAll();}
  };
  window.settleOwnedStreamingServiceWeek = function() {
    const s=state?.industry?.ownedStreamingService;
    if(!s?.launched)return;
    s.streamRate ??= 0.60;
    s.artistCatalogShare ??= 0.10;
    const plans = { free:{weeklyRate:0.60,demand:1.35}, standard:{weeklyRate:9.99/4.33,demand:1}, premium:{weeklyRate:14.99/4.33,demand:0.78} };
    const plan = plans[s.plan] || plans.standard;
    const demand=(state.artist.fans*.16+state.artist.monthlyListeners*.055)*(0.55+s.quality/180)*plan.demand*(s.promoWeeks>0?1.45:1);
    const previous=Number(s.subscribers)||0;
    s.subscribers=Math.max(0,Math.round(previous*.72+demand*.28));
    const streams=Math.round(s.subscribers*13.5);
    const artistCatalogStreams=state.catalog.tracks.length?Math.round(streams*s.artistCatalogShare):0;
    const trackWeights=state.catalog.tracks.map(t=>Math.max(1,(t.weekStreams||0)+(t.totalStreams||0)*0.0001));
    const weightTotal=trackWeights.reduce((sum,n)=>sum+n,0)||1;
    let allocated=0;
    state.catalog.tracks.forEach((t,index)=>{
      const trackStreams=Math.round(artistCatalogStreams*trackWeights[index]/weightTotal);
      if(!trackStreams)return;
      allocated+=trackStreams;
      t.platforms ||= {};
      t.platforms.ownedService=(t.platforms.ownedService||0)+trackStreams;
      t.weekStreams=(t.weekStreams||0)+trackStreams;
      t.totalStreams=(t.totalStreams||0)+trackStreams;
      t.ytdStreams=(t.ytdStreams||0)+trackStreams;
      t.lastClosedWeekStreams=(t.lastClosedWeekStreams||0)+trackStreams;
      t.totalRev=(t.totalRev||0)+Math.round(trackStreams*s.streamRate);
    });
    const artistPayout=Math.round(allocated*s.streamRate);
    const gross=Math.round(s.subscribers*plan.weeklyRate);
    const externalLicensePayout=Math.round(gross*.40);
    const operations=Math.round(2500+s.subscribers*.08);
    const profit=gross-externalLicensePayout-operations-artistPayout;
    s.lastWeekStreams=streams;s.lastWeekArtistStreams=allocated;s.lastWeekArtistPayout=artistPayout;s.lastWeekProfit=profit;
    s.lifetimeStreams=(s.lifetimeStreams||0)+streams;s.lifetimeArtistStreams=(s.lifetimeArtistStreams||0)+allocated;
    s.lifetimeArtistPayout=(s.lifetimeArtistPayout||0)+artistPayout;s.lifetimeProfit=(s.lifetimeProfit||0)+profit;
    s.history.push({date:state.meta.date,subscribers:s.subscribers,streams,artistStreams:allocated,profit});
    if(s.history.length>52)s.history.splice(0,s.history.length-52);
    if(s.promoWeeks>0)s.promoWeeks--;
    state.artist.cash+=profit+artistPayout;
    if(typeof weekAcc!=='undefined'&&weekAcc) {
      weekAcc.platformRev=(weekAcc.platformRev||0)+profit;
      weekAcc.streamRev=(weekAcc.streamRev||0)+artistPayout;
    }
  };

  const oldRenderSingleApp=renderSingleApp;
  renderSingleApp=function(id) {
    if(id!=='owned_streaming_service')return oldRenderSingleApp(id);
    const s=serviceState();
    const money=n=>fmtMoney(n||0), compact=n=>fmtCompact(n||0);
    const history=s.history.slice(-12);
    const vals=history.map(x=>Math.max(0,x.subscribers||0));
    const max=Math.max(1,...vals);
    const points=vals.map((v,i)=>`${history.length<2?i*100/(Math.max(history.length-1,1)):i*100/(history.length-1)},${155-(v/max*125)}`).join(' ');
    const line=history.length? `<svg viewBox="0 0 100 165" preserveAspectRatio="none"><polyline points="${points}" fill="none" stroke="#e84b9a" stroke-width="2.8" vector-effect="non-scaling-stroke"/>${points.split(' ').map(p=>{const [x,y]=p.split(',');return `<circle cx="${x}" cy="${y}" r="2" fill="#ee65aa"/>`;}).join('')}</svg>` : '';
    if(!s.launched) return `
      <div class="cl-dsp">
        <div class="cl-dsp-head"><div><div class="badge" style="background:#e84b9a;color:#1a0a14;margin-bottom:8px;">YOUR MUSIC BUSINESS</div><h2>Build your own streaming service</h2><p>Launch a music platform, grow a subscriber base, and earn from the company you own.</p></div><span class="cl-dsp-date">${fmtDateStr(state.meta.date)}</span></div>
        <div style="padding:0 26px 26px"><div class="cl-dsp-card" style="max-width:740px;background:linear-gradient(135deg,#201720,#19181f)">
          <h3>Launch your platform</h3>
          <p class="cl-dsp-muted">Your company will host your catalog and a wider music library. Subscribers generate revenue; licensing and server costs come out of the business before profit reaches you.</p>
          <label class="cl-dsp-muted" for="clDspName">Service name</label>
          <input id="clDspName" value="${esc(s.name||'Streamline')}" maxlength="32" style="display:block;width:100%;max-width:420px;margin:8px 0 14px;padding:11px 13px;border-radius:10px;border:1px solid #403b47;background:#111015;color:#fff">
          <div class="cl-dsp-muted" style="margin-bottom:12px">One-time build and launch: <strong style="color:#fff">$250,000</strong></div>
          <button class="btn" style="background:#e84b9a;color:#160b12" onclick="launchOwnedStreamingService()">Launch service</button>
        </div></div>
      </div>`;
    const chart=(state.industry.hot100||[]).slice(0,5);
    const historyLabel=history.length?fmtDateStr(history[0].date)+' — '+fmtDateStr(history[history.length-1].date):'Your first week starts after launch';
    const chartRows=chart.map((t,i)=>`<div class="cl-dsp-row"><span class="cl-dsp-rank">${i+1}</span><div class="cl-dsp-cover">${i===0?'♫':'♪'}</div><div class="cl-dsp-song"><strong>${esc(t.title||'Untitled')}</strong><span>${esc(t.artist||'Chartline artist')}</span></div><span class="cl-dsp-change">${i===0?'TOP':'CHART'}</span></div>`).join('');
    const news=s.news.slice(0,4).map(n=>`<div class="cl-dsp-news"><strong>${esc(n.title)}</strong><div class="cl-dsp-muted">${esc(n.detail)}</div><div style="color:#827e89;font-size:.66rem;margin-top:4px">${fmtDateStr(n.date)}</div></div>`).join('')||'<div class="cl-dsp-muted">Your service updates will appear here.</div>';
    return `
      <div class="cl-dsp">
        <div class="cl-dsp-head"><div><div class="badge" style="background:#e84b9a;color:#1a0a14;margin-bottom:8px;">OWNER DASHBOARD</div><h2>${esc(s.name)} <span style="font-size:.72rem;color:#e84b9a">● LIVE</span></h2><p>Here’s how your streaming company is doing this week.</p></div><span class="cl-dsp-date">${fmtDateStr(state.meta.date)}</span></div>
        <div class="cl-dsp-stats">
          <div class="cl-dsp-stat"><strong>${compact(s.lastWeekStreams)}</strong><span>Streams this week</span></div>
          <div class="cl-dsp-stat"><strong>${compact(s.subscribers)}</strong><span>Paying subscribers</span></div>
          <div class="cl-dsp-stat"><strong>${compact(Math.round(s.subscribers*1.8))}</strong><span>Monthly listeners</span></div>
          <div class="cl-dsp-stat"><strong>${money(s.lastWeekProfit)}</strong><span>Weekly platform profit</span></div>
        </div>
        <div class="cl-dsp-grid">
          <section class="cl-dsp-card"><h3>Subscriber growth</h3><div class="cl-dsp-muted">${historyLabel}</div><div class="cl-dsp-chart">${line}</div><div class="cl-dsp-chart-labels"><span>12 weeks ago</span><span>Recent</span></div></section>
          <section class="cl-dsp-card"><div style="display:flex;justify-content:space-between;align-items:center"><h3>Platform charts</h3><span class="cl-dsp-muted">Top 5</span></div>${chartRows||'<div class="cl-dsp-muted">Charts appear as your catalog and service grow.</div>'}</section>
        </div>
        <div class="cl-dsp-lower">
          <section class="cl-dsp-card"><h3>Platform health</h3><div class="cl-dsp-muted">Service quality <strong style="float:right;color:#fff">${s.quality}/100</strong></div><div class="cl-dsp-meter"><i style="width:${s.quality}%"></i></div><div class="cl-dsp-muted">Subscriber retention <strong style="float:right;color:#fff">${Math.min(98,Math.round(66+s.quality*.25))}%</strong></div><div class="cl-dsp-meter"><i style="width:${Math.min(98,Math.round(66+s.quality*.25))}%"></i></div><div class="cl-dsp-muted">Catalog tracks <strong style="float:right;color:#fff">${fmtInt(state.catalog.tracks.length)}</strong></div></section>
          <section class="cl-dsp-card"><h3>Money</h3><div class="cl-dsp-row"><span class="cl-dsp-muted" style="flex:1">Lifetime profit</span><strong>${money(s.lifetimeProfit)}</strong></div><div class="cl-dsp-row"><span class="cl-dsp-muted" style="flex:1">Lifetime streams</span><strong>${compact(s.lifetimeStreams)}</strong></div><div class="cl-dsp-row"><span class="cl-dsp-muted" style="flex:1">Your catalog streams (lifetime)</span><strong>${compact(s.lifetimeArtistStreams||0)}</strong></div><div class="cl-dsp-row"><span class="cl-dsp-muted" style="flex:1">Your catalog streams (this week)</span><strong>${compact(s.lastWeekArtistStreams||0)}</strong></div><div class="cl-dsp-row"><span class="cl-dsp-muted" style="flex:1">Artist royalties at $0.60/stream</span><strong>${money(s.lastWeekArtistPayout||0)}</strong></div><div class="cl-dsp-row"><span class="cl-dsp-muted" style="flex:1">Cash balance</span><strong>${money(state.artist.cash)}</strong></div><div class="cl-dsp-muted" style="margin-top:9px">Creator royalties, external licensing, and weekly server costs are reflected in company profit.</div></section>
          <section class="cl-dsp-card"><h3>Company news</h3>${news}</section>
        </div>
        <div class="cl-dsp-lower cl-dsp-actions" style="grid-template-columns:1fr;padding-top:0">
          <section class="cl-dsp-card"><h3>Manage your service</h3><div class="cl-dsp-muted">${s.promoWeeks>0?'Promotion active for '+s.promoWeeks+' more weeks.':'Campaigns help attract subscribers for four weeks.'} Platform upgrades improve listener conversion and retention.</div><label class="cl-dsp-muted" style="display:inline-flex;align-items:center;gap:9px;margin-top:12px">Subscription plan<select onchange="setOwnedStreamingServicePlan(this.value)" style="padding:7px 10px;border-radius:8px;background:#111015;color:#fff;border:1px solid #403b47"><option value="free" ${s.plan==='free'?'selected':''}>Free with ads · $0</option><option value="standard" ${s.plan==='standard'?'selected':''}>Standard · $9.99/mo</option><option value="premium" ${s.plan==='premium'?'selected':''}>Premium · $14.99/mo</option></select></label><div class="cl-dsp-action"><button class="btn btn-sm" style="background:#e84b9a;color:#160b12" onclick="promoteOwnedStreamingService()">Promote service · $50,000</button><button class="btn btn-sm btn-ghost" onclick="upgradeOwnedStreamingService()">Upgrade quality · $100,000</button><input id="clDspRename" value="${esc(s.name)}" maxlength="32" aria-label="Service name" style="max-width:200px;padding:7px 10px;border-radius:8px;border:1px solid #403b47;background:#111015;color:#fff"><button class="btn btn-sm btn-ghost" onclick="renameOwnedStreamingService()">Rename</button></div></section>
        </div>
      </div>`;
  };
})();
