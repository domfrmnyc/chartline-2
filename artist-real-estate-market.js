// CHARTLINE — persistent real estate market values, cash purchases and resale equity.
const ARTIST_MARKET_ADDITIONS = [
 {id:'manhattan-legacy-tower',name:'Manhattan Legacy Sky Estate',address:'Upper East Side, Manhattan, NY',city:'New York',type:'Sky estate',beds:8,baths:11,sqft:15400,price:82000000,rent:420000,taxMonthly:68300,maintMonthly:52000,stamina:48,privacy:4,musicScene:5,paparazzi:5,minPop:90,minFans:28000000,minAlbums:7,amenities:['Private elevator bank','Three-floor recording suite','Indoor pool','Staff residence'],photo:'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=85',description:'A multi-floor residence with private lift access, production rooms, and a full household wing.'},
 {id:'london-royal-compound',name:'London Royal Park Compound',address:'Kensington, London, UK',city:'London',type:'Townhouse compound',beds:9,baths:12,sqft:19200,price:128000000,rent:610000,taxMonthly:106700,maintMonthly:78000,stamina:50,privacy:5,musicScene:4,paparazzi:5,minPop:92,minFans:42000000,minAlbums:8,amenities:['Private garden','Recording salon','Underground garage','Guest residence'],photo:'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=85',description:'A historic London residence rebuilt with private creative rooms and space for staff and guests.'},
 {id:'tokyo-sky-estate',name:'Tokyo Skyline Sky Estate',address:'Minato City, Tokyo, JP',city:'Tokyo',type:'Sky residence',beds:8,baths:10,sqft:16800,price:168000000,rent:790000,taxMonthly:140000,maintMonthly:96000,stamina:51,privacy:4,musicScene:5,paparazzi:4,minPop:93,minFans:55000000,minAlbums:9,amenities:['Private sky garden','Recording floor','Wellness pavilion','Secure lift'],photo:'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=85',description:'A private multi-level residence with a dedicated recording floor and a skyline garden.'},
 {id:'riviera-palace',name:'French Riviera Palace Estate',address:'Cap d’Antibes, French Riviera, FR',city:'French Riviera',type:'Palace estate',beds:12,baths:16,sqft:28600,price:218000000,rent:1040000,taxMonthly:181700,maintMonthly:148000,stamina:53,privacy:5,musicScene:3,paparazzi:5,minPop:95,minFans:76000000,minAlbums:10,amenities:['Private cove','Recording villa','Two guest houses','Staff village'],photo:'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=85',description:'A coastal compound with private shoreline, guest homes, and secluded creative spaces.'},
 {id:'dubai-palm-compound',name:'Palm Jumeirah Crown Compound',address:'Palm Jumeirah, Dubai, UAE',city:'Dubai',type:'Island compound',beds:14,baths:19,sqft:36500,price:278000000,rent:1360000,taxMonthly:231700,maintMonthly:225000,stamina:56,privacy:5,musicScene:4,paparazzi:5,minPop:97,minFans:125000000,minAlbums:12,amenities:['Private beach','Recording pavilion','Marina berth','Wellness spa','Staff wing'],photo:'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1200&q=85',description:'A private palm-island estate with its own beach frontage, marina access, and recording pavilion.'},
 {id:'private-island-350m',name:'Private Island Recording Kingdom',address:'Private island, Caribbean',city:'Caribbean',type:'Private island estate',beds:18,baths:24,sqft:62000,price:350000000,rent:1850000,taxMonthly:291700,maintMonthly:420000,stamina:60,privacy:5,musicScene:2,paparazzi:4,minPop:98,minFans:180000000,minAlbums:14,amenities:['Private runway','Recording campus','Marina','Staff village','Wellness center','Guest villas'],photo:'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=1200&q=85',description:'A private island property with a recording campus, runway, marina, staff village, and multiple guest villas.'}
];
ARTIST_HOMES.push(...ARTIST_MARKET_ADDITIONS);
Object.assign(ARTIST_HOMES.find(home=>home.id==='la-belair-estate')||{}, {price:72000000,rent:335000,taxMonthly:60000,maintMonthly:36000});
Object.assign(ARTIST_HOMES.find(home=>home.id==='beverly-crest-mansion')||{}, {price:118000000,rent:560000,taxMonthly:98300,maintMonthly:76000});
Object.assign(ARTIST_HOMES.find(home=>home.id==='star-island-miami')||{}, {price:225000000,rent:1080000,taxMonthly:187500,maintMonthly:174000});

