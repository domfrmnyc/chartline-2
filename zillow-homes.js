// CHARTLINE — Zillow-style home search and artist residence management.
const ARTIST_HOMES = [
  {id:'queens-studio',name:'Sunny Queens Studio',address:'Astoria, Queens, NY',city:'New York',type:'Condo',beds:1,baths:1,sqft:680,price:285000,rent:2350,taxMonthly:285,maintMonthly:210,stamina:9,amenities:['Gym access','Transit nearby'],photo:'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=85',description:'A bright, practical starter home with an easy commute to recording rooms and venues.'},
  {id:'brooklyn-brownstone',name:'Renovated Brooklyn Brownstone',address:'Bed-Stuy, Brooklyn, NY',city:'New York',type:'Townhouse',beds:3,baths:2,sqft:1680,price:1125000,rent:6900,taxMonthly:1125,maintMonthly:850,stamina:14,amenities:['Quiet workspace','Back garden'],photo:'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=85',description:'A restored brownstone with room for a home office and guests.'},
  {id:'la-hillside',name:'Hillside Modern',address:'Glassell Park, Los Angeles, CA',city:'Los Angeles',type:'Single-family',beds:3,baths:2,sqft:1920,price:1480000,rent:7800,taxMonthly:1480,maintMonthly:980,stamina:17,amenities:['Recording nook','Outdoor deck'],photo:'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1200&q=85',description:'A private hillside home with space to work between sessions.'},
  {id:'atlanta-estate',name:'Westside Artist Retreat',address:'West Midtown, Atlanta, GA',city:'Atlanta',type:'Single-family',beds:4,baths:3,sqft:2740,price:895000,rent:5100,taxMonthly:745,maintMonthly:625,stamina:19,amenities:['Home gym','Studio room'],photo:'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=1200&q=85',description:'A roomy city home with a dedicated creative room and a small gym.'},
  {id:'miami-waterfront',name:'Bayfront Residence',address:'Edgewater, Miami, FL',city:'Miami',type:'Condo',beds:2,baths:2,sqft:1420,price:975000,rent:5800,taxMonthly:975,maintMonthly:770,stamina:18,amenities:['Pool','Waterfront view'],photo:'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=85',description:'A calm waterfront apartment with building amenities and a wide bay view.'},
  {id:'nashville-family',name:'Green Hills Craftsman',address:'Green Hills, Nashville, TN',city:'Nashville',type:'Single-family',beds:4,baths:3,sqft:2460,price:785000,rent:4400,taxMonthly:655,maintMonthly:550,stamina:18,amenities:['Music room','Large yard'],photo:'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1200&q=85',description:'A comfortable home with a flexible music room and space for family.'},
  {id:'la-celebrity-estate',name:'Hollywood Hills Estate',address:'Hollywood Hills, Los Angeles, CA',city:'Los Angeles',type:'Estate',beds:5,baths:5,sqft:5120,price:6850000,rent:29500,taxMonthly:5710,maintMonthly:4100,stamina:28,amenities:['Private studio','Pool','Security gate'],photo:'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=85',description:'A private hillside estate built for a high-profile schedule, with room for a full studio.'},
  {id:'beverly-mansion',name:'Beverly Crest Modern Mansion',address:'Beverly Crest, Los Angeles, CA',city:'Los Angeles',type:'Mansion',beds:7,baths:8,sqft:8900,price:15800000,rent:72000,taxMonthly:13170,maintMonthly:11200,stamina:35,amenities:['Recording suite','Wellness wing','Staff quarters','Gated grounds'],photo:'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=85',description:'A large private compound with a recording suite and space to recover between tour dates.'}
];

const REAL_ESTATE_UI = { mode:'buy', search:'', minBeds:0, maxPrice:0, selected:null, photoIndex:0 };
const REAL_ESTATE_APP_ID = 'zillow_homes';

function ensureRealEstateState(s) {
  if (!s) return;
  s.industry ||= {};
  s.industry.realEstate ||= { activeResidence:null, ownedHomes:[], rentArrears:0, mortgageArrears:0, lastBillWeek:null, lastRestWeek:null, homesVisited:[] };
  const h=s.industry.realEstate;
  h.ownedHomes ||= [];
  h.rentArrears ||= 0;
  h.mortgageArrears ||= 0;
  h.homesVisited ||= [];
}

