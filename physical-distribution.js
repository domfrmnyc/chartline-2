// Chartline physical distribution: retailer contracts, pressing runs, inventory, and retail sell-through.
(function () {
  const RETAILERS = [
    { id: 'soundtown', name: 'SoundTown', market: 'North America', share: 0.24, demand: 1.05, fee: 8500, minFans: 0 },
    { id: 'vinyl-vault', name: 'Vinyl Vault', market: 'North America + Europe', share: 0.18, demand: 0.72, fee: 12000, minFans: 250000 },
    { id: 'city-mart', name: 'CityMart', market: 'Worldwide', share: 0.31, demand: 1.45, fee: 18000, minFans: 1000000 },
    { id: 'needle-drop', name: 'Needle Drop Records', market: 'North America + Europe', share: 0.16, demand: 0.58, fee: 22000, minFans: 5000000 },
    { id: 'golden-disc', name: 'Golden Disc', market: 'Worldwide premium', share: 0.21, demand: 0.92, fee: 50000, minFans: 25000000 }
  ];
  const RUNS = { 250: 0, 1000: 0.08, 3000: 0.13, 10000: 0.18 };
  const COST = { vinyl: 9, cd: 2.6 };
  const PRICE = { vinyl: 32, cd: 14 };

  function ensure(s) {
    s.industry ||= {};
    s.industry.physicalDistribution ||= { contracts: [], orders: [], ledger: [], totalCopiesSold: 0, totalPayouts: 0, totalPressingSpend: 0, cooldowns: {} };
    const d = s.industry.physicalDistribution;
    d.contracts ||= []; d.orders ||= []; d.ledger ||= []; d.cooldowns ||= {};
    d.totalCopiesSold ||= 0; d.totalPayouts ||= 0; d.totalPressingSpend ||= 0;
    return d;
  }
  function money(n) { return typeof fmtMoney === 'function' ? fmtMoney(Math.round(Number(n) || 0)) : '$' + Math.round(Number(n) || 0).toLocaleString(); }
  function safe(s) { return typeof esc === 'function' ? esc(String(s ?? '')) : String(s ?? '').replace(/[&<>"]/g, c => ({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;' }[c])); }
  function week() { return Number(state.meta?.week) || 0; }
  function releaseList() {
    const tracks = (state.catalog?.tracks || []).filter(x => x && x.id && x.title && x.releaseWeek != null && x.isReleased !== false).map(x => ({ id:x.id, name:x.title, kind:'Single', target:'track', item:x }));
    const albums = (state.catalog?.albums || []).filter(x => x && x.id && x.title && x.releaseWeek != null && x.isReleased !== false).map(x => ({ id:x.id, name:x.title, kind:'Album', target:'album', item:x }));
    return [...albums, ...tracks];
  }
  function eligibleContracts(item) {
    return ensure(state).contracts.filter(c => c.status === 'active' && (c.scope === 'catalog' || c.releaseId === item.id));
  }
  function totalOnHand() {
    return ((state.industry?.merchStore?.drops) || []).filter(x => x.distributionContractId).reduce((n,x) => n + Math.max(0, Number(x.remainingStock) || 0), 0);
  }
  function log(text) {
    const d=ensure(state); d.ledger.unshift({ week:week(), date:state.meta?.date || '', text });
    d.ledger=d.ledger.slice(0,80);
  }
  function save() { if (typeof saveCurrentSlot === 'function') saveCurrentSlot(); if (typeof renderAll === 'function') renderAll(); }
  function toast(text) { if (typeof showToast === 'function') showToast(text); }

  function render() {
    const d=ensure(state), releases=releaseList();
    const retailerId=document.getElementById('pdRetailer')?.value || RETAILERS[0].id;
    const retailer=RETAILERS.find(x=>x.id===retailerId) || RETAILERS[0];
    const scope=document.getElementById('pdScope')?.value || 'release';
    const releaseId=document.getElementById('pdRelease')?.value || releases[0]?.id || '';
    const format=document.getElementById('pdFormat')?.value || 'vinyl';
    const qty=Number(document.getElementById('pdQty')?.value || 1000);
    const hardball=document.getElementById('pdHardball')?.checked || false;
    const retailShare=Math.max(0.09, retailer.share-(hardball ? 0.07 : 0));
    const cost=Math.ceil(qty * COST[format] * (1-RUNS[qty]) + 1800);
    const selected=releases.find(x=>String(x.id)===String(releaseId));
    const contracts=d.contracts.filter(c=>c.status==='active');
    const orderReleaseId=document.getElementById('pdOrderRelease')?.value || releases[0]?.id || '';
    const orderItem=releases.find(x=>String(x.id)===String(orderReleaseId));
    const availableOrderContracts=orderItem ? contracts.filter(c=>c.scope==='catalog'||String(c.releaseId)===String(orderItem.id)) : [];
    const selectedOrderRetailer=document.getElementById('pdOrderRetailer')?.value || availableOrderContracts[0]?.retailerId || '';
    const orderRetailerOptions=availableOrderContracts.map(c=>'<option value="'+safe(c.retailerId)+'" '+(String(c.retailerId)===String(selectedOrderRetailer)?'selected':'')+'>'+safe(c.retailerName)+'</option>').join('');
    const storeDrops=(state.industry?.merchStore?.drops || []).filter(x=>x.distributionContractId);
    const totalSold=storeDrops.reduce((sum,x)=>sum+(Number(x.unitsSold)||0),0);
    const totalPayouts=storeDrops.reduce((sum,x)=>sum+(Number(x.distributionPayout)||0),0);
    const totalSpend=d.totalPressingSpend;
    const options=RETAILERS.map(x=>'<option value="'+x.id+'" '+(x.id===retailer.id?'selected':'')+'>'+safe(x.name)+'</option>').join('');
    const releaseOptions=releases.map(x=>'<option value="'+safe(x.id)+'" '+(String(x.id)===String(releaseId)?'selected':'')+'>'+safe(x.name)+' ('+x.kind+')</option>').join('');
    const cover=contracts.some(c=>c.scope==='catalog') ? 'Entire catalog covered' : (contracts.length+' active release deal'+(contracts.length===1?'':'s'));
    const orders=d.orders.filter(x=>x.status==='pressing');
    const cards=RETAILERS.map(x=>{
      const locked=(Number(state.artist?.fans)||0)<x.minFans;
      const c=d.contracts.find(z=>z.retailerId===x.id && z.status==='active');
      return '<div class="pd-retailer '+(c?'is-active':'')+'"><div><b>'+safe(x.name)+'</b><small>'+safe(x.market)+' · typical retailer share '+Math.round(x.share*100)+'%</small>'+(locked?'<small>Artist fans required: '+(typeof fmtInt==='function'?fmtInt(x.minFans):x.minFans.toLocaleString())+'</small>':'')+'</div><span>'+(c?'SIGNED':locked?'LOCKED':'SETUP '+money(x.fee))+'</span></div>';
    }).join('');
    const inventory=storeDrops.slice(0,20).map(x=>'<div class="pd-row"><span>'+safe(x.name)+' <small>'+safe(x.distributionRetailerName||'Retail')+' · '+safe(String(x.format||'').toUpperCase())+'</small></span><b>'+(typeof fmtInt==='function'?fmtInt(x.remainingStock||0):(x.remainingStock||0).toLocaleString())+' in stock</b><b>'+money(x.distributionPayout||0)+' paid</b></div>').join('');
    const ledger=d.ledger.slice(0,10).map(x=>'<div class="pd-ledger"><span>'+safe(x.date||('Week '+x.week))+'</span><span>'+safe(x.text)+'</span></div>').join('');
    return `
      <style>
        .pd-wrap{--pd-accent:#ec63ac;background:linear-gradient(145deg,#171522,#23132a);color:#f7f1f8;border:1px solid #50344f;border-radius:22px;padding:22px;display:grid;gap:18px}
        .pd-head{display:flex;align-items:flex-end;justify-content:space-between;gap:16px;flex-wrap:wrap}.pd-head h1{margin:2px 0;font-size:1.8rem}.pd-kicker{color:#f187bd;font-weight:800;letter-spacing:.14em;font-size:.74rem;text-transform:uppercase}.pd-muted{color:#b5a5b8;font-size:.86rem}
        .pd-metrics{display:grid;grid-template-columns:repeat(4,minmax(130px,1fr));gap:10px}.pd-card,.pd-section{background:#29162f;border:1px solid #56375a;border-radius:16px;padding:15px}.pd-card small{display:block;color:#c2aeca}.pd-card b{display:block;font-size:1.35rem;margin:6px 0;color:#ff75ba}.pd-section h2{font-size:1.05rem;margin:0 0 12px}.pd-grid{display:grid;grid-template-columns:1fr 1fr;gap:15px}.pd-label{display:block;font-size:.76rem;color:#c9b3ce;font-weight:700;margin:10px 0 5px}.pd-wrap select,.pd-wrap input[type=number]{width:100%;background:#1a1520;color:#fff;border:1px solid #684b6d;border-radius:10px;padding:10px}.pd-wrap .btn{border-radius:999px}.pd-primary{background:linear-gradient(90deg,#fa3a8c,#ff914d)!important;color:white!important;border:0!important;font-weight:800}.pd-choice{display:flex;gap:12px;align-items:center;margin:10px 0;color:#e8d9ec}.pd-choice input{accent-color:#f45eaa}.pd-retailers{display:grid;grid-template-columns:repeat(2,1fr);gap:8px}.pd-retailer{display:flex;justify-content:space-between;align-items:center;gap:10px;background:#211627;border:1px solid #4b304f;border-radius:12px;padding:11px}.pd-retailer small,.pd-row small{display:block;color:#bcaac1;font-size:.75rem;margin-top:3px}.pd-retailer>span{font-size:.68rem;color:#7ee0a2;font-weight:800;white-space:nowrap}.pd-row{display:grid;grid-template-columns:1.5fr .7fr .7fr;gap:10px;align-items:center;padding:10px 0;border-bottom:1px solid #492d4b}.pd-row b{text-align:right}.pd-ledger{display:flex;justify-content:space-between;gap:16px;padding:8px 0;border-bottom:1px solid #492d4b;font-size:.82rem}.pd-ledger span:first-child{color:#bcaac1;white-space:nowrap}.pd-note{border-left:3px solid #ff68ae;padding:9px 12px;color:#cbb8d0;background:#211627;border-radius:5px 10px 10px 5px;font-size:.82rem}
        @media(max-width:760px){.pd-metrics{grid-template-columns:repeat(2,1fr)}.pd-grid{grid-template-columns:1fr}.pd-retailers{grid-template-columns:1fr}.pd-row{grid-template-columns:1.2fr .7fr .7fr;font-size:.8rem}}
      </style>
      <div class="pd-wrap">
        <div class="pd-head"><div><div class="pd-kicker">Artist commerce · physical distribution</div><h1>Physical Distribution</h1><div class="pd-muted">Sign retail deals, fund a press run, then earn as physical copies sell.</div></div><div class="pd-muted">${cover} · ${contracts.length} active retailer${contracts.length===1?'':'s'}</div></div>
        <div class="pd-metrics">
          <div class="pd-card"><small>Copies sold through retailers</small><b>${typeof fmtInt==='function'?fmtInt(totalSold):totalSold.toLocaleString()}</b></div>
          <div class="pd-card"><small>Sales payouts to you</small><b>${money(totalPayouts)}</b></div>
          <div class="pd-card"><small>Pressing spend</small><b>${money(totalSpend)}</b></div>
          <div class="pd-card"><small>Retail inventory in stock</small><b>${typeof fmtInt==='function'?fmtInt(totalOnHand()):totalOnHand().toLocaleString()}</b></div>
        </div>
        <div class="pd-section"><h2>Choose a retailer</h2><div class="pd-retailers">${cards}</div></div>
        <div class="pd-grid">
          <div class="pd-section"><h2>Negotiate a distribution deal</h2>
            <label class="pd-label">Retailer</label><select id="pdRetailer" onchange="renderAll()">${options}</select>
            <label class="pd-label">Deal coverage</label><select id="pdScope" onchange="renderAll()"><option value="release" ${scope==='release'?'selected':''}>One release</option><option value="catalog" ${scope==='catalog'?'selected':''}>Entire catalog, including future releases</option></select>
            ${scope==='release'?'<label class="pd-label">Release</label><select id="pdRelease" onchange="renderAll()">'+(releaseOptions||'<option value="">No released music yet</option>')+'</select>':''}
            <label class="pd-choice"><input id="pdHardball" type="checkbox" ${hardball?'checked':''} onchange="renderAll()"> Hardball negotiation · ask for 7 points more of each sale</label>
            <div class="pd-muted">Retailer gets ${Math.round(retailShare*100)}% of shelf price. Setup fee: ${money(retailer.fee)}. Hardball has a lower acceptance chance and costs an extra ${money(4500)}.</div>
            <button class="btn pd-primary" style="margin-top:12px" onclick="pdNegotiate()">Negotiate deal</button>
          </div>
          <div class="pd-section"><h2>Press & ship physicals</h2>
            <label class="pd-label">Release</label><select id="pdOrderRelease" onchange="renderAll()">${releaseOptions||'<option value="">Release a song or album first</option>'}</select>
            <label class="pd-label">Retailer</label><select id="pdOrderRetailer">'+(orderRetailerOptions||'<option value="">Sign a deal for this release first</option>')+'</select>\n            <label class="pd-label">Format</label><select id="pdFormat" onchange="renderAll()"><option value="vinyl" ${format==='vinyl'?'selected':''}>Vinyl · suggested retail $32</option><option value="cd" ${format==='cd'?'selected':''}>CD · suggested retail $14</option></select>
            <label class="pd-label">Press quantity</label><select id="pdQty" onchange="renderAll()"><option value="250" ${qty===250?'selected':''}>250 copies</option><option value="1000" ${qty===1000?'selected':''}>1,000 copies</option><option value="3000" ${qty===3000?'selected':''}>3,000 copies</option><option value="10000" ${qty===10000?'selected':''}>10,000 copies</option></select>
            <div class="pd-note">Estimated manufacturing + setup: ${money(cost)} · production takes 7 in-game days. Pressing is paid upfront; retailer share is taken from each sale.</div>
            <button class="btn pd-primary" style="margin-top:12px" onclick="pdPress()">Manufacture ${qty.toLocaleString()} ${format==='vinyl'?'vinyls':'CDs'}</button>
          </div>
        </div>
        <div class="pd-section"><h2>Live inventory ${orders.length?'<span class="pd-muted">· '+orders.length+' order(s) pressing</span>':''}</h2>
          ${orders.map(x=>'<div class="pd-row"><span>'+safe(x.releaseName)+' <small>'+safe(x.retailerName)+' · '+safe(x.format.toUpperCase())+' · estimated delivery in '+Math.max(0,x.daysLeft)+' days</small></span><b>'+x.quantity.toLocaleString()+' pressing</b><b>'+money(x.cost)+'</b></div>').join('')||'<div class="pd-muted">Press orders will appear here while they are in production.</div>'}
          ${inventory||'<div class="pd-muted" style="margin-top:10px">No retailer stock is on shelves yet.</div>'}
        </div>
        <div class="pd-section"><h2>Distribution ledger</h2>${ledger||'<div class="pd-muted">Retailer offers, manufacturing costs, deliveries, and payouts will be recorded here.</div>'}</div>
      </div>`;
  }

  window.pdNegotiate = function () {
    const d=ensure(state), retailer=RETAILERS.find(x=>x.id===document.getElementById('pdRetailer')?.value);
    const scope=document.getElementById('pdScope')?.value || 'release';
    const item=releaseList().find(x=>String(x.id)===String(document.getElementById('pdRelease')?.value));
    const hard=!!document.getElementById('pdHardball')?.checked;
    if(!retailer) return toast('Choose a retailer first.');
    if((Number(state.artist?.fans)||0)<retailer.minFans) return toast('This retailer requires a larger fanbase.');
    if(scope==='release'&&!item) return toast('Choose a released single or album.');
    const until=d.cooldowns[retailer.id]||0;
    if(week()<until) return toast('That retailer is still reviewing your last offer.');
    const fee=retailer.fee+(hard?4500:0);
    if((Number(state.artist?.cash)||0)<fee) return toast('You need '+money(fee)+' for the retailer setup and negotiation fee.');
    state.artist.cash-=fee;
    const chance=(hard?0.47:0.78)+Math.min(0.12,(Number(state.artist.popularity)||0)/1000);
    if(Math.random()>chance){
      d.cooldowns[retailer.id]=week()+2; log(retailer.name+' declined the offer. A new offer can be made in 14 in-game days.');
      save(); return toast(retailer.name+' declined. Try again after the 14-day review cooldown.');
    }
    const existing=d.contracts.find(c=>c.retailerId===retailer.id&&c.status==='active');
    if(existing){state.artist.cash+=fee;return toast('You already have an active deal with '+retailer.name+'.');}
    d.contracts.push({id:'dist_'+Date.now(),retailerId:retailer.id,retailerName:retailer.name,scope:scope==='catalog'?'catalog':'release',releaseId:item?.id||null,releaseName:item?.name||null,share:Math.max(0.09,retailer.share-(hard?0.07:0)),demand:retailer.demand,startWeek:week(),status:'active'});
    log('Signed '+retailer.name+' for '+(scope==='catalog'?'the entire catalog':item.name)+'. Retailer share: '+Math.round(Math.max(0.09,retailer.share-(hard?0.07:0))*100)+'%.');
    save(); toast('Deal signed with '+retailer.name+'. You can now send covered music to press.');
  };

  window.pdPress = function () {
    const d=ensure(state), id=document.getElementById('pdOrderRelease')?.value;
    const item=releaseList().find(x=>String(x.id)===String(id));
    const retailerId=document.getElementById('pdOrderRetailer')?.value;
    const retailer=d.contracts.find(c=>c.status==='active'&&String(c.retailerId)===String(retailerId)&&(c.scope==='catalog'||String(c.releaseId)===String(id)));
    const format=document.getElementById('pdFormat')?.value||'vinyl', qty=Number(document.getElementById('pdQty')?.value||1000);
    if(!item) return toast('Choose a released single or album to press.');
    if(!retailer) return toast('Choose a signed retailer that covers this release.');
    if(!Object.prototype.hasOwnProperty.call(RUNS,qty)) return toast('Choose a listed press quantity.');
    const cost=Math.ceil(qty*COST[format]*(1-RUNS[qty])+1800);
    if((Number(state.artist?.cash)||0)<cost) return toast('You need '+money(cost)+' for manufacturing and setup.');
    state.artist.cash-=cost;
    d.totalPressingSpend+=cost;
    d.orders.push({id:'press_'+Date.now(),releaseId:item.id,releaseTarget:item.target,releaseName:item.name,retailerId:retailer.retailerId,retailerName:retailer.retailerName,format,quantity:qty,cost,daysLeft:7,status:'pressing',createdWeek:week()});
    log('Paid '+money(cost)+' to press '+qty.toLocaleString()+' '+format+' copies of '+item.name+'.');
    save(); toast('Press run started. It will reach '+retailer.retailerName+' in 7 in-game days.');
  };

  function dailyTick(s) {
    const d=ensure(s);
    d.orders.forEach(order=>{
      if(order.status!=='pressing') return;
      order.daysLeft=Math.max(0,(Number(order.daysLeft)||0)-1);
      if(order.daysLeft===0){
        const retailer=RETAILERS.find(x=>x.id===order.retailerId);
        const runDiscount=RUNS[order.quantity]||0;
        const price=PRICE[order.format]||PRICE.vinyl;
        const drop={id:'dist_drop_'+order.id,tmplId:'physical_distribution',name:order.releaseName+' — '+(order.format==='vinyl'?'Retail Vinyl':'Retail CD'),category:'Physical Distribution',albumId:order.releaseTarget==='album'?order.releaseId:null,trackId:order.releaseTarget==='track'?order.releaseId:null,chartTarget:order.releaseTarget,autoRestock:false,price,unitCost:Math.round(price*(retailer?.share||0.24)),demand:(retailer?.demand||1)*0.72,chartEligible:true,tourBonus:0,limited:true,stock:order.quantity,remainingStock:order.quantity,unitsSold:0,revenue:0,profit:0,active:true,createdDate:s.meta?.date||'',distributionContractId:order.id,distributionRetailerName:order.retailerName,format:order.format,distributionPayout:0};
        s.industry.merchStore ||= {drops:[]}; s.industry.merchStore.drops ||= []; s.industry.merchStore.drops.unshift(drop);
        order.status='delivered'; order.deliveredWeek=week();
        logTo(d,'Delivered '+order.quantity.toLocaleString()+' '+order.format+' copies of '+order.releaseName+' to '+order.retailerName+'.');
      }
    });
  }
  function logTo(d,text){d.ledger.unshift({week:week(),date:state.meta?.date||'',text});d.ledger=d.ledger.slice(0,80);}
  function weeklyTick(s) {
    const d=ensure(s), drops=s.industry?.merchStore?.drops||[];
    drops.filter(x=>x.distributionContractId).forEach(drop=>{
      const payout=Math.max(0,Number(drop.profit)||0);
      if(payout>(Number(drop.distributionPayout)||0)){
        const delta=payout-(Number(drop.distributionPayout)||0);
        drop.distributionPayout=payout; d.totalPayouts+=delta;
      }
    });
    d.totalCopiesSold=drops.filter(x=>x.distributionContractId).reduce((n,x)=>n+(Number(x.unitsSold)||0),0);
  }

  if(window.CLBus){
    window.CLBus.onMigrate(ensure);
    window.CLBus.onDay(dailyTick);
    window.CLBus.onWeek(weeklyTick);
    window.CLBus.registerApp({id:'physical-distribution',name:'Physical Distribution',cat:'Career',icon:'📦',bg:'#8b315d',fg:'#fff',afterId:'releases'},render);
  }
})();
