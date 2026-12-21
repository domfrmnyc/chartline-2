// Chartline shared careers. Linked saves remain independently playable.
(function () {
  const KEY = 'chartline_shared_universe_v1';
  const WORLD = 'Chartline Universe';
  const uidFor = () => uid('world_');
  const clean = x => String(x ?? '');
  function ledger() {
    try {
      const x = JSON.parse(localStorage.getItem(KEY) || '{}');
      return {events:Array.isArray(x.events) ? x.events : [], awards:Array.isArray(x.awards) ? x.awards : []};
    } catch { return {events:[],awards:[]}; }
  }
  function write(x) { localStorage.setItem(KEY, JSON.stringify(x)); }
  function identity(s) { return s?.meta?.sharedUniverse || null; }
  function linked(s) { return !!(identity(s)?.id && identity(s).joined); }
  function applied(s) { const i = identity(s); return i.applied ||= []; }
  function mark(s, id) { if (!applied(s).includes(id)) applied(s).push(id); }
  function members() {
    return loadAllSlots().map((s,slot) => ({s,slot,id:identity(s)?.id})).filter(x => linked(x.s));
  }
  function others() {
    const id = identity(state)?.id;
    return members().filter(x => x.id !== id);
  }
  function currentId() { return identity(state)?.id; }
  function log(title, desc) { addCareerLog(title,desc); }
  function social(text, handle = 'universeupdates', name = 'Universe Updates') {
    pushFeed('@' + handle,name,text,Math.round(state.artist.fans * .08 + 150));
    const f = state.industry.stanFeed ||= {version:2,next:1,posts:[],seen:[],likes:{},reposts:{},following:{}};
    f.posts ||= []; f.next ||= 1;
    f.posts.unshift({id:f.next++,name,handle,role:'news',color:'#1d9bf0',verified:false,
      text:clean(text).slice(0,280),week:state.meta.week,likes:Math.round(120 + state.artist.popularity * 12),
      replies:0,reposts:30,gif:null,parent:null,quote:null,you:false,ai:false,tag:'SharedUniverse'});
    f.posts = f.posts.slice(0,300);
  }
  function score(s) {
    const tracks = s.catalog?.tracks || [];
    const best = tracks.reduce((n,t) => Math.max(n,t.quality || 0),0);
    const streams = tracks.reduce((n,t) => n + (t.totalStreams || 0),0);
    return Math.round((s.artist.popularity || 0)*.35 + (s.artist.prestige || 0)*.25 +
      best*.3 + Math.min(100,Math.log10(Math.max(1,streams))*10)*.1);
  }
  function sync() {
    if (!state || !linked(state)) return false;
    const id = currentId(), db = ledger();
    let changed = false;
    for (const e of db.events) {
      if (e.to === id && e.status === 'notice' && !applied(state).includes(e.id)) {
        if (e.type === 'rivalry') {
          state.artist.hype = clamp(state.artist.hype + 2,0,100);
          social(e.text,'fandebate','Fan Debate');
          log('Universe fan debate',e.text);
        } else if (e.type === 'payment') {
          state.artist.cash += e.amount;
          if (state.industry.ownedLabel) state.industry.ownedLabel.totalProfit = (state.industry.ownedLabel.totalProfit || 0) + e.amount;
          log('Universe label royalties',fmtMoney(e.amount) + ' from ' + e.fromName + '.');
        } else if (e.type === 'award') {
          state.industry.awardsWon.unshift({show:'Chartline Universe Awards',work:e.work,year:e.year});
          log('Universe Award: Artist of the Year',e.work + ' won in the shared universe.');
          social(state.artist.name + ' wins Universe Artist of the Year!');
        }
        mark(state,e.id); changed = true;
      }
      if (e.to === id && e.status === 'accepted' && !applied(state).includes(e.id)) {
        // Accepted requests are normally applied when the recipient responds.
        mark(state,e.id); changed = true;
      }
      if (e.from === id && ['accepted','declined','cancelled'].includes(e.status) && !applied(state).includes(e.id + ':result')) {
        if (['declined','cancelled'].includes(e.status) && e.cost) state.artist.cash += e.cost;
        if (e.status === 'accepted' && e.type === 'collab') {
          const t = state.catalog.unreleased.find(x => clean(x.id) === clean(e.trackId));
          if (t) t.featuredArtist = e.toName;
          log('Collaboration accepted',e.toName + ' accepted the feature on ' + e.subject + (t ? '.' : '. The track is no longer in the vault.'));
        } else {
          log('Universe request ' + e.status,e.toName + ' · ' + e.subject + (['declined','cancelled'].includes(e.status) && e.cost ? ' · Fee returned.' : ''));
        }
        mark(state,e.id + ':result'); changed = true;
      }
    }
    return changed;
  }
  function join() {
    if (!state) return;
    let i = identity(state);
    if (!i) state.meta.sharedUniverse = i = {id:uidFor(),joined:true,applied:[]};
    else i.joined = true;
    sync(); saveCurrentSlot(); renderAll(); showToast('Joined ' + WORLD + '.');
  }
  function leave() {
    if (!linked(state)) return;
    if (!confirm('Leave the shared universe? Your career stays intact. Pending requests will wait until you rejoin.')) return;
    identity(state).joined = false;
    saveCurrentSlot(); renderAll(); showToast('Career is now separate.');
  }
  function addEvent(e) {
    const db = ledger(); db.events.push(e); write(db);
  }
  function send(type, to, subject, trackId, boost) {
    if (!linked(state)) return;
    const target = others().find(x => x.id === to);
    if (!target || !['collab','tour','label','rivalry'].includes(type)) return showToast('Choose a linked career.');
    if (type === 'collab' && !state.catalog.unreleased.some(t => clean(t.id) === clean(trackId))) return showToast('Choose a vault track.');
    if (type === 'tour' && !state.industry.activeTour && !state.industry.worldTour) return showToast('Launch a tour first.');
    if (type === 'label' && !state.industry.ownedLabel) return showToast('Start your own label first.');
    const db = ledger();
    if (db.events.some(e => e.from === currentId() && e.to === to && e.type === type && e.status === 'pending'))
      return showToast('A request of this type is already pending.');
    if (type === 'rivalry' && db.events.some(e => e.type === 'rivalry' && e.from === currentId() && e.to === to && e.week === state.meta.week))
      return showToast('You already started a fan debate this week.');
    if (type === 'label') {
      boost = boost == null || boost === '' ? 75 : Number(boost);
      if (!Number.isInteger(boost) || boost < 75 || boost > 80) return showToast('Choose a stream boost from 75% to 80%.');
    }
    const cost = type === 'tour' ? 15000 : type === 'label' ? 25000 : 0;
    if (state.artist.cash < cost) return showToast('You need ' + fmtMoney(cost) + '.');
    if (type === 'collab') subject = state.catalog.unreleased.find(t => clean(t.id) === clean(trackId)).title;
    if (type === 'tour') subject = (state.industry.activeTour || state.industry.worldTour).name;
    if (type === 'label') subject = state.industry.ownedLabel.name;
    const text = state.artist.name + ' and ' + target.s.artist.name + ' fans are comparing their latest chart runs. The timelines are busy tonight.';
    const e = {id:uidFor(),type,from:currentId(),to,fromName:state.artist.name,toName:target.s.artist.name,
      subject:clean(subject),trackId:clean(trackId),cost,boost:type === 'label' ? boost : null,week:state.meta.week,status:type === 'rivalry' ? 'notice' : 'pending',text};
    db.events.push(e); write(db);
    state.artist.cash -= cost;
    if (type === 'rivalry') {
      state.artist.hype = clamp(state.artist.hype + 2,0,100);
      social(text,'fandebate','Fan Debate'); log('Universe fan debate',text);
    } else log('Universe request sent',type + ' · ' + target.s.artist.name + ' · ' + subject);
    saveCurrentSlot(); renderAll(); showToast(type === 'rivalry' ? 'Fan debate started.' : 'Request sent.');
  }
  function cancel(id) {
    if (!linked(state)) return;
    const db = ledger(), e = db.events.find(x => x.id === id && x.from === currentId() && x.status === 'pending');
    if (!e) return showToast('Request is no longer available.');
    e.status = 'cancelled'; write(db);
    sync(); saveCurrentSlot(); renderAll(); showToast('Request cancelled.');
  }
  function respond(id, accept) {
    if (!linked(state)) return;
    const db = ledger(), e = db.events.find(x => x.id === id && x.to === currentId() && x.status === 'pending');
    if (!e) return showToast('Request is no longer available.');
    if (accept && e.type === 'tour' && (state.industry.activeTour || state.industry.worldTour))
      return showToast('Finish your current tour before accepting.');
    if (accept && e.type === 'label' && (state.industry.labelContract || state.industry.ownedLabel))
      return showToast('You need to be an independent artist to accept.');
    if (accept) {
      if (e.type === 'collab') {
        state.artist.fans += 250;
        log('Feature accepted',e.subject + ' with ' + e.fromName + '.');
      } else if (e.type === 'tour') {
        state.artist.cash += e.cost;
        state.industry.activeTour = {id:uid('open_'),name:e.subject + ' · Guest Dates',tierId:'universe',
          tierName:'Support / Opener',tourType:'opener',region:'World',stage:'active',presaleDaysLeft:0,
          totalShows:2,showsCompleted:0,ticketPrice:0,capacityPerShow:5000,merchPerTicket:7,
          weeklyOverhead:1500,venueCut:0,fixedFeePerShow:0,fanStealPerShow:2000,ticketsSoldPresale:10000,
          totalTicketsSold:0,ticketRev:0,merchRev:0,grossRevenue:0,netRevenue:e.cost,socialBoost:10,lastShowGross:0,canceled:false};
        log('Guest tour accepted','Two dates with ' + e.fromName + ' · ' + fmtMoney(e.cost) + ' booking fee received.');
      } else if (e.type === 'label') {
        state.artist.cash += e.cost;
        const date = state.meta.date;
        state.industry.labelContract = {id:e.id,name:e.subject,group:'Universe',tier:'Independent',
          streamBonus:Math.max(75,Math.min(80,Number(e.boost) || 75)),split:80,freedom:90,universeOwner:e.from,universeSettled:{},advance:e.cost,recoupBalance:0,recoupedTotal:0,completed:false,
          universeBoostVersion:1,years:1,signedDate:date,endDate:getLabelContractEndDate(date,1),albumsReq:0,albumsDone:0,
          singlesReq:0,singlesDone:0,mvsReq:0,mvsDone:0,terminationFee:0};
        log('Universe label deal', 'Signed with ' + e.subject + ' for one year. 80% artist split, +'+ state.industry.labelContract.streamBonus +'% streams.');
      }
      social(state.artist.name + ' accepted a ' + e.type + ' offer from ' + e.fromName + '.');
    } else log('Universe request declined',e.fromName + ' · ' + e.subject);
    mark(state,e.id); e.status = accept ? 'accepted' : 'declined';
    write(db); saveCurrentSlot(); renderAll(); showToast(accept ? 'Offer accepted.' : 'Offer declined.');
  }
  function weekly(s) {
    if (!linked(s)) return;
    const contract = s.industry.labelContract;
    if (contract?.universeOwner) {
      const seen = contract.universeSettled ||= {};
      let amount = 0;
      for (const t of s.catalog.tracks) {
        if (t.ownsMasters || t.mastersSold || t.releasedUnder !== contract.name) continue;
        const total = Math.max(0,t.totalRev || 0), prior = seen[t.id] || 0;
        amount += Math.max(0,total - prior) * 20 / 80;
        seen[t.id] = total;
      }
      amount = Math.round(amount);
      if (amount > 0) addEvent({id:uidFor(),type:'payment',status:'notice',to:contract.universeOwner,fromName:s.artist.name,amount});
    }
    const local = (s.industry.hot100 || []).find(x => x.isPlayer);
    if (!local) return;
    for (const peer of others()) {
      const rival = (peer.s.industry.hot100 || []).find(x => x.isPlayer);
      if (!rival || Math.abs((local.position || 100) - (rival.position || 100)) > 15) continue;
      const db = ledger(), pair = [currentId(),peer.id].sort().join(':');
      const period = s.meta.year + ':' + s.meta.week;
      if (db.events.some(e => e.pair === pair && e.period === period)) continue;
      const text = s.artist.name + ' and ' + peer.s.artist.name + ' are close on the Hot 100. Their fanbases are comparing chart runs.';
      db.events.push({id:uidFor(),type:'rivalry',status:'notice',to:peer.id,pair,period,text});
      write(db); social(text,'fandebate','Fan Debate'); log('Universe chart rivalry',text);
    }
  }
  function ceremony() {
    if (!linked(state)) return;
    const db = ledger(), year = state.meta.year;
    if (db.awards.some(a => a.year === year)) return showToast('Universe awards already held for ' + year + '.');
    const list = members().map(x => ({id:x.id,name:x.s.artist.name,score:score(x.s),work:
      [...(x.s.catalog.tracks || [])].sort((a,b) => (b.totalStreams || 0) - (a.totalStreams || 0))[0]?.title || x.s.artist.name}));
    if (list.length < 2) return showToast('Link at least two careers first.');
    list.sort((a,b) => b.score - a.score || a.name.localeCompare(b.name));
    const winner = list[0];
    db.awards.push({year,winner:winner.name,score:winner.score});
    db.events.push({id:uidFor(),type:'award',to:winner.id,status:'notice',year,work:winner.work});
    write(db); sync(); saveCurrentSlot(); renderAll(); showToast(winner.name + ' wins Universe Artist of the Year!');
  }
  function overlayCharts() {
    if (!linked(state)) return null;
    const peers = others();
    if (!peers.length) return null;
    const result = {};
    for (const [key,metric,limit] of [['hot100','pts',100],['global200','chartStreams',200],['bb200','units',200]]) {
      const local = (state.industry[key] || []).filter(x => !x.isShared);
      const extra = peers.flatMap(p => (p.s.industry[key] || []).filter(x => x.isPlayer).map(x => {
        const {ref,...row} = x;
        return {...row,id:p.id + ':' + row.id,isPlayer:false,isShared:true};
      }));
      const value = x => key === 'global200' ? (x.chartStreams || x.streams || 0) : (x[metric] || 0);
      result[key] = [...local,...extra].sort((a,b) => value(b)-value(a)).slice(0,limit)
        .map((x,i) => ({...x,position:i+1,peak:Math.min(x.peak || i+1,i+1)}));
    }
    const map = new Map();
    for (const a of state.industry.artist100 || []) map.set(a.artist,{...a});
    for (const p of peers) {
      const a = (p.s.industry.artist100 || []).find(x => x.isPlayer);
      if (a) map.set(a.artist,{...a,isPlayer:false,isShared:true});
    }
    result.artist100 = [...map.values()].sort((a,b) => b.pts-a.pts).slice(0,100).map((x,i) => ({...x,position:i+1}));
    return result;
  }
  const originalCharts = renderCharts;
  renderCharts = function () {
    if (chartSubTab !== 'official') return originalCharts();
    const overlay = overlayCharts();
    if (!overlay) return originalCharts();
    const industry = state.industry, old = {};
    for (const key of Object.keys(overlay)) { old[key] = industry[key]; industry[key] = overlay[key]; }
    try { return originalCharts(); }
    finally { for (const key of Object.keys(old)) industry[key] = old[key]; }
  };
  const originalLoad = loadSlot;
  loadSlot = function (slot) {
    originalLoad(slot);
    if (!state || currentSlot !== slot) return;
    const i = identity(state);
    if (i?.id && loadAllSlots().some((s,n) => n !== slot && identity(s)?.id === i.id)) {
      state.meta.sharedUniverse = {id:uidFor(),joined:false,applied:[]};
      saveCurrentSlot();
    }
    if (sync()) { saveCurrentSlot(); renderAll(); }
  };
  const originalOpen = openAppDirect;
  openAppDirect = function (id) {
    if (id === 'shared_universe' && sync()) saveCurrentSlot();
    return originalOpen(id);
  };
  const button = (label,call,cls = '') => '<button type="button" class="btn ' + cls + '" onclick="' + esc(call) + '">' + esc(label) + '</button>';
  const card = (title,body) => '<div class="card" style="margin-bottom:12px"><h3>' + esc(title) + '</h3>' + body + '</div>';
  function render() {
    if (!linked(state)) return card(WORLD,'<p class="muted">Link careers on this browser to share charts, offers, fan debates and awards. Each save keeps its own calendar.</p>' +
      button('Join shared universe','ChartlineUniverse.join()'));
    const peers = others(), db = ledger(), id = currentId();
    const pending = db.events.filter(e => e.to === id && e.status === 'pending');
    const sent = db.events.filter(e => e.from === id && e.status === 'pending');
    const peerOptions = peers.map(p => '<option value="' + esc(p.id) + '">' + esc(p.s.artist.name) + ' · Slot ' + (p.slot+1) + '</option>').join('');
    const tracks = state.catalog.unreleased.map(t => '<option value="' + esc(t.id) + '">' + esc(t.title) + '</option>').join('');
    const roster = peers.map(p => '<div class="list-row"><strong>' + esc(p.s.artist.name) + '</strong><span class="muted">Slot ' + (p.slot+1) + ' · ' + esc(fmtDateStr(p.s.meta.date)) + '</span></div>').join('');
    const requests = pending.map(e => '<div class="list-row"><div><strong>' + esc(e.fromName) + ' · ' + esc(e.type) + '</strong><div class="muted">' + esc(e.subject) + (e.type === 'label' ? ' · +' + (e.boost || 75) + '% streams · 80% artist split · 1 year · ' + fmtMoney(e.cost) + ' signing fee' : '') + '</div></div><div>' +
      button('Accept','ChartlineUniverse.respond(' + JSON.stringify(e.id) + ',true)') + ' ' +
      button('Decline','ChartlineUniverse.respond(' + JSON.stringify(e.id) + ',false)','btn-ghost') + '</div></div>').join('');
    const offers = peers.length ? '<form onsubmit="ChartlineUniverse.offer(event)" style="display:grid;gap:10px">' +
      '<label>Other career<select name="peer">' + peerOptions + '</select></label>' +
      '<label>Interaction<select name="type"><option value="collab">Feature request · choose a vault track</option><option value="tour">Tour invitation · $15,000</option><option value="label">Label offer · $25,000</option><option value="rivalry">Start a fan debate</option></select></label>' +
      '<label>Label stream boost<select name="boost">' + [75,76,77,78,79,80].map(n => '<option value="' + n + '">+' + n + '%</option>').join('') + '</select></label>' +
      '<label>Vault track for features<select name="track">' + (tracks || '<option value="">No vault tracks</option>') + '</select></label>' +
      '<button class="btn" type="submit">Send interaction</button></form><p class="muted">Tour offers require an active tour. Label offers require your own label. Booking and signing fees are returned if declined. Accepted label deals last one year with an 80% artist split, 20% label share, and the selected 75–80% stream boost.</p>'
      : '<p class="muted">Load another save, open Apps → Shared Universe, and join there too.</p>';
    const history = db.events.filter(e => (e.from === id || e.to === id) && ['accepted','declined'].includes(e.status)).slice(-12).reverse().map(e => '<div>' + esc(e.type + ' · ' + (e.from === id ? e.toName : e.fromName) + ' · ' + e.subject + ' · ' + e.status) + '</div>').join('');
    const awards = db.awards.slice(-3).reverse().map(a => '<div>' + esc(a.year + ' · ' + a.winner + ' · ' + a.score + ' points') + '</div>').join('');
    return contractCard() + card(WORLD,'<p class="muted">Linked careers share official chart rankings using their latest saved results. Calendars advance independently. Changes appear when each career is loaded.</p><div class="list-stack">' +
      '<div class="list-row"><strong>' + esc(state.artist.name) + '</strong><span>Current career</span></div>' + roster + '</div>') +
      card('Incoming requests',requests || '<p class="muted">No pending requests.</p>') +
      card('Connect with another career',offers) +
      card('Sent requests',sent.map(e => '<div class="list-row"><span>' + esc(e.type + ' · ' + e.toName + ' · ' + e.subject) + '</span>' + button('Cancel','ChartlineUniverse.cancel(' + JSON.stringify(e.id) + ')','btn-ghost') + '</div>').join('') || '<p class="muted">No pending requests.</p>') +
      card('Interaction history',history || '<p class="muted">No resolved interactions yet.</p>') +
      card('Universe Awards','<p class="muted">Hold one Artist of the Year ceremony per game year. Scores use popularity, prestige, track quality and streams.</p>' +
        button('Hold ceremony','ChartlineUniverse.ceremony()') + awards) +
      card('Universe settings','<p class="muted">Linked saves and requests live on this browser. Exported individual saves do not include the shared request history.</p>' +
        button('Leave universe','ChartlineUniverse.leave()','btn-ghost'));
  }
  function contractCard() {
    const c = state?.industry?.labelContract;
    if (!c?.universeOwner) return '';
    return card('Active shared label contract','<div class="list-stack">' +
      '<div class="list-row"><strong>' + esc(c.name) + '</strong><span>Active</span></div>' +
      '<div class="list-row"><span>Stream boost</span><strong>+' + c.streamBonus + '%</strong></div>' +
      '<div class="list-row"><span>Artist royalty split</span><strong>' + c.split + '%</strong></div>' +
      '<div class="list-row"><span>Signing fee</span><strong>' + fmtMoney(c.advance) + '</strong></div>' +
      '<div class="list-row"><span>Ends</span><strong>' + esc(fmtDateStr(c.endDate)) + '</strong></div></div>' +
      '<p class="muted">Select this label in Release Studio → Release Under to use the deal.</p>');
  }
  function offer(event) {
    event.preventDefault();
    const f = new FormData(event.currentTarget);
    send(f.get('type'),f.get('peer'),'',f.get('track'),f.get('boost'));
  }
  window.ChartlineUniverse = {join,leave,send,cancel,respond,ceremony,offer,sync,render,overlayCharts};
  CLBus.onMigrate(s => {
    const c = s.industry?.labelContract;
    if (c?.universeOwner && !c.universeBoostVersion) {
      c.streamBonus = Math.max(75,Math.min(80,Number(c.streamBonus) || 75));
      c.universeBoostVersion = 1;
    }
  });
  const originalApp = renderSingleApp;
  renderSingleApp = function (id) {
    const html = originalApp(id);
    return id === 'labels' ? contractCard() + html : html;
  };
  CLBus.onWeek(weekly);
  CLBus.registerApp({id:'shared_universe',name:'Shared Universe',cat:'Career',icon:'🌐',bg:'#155e75',fg:'#fff'},render);
})();