const REAL_ESTATE_GALLERY_PHOTOS = [
  'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=85',
  'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=85',
  'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1200&q=85',
  'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=1200&q=85',
  'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=85'
];
function realEstateHome(id) { return ARTIST_HOMES.find(home=>home.id===id); }
function realEstatePhotos(home) {
  const start=ARTIST_HOMES.findIndex(entry=>entry.id===home.id);
  return Array.from({length:5},(_,index)=>index===0?home.photo:REAL_ESTATE_GALLERY_PHOTOS[(Math.max(0,start)+index)%REAL_ESTATE_GALLERY_PHOTOS.length]);
}
function realEstateOwned(id) { return state.industry.realEstate.ownedHomes.find(home=>home.propertyId===id); }
function realEstateMoney(value) { return typeof fmtMoney==='function' ? fmtMoney(value) : '$'+Math.round(value).toLocaleString(); }
function realEstateSaved(homeId) { return (state.industry.realEstate.homesVisited||[]).includes(homeId); }
function toggleRealEstateSaved(homeId) {
  const visited=state.industry.realEstate.homesVisited;
  const index=visited.indexOf(homeId);
  if(index>=0) visited.splice(index,1); else visited.push(homeId);
  saveCurrentSlot(); renderAll();
}

function realEstateWeeklyMortgage(price) {
  const principal=price*.8, monthlyRate=.065/12, months=360;
  const monthly=principal*monthlyRate/(1-Math.pow(1+monthlyRate,-months));
  return Math.round(monthly/4.345);
}
function realEstateWeeklyOwnerCost(home) {
  return Math.round(realEstateWeeklyMortgage(home.price)+(home.taxMonthly+home.maintMonthly)/4.345);
}
function realEstateWeeklyRent(home) { return Math.ceil(home.rent/4.345); }

function realEstateBuy(homeId) {
  ensureRealEstateState(state);
  const home=realEstateHome(homeId);
  if(!home) return;
  if(realEstateOwned(homeId)) return showToast('You already own this home.');
  const down=Math.round(home.price*.2);
  const closing=Math.round(home.price*.025);
  const upfront=down+closing;
  if(state.artist.cash<upfront) return showToast(`Need ${fmtMoney(upfront)} for down payment and closing costs.`);
  state.artist.cash-=upfront;
  const record={propertyId:home.id,price:home.price,downPayment:down,closingCosts:closing,mortgageBalance:home.price-down,weeklyCost:realEstateWeeklyOwnerCost(home),purchasedWeek:state.meta.week,lateWeeks:0};
  state.industry.realEstate.ownedHomes.push(record);
  state.industry.realEstate.activeResidence={propertyId:home.id,mode:'owned',sinceWeek:state.meta.week};
  addCareerLog(`Bought a home: ${home.name}`,`Paid ${fmtMoney(upfront)} upfront. Estimated mortgage, taxes and upkeep: ${fmtMoney(record.weeklyCost)} per week.`);
  saveCurrentSlot(); renderAll();
  showToast(`🏡 You bought ${home.name} and made it your home.`);
}

function realEstateRent(homeId) {
  ensureRealEstateState(state);
  const home=realEstateHome(homeId);
  if(!home) return;
  const deposit=home.rent;
  if(state.artist.cash<deposit) return showToast(`Need ${fmtMoney(deposit)} for the security deposit.`);
  state.artist.cash-=deposit;
  state.industry.realEstate.activeResidence={propertyId:home.id,mode:'rent',sinceWeek:state.meta.week,deposit};
  state.industry.realEstate.rentArrears=0;
  addCareerLog(`Moved into ${home.name}`,`Paid a ${fmtMoney(deposit)} security deposit. Rent is ${fmtMoney(realEstateWeeklyRent(home))} per week.`);
  saveCurrentSlot(); renderAll();
  showToast(`🔑 Lease signed for ${home.name}.`);
}

function realEstateSetHome(homeId) {
  const owned=realEstateOwned(homeId);
  if(!owned) return showToast('Buy the home before making it your residence.');
  state.industry.realEstate.activeResidence={propertyId:homeId,mode:'owned',sinceWeek:state.meta.week};
  saveCurrentSlot(); renderAll(); showToast(`🏠 ${realEstateHome(homeId).name} is now your residence.`);
}

