// CHARTLINE — Career Command: planning, goals, release campaigns and industry decisions.
(function installCareerCommand() {
  const APP_ID='career_command';
  const STRATEGIES=[
    {id:'chart',name:'Chart Focus',cost:35000,boost:.18,weeks:4,description:'A concentrated streaming push for the selected release.'},
    {id:'fan',name:'Fan Mobilization',cost:18000,boost:.1,weeks:5,description:'A community-led campaign with a longer tail.'},
    {id:'visual',name:'Visual Momentum',cost:28000,boost:.14,weeks:4,description:'Build around a music video and visual storytelling.',requiresVideo:true}
  ];
  const EVENT_SET=[
    {id:'rival',title:'A rival announces a surprise release',body:'A close competitor is dropping music this week. Your team wants to know whether to counter-program or stay on your rollout.',choices:[{id:'counter',label:'Fund a focused promo response · $30K',cost:30000,effects:{popularity:1,hype:5,fans:8000}},{id:'mobilize',label:'Mobilize your fanbase',cost:0,effects:{popularity:1,hype:3,fans:12000}},{id:'steady',label:'Keep your current plan',cost:0,effects:{energy:5}}]},
    {id:'viral',title:'A clip from your catalog starts trending',body:'A fan edit is spreading fast. You can add fuel to it or let the moment travel on its own.',choices:[{id:'boost',label:'Boost the clip · $12K',cost:12000,effects:{popularity:1,hype:5,fans:15000}},{id:'organic',label:'Let fans carry it',cost:0,effects:{hype:2,fans:7000}}]},
    {id:'press',title:'A headline puts your team on the spot',body:'The story is gaining attention. Your response can shape how the next news cycle reads.',choices:[{id:'statement',label:'Prepare a measured statement · $18K',cost:18000,effects:{popularity:1,prestige:2}},{id:'quiet',label:'Stay quiet and focus on music',cost:0,effects:{hype:2}}]},
    {id:'awards',title:'An awards nomination list is announced',body:'Your name did not make this round. Your team can acknowledge it or put the energy into the next release.',choices:[{id:'gracious',label:'Congratulate the nominees',cost:0,effects:{prestige:2,popularity:1}},{id:'next',label:'Redirect attention to the next era',cost:0,effects:{hype:4}}]}
  ];
  if(!APPS_LIST.some(app=>app.id===APP_ID))APPS_LIST.push({id:APP_ID,name:'Career Command',cat:'Career',icon:'◈',bg:'linear-gradient(135deg,#14283d,#563269)',fg:'#fff'});

  const style=document.createElement('style');
  style.textContent=`
    .cc-page{background:#10131a;color:#f5f3f7;border:1px solid #2c303c;border-radius:20px;padding:20px;max-width:1200px;margin:auto}
    .cc-head{display:flex;justify-content:space-between;align-items:flex-start;gap:15px;margin-bottom:14px}.cc-kicker{font-size:.65rem;letter-spacing:.13em;color:#ee83bd;font-weight:850}.cc-head h2{margin:4px 0;font-size:1.5rem}.cc-head p,.cc-muted{color:#9ba2b0;font-size:.75rem;margin:0}
    .cc-overview{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:9px;margin-bottom:12px}.cc-stat,.cc-panel{background:#181b24;border:1px solid #2d313d;border-radius:14px;padding:13px;min-width:0}.cc-stat span{display:block;color:#9ca5b4;font-size:.66rem}.cc-stat strong{display:block;margin-top:6px;font-size:1rem}.cc-grid{display:grid;grid-template-columns:1.15fr .85fr;gap:11px;margin-bottom:11px}.cc-panel h3{font-size:.88rem;margin:0 0 10px}.cc-plan-form{display:grid;grid-template-columns:1.3fr .7fr auto;gap:7px;margin-bottom:9px}.cc-plan-form select,.cc-plan-form input{min-width:0;border:1px solid #3c4250;border-radius:8px;background:#10131a;color:#f4f4f8;padding:9px;font-size:.69rem}.cc-btn{border:1px solid #57436b;background:#282131;color:#f5e9ff;border-radius:8px;padding:8px 10px;font-weight:750;font-size:.67rem;cursor:pointer}.cc-btn:disabled{opacity:.45;cursor:default}.cc-row{display:flex;align-items:center;justify-content:space-between;gap:9px;padding:9px 0;border-top:1px solid #292d37}.cc-row-title{font-size:.71rem;font-weight:750}.cc-row-sub{font-size:.62rem;color:#989eac;margin-top:3px}.cc-goal{padding:9px 0;border-top:1px solid #292d37}.cc-goal-top{display:flex;justify-content:space-between;gap:8px;font-size:.7rem}.cc-meter{height:5px;background:#2b2f39;border-radius:8px;margin:7px 0}.cc-meter i{display:block;height:100%;background:#df68ae;border-radius:8px}.cc-event{border-color:#69435f;background:linear-gradient(135deg,#251b29,#181b24)}.cc-event p{font-size:.7rem;line-height:1.45;color:#b5b4bf}.cc-event-actions{display:flex;gap:6px;flex-wrap:wrap}.cc-campaign{display:grid;grid-template-columns:1fr 1fr auto;gap:7px;align-items:end}.cc-campaign label{display:grid;gap:4px;color:#a1a7b4;font-size:.64rem}.cc-campaign select{min-width:0;border:1px solid #3c4250;border-radius:8px;background:#10131a;color:#f5f3f7;padding:9px;font-size:.68rem}.cc-foot{font-size:.62rem;line-height:1.4;color:#858d9a;margin:9px 0 0}
    @media(max-width:760px){.cc-page{padding:13px}.cc-overview{grid-template-columns:repeat(2,minmax(0,1fr))}.cc-grid{grid-template-columns:1fr}.cc-plan-form{grid-template-columns:1fr 1fr}.cc-plan-form .cc-btn{grid-column:1/-1}.cc-campaign{grid-template-columns:1fr 1fr}.cc-campaign .cc-btn{grid-column:1/-1}}
  `;
  document.head.appendChild(style);

  function ensureCommand(s){
    const data=s.industry.careerCommand||= {};
    data.plans||=[];data.claimedGoals||={};data.eventHistory||=[];
    data.releaseStrategy ||= 'chart';
    data.pendingEvent ||= null;
    return data;
  }
  function netWorth(){
    let total=0;
    try{total=Number(getPlayerForbesBreakdown()?.total)||0}catch{}
    const homes=state.industry.realEstate?.ownedHomes||[];
    return total+homes.reduce((sum,h)=>sum+Math.max(0,(Number(h.marketValue)||Number(h.price)||0)-(Number(h.mortgageBalance)||0)),0)+Number(state.industry.discographyBank?.savingsBalance||0);
  }
  function plansDue(data){
    return data.plans.filter(p=>!p.done).sort((a,b)=>a.week-b.week).slice(0,7);
  }
  function schedulePlan(){
    const type=document.getElementById('cc-plan-type')?.value||'Studio session';
    const ahead=Math.max(1,Math.min(52,Math.floor(Number(document.getElementById('cc-plan-weeks')?.value)||1)));
    const targetWeek=Number(state.meta.week||0)+ahead;
    const date=new Date(state.meta.date);date.setDate(date.getDate()+ahead*7);
    const data=ensureCommand(state);
    data.plans.push({id:'ccp_'+Date.now().toString(36),type,week:targetWeek,date:date.toISOString().slice(0,10),done:false});
    saveCurrentSlot();renderAll();showToast(type+' added to your career calendar.');
  }
  function completePlan(id){
    const p=ensureCommand(state).plans.find(item=>item.id===id);
    if(!p||p.done)return;
    p.done=true;p.completedWeek=state.meta.week;
    saveCurrentSlot();renderAll();
  }
  function goalList(){
    const released=(state.catalog.tracks||[]).filter(t=>t.releaseDate||Number(t.totalStreams)>0);
    const streams=released.reduce((sum,t)=>sum+(Number(t.totalStreams)||0),0);
    const albums=(state.catalog.albums||[]).length;
    const tours=(state.industry.pastTours||[]).length+(state.industry.activeTour?1:0);
    const goals=[
      {id:'debut',title:'Release your first song',value:released.length,target:1,reward:10000,label:'released songs'},
      {id:'viral',title:'Reach 1 million catalog streams',value:streams,target:1000000,reward:50000,label:'streams'},
      {id:'fans',title:'Build a 100K fanbase',value:Number(state.artist.fans)||0,target:100000,reward:40000,label:'fans'},
      {id:'album',title:'Release your first album',value:albums,target:1,reward:75000,label:'albums'},
      {id:'tour',title:'Complete a tour',value:tours,target:1,reward:60000,label:'tours'},
      {id:'label',title:'Build your own label',value:state.industry.ownedLabel?1:0,target:1,reward:150000,label:'label'},
      {id:'wealth',title:'Reach $1M estimated net worth',value:netWorth(),target:1000000,reward:100000,label:'net worth'}
    ];
    return goals.map(g=>({...g,complete:g.value>=g.target,progress:Math.min(100,Math.floor(g.value/g.target*100))}));
  }
  function claimGoal(id){
    const data=ensureCommand(state),goal=goalList().find(g=>g.id===id);
    if(!goal?.complete||data.claimedGoals[id])return;
    data.claimedGoals[id]=true;state.artist.cash+=goal.reward;
    if(typeof addCareerLog==='function')addCareerLog('Career milestone: '+goal.title,'Career Command bonus · '+fmtMoney(goal.reward)+'.');
    saveCurrentSlot();renderAll();showToast('Milestone bonus: '+fmtMoney(goal.reward)+'.');
  }
  function applyEffects(effects){
    Object.entries(effects||{}).forEach(([key,amount])=>{
      if(key==='fans'){state.artist.fans=Math.max(0,(Number(state.artist.fans)||0)+amount);return}
      const max=key==='energy'?100:100;
      state.artist[key]=Math.max(0,Math.min(max,(Number(state.artist[key])||0)+amount));
    });
  }
  function chooseEvent(choiceId){
    const data=ensureCommand(state),event=data.pendingEvent;
    if(!event)return;
    const template=EVENT_SET.find(e=>e.id===event.id),choice=template?.choices.find(c=>c.id===choiceId);
    if(!choice)return;
    if(state.artist.cash<choice.cost)return showToast('Need '+fmtMoney(choice.cost)+' to choose that response.');
    state.artist.cash-=choice.cost;applyEffects(choice.effects);
    data.eventHistory.unshift({title:event.title,choice:choice.label,week:state.meta.week,date:state.meta.date});
    data.eventHistory=data.eventHistory.slice(0,12);data.pendingEvent=null;
    if(typeof addCareerLog==='function')addCareerLog('Industry moment: '+event.title,choice.label);
    saveCurrentSlot();renderAll();showToast('Your response is in. The industry is watching.');
  }
  function createEvent(s){
    const data=ensureCommand(s);
    if(data.pendingEvent||(s.meta.week||0)<3||(s.meta.week||0)%3!==0)return;
    const index=Math.floor((s.meta.week/3-1)%EVENT_SET.length);
    const event=EVENT_SET[index];
    data.pendingEvent={id:event.id,title:event.title,body:event.body,week:s.meta.week};
  }
  function launchCampaign(){
    const trackId=document.getElementById('cc-campaign-track')?.value;
    const strategyId=document.getElementById('cc-campaign-strategy')?.value;
    const track=(state.catalog.tracks||[]).find(t=>String(t.id)===String(trackId));
    const strategy=STRATEGIES.find(item=>item.id===strategyId);
    if(!track||!strategy)return showToast('Choose a released song and campaign strategy.');
    if(!track.releaseDate&&!Number(track.totalStreams))return showToast('Campaigns can be attached to a released song.');
    if(strategy.requiresVideo&&!track.hasMV)return showToast('This strategy needs a music video for that song.');
    if(state.artist.cash<strategy.cost)return showToast('Need '+fmtMoney(strategy.cost)+' for this campaign.');
    state.artist.cash-=strategy.cost;
    track.careerCampaignBoostPct=strategy.boost;
    track.careerCampaignUntilWeek=(state.meta.week||0)+strategy.weeks;
    ensureCommand(state).releaseStrategy=strategy.id;
    if(typeof addCareerLog==='function')addCareerLog('Release campaign: '+strategy.name,track.title+' · '+strategy.weeks+' week stream boost.');
    saveCurrentSlot();renderAll();showToast(strategy.name+' launched for '+track.title+'.');
  }
  function renderCareerCommand(){
    const data=ensureCommand(state),goals=goalList(),due=plansDue(data);
    const allTracks=(state.catalog.tracks||[]).filter(t=>t.releaseDate||Number(t.totalStreams)>0);
    const latestTrack=allTracks.slice().sort((a,b)=>(Number(b.releaseWeek)||0)-(Number(a.releaseWeek)||0))[0];
    const era=state.artist.era||state.industry.currentEra?.name||'Current era';
    const overview=[
      ['Current era',era],
      ['Latest release',latestTrack?.title||'No song released yet'],
      ['Career net worth',fmtMoney(netWorth())],
      ['Upcoming plans',due.length?due.length+' scheduled':'No plans yet']
    ].map(([label,value])=>`<article class="cc-stat"><span>${esc(label)}</span><strong>${esc(String(value))}</strong></article>`).join('');
    const planHtml=due.map(p=>`<div class="cc-row"><div><div class="cc-row-title">${esc(p.type)}</div><div class="cc-row-sub">Week ${Number(p.week)||0} · ${esc(p.date||'Date not set')}</div></div><button class="cc-btn" onclick="careerCommandComplete('${p.id}')">Done</button></div>`).join('');
    const goalsHtml=goals.map(g=>{const claimed=!!data.claimedGoals[g.id];return `<div class="cc-goal"><div class="cc-goal-top"><strong>${esc(g.title)}</strong><span>${g.complete?(claimed?'Complete ✓':'Ready to claim'):g.progress+'%'}</span></div><div class="cc-meter"><i style="width:${g.progress}%"></i></div><div class="cc-row-sub">${g.complete?'Milestone bonus '+fmtMoney(g.reward):fmtCompact(Math.min(g.value,g.target))+' / '+fmtCompact(g.target)+' '+esc(g.label)}</div>${g.complete&&!claimed?`<button class="cc-btn" style="margin-top:6px" onclick="careerCommandClaim('${g.id}')">Claim ${fmtMoney(g.reward)}</button>`:''}</div>`}).join('');
    const event=data.pendingEvent;
    const eventHtml=event?(()=>{const t=EVENT_SET.find(e=>e.id===event.id);return `<section class="cc-panel cc-event"><span class="cc-kicker">INDUSTRY MOMENT · WEEK ${event.week}</span><h3 style="margin-top:6px">${esc(event.title)}</h3><p>${esc(event.body)}</p><div class="cc-event-actions">${t.choices.map(c=>`<button class="cc-btn" ${state.artist.cash<c.cost?'disabled':''} onclick="careerCommandChooseEvent('${c.id}')">${esc(c.label)}</button>`).join('')}</div></section>`})():`<section class="cc-panel"><h3>Industry moments</h3><p class="cc-muted">New rival, press, viral, and awards situations arrive every few game weeks.</p>${data.eventHistory.slice(0,2).map(e=>`<div class="cc-row"><div><div class="cc-row-title">${esc(e.title)}</div><div class="cc-row-sub">Week ${e.week} · ${esc(e.choice)}</div></div></div>`).join('')}</section>`;
    const campaignTracks=allTracks.map(t=>`<option value="${esc(String(t.id))}" ${t.id===latestTrack?.id?'selected':''}>${esc(t.title||'Untitled song')}</option>`).join('');
    const campaignOptions=STRATEGIES.map(x=>`<option value="${x.id}">${esc(x.name)} · ${fmtMoney(x.cost)} · +${Math.round(x.boost*100)}% streams for ${x.weeks} weeks${x.requiresVideo?' · video required':''}</option>`).join('');
    const planTypes=['Studio session','Single release','Album rollout','Music video','Press run','Tour planning','Business meeting','Rest day'].map(t=>`<option>${t}</option>`).join('');
    return `<section class="cc-page"><header class="cc-head"><div><span class="cc-kicker">CAREER COMMAND</span><h2>Your career, planned</h2><p>Set the next move, track milestones, and make the industry moments yours.</p></div><span class="cc-muted">${fmtDateStr(state.meta.date)} · Week ${state.meta.week}</span></header>
      <div class="cc-overview">${overview}</div><div class="cc-grid"><section class="cc-panel"><h3>Era calendar</h3><div class="cc-plan-form"><select id="cc-plan-type">${planTypes}</select><input id="cc-plan-weeks" type="number" min="1" max="52" value="1" aria-label="Weeks ahead"><button class="cc-btn" onclick="careerCommandSchedule()">Add plan</button></div>${planHtml||'<p class="cc-muted">Nothing scheduled. Add a release, studio session, press run, or rest day.</p>'}<p class="cc-foot">Plans are reminders on this save and won’t advance time or spend money by themselves.</p></section><section class="cc-panel"><h3>Artist goals</h3>${goalsHtml}</section></div>
      ${eventHtml}<section class="cc-panel" style="margin-top:11px"><h3>Release strategy decisions</h3><p class="cc-muted" style="margin-bottom:10px">Choose a released track and a campaign. The stream lift affects the song for a limited number of weeks.</p>${allTracks.length?`<div class="cc-campaign"><label>Release<select id="cc-campaign-track">${campaignTracks}</select></label><label>Campaign<select id="cc-campaign-strategy">${campaignOptions}</select></label><button class="cc-btn" onclick="careerCommandLaunch()">Launch campaign</button></div>`:'<p class="cc-muted">Release a song to unlock campaign strategy choices.</p>'}<p class="cc-foot">Campaign costs are deducted from game cash. Music video strategy requires a video attached to the release.</p></section></section>`;
  }
  window.careerCommandSchedule=schedulePlan;window.careerCommandComplete=completePlan;window.careerCommandClaim=claimGoal;window.careerCommandChooseEvent=chooseEvent;window.careerCommandLaunch=launchCampaign;
  CLBus.onMigrate(ensureCommand);CLBus.onWeek(createEvent);
  CLBus.registerApp({id:APP_ID,name:'Career Command',cat:'Career',icon:'◈',bg:'linear-gradient(135deg,#14283d,#563269)',fg:'#fff'},renderCareerCommand);
})();