function ensureArtistMarketState(s) {
  ensureArtistLifestyle(s);
  const estate=s.industry.realEstate;
  estate.marketValues ||= {};
  estate.marketHistory ||= {};
  estate.transactions ||= [];
  estate.lastMarketWeek ??= s.meta.week || 0;
  ARTIST_HOMES.forEach(home=>{
    if(!Number.isFinite(estate.marketValues[home.id])) estate.marketValues[home.id]=home.price;
    estate.marketHistory[home.id] ||= [{week:s.meta.week||0,value:estate.marketValues[home.id]}];
  });
  estate.ownedHomes.forEach(record=>{
    record.marketValue=estate.marketValues[record.propertyId]||record.marketValue||record.price;
  });
}

function artistMarketValue(homeId) {
  const home=realEstateHome(homeId);
  return Math.round(state.industry.realEstate.marketValues?.[homeId]||home?.price||0);
}

function artistMarketRent(homeId) {
  const home=realEstateHome(homeId);
  if(!home)return 0;
  const base=home.price||1;
  return Math.round(home.rent*artistMarketValue(homeId)/base);
}

function realEstateWeeklyRent(home) { return Math.ceil(artistMarketRent(home.id)/4.345); }

function artistMarketAppendTransaction(entry) {
  const estate=state.industry.realEstate;
  estate.transactions.unshift({id:uid('re_tx_'),week:state.meta.week,date:state.meta.date,...entry});
  if(estate.transactions.length>100)estate.transactions.length=100;
}

function artistLifeFinanceTerms(home,choice) {
  const price=artistMarketValue(home.id);
  if(choice==='full')return {down:1,rate:0,name:'Paid in full',principal:0,upfront:Math.round(price*1.025),weekly:Math.round((home.taxMonthly+home.maintMonthly)/4.345)};
  const terms=choice==='artist'?{down:.1,rate:.082,name:'Artist income loan'}:{down:.2,rate:.065,name:'Conventional loan'};
  const principal=price*(1-terms.down),monthlyRate=terms.rate/12,months=360;
  const monthly=principal*monthlyRate/(1-Math.pow(1+monthlyRate,-months));
  return {...terms,principal,upfront:Math.round(price*terms.down+price*.025),weekly:Math.round(monthly/4.345+(home.taxMonthly+home.maintMonthly)/4.345)};
}

