// CHARTLINE — dating and relationship system with simulated artists from the save.
(function installArtistDating() {
  const APP_ID='artist_dating';
  if(!APPS_LIST.some(app=>app.id===APP_ID))APPS_LIST.push({id:APP_ID,name:'Dating',cat:'Lifestyle',icon:'💞',bg:'linear-gradient(135deg,#aa2874,#51277c)',fg:'#fff'});
  const style=document.createElement('style');
  style.textContent=`
    .ad-page{background:#13121a;color:#f7f2f7;border:1px solid #332c3c;border-radius:20px;padding:20px;max-width:1160px;margin:auto}
    .ad-head{display:flex;justify-content:space-between;gap:12px;align-items:flex-start;margin-bottom:14px}.ad-kicker{font-size:.65rem;color:#f08ac2;font-weight:850;letter-spacing:.13em}.ad-head h2{margin:4px 0;font-size:1.5rem}.ad-head p,.ad-muted{font-size:.73rem;color:#aaa2b1;margin:0}
    .ad-status{background:linear-gradient(120deg,#3c1e39,#241d35);border:1px solid #694169;border-radius:14px;padding:13px;margin-bottom:12px}.ad-status strong{font-size:.83rem}.ad-status p{font-size:.68rem;color:#c3b8c7;margin:5px 0 0}
    .ad-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:9px}
    .ad-card{background:#1b1922;border:1px solid #393340;border-radius:14px;padding:13px;min-width:0}
    .ad-card h3{font-size:.84rem;margin:0 0 4px}.ad-card p{font-size:.66rem;color:#aaa2b1;margin:0 0 9px}.ad-pill{display:inline-block;border-radius:999px;background:#32253a;color:#f0c9e4;padding:4px 8px;font-size:.58rem;font-weight:800;margin:2px 0 8px}
    .ad-meter{height:6px;background:#37303e;border-radius:9px;margin:8px 0}.ad-meter i{display:block;height:100%;background:#e06cac;border-radius:9px}
    .ad-card-foot{display:flex;align-items:center;justify-content:space-between;gap:8px}.ad-cost{font-size:.64rem;color:#b3adba}.ad-btn{border:1px solid #7b4a70;border-radius:8px;background:#3a2440;color:#fff;padding:8px 10px;font-size:.67rem;font-weight:800;cursor:pointer}.ad-btn:disabled{opacity:.45;cursor:default}
    .ad-history{margin-top:12px}.ad-history-row{padding:8px 0;border-top:1px solid #332e39;font-size:.68rem}.ad-history-row span{color:#9f98a6}
    @media(max-width:760px){.ad-page{padding:13px}.ad-head{display:block}.ad-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}@media(max-width:500px){.ad-grid{grid-template-columns:1fr}}
  `;
  document.head.appendChild(style);
  function ensureDating(s){const data=s.industry.artistDating||={};data.relationships||={};data.history||=[];if(!Number.isFinite(data.lastDateWeek))data.lastDateWeek=-1;return data}
  function artistRoster(){return (state.industry.aiArtists||[]).filter(a=>a&&a.name&&String(a.name).toLowerCase()!==String(state.artist.name||'').toLowerCase()).slice().sort((a,b)=>(Number(b.pop)||0)-(Number(a.pop)||0)).slice(0,24)}
  function statusFor(score){return score>=75?'In a relationship':score>=40?'Dating':'Getting to know each other'}
  function goOnDate(id){
    const data=ensureDating(state),artist=artistRoster().find(a=>String(a.id)===String(id));
    if(!artist)return showToast('That artist is no longer available.');
    if(data.lastDateWeek===state.meta.week)return showToast('You already went on a date this game week.');
    const active=data.activePartner;
    if(active&&active!==String(id))return showToast('End your current relationship before dating someone else.');
    const cost=1200+Math.round((Number(artist.pop)||25)*45);
    if(state.artist.cash<cost)return showToast('Need '+fmtMoney(cost)+' for this date.');
    state.artist.cash-=cost;
    const relation=data.relationships[String(id)]||{affinity:0,dates:0};
    const sameGenre=String(artist.genre||'').toLowerCase()===String(state.artist.genre||'').toLowerCase();
    relation.affinity=Math.min(100,relation.affinity+22+(sameGenre?12:0)+Math.floor(Math.random()*7));
    relation.dates=(Number(relation.dates)||0)+1;relation.lastDateWeek=state.meta.week;relation.status=statusFor(relation.affinity);
    data.relationships[String(id)]=relation;data.lastDateWeek=state.meta.week;
    if(relation.affinity>=75)data.activePartner=String(id);
    state.artist.energy=Math.min(100,(Number(state.artist.energy)||0)+5);
    data.history.unshift({artistId:String(id),artistName:artist.name,week:state.meta.week,date:state.meta.date,cost,affinity:relation.affinity});
    data.history=data.history.slice(0,30);
    if(typeof addCareerLog==='function')addCareerLog('Date with '+artist.name,'A low-key night out · relationship '+relation.affinity+'/100.');
    saveCurrentSlot();renderAll();showToast('Date with '+artist.name+' · relationship '+relation.affinity+'/100.');
  }
  function endRelationship(){
    const data=ensureDating(state);if(!data.activePartner)return;
    const artist=artistRoster().find(a=>String(a.id)===data.activePartner);
    data.activePartner=null;
    const rel=data.relationships[artist?.id];if(rel)rel.status='Former partner';
    saveCurrentSlot();renderAll();showToast('Relationship ended.');
  }
  function renderDating(){
    const data=ensureDating(state),roster=artistRoster(),partner=data.activePartner?roster.find(a=>String(a.id)===data.activePartner):null;
    const partnerRel=partner?data.relationships[String(partner.id)]:null;
    const locked=data.lastDateWeek===state.meta.week;
    const cards=roster.map(a=>{
      const rel=data.relationships[String(a.id)]||{affinity:0,dates:0},score=Math.max(0,Math.min(100,Number(rel.affinity)||0));
      const cost=1200+Math.round((Number(a.pop)||25)*45),active=data.activePartner===String(a.id);
      return `<article class="ad-card"><h3>${esc(a.name)}</h3><p>${esc(a.genre||'Artist')} · ${fmtCompact(a.listeners||0)} listeners</p><span class="ad-pill">${esc(active?'Your partner':statusFor(score))}</span><div class="ad-muted">Connection · ${score}/100</div><div class="ad-meter"><i style="width:${score}%"></i></div><div class="ad-card-foot"><span class="ad-cost">Date · ${fmtMoney(cost)}</span><button class="ad-btn" ${locked||state.artist.cash<cost||data.activePartner&&data.activePartner!==String(a.id)?'disabled':''} onclick="artistDatingDate('${esc(String(a.id))}')">${active?'Go out again':'Go on a date'}</button></div></article>`;
    }).join('');
    const history=data.history.slice(0,8).map(h=>`<div class="ad-history-row"><strong>${esc(h.artistName)}</strong> · ${esc(fmtDateStr(h.date))} <span>· Week ${h.week} · Connection ${h.affinity}/100</span></div>`).join('');
    return `<section class="ad-page"><header class="ad-head"><div><span class="ad-kicker">LIFESTYLE · RELATIONSHIPS</span><h2>Dating</h2><p>Meet artists in your music world and build relationships over time.</p></div><span class="ad-muted">${fmtDateStr(state.meta.date)} · Week ${state.meta.week}</span></header>
      ${partner?`<section class="ad-status"><strong>Currently dating ${esc(partner.name)}</strong><p>Connection ${partnerRel?.affinity||0}/100 · ${partnerRel?.dates||0} dates. Going public is your choice; the game keeps this relationship private.</p><button class="ad-btn" style="margin-top:8px" onclick="artistDatingEnd()">End relationship</button></section>`:'<section class="ad-status"><strong>Meet someone in the industry</strong><p>Dates use game cash, happen once per game week, and gradually build a connection. You can keep it casual or start a relationship.</p></section>'}
      <div class="ad-grid">${cards||'<div class="ad-card"><p>No artists are available in this save yet. Start a career and the artist world will populate.</p></div>'}</div>
      <section class="ad-card ad-history"><h3>Recent dates</h3>${history||'<p>No dates yet. Choose an artist above to start getting to know them.</p>'}</section>
    </section>`;
  }
  window.artistDatingDate=goOnDate;window.artistDatingEnd=endRelationship;
  CLBus.onMigrate(ensureDating);
  CLBus.registerApp({id:APP_ID,name:'Dating',cat:'Lifestyle',icon:'💞',bg:'linear-gradient(135deg,#aa2874,#51277c)',fg:'#fff'},renderDating);
})();