function realEstateRest() {
  ensureRealEstateState(state);
  const residence=state.industry.realEstate.activeResidence;
  const home=residence&&realEstateHome(residence.propertyId);
  if(!home) return showToast('Choose a residence first.');
  const data=state.industry.realEstate;
  if(data.lastRestWeek===state.meta.week) return showToast('You already rested at home this week.');
  const before=state.artist.energy||0;
  state.artist.energy=clamp(before+home.stamina,-100,100);
  data.lastRestWeek=state.meta.week;
  saveCurrentSlot(); renderAll();
  showToast(`🛋️ Rested at home and recovered ${Math.max(0,state.artist.energy-before)} stamina.`);
}

function realEstateTick(s) {
  ensureRealEstateState(s);
  const h=s.industry.realEstate;
  if(h.lastBillWeek===s.meta.week) return;
  h.lastBillWeek=s.meta.week;
  const active=h.activeResidence&&realEstateHome(h.activeResidence.propertyId);
  let due=0, label='';
  if(active&&h.activeResidence.mode==='rent') { due=realEstateWeeklyRent(active); label='rent'; }
  if(active&&h.activeResidence.mode==='owned') {
    const record=h.ownedHomes.find(home=>home.propertyId===active.id);
    if(record){due=record.weeklyCost;label='mortgage, property tax and upkeep';}
  }
  h.ownedHomes.filter(home=>!active||home.propertyId!==active.id).forEach(record=>{due+=record.weeklyCost;});
  if(!due) return;
  const rentBill=!!(active&&h.activeResidence.mode==='rent');
  const previousArrears=rentBill?h.rentArrears:h.mortgageArrears;
  const totalDue=due+previousArrears;
  const paid=Math.min(Math.max(0,s.artist.cash||0),totalDue);
  s.artist.cash-=paid;
  const short=totalDue-paid;
  if(rentBill) h.rentArrears=short; else h.mortgageArrears=short;
  if(short>0) showToast(`Housing bill partly unpaid: ${fmtMoney(short)} remains due.`);
  else if(s.meta.week%4===0) showToast(`Housing costs paid: ${fmtMoney(totalDue)}.`);
}

function realEstateFilter(mode) { REAL_ESTATE_UI.mode=mode; renderAll(); }
function realEstateOpen(id) { REAL_ESTATE_UI.selected=id; renderAll(); }
function realEstateBack() { REAL_ESTATE_UI.selected=null; renderAll(); }

function realEstateCard(home) {
  const residence=state.industry.realEstate.activeResidence;
  const owned=realEstateOwned(home.id);
  const listingPrice=REAL_ESTATE_UI.mode==='rent'?home.rent:home.price;
  const priceSuffix=REAL_ESTATE_UI.mode==='rent'?'/mo':'';
  return `<article class="re-listing-card" onclick="realEstateOpen('${home.id}')">
    <div class="re-card-photo"><img src="${home.photo}" alt="${esc(home.name)} exterior" loading="lazy"><button class="re-save ${realEstateSaved(home.id)?'is-saved':''}" aria-label="Save listing" onclick="event.stopPropagation();toggleRealEstateSaved('${home.id}')">${realEstateSaved(home.id)?'♥':'♡'}</button><span class="re-photo-count">Photo 1 of 5</span></div>
    <div class="re-card-body"><div class="re-price">${realEstateMoney(listingPrice)}<small>${priceSuffix}</small></div><div class="re-facts"><b>${home.beds}</b> bd <b>${home.baths}</b> ba <b>${home.sqft.toLocaleString()}</b> sqft</div><strong class="re-card-name">${esc(home.name)}</strong><div class="re-card-address">${esc(home.address)}</div><div class="re-card-meta">${owned?'Owned listing':home.type} · ${home.stamina} stamina recovery</div>${residence?.propertyId===home.id?'<span class="re-live-badge">Your current home</span>':''}</div>
  </article>`;
}