function artistLifeBuyHome(homeId) {
  ensureArtistMarketState(state);
  const home=realEstateHome(homeId);
  if(!home)return;
  if(!artistLifeUnlocked(home))return showToast(`Unlocks with ${artistLifeUnlockText(home)}.`);
  if(realEstateOwned(homeId))return showToast('You already own this home.');
  const choice=REAL_ESTATE_UI.purchaseMode||'finance';
  const loanChoice=choice==='full'?'full':document.getElementById('artist-finance-choice')?.value||'standard';
  if(loanChoice==='artist'&&(state.artist.popularity<35&&state.artist.fans<500000))return showToast('Artist income financing unlocks at Popularity 35 or 500K fans.');
  const terms=artistLifeFinanceTerms(home,loanChoice);
  if(state.artist.cash<terms.upfront)return showToast(`Need ${fmtMoney(terms.upfront)} upfront for this purchase.`);
  const price=artistMarketValue(homeId);
  state.artist.cash-=terms.upfront;
  const record={propertyId:home.id,price,marketValue:price,downPayment:Math.round(price*terms.down),closingCosts:Math.round(price*.025),mortgageBalance:terms.principal,weeklyCost:terms.weekly,purchasedWeek:state.meta.week,lateWeeks:0,loanType:terms.name,interestRate:terms.rate,paidInFull:loanChoice==='full',rentedOut:false};
  state.industry.realEstate.ownedHomes.push(record);
  state.industry.realEstate.activeResidence={propertyId:home.id,mode:'owned',sinceWeek:state.meta.week};
  artistMarketAppendTransaction({type:'purchase',propertyId:home.id,title:home.name,value:price,loan:terms.name});
  addCareerLog(`Bought a home: ${home.name}`,`${terms.name} · ${fmtMoney(terms.upfront)} upfront · ${fmtMoney(terms.weekly)} weekly carrying cost.`);
  saveCurrentSlot();renderAll();showToast(`🏡 Bought ${home.name} ${loanChoice==='full'?'in full':'with '+terms.name.toLowerCase()}.`);
}

function artistMarketSellHome(homeId) {
  ensureArtistMarketState(state);
  const record=realEstateOwned(homeId),home=realEstateHome(homeId);
  if(!record||!home)return showToast('You do not own this home.');
  if(state.industry.realEstate.activeResidence?.propertyId===homeId&&state.industry.realEstate.activeResidence?.mode==='rent')return showToast('This is currently a rental, not an owned residence.');
  const value=artistMarketValue(homeId),fee=Math.round(value*.06),mortgage=record.mortgageBalance||0,net=value-fee-mortgage;
  if(net<0&&state.artist.cash<Math.abs(net))return showToast(`This sale leaves ${fmtMoney(Math.abs(net))} to pay off. Add funds before selling.`);
  state.artist.cash+=net;
  state.industry.realEstate.ownedHomes=state.industry.realEstate.ownedHomes.filter(item=>item.propertyId!==homeId);
  delete state.industry.realEstate.lifestyle.rentedHomes[homeId];
  if(state.industry.realEstate.activeResidence?.propertyId===homeId)state.industry.realEstate.activeResidence=null;
  artistMarketAppendTransaction({type:'sale',propertyId:homeId,title:home.name,value,closingFee:fee,mortgagePaid:mortgage,net});
  addCareerLog(`Sold home: ${home.name}`,`Market price ${fmtMoney(value)} · after 6% selling costs and mortgage payoff, received ${fmtMoney(net)}.`);
  saveCurrentSlot();renderAll();showToast(`🏷️ Sold ${home.name} for ${fmtMoney(value)}.`);
}

function artistMarketSetPurchaseMode(homeId,mode) {
  REAL_ESTATE_UI.purchaseMode=mode;
  renderAll();
}

function artistLifeBuyUpgrade(homeId,upgradeId) {
  return artistMarketSetUpgrade(homeId,upgradeId);
}

function artistMarketSetUpgrade(homeId,upgradeId) {
  const home=realEstateHome(homeId),upgrade=ARTIST_LIFE_UPGRADES.find(item=>item.id===upgradeId);
  if(!home||artistLifeCurrentHomeId()!==homeId||!upgrade)return showToast('Choose your current residence first.');
  if(artistLifeHasUpgrade(homeId,upgradeId))return showToast('That upgrade is already installed.');
  if(state.artist.cash<upgrade.cost)return showToast(`Need ${fmtMoney(upgrade.cost)} for this upgrade.`);
  state.artist.cash-=upgrade.cost;
  artistLifeUpgradeSet(homeId).push(upgradeId);
  const increase=Math.round(upgrade.cost*.82);
  state.industry.realEstate.marketValues[homeId]=artistMarketValue(homeId)+increase;
  const record=realEstateOwned(homeId);if(record)record.marketValue=state.industry.realEstate.marketValues[homeId];
  artistMarketAppendTransaction({type:'upgrade',propertyId:homeId,title:home.name,value:increase,detail:upgrade.name});
  addCareerLog(`Home Upgrade: ${upgrade.name}`,`Installed at ${home.name}; estimated market value increased by ${fmtMoney(increase)}.`);
  saveCurrentSlot();renderAll();showToast(`🛠️ Installed ${upgrade.name}. Estimated value is up ${fmtMoney(increase)}.`);
}

