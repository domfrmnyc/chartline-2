// CHARTLINE — Finance & Companies dashboard
(function installFinanceCompaniesDashboard() {
  if (!APPS_LIST.some(app => app.id === 'finance_companies')) {
    APPS_LIST.push({ id:'finance_companies', name:'Finance & Companies', cat:'Career', icon:'▤', bg:'linear-gradient(135deg,#13251d,#e83b91)', fg:'#f7f3e9' });
  }

  const style=document.createElement('style');
  style.textContent=`
    .fc-page{background:#10130f;color:#f3f2e9;border:1px solid #30362f;border-radius:20px;padding:22px}
    .fc-head{display:flex;justify-content:space-between;align-items:flex-start;gap:15px;margin-bottom:18px}
    .fc-head h2{margin:0 0 5px;font-size:1.6rem}.fc-head p{margin:0;color:#a5aca1;font-size:.83rem}
    .fc-kicker{font-size:.65rem;letter-spacing:.12em;font-weight:800;color:#ef76ad}
    .fc-periods{display:flex;gap:6px;flex-wrap:wrap;margin-bottom:15px}
    .fc-periods button{border:1px solid #3b403a;background:#171b17;color:#d3d5cc;border-radius:999px;padding:7px 12px}
    .fc-periods button.selected{background:#e83b91;border-color:#e83b91;color:#210d18}
    .fc-metrics{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px;margin-bottom:12px}
    .fc-metric,.fc-card{background:#171b17;border:1px solid #30362f;border-radius:15px;padding:14px;min-width:0}
    .fc-metric span{font-size:.71rem;color:#a5aca1;display:block;margin-bottom:6px}
    .fc-metric strong{font-size:1.13rem;letter-spacing:-.02em}
    .fc-flow{display:grid;grid-template-columns:1.4fr .8fr;gap:10px;margin-bottom:12px}
    .fc-card h3{font-size:.9rem;margin:0 0 11px}.fc-row{display:flex;justify-content:space-between;gap:12px;padding:8px 0;border-bottom:1px solid #292e29;font-size:.76rem}
    .fc-row:last-child{border-bottom:0}.fc-row span{color:#b0b5aa}.fc-row strong{text-align:right}
    .fc-note{color:#92998f;font-size:.68rem;line-height:1.45;margin:8px 0 0}
    .fc-companies{display:grid;grid-template-columns:1fr 1fr;gap:10px}
    .fc-progress{height:7px;background:#363a35;border-radius:999px;overflow:hidden;margin:8px 0}
    .fc-progress i{display:block;height:100%;background:#e83b91;border-radius:999px}
    .fc-small{font-size:.7rem;color:#a5aca1}.fc-empty{color:#a5aca1;font-size:.75rem}
    .fc-status{display:inline-block;font-size:.62rem;letter-spacing:.04em;color:#19130d;background:#e9c66d;border-radius:99px;padding:3px 7px;font-weight:800}
    @media(max-width:760px){.fc-page{padding:14px}.fc-head{display:block}.fc-metrics{grid-template-columns:repeat(2,minmax(0,1fr))}.fc-flow,.fc-companies{grid-template-columns:1fr}}
  `;
  document.head.appendChild(style);

  const money=n=>fmtMoney(Number(n)||0);
  const compact=n=>fmtCompact(Number(n)||0);
  function renderFinanceCompanies() {
    const totals=getIncomePeriodTotals(incomePeriod||'week');
    const periodName=incomePeriod==='year'?'this year':incomePeriod==='month'?'this month':'this week';
    const start=Number.isFinite(totals.cashStart)?money(totals.cashStart):'Not tracked';
    const cashChange=Number.isFinite(totals.cashChange)?money(totals.cashChange):'Not tracked';
    const cashChangeColor=Number(totals.cashChange||0)>=0?'#66daa4':'#ff8181';
    const otherMovement=Number.isFinite(totals.cashChange)?totals.cashChange-totals.net:null;
    const incomeRows=INCOME_SOURCE_LABELS.map(([key,label])=>`<div class="fc-row"><span>${esc(label)}</span><strong>${money(totals.totals[key])}</strong></div>`).join('');
    const expenseRows=INCOME_EXPENSE_LABELS.filter(([key])=>Number(totals.expenses[key])!==0).map(([key,label])=>`<div class="fc-row"><span>${esc(label)}</span><strong style="color:#ff8b8b">−${money(totals.expenses[key])}</strong></div>`).join('');
    const service=state.industry.ownedStreamingService;
    const planName=({free:'Free with ads',standard:'Standard',premium:'Premium'})[service?.plan||'standard'];
    const serviceCard=service?.launched?`
      <section class="fc-card">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px"><h3 style="margin:0">${esc(service.name||'Streamline')}</h3><span class="fc-status">LIVE</span></div>
        <div class="fc-row"><span>Plan</span><strong>${planName}</strong></div>
        <div class="fc-row"><span>Paying subscribers</span><strong>${compact(service.subscribers)}</strong></div>
        <div class="fc-row"><span>Plays this week</span><strong>${compact(service.lastWeekStreams)}</strong></div>
        <div class="fc-row"><span>Plays to your catalog</span><strong>${compact(service.lastWeekArtistStreams||0)}</strong></div>
        <div class="fc-row"><span>Artist royalties · $0.60/play</span><strong>${money(service.lastWeekArtistPayout||0)}</strong></div>
        <div class="fc-row"><span>Company profit this week</span><strong style="color:${(service.lastWeekProfit||0)>=0?'#66daa4':'#ff8181'}">${money(service.lastWeekProfit||0)}</strong></div>
        <button class="btn btn-ghost btn-sm" style="margin-top:9px" onclick="openAppDirect('owned_streaming_service')">Manage Streamline →</button>
      </section>`:`
      <section class="fc-card"><h3>Owned streaming service</h3><p class="fc-empty">Launch your own platform to see subscribers, plays, royalties, and company profit here.</p><button class="btn btn-ghost btn-sm" onclick="openAppDirect('owned_streaming_service')">Open Streamline →</button></section>`;

    const drops=(state.industry.merchStore?.drops||[]).filter(d=>d.trackId&&d.chartEligible);
    const merchRows=drops.sort((a,b)=>(b.unitsSold||0)-(a.unitsSold||0)).slice(0,5).map(d=>{
      const track=state.catalog.tracks.find(t=>t.id===d.trackId);
      const profit=Number(d.profit)||0;
      return `<div class="fc-row"><span>${esc(track?.title||d.name||'Single')} · ${compact(d.unitsSold||0)} units</span><strong style="color:${profit>=0?'#66daa4':'#ff8181'}">${money(profit)} ${profit>=0?'· Setup recovered':'· recovering setup'}</strong></div>`;
    }).join('');
    const merchCard=`<section class="fc-card"><h3>Single merch performance</h3><div class="fc-row"><span>Physical single units sold</span><strong>${compact(drops.reduce((n,d)=>n+(Number(d.unitsSold)||0),0))}</strong></div><div class="fc-row"><span>Merch profit across singles</span><strong>${money(drops.reduce((n,d)=>n+(Number(d.profit)||0),0))}</strong></div>${merchRows||'<p class="fc-empty">No physical singles listed yet. Enable auto-listing when you release a single.</p>'}<button class="btn btn-ghost btn-sm" style="margin-top:9px" onclick="openAppDirect('merch_store')">Open Merch Store →</button></section>`;

    const productions=(state.industry.hollywood?.studio?.productions||[]).filter(p=>p.type==='TV'||/docu/i.test(p.title||'')).slice(0,4);
    const docRows=productions.map(p=>{
      const progress=Math.max(0,Math.min(100,Math.round((1-(Number(p.weeksLeft)||0)/6)*100)));
      const weekly=Number(p.weeksLeft)>0?Math.round((Number(p.gross)||0)/6):0;
      const projected=Number(p.gross||0)-Number(p.budget||0);
      return `<div style="padding:9px 0;border-bottom:1px solid #292e29"><div style="display:flex;justify-content:space-between;gap:10px"><strong style="font-size:.77rem">${esc(p.title)}</strong><span class="fc-small">${p.weeksLeft>0?'Week '+(7-p.weeksLeft)+' of 6':'Complete'}</span></div><div class="fc-progress"><i style="width:${progress}%"></i></div><div class="fc-row"><span>Expected payout this week</span><strong>${money(weekly)}</strong></div><div class="fc-row"><span>Projected return after budget</span><strong style="color:${projected>=0?'#66daa4':'#ff8181'}">${money(projected)}</strong></div></div>`;
    }).join('');
    const docCard=`<section class="fc-card"><h3>Docuseries tracker</h3>${docRows||'<p class="fc-empty">No docuseries in production yet. Greenlight Music Icon Docuseries in the Hollywood Studio.</p>'}<button class="btn btn-ghost btn-sm" style="margin-top:9px" onclick="openAppDirect('hollywood')">Open Hollywood →</button></section>`;
    const periods=['week','month','year'].map(p=>`<button class="${incomePeriod===p?'selected':''}" onclick="setIncomePeriod('${p}')">${p[0].toUpperCase()+p.slice(1)}</button>`).join('');
    return `<section class="fc-page">
      <header class="fc-head"><div><span class="fc-kicker">CAREER FINANCES</span><h2>Finance & Companies</h2><p>Cashflow, owned platforms, physical singles, and studio productions.</p></div><div class="fc-small">${fmtDateStr(state.meta.date)} · ${periodName}</div></header>
      <div class="fc-periods">${periods}</div>
      <div class="fc-metrics">
        <article class="fc-metric"><span>Starting bank</span><strong>${start}</strong></article>
        <article class="fc-metric"><span>Tracked income</span><strong>${money(totals.gross)}</strong></article>
        <article class="fc-metric"><span>Bank change</span><strong style="color:${cashChangeColor}">${cashChange}</strong></article>
        <article class="fc-metric"><span>Current bank</span><strong>${money(state.artist.cash)}</strong></article>
      </div>
      <div class="fc-flow">
        <section class="fc-card"><h3>Where the money moved</h3>${incomeRows}${expenseRows}<div class="fc-row" style="border-top:1px solid #434840;margin-top:4px;padding-top:10px"><span>Unlisted cash movement</span><strong style="color:${Number(otherMovement||0)<=0?'#ffb0a2':'#66daa4'}">${otherMovement===null?'Not tracked':money(otherMovement)}</strong></div><p class="fc-note">Bank change uses your actual starting and current balance. Unlisted movement includes purchases and costs the income categories don’t itemize.</p></section>
        <section class="fc-card"><h3>Cashflow summary</h3><div class="fc-row"><span>Starting balance</span><strong>${start}</strong></div><div class="fc-row"><span>Tracked income</span><strong>${money(totals.gross)}</strong></div><div class="fc-row"><span>Tracked costs</span><strong>${money(totals.expenseTotal)}</strong></div><div class="fc-row"><span>Actual bank movement</span><strong style="color:${cashChangeColor}">${cashChange}</strong></div><div class="fc-row"><span>Ending balance</span><strong>${money(state.artist.cash)}</strong></div></section>
      </div>
      <div class="fc-companies">${serviceCard}${merchCard}${docCard}</div>
    </section>`;
  }

  const oldRenderSingleApp=renderSingleApp;
  renderSingleApp=function(id) {
    if(id==='finance_companies')return renderFinanceCompanies();
    return oldRenderSingleApp(id);
  };
})();