function renderRealEstateApp() {
  ensureRealEstateState(state);
  const homes=ARTIST_HOMES.filter(home=>
    (!REAL_ESTATE_UI.search||[home.name,home.address,home.city,home.type].join(' ').toLowerCase().includes(REAL_ESTATE_UI.search.toLowerCase()))&&
    home.beds>=Number(REAL_ESTATE_UI.minBeds||0)&&
    (!REAL_ESTATE_UI.maxPrice||(REAL_ESTATE_UI.mode==='buy'?home.price:home.rent)<=REAL_ESTATE_UI.maxPrice)
  );
  const residence=state.industry.realEstate.activeResidence;
  const current=residence&&realEstateHome(residence.propertyId);
  if(REAL_ESTATE_UI.selected) {
    const home=realEstateHome(REAL_ESTATE_UI.selected);
    if(!home) REAL_ESTATE_UI.selected=null;
    else return `<div class="re-app"><div class="re-topbar"><button class="re-back" onclick="realEstateBack()">‹ Back to homes</button><div class="re-logo"><span>⌂</span> zillow <small>simulation homes</small></div><button class="re-account" onclick="realEstateFilter('saved')">♡ Saved</button></div>
      <div class="re-detail"><div class="re-gallery"><img src="${realEstatePhotos(home)[REAL_ESTATE_UI.photoIndex%5]}" alt="${esc(home.name)} home photo"><button class="re-gallery-prev" onclick="REAL_ESTATE_UI.photoIndex=(REAL_ESTATE_UI.photoIndex+4)%5;renderAll();">‹</button><button class="re-gallery-next" onclick="REAL_ESTATE_UI.photoIndex=(REAL_ESTATE_UI.photoIndex+1)%5;renderAll();">›</button><span>${REAL_ESTATE_UI.photoIndex+1} / 5</span></div>
      <div class="re-detail-grid"><main><div class="re-detail-price">${realEstateMoney(REAL_ESTATE_UI.mode==='rent'?home.rent:home.price)}<small>${REAL_ESTATE_UI.mode==='rent'?'/mo':''}</small></div><div class="re-detail-facts"><span><b>${home.beds}</b> bedrooms</span><span><b>${home.baths}</b> bathrooms</span><span><b>${home.sqft.toLocaleString()}</b> sqft</span></div><h1>${esc(home.name)}</h1><p class="re-address">${esc(home.address)}</p><div class="re-detail-description">${esc(home.description)}</div><div class="re-amenities"><h3>Home features</h3>${home.amenities.map(x=>`<span>${esc(x)}</span>`).join('')}</div><section class="re-home-benefits"><h3>Artist-life benefits</h3><div><b>+${home.stamina} stamina</b><span>Rest at home once per in-game week to recover energy. Higher-end homes have more recovery amenities.</span></div><div><b>Weekly carrying cost</b><span>${realEstateMoney(REAL_ESTATE_UI.mode==='rent'?realEstateWeeklyRent(home):realEstateWeeklyOwnerCost(home))} ${REAL_ESTATE_UI.mode==='rent'?'rent':'mortgage, taxes and upkeep'}</span></div></section></main>
      <aside class="re-action-card"><h2>${REAL_ESTATE_UI.mode==='rent'?'Lease this home':'Buy this home'}</h2><p>${REAL_ESTATE_UI.mode==='rent'? 'One month security deposit, then weekly rent.':'20% down plus estimated closing costs. Mortgage, taxes and upkeep are charged weekly.'}</p><div class="re-cost-row"><span>${REAL_ESTATE_UI.mode==='rent'?'Security deposit':'Down payment + closing'}</span><b>${realEstateMoney(REAL_ESTATE_UI.mode==='rent'?home.rent:Math.round(home.price*.225))}</b></div>${REAL_ESTATE_UI.mode==='rent'?`<button class="re-primary" onclick="realEstateRent('${home.id}')">Apply to rent</button>`:realEstateOwned(home.id)?`<button class="re-primary" onclick="realEstateSetHome('${home.id}')">Make this my home</button>`:`<button class="re-primary" onclick="realEstateBuy('${home.id}')">Buy home</button>`}<button class="re-secondary" onclick="toggleRealEstateSaved('${home.id}')">${realEstateSaved(home.id)?'♥ Saved':'♡ Save listing'}</button></aside></div></div>`;
  }
  if(REAL_ESTATE_UI.mode==='saved') {
    const saved=homes.filter(home=>realEstateSaved(home.id));
    return `<div class="re-app"><div class="re-topbar"><button class="re-back" onclick="realEstateFilter('buy')">‹ All homes</button><div class="re-logo"><span>⌂</span> zillow <small>simulation homes</small></div></div><h1 class="re-page-title">Saved homes</h1><div class="re-listings">${saved.map(realEstateCard).join('')||'<div class="re-empty">No saved homes yet.</div>'}</div></div>`;
  }
  return `<div class="re-app">
    <div class="re-topbar"><div class="re-logo"><span>⌂</span> zillow <small>simulation homes</small></div><button class="re-account" onclick="realEstateFilter('saved')">♡ Saved homes</button></div>
    <div class="re-search-hero"><div><span class="re-kicker">FIND YOUR NEXT HOME</span><h1>Make room for your next era.</h1><p>Homes for every stage of an artist’s career.</p></div><div class="re-search-controls"><div class="re-mode-switch"><button class="${REAL_ESTATE_UI.mode==='buy'?'active':''}" onclick="realEstateFilter('buy')">Buy</button><button class="${REAL_ESTATE_UI.mode==='rent'?'active':''}" onclick="realEstateFilter('rent')">Rent</button></div><input class="re-search-input" placeholder="Address, neighborhood, or city" value="${esc(REAL_ESTATE_UI.search)}" onchange="REAL_ESTATE_UI.search=this.value;renderAll();"><div class="re-filter-row"><select onchange="REAL_ESTATE_UI.minBeds=Number(this.value);renderAll()"><option value="0">Any beds</option><option value="1" ${REAL_ESTATE_UI.minBeds===1?'selected':''}>1+ beds</option><option value="2" ${REAL_ESTATE_UI.minBeds===2?'selected':''}>2+ beds</option><option value="3" ${REAL_ESTATE_UI.minBeds===3?'selected':''}>3+ beds</option><option value="4" ${REAL_ESTATE_UI.minBeds===4?'selected':''}>4+ beds</option></select><select onchange="REAL_ESTATE_UI.maxPrice=Number(this.value);renderAll()"><option value="0">Any price</option><option value="500000" ${REAL_ESTATE_UI.maxPrice===500000?'selected':''}>Up to ${realEstateMoney(500000)}</option><option value="1500000" ${REAL_ESTATE_UI.maxPrice===1500000?'selected':''}>Up to ${realEstateMoney(1500000)}</option><option value="5000000" ${REAL_ESTATE_UI.maxPrice===5000000?'selected':''}>Up to ${realEstateMoney(5000000)}</option></select><button class="re-filter-clear" onclick="REAL_ESTATE_UI.minBeds=0;REAL_ESTATE_UI.maxPrice=0;REAL_ESTATE_UI.search='';renderAll()">Reset filters</button></div></div></div>
    <div class="re-results-head"><div><h2>${homes.length} homes for ${REAL_ESTATE_UI.mode==='buy'?'sale':'rent'}</h2><p>Browse current listings and compare the cost of living.</p></div><select aria-label="Sort homes" onchange="REAL_ESTATE_UI.sort=this.value;renderAll()"><option value="price-asc">Sort: recommended</option><option value="price-desc">Price: high to low</option><option value="beds-desc">Most bedrooms</option></select></div>
    <div class="re-listings">${[...homes].sort((a,b)=>REAL_ESTATE_UI.sort==='price-desc'?b.price-a.price:REAL_ESTATE_UI.sort==='beds-desc'?b.beds-a.beds:REAL_ESTATE_UI.mode==='rent'?a.rent-b.rent:a.price-b.price).map(realEstateCard).join('')||'<div class="re-empty">No homes match. Try widening your filters.</div>'}</div>
    ${current?`<div class="re-residence-strip"><strong>Your current home</strong><span>${esc(current.name)} · ${residence.mode==='rent'?'Renting':'Owned'} · +${current.stamina} stamina recovery</span><button class="re-secondary" onclick="realEstateOpen('${current.id}')">Manage</button><button class="re-secondary" onclick="realEstateRest()">Rest at home</button></div>`:'<div class="re-residence-strip"><strong>No residence selected</strong><span>Choose a home to unlock rest and recovery benefits.</span></div>'}
    </div>`;
}

function renderRealEstateAppGuarded() {
  ensureRealEstateState(state);
  if (REAL_ESTATE_UI.mode==='saved') {
    const original=REAL_ESTATE_UI.search;
    REAL_ESTATE_UI.search='';
    const html=renderRealEstateApp();
    REAL_ESTATE_UI.search=original;
    return html;
  }
  return renderRealEstateApp();
}

CLBus.onMigrate(ensureRealEstateState);
CLBus.onWeek(realEstateTick);
CLBus.registerApp({
  id: REAL_ESTATE_APP_ID, name: 'Zillow', cat: 'Lifestyle', icon: '🏠',
  bg: 'linear-gradient(135deg,#006aff,#183c8d)', fg: '#ffffff'
}, renderRealEstateAppGuarded);