function artistMarketTick(s) {
  ensureArtistMarketState(s);
  const estate=s.industry.realEstate;
  const elapsed=Math.max(0,(s.meta.week||0)-(estate.lastMarketWeek??(s.meta.week||0)));
  if(elapsed<=0)return;
  for(let week=0;week<elapsed;week++) {
    ARTIST_HOMES.forEach(home=>{
      const scene=Number(home.musicScene||3),privacy=Number(home.privacy||3);
      const demand=(scene-3)*.000055+(privacy-3)*.00004;
      const marketNoise=(Math.random()-.48)*.0008;
      const weeklyRate=Math.max(-.0005,Math.min(.0011,.00035+demand+marketNoise));
      estate.marketValues[home.id]=Math.max(home.price*.6,Math.round(estate.marketValues[home.id]*(1+weeklyRate)));
    });
    estate.ownedHomes.forEach(record=>{
      const balance=Math.max(0,Number(record.mortgageBalance||0));
      const annualRate=Number(record.interestRate||.065);
      if(balance>0) {
        const monthlyRate=annualRate/12;
        const monthlyPayment=balance*monthlyRate/(1-Math.pow(1+monthlyRate,-360));
        const interest=balance*annualRate/52;
        const principal=Math.max(0,monthlyPayment/4.345-interest);
        record.mortgageBalance=Math.max(0,Math.round(balance-principal));
      }
    });
  }
  estate.lastMarketWeek=s.meta.week;
  ARTIST_HOMES.forEach(home=>{
    const record=estate.ownedHomes.find(item=>item.propertyId===home.id);
    if(record)record.marketValue=estate.marketValues[home.id];
    const history=estate.marketHistory[home.id]||[];
    if(!history.length||history[history.length-1].week!==s.meta.week)history.push({week:s.meta.week,value:estate.marketValues[home.id]});
    estate.marketHistory[home.id]=history.slice(-52);
  });
}

const ARTIST_MARKET_BASE_CARD = realEstateCard;
realEstateCard = function(home) {
  let card=ARTIST_MARKET_BASE_CARD(home);
  if(REAL_ESTATE_UI.mode==='buy') {
    const before=realEstateMoney(home.price),after=realEstateMoney(artistMarketValue(home.id));
    card=card.replace(`<div class="re-price">${before}`,`<div class="re-price">${after}`);
  } else {
    const before=realEstateMoney(home.rent),after=realEstateMoney(artistMarketRent(home.id));
    card=card.replace(`<div class="re-price">${before}`,`<div class="re-price">${after}`);
  }
  return card;
};

const ARTIST_MARKET_BASE_MANAGEMENT = artistLifeManagementPanel;
artistLifeManagementPanel = function() {
  ensureArtistMarketState(state);
  const data=state.industry.realEstate.lifestyle,currentId=artistLifeCurrentHomeId();
  const rows=state.industry.realEstate.ownedHomes.map(record=>{
    const home=realEstateHome(record.propertyId);if(!home)return '';
    const value=artistMarketValue(home.id),equity=value-(record.mortgageBalance||0),rented=data.rentedHomes[home.id];
    return `<article class="al-owned-home"><div><strong>${esc(home.name)}</strong><small>${artistLifeCurrentHomeId()===home.id?'Your residence':rented?'Rental listing':'Owned property'} · Value ${fmtMoney(value)} · Equity ${fmtMoney(equity)}</small></div><div class="am-owned-actions">${currentId!==home.id?`<button class="re-secondary" onclick="realEstateSetHome('${home.id}')">Live here</button><button class="re-secondary" onclick="artistLifeToggleRental('${home.id}')">${rented?'Stop renting':'Rent it out'}</button>`:''}<button class="re-secondary" onclick="artistMarketSellHome('${home.id}')">Sell home</button></div></article>`;
  }).join('')||'<div class="re-empty">You do not own a property yet. Renting does not add a home to your portfolio.</div>';
  const home=realEstateHome(currentId);
  return `<section class="al-management"><div class="al-management-head"><div><span class="re-kicker">ARTIST HOUSEHOLD</span><h2>Homes, staff & life on the road</h2><p>Market values update as neighborhoods move. Homes you own build equity; mortgages, taxes and upkeep still apply.</p></div>${home?`<button class="re-secondary" onclick="artistLifeRestAtHome()">Rest at ${esc(home.name)} · +${artistLifeExtraStamina(home.id)} energy</button>`:''}</div><div class="al-owned-list">${rows}</div></section>`;
};

const ARTIST_MARKET_BASE_RENDER = renderArtistLifeZillowApp;
function renderArtistMarketApp() {
  ensureArtistMarketState(state);
  let html=ARTIST_MARKET_BASE_RENDER();
  if(REAL_ESTATE_UI.selected) {
    const home=realEstateHome(REAL_ESTATE_UI.selected);
    if(home&&REAL_ESTATE_UI.mode==='rent') html=html.replace(realEstateMoney(home.rent),realEstateMoney(artistMarketRent(home.id)));
    if(home&&REAL_ESTATE_UI.mode==='buy'&&!realEstateOwned(home.id)) {
      const oldPrice=realEstateMoney(home.price),currentPrice=realEstateMoney(artistMarketValue(home.id));
      html=html.replace(oldPrice,currentPrice);
      const purchaseMode=REAL_ESTATE_UI.purchaseMode||'finance';
      const fullCost=Math.round(artistMarketValue(home.id)*1.025);
      const modeBar=`<div class="am-purchase-modes"><button class="${purchaseMode==='full'?'active':''}" onclick="artistMarketSetPurchaseMode('${home.id}','full')">Buy in full <small>${fmtMoney(fullCost)} upfront</small></button><button class="${purchaseMode!=='full'?'active':''}" onclick="artistMarketSetPurchaseMode('${home.id}','finance')">Finance <small>Down payment + monthly loan</small></button></div>`;
      html=html.replace('<div class="al-finance">',modeBar+(purchaseMode==='full'?'<div class="al-finance am-hidden">':'<div class="al-finance">'));
      html=html.replace('</aside>',`<div class="am-market-note"><b>Current market value</b><span>${fmtMoney(artistMarketValue(home.id))}</span><small>Listing prices can appreciate or soften as the market changes.</small></div></aside>`);
      html=html.replace('</main>',`<section class="am-market-card"><h3>Live market estimate</h3><strong>${fmtMoney(artistMarketValue(home.id))}</strong><p>${fmtMoney(artistMarketValue(home.id)-home.price)} from initial asking price · neighborhood demand and time affect values.</p></section></main>`);
    }
    return html;
  }
  html=html.replace(/(<option value="50000000"[^>]*>Up to [^<]*<\/option>)/,existing=>existing+[100000000,200000000,350000000,500000000].map(max=>`<option value="${max}" ${REAL_ESTATE_UI.maxPrice===max?'selected':''}>Up to ${realEstateMoney(max)}</option>`).join(''));
  return html;
}

CLBus.onMigrate(ensureArtistMarketState);
CLBus.onWeek(artistMarketTick);
CLBus.registerApp({
  id: REAL_ESTATE_APP_ID, name: 'Zillow', cat: 'Lifestyle', icon: '🏠',
  bg: 'linear-gradient(135deg,#006aff,#183c8d)', fg: '#ffffff'
}, renderArtistMarketApp);
