// CHARTLINE — artist lifestyle, home investment and career-stage properties.
const ARTIST_LIFE_HOMES = [
 {id:'nyc-chelsea-penthouse',name:'Chelsea Skyline Penthouse',address:'Chelsea, Manhattan, NY',city:'New York',type:'Penthouse',beds:3,baths:3,sqft:2480,price:5200000,rent:26500,taxMonthly:5200,maintMonthly:2600,stamina:23,privacy:2,musicScene:5,paparazzi:3,minPop:28,minFans:150000,amenities:['Private terrace','Concierge','Sound-treated office'],photo:'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=85',description:'A full-floor city home close to studios, venues, and label offices.'},
 {id:'nyc-soho-loft',name:'SoHo Recording Loft',address:'SoHo, Manhattan, NY',city:'New York',type:'Loft',beds:3,baths:2,sqft:3150,price:6850000,rent:31500,taxMonthly:6850,maintMonthly:3100,stamina:21,privacy:2,musicScene:5,paparazzi:4,minPop:35,minFans:350000,amenities:['Open live room','Freight elevator','Downtown venues'],photo:'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=85',description:'A loft with room for a writing room, a small live setup, and a busy city schedule.'},
 {id:'la-silverlake-compound',name:'Silver Lake Creative Compound',address:'Silver Lake, Los Angeles, CA',city:'Los Angeles',type:'Modern home',beds:4,baths:3,sqft:2860,price:2850000,rent:14800,taxMonthly:2375,maintMonthly:1250,stamina:22,privacy:3,musicScene:4,paparazzi:2,minPop:32,minFans:250000,amenities:['Detached studio','Garden','Guest suite'],photo:'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1200&q=85',description:'A private residential property with a detached room for demos and writing sessions.'},
 {id:'la-malibu-ocean',name:'Malibu Oceanfront House',address:'Point Dume, Malibu, CA',city:'Los Angeles',type:'Oceanfront',beds:5,baths:5,sqft:4680,price:14800000,rent:68500,taxMonthly:12330,maintMonthly:6200,stamina:30,privacy:5,musicScene:2,paparazzi:4,minPop:68,minFans:5000000,minAlbums:3,amenities:['Private beach access','Infinity pool','Wellness room'],photo:'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=85',description:'An oceanfront retreat with a wellness room and substantial privacy features.'},
 {id:'la-belair-estate',name:'Bel Air Estate',address:'Bel Air, Los Angeles, CA',city:'Los Angeles',type:'Estate',beds:7,baths:9,sqft:9400,price:28500000,rent:132000,taxMonthly:23750,maintMonthly:14000,stamina:36,privacy:5,musicScene:2,paparazzi:4,minPop:82,minFans:18000000,minAlbums:6,amenities:['Private recording suite','Security gate','Guest house','Pool'],photo:'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=85',description:'A gated estate with room for a full recording suite, guests, and a household team.'},
 {id:'hidden-hills-compound',name:'Hidden Hills Artist Compound',address:'Hidden Hills, CA',city:'Los Angeles',type:'Compound',beds:8,baths:10,sqft:11200,price:22400000,rent:108000,taxMonthly:18670,maintMonthly:15200,stamina:38,privacy:5,musicScene:2,paparazzi:3,minPop:78,minFans:14000000,minAlbums:5,amenities:['Main house','Guest house','Recording suite','Gated grounds'],photo:'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=1200&q=85',description:'A multi-building property designed for private work, family, and a full-time team.'},
 {id:'beverly-crest-mansion',name:'Beverly Crest Glass Mansion',address:'Beverly Crest, Los Angeles, CA',city:'Los Angeles',type:'Mansion',beds:8,baths:11,sqft:13800,price:39500000,rent:185000,taxMonthly:32920,maintMonthly:23800,stamina:42,privacy:5,musicScene:2,paparazzi:5,minPop:90,minFans:40000000,minAlbums:9,amenities:['Studio campus','Screening room','Wellness spa','Helipad'],photo:'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=85',description:'A landmark-scale private residence with dedicated creative and wellness spaces.'},
 {id:'star-island-miami',name:'Star Island Waterfront Estate',address:'Star Island, Miami Beach, FL',city:'Miami',type:'Waterfront estate',beds:9,baths:12,sqft:15400,price:48500000,rent:230000,taxMonthly:40420,maintMonthly:32500,stamina:44,privacy:5,musicScene:3,paparazzi:5,minPop:94,minFans:65000000,minAlbums:10,amenities:['Private dock','Recording villa','Staff wing','24-hour security'],photo:'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=85',description:'A high-profile waterfront compound with private dock, staff wing, and recording space.'},
 {id:'miami-coconut-grove',name:'Coconut Grove Modern Estate',address:'Coconut Grove, Miami, FL',city:'Miami',type:'Estate',beds:5,baths:6,sqft:5400,price:7250000,rent:34500,taxMonthly:6040,maintMonthly:4300,stamina:31,privacy:4,musicScene:3,paparazzi:3,minPop:65,minFans:4200000,minAlbums:3,amenities:['Tropical garden','Pool','Guest casita'],photo:'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1200&q=85',description:'A tropical property with separate guest space and a quiet courtyard.'},
 {id:'nashville-music-row',name:'Music Row Skyline Condo',address:'Music Row, Nashville, TN',city:'Nashville',type:'Condo',beds:2,baths:2,sqft:1540,price:1780000,rent:9200,taxMonthly:1485,maintMonthly:980,stamina:18,privacy:2,musicScene:5,paparazzi:2,minPop:30,minFans:180000,amenities:['Studio district','Rooftop lounge','Secure parking'],photo:'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=85',description:'A convenient apartment near writing rooms, producers, and music businesses.'},
 {id:'nashville-brentwood',name:'Brentwood Recording Estate',address:'Brentwood, Nashville, TN',city:'Nashville',type:'Estate',beds:6,baths:6,sqft:6150,price:6850000,rent:31800,taxMonthly:5710,maintMonthly:3800,stamina:34,privacy:5,musicScene:4,paparazzi:1,minPop:70,minFans:6500000,minAlbums:4,amenities:['Private studio','Acoustic room','Pool','Tree-lined grounds'],photo:'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=85',description:'A quiet estate with a private studio and strong separation from the street.'},
 {id:'atlanta-buckhead-mansion',name:'Buckhead Music Mansion',address:'Buckhead, Atlanta, GA',city:'Atlanta',type:'Mansion',beds:7,baths:8,sqft:8700,price:10400000,rent:49500,taxMonthly:8670,maintMonthly:6900,stamina:36,privacy:4,musicScene:5,paparazzi:3,minPop:74,minFans:8500000,minAlbums:4,amenities:['Recording suite','Dance room','Pool','Guest apartment'],photo:'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=85',description:'A large home near Atlanta’s music scene with space for writing camps and guests.'},
 {id:'chicago-gold-coast',name:'Gold Coast Lakefront Penthouse',address:'Gold Coast, Chicago, IL',city:'Chicago',type:'Penthouse',beds:4,baths:4,sqft:3620,price:7650000,rent:36500,taxMonthly:6375,maintMonthly:3100,stamina:26,privacy:3,musicScene:4,paparazzi:3,minPop:58,minFans:2300000,minAlbums:2,amenities:['Lake views','Private elevator','Sound-isolated den'],photo:'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=85',description:'A full-floor residence with a sound-isolated den and access to the city’s venues.'},
 {id:'dallas-preston-hollow',name:'Preston Hollow Modern Ranch',address:'Preston Hollow, Dallas, TX',city:'Dallas',type:'Modern ranch',beds:5,baths:6,sqft:5900,price:4980000,rent:23800,taxMonthly:4150,maintMonthly:3200,stamina:29,privacy:5,musicScene:3,paparazzi:1,minPop:55,minFans:1900000,minAlbums:2,amenities:['Studio room','Courtyard','Home gym'],photo:'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1200&q=85',description:'A low-profile home with private courtyards and room to build a writing setup.'},
 {id:'austin-lake-house',name:'Lake Austin Hilltop House',address:'West Lake Hills, Austin, TX',city:'Austin',type:'Lake house',beds:5,baths:5,sqft:4920,price:5650000,rent:27500,taxMonthly:4710,maintMonthly:3650,stamina:33,privacy:5,musicScene:4,paparazzi:2,minPop:62,minFans:3200000,minAlbums:3,amenities:['Lake access','Writing studio','Outdoor stage'],photo:'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=1200&q=85',description:'A lakefront home that can host small writing sessions and private performances.'},
 {id:'scottsdale-desert-estate',name:'Scottsdale Desert Estate',address:'Paradise Valley, Scottsdale, AZ',city:'Phoenix',type:'Desert estate',beds:6,baths:7,sqft:7200,price:11800000,rent:56500,taxMonthly:9835,maintMonthly:7100,stamina:37,privacy:5,musicScene:2,paparazzi:2,minPop:78,minFans:13500000,minAlbums:5,amenities:['Spa','Recording room','Guest casita','Mountain views'],photo:'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1200&q=85',description:'A secluded desert property with a dedicated wellness suite and guest casita.'},
 {id:'aspen-chalet',name:'Aspen Mountain Chalet',address:'Red Mountain, Aspen, CO',city:'Aspen',type:'Chalet',beds:6,baths:7,sqft:6900,price:19800000,rent:98000,taxMonthly:16500,maintMonthly:12400,stamina:40,privacy:5,musicScene:1,paparazzi:2,minPop:86,minFans:25000000,minAlbums:7,amenities:['Mountain retreat','Indoor pool','Writing room','Staff suite'],photo:'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=85',description:'A mountain hideaway with a writing room and full seasonal property support.'},
 {id:'london-notting-hill',name:'Notting Hill Townhouse',address:'Notting Hill, London, UK',city:'London',type:'Townhouse',beds:5,baths:5,sqft:4380,price:8950000,rent:43500,taxMonthly:6200,maintMonthly:2800,stamina:25,privacy:3,musicScene:4,paparazzi:4,minPop:64,minFans:4500000,minAlbums:3,amenities:['Garden','Townhouse studio','Private entrance'],photo:'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1200&q=85',description:'A historic city townhouse with a private entrance and a compact studio room.'},
 {id:'toronto-forest-hill',name:'Forest Hill Family Estate',address:'Forest Hill, Toronto, ON',city:'Toronto',type:'Estate',beds:6,baths:7,sqft:6400,price:7200000,rent:33800,taxMonthly:4700,maintMonthly:3300,stamina:32,privacy:5,musicScene:3,paparazzi:2,minPop:67,minFans:5200000,minAlbums:3,amenities:['Recording den','Garden suite','Home gym'],photo:'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=85',description:'A private home with a garden suite and separate space for creative work.'},
 {id:'paris-saint-germain',name:'Saint-Germain Artist Residence',address:'Saint-Germain-des-Prés, Paris, FR',city:'Paris',type:'Apartment',beds:4,baths:3,sqft:2860,price:9450000,rent:46500,taxMonthly:4700,maintMonthly:2300,stamina:24,privacy:3,musicScene:4,paparazzi:3,minPop:62,minFans:3800000,minAlbums:3,amenities:['Courtyard','Soundproof salon','Concierge'],photo:'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=85',description:'A spacious historic apartment with a soundproof salon for listening and writing.'}
];
ARTIST_HOMES.push(...ARTIST_LIFE_HOMES);

const ARTIST_LIFE_UPGRADES = [
 {id:'studio',name:'Home writing studio',cost:65000,stamina:4,desc:'A treated room for demos and writing between sessions.'},
 {id:'vocal-booth',name:'Vocal booth',cost:42000,stamina:3,desc:'A small vocal booth for quick takes and late-night ideas.'},
 {id:'home-gym',name:'Home gym',cost:38000,stamina:7,desc:'Regular movement adds extra energy when you rest at home.'},
 {id:'security-system',name:'Security system',cost:28000,privacy:2,desc:'Cameras and access control lower home privacy risk.'},
 {id:'wellness-room',name:'Wellness room',cost:85000,stamina:9,desc:'A recovery room with a sauna and quiet space.'}
];
const ARTIST_LIFE_STAFF = [
 {id:'manager',name:'Household manager',weekly:3200,stamina:0,desc:'Keeps the home calendar and vendors organized.'},
 {id:'security',name:'Personal security',weekly:4800,stamina:0,desc:'Reduces home privacy and paparazzi trouble.'},
 {id:'chef',name:'Private chef',weekly:2600,stamina:5,desc:'Meal planning improves rest and recovery.'},
 {id:'housekeeper',name:'Housekeeper',weekly:1450,stamina:3,desc:'Keeps the household settled while you work or tour.'}
];

function ensureArtistLifestyle(s) {
  ensureRealEstateState(s);
  const home=s.industry.realEstate;
  home.lifestyle ||= { upgradesByProperty:{}, staff:{}, rentedHomes:{}, tourCare:false, events:[], lastNeighborhoodEventWeek:null };
  home.lifestyle.upgradesByProperty ||= {};
  home.lifestyle.staff ||= {};
  home.lifestyle.rentedHomes ||= {};
  home.lifestyle.events ||= [];
}

function artistLifeUnlocked(home) {
  return (state.artist.popularity||0)>=(home.minPop||0)&&
    (state.artist.fans||0)>=(home.minFans||0)&&
    (state.catalog.albums||[]).length>=(home.minAlbums||0);
}
function artistLifeUnlockText(home) {
  const needs=[];
  if((home.minPop||0)>(state.artist.popularity||0))needs.push(`Popularity ${home.minPop}`);
  if((home.minFans||0)>(state.artist.fans||0))needs.push(`${fmtCompact(home.minFans)} fans`);
  if((home.minAlbums||0)>(state.catalog.albums||[]).length)needs.push(`${home.minAlbums} albums`);
  return needs.join(' · ');
}
function artistLifeCurrentHomeId() { return state.industry.realEstate.activeResidence?.propertyId||null; }
function artistLifeUpgradeSet(homeId) { return state.industry.realEstate.lifestyle.upgradesByProperty[homeId] ||= []; }
function artistLifeHasUpgrade(homeId,id) { return artistLifeUpgradeSet(homeId).includes(id); }

function artistLifeExtraStamina(homeId) {
  const home=realEstateHome(homeId);
  const upgrades=artistLifeUpgradeSet(homeId);
  const upgradeBonus=ARTIST_LIFE_UPGRADES.filter(item=>upgrades.includes(item.id)).reduce((sum,item)=>sum+(item.stamina||0),0);
  const staffBonus=ARTIST_LIFE_STAFF.filter(item=>state.industry.realEstate.lifestyle.staff[item.id]).reduce((sum,item)=>sum+(item.stamina||0),0);
  return (home?.stamina||0)+upgradeBonus+staffBonus;
}

function artistLifeBuyUpgrade(homeId,upgradeId) {
  const home=realEstateHome(homeId), upgrade=ARTIST_LIFE_UPGRADES.find(item=>item.id===upgradeId);
  if(!home||artistLifeCurrentHomeId()!==homeId||!upgrade)return showToast('Choose your current residence first.');
  if(artistLifeHasUpgrade(homeId,upgradeId))return showToast('That home upgrade is already installed.');
  if(state.artist.cash<upgrade.cost)return showToast(`Need ${fmtMoney(upgrade.cost)} for this upgrade.`);
  state.artist.cash-=upgrade.cost;
  artistLifeUpgradeSet(homeId).push(upgradeId);
  addCareerLog(`Home Upgrade: ${upgrade.name}`,`Installed at ${home.name}.`);
  saveCurrentSlot();renderAll();showToast(`🛠️ Added ${upgrade.name}.`);
}

function artistLifeToggleStaff(staffId) {
  const member=ARTIST_LIFE_STAFF.find(item=>item.id===staffId);
  if(!member||!artistLifeCurrentHomeId())return showToast('Choose a residence before hiring household staff.');
  const staff=state.industry.realEstate.lifestyle.staff;
  staff[staffId]=!staff[staffId];
  saveCurrentSlot();renderAll();
  showToast(staff[staffId]?`Hired ${member.name} for ${fmtMoney(member.weekly)} per week.`:`Released ${member.name}.`);
}

function artistLifeRestAtHome() {
  ensureArtistLifestyle(state);
  const home=realEstateHome(artistLifeCurrentHomeId());
  if(!home)return showToast('Choose a home before resting.');
  const data=state.industry.realEstate;
  if(data.lastRestWeek===state.meta.week)return showToast('You already rested at home this week.');
  const before=state.artist.energy||0;
  const recovery=artistLifeExtraStamina(home.id);
  const after=clamp(before+recovery,-100,100);
  if(after<=before)return showToast('Your energy is already full.');
  state.artist.energy=after;data.lastRestWeek=state.meta.week;
  saveCurrentSlot();renderAll();showToast(`🛋️ Rested at ${home.name} and recovered ${after-before} stamina.`);
}

function artistLifeHostEvent(type) {
  const home=realEstateHome(artistLifeCurrentHomeId());
  if(!home)return showToast('Choose a residence before hosting an event.');
  const events={
    listening:{name:'Listening party',cost:6500,hype:10,fans:.004,prestige:1},
    writing:{name:'Private writing camp',cost:12500,hype:8,fans:.002,prestige:2},
    afterparty:{name:'Afterparty',cost:18000,hype:14,fans:.006,prestige:-1}
  };
  const event=events[type];if(!event)return;
  if(state.artist.cash<event.cost)return showToast(`Need ${fmtMoney(event.cost)} to host this event.`);
  state.artist.cash-=event.cost;
  state.artist.hype=clamp((state.artist.hype||0)+event.hype+(home.musicScene||0),0,100);
  state.artist.fans=Math.max(0,(state.artist.fans||0)+Math.round((state.artist.fans||0)*event.fans+home.musicScene*120));
  state.artist.prestige=clamp((state.artist.prestige||0)+event.prestige,0,100);
  state.artist.energy=clamp((state.artist.energy||0)-5,-100,100);
  const data=state.industry.realEstate.lifestyle;
  data.events.unshift({type,name:event.name,home:home.name,week:state.meta.week,date:state.meta.date,cost:event.cost});
  if(data.events.length>30)data.events.length=30;
  addCareerLog(`Hosted ${event.name}`,`At ${home.name} · spent ${fmtMoney(event.cost)}.`);
  saveCurrentSlot();renderAll();showToast(`✨ ${event.name} hosted at home.`);
}

function artistLifeToggleTourCare() {
  const data=state.industry.realEstate.lifestyle;
  data.tourCare=!data.tourCare;
  saveCurrentSlot();renderAll();
  showToast(data.tourCare?'Tour home care arranged for $1,250 per week.':'Tour home care cancelled.');
}

function artistLifeToggleRental(propertyId) {
  ensureArtistLifestyle(state);
  const record=realEstateOwned(propertyId),home=realEstateHome(propertyId);
  if(!record||!home)return showToast('Buy the property before listing it for rent.');
  if(artistLifeCurrentHomeId()===propertyId)return showToast('Your current residence cannot be rented out.');
  const rentals=state.industry.realEstate.lifestyle.rentedHomes;
  rentals[propertyId]=!rentals[propertyId];
  record.rentedOut=rentals[propertyId];
  record.vacantWeeks=record.vacantWeeks||0;
  saveCurrentSlot();renderAll();
  showToast(rentals[propertyId]?`Listed ${home.name} for tenants.`:`Removed ${home.name} from the rental market.`);
}

function artistLifeFinanceTerms(home,choice) {
  const terms=choice==='artist'?{down:.1,rate:.082,name:'Artist income loan'}:{down:.2,rate:.065,name:'Conventional loan'};
  const principal=home.price*(1-terms.down), monthlyRate=terms.rate/12, months=360;
  const mortgage=principal*monthlyRate/(1-Math.pow(1+monthlyRate,-months));
  const upfront=Math.round(home.price*terms.down+home.price*.025);
  const weekly=Math.round(mortgage/4.345+(home.taxMonthly+home.maintMonthly)/4.345);
  return {...terms,upfront,weekly,principal};
}

function artistLifeRefreshFinance(homeId) {
  const home=realEstateHome(homeId),choice=document.getElementById('artist-finance-choice')?.value||'standard';
  if(!home)return;
  const terms=artistLifeFinanceTerms(home,choice);
  const upfront=document.getElementById('artist-finance-upfront'),weekly=document.getElementById('artist-finance-weekly');
  if(upfront)upfront.textContent=fmtMoney(terms.upfront);
  if(weekly)weekly.textContent=fmtMoney(terms.weekly);
}

function artistLifeBuyHome(homeId) {
  ensureArtistLifestyle(state);
  const home=realEstateHome(homeId);
  if(!home)return;
  if(!artistLifeUnlocked(home))return showToast(`Unlocks with ${artistLifeUnlockText(home)}.`);
  if(realEstateOwned(homeId))return showToast('You already own this home.');
  const choice=document.getElementById('artist-finance-choice')?.value||'standard';
  if(choice==='artist'&&(state.artist.popularity<35&&state.artist.fans<500000))return showToast('Artist income financing unlocks at Popularity 35 or 500K fans.');
  const terms=artistLifeFinanceTerms(home,choice);
  if(state.artist.cash<terms.upfront)return showToast(`Need ${fmtMoney(terms.upfront)} for down payment and closing.`);
  state.artist.cash-=terms.upfront;
  const record={propertyId:home.id,price:home.price,downPayment:Math.round(home.price*terms.down),closingCosts:Math.round(home.price*.025),mortgageBalance:terms.principal,weeklyCost:terms.weekly,purchasedWeek:state.meta.week,lateWeeks:0,loanType:terms.name,interestRate:terms.rate};
  state.industry.realEstate.ownedHomes.push(record);
  state.industry.realEstate.activeResidence={propertyId:home.id,mode:'owned',sinceWeek:state.meta.week};
  addCareerLog(`Bought a home: ${home.name}`,`${terms.name} · ${fmtMoney(terms.upfront)} upfront · ${fmtMoney(terms.weekly)} weekly carrying cost.`);
  saveCurrentSlot();renderAll();showToast(`🏡 Bought ${home.name} with ${terms.name.toLowerCase()}.`);
}

function artistLifeRentHome(homeId) {
  const home=realEstateHome(homeId);
  if(home&&!artistLifeUnlocked(home))return showToast(`Unlocks with ${artistLifeUnlockText(home)}.`);
  realEstateRent(homeId);
}

function artistLifeTick(s) {
  ensureArtistLifestyle(s);
  const data=s.industry.realEstate.lifestyle,home=realEstateHome(s.industry.realEstate.activeResidence?.propertyId);
  for(const record of s.industry.realEstate.ownedHomes) {
    if(!data.rentedHomes[record.propertyId])continue;
    const rental=realEstateHome(record.propertyId);if(!rental)continue;
    if(Math.random()<.12) {
      record.vacantWeeks=(record.vacantWeeks||0)+1;
      if(record.vacantWeeks===1)showToast(`Your ${rental.name} is vacant this week.`);
    } else {
      record.vacantWeeks=0;
      const income=Math.round(realEstateWeeklyRent(rental)*.78);
      s.artist.cash+=income;
      record.rentalIncome=(record.rentalIncome||0)+income;
    }
    if(Math.random()<.025) {
      const repair=Math.round(1200+Math.random()*6500);
      s.artist.cash-=Math.min(Math.max(0,s.artist.cash||0),repair);
      record.repairCosts=(record.repairCosts||0)+repair;
      addCareerLog(`Property repair: ${rental.name}`,`Unexpected maintenance invoice: ${fmtMoney(repair)}.`);
    }
  }
  const staffCost=ARTIST_LIFE_STAFF.filter(member=>data.staff[member.id]).reduce((sum,member)=>sum+member.weekly,0);
  const touringCost=data.tourCare&&s.industry.activeTour?1250:0;
  const due=staffCost+touringCost;
  if(due>0) {
    const paid=Math.min(Math.max(0,s.artist.cash||0),due);s.artist.cash-=paid;
    if(paid<due)showToast(`Household support partly unpaid: ${fmtMoney(due-paid)} remains due.`);
  }
  if(home&&data.lastNeighborhoodEventWeek!==s.meta.week&&s.meta.week>0) {
    data.lastNeighborhoodEventWeek=s.meta.week;
    const security=data.staff.security||artistLifeUpgradeSet(home.id).includes('security-system')||data.tourCare;
    const risk=Math.max(0,(home.paparazzi||0)-(home.privacy||0)*.35-(security?2.5:0));
    if(risk>1.2&&s.artist.popularity>35&&Math.random()<Math.min(.24,risk*.035)) {
      s.artist.prestige=clamp((s.artist.prestige||0)-1,0,100);
      s.artist.hype=clamp((s.artist.hype||0)-1,0,100);
      addCareerLog('Home privacy incident',`Paparazzi attention at ${home.name} hurt the week’s mood.`);
    } else if((home.musicScene||0)>=4&&Math.random()<.12) {
      s.artist.hype=clamp((s.artist.hype||0)+1,0,100);
      s.artist.fans=(s.artist.fans||0)+Math.round(200+(home.musicScene||0)*90);
      addCareerLog('Neighborhood music buzz',`A local music scene brought new listeners near ${home.name}.`);
    }
  }
}

function artistLifeDetailExtras(home) {
  ensureArtistLifestyle(state);
  const data=state.industry.realEstate.lifestyle;
  const upgrades=ARTIST_LIFE_UPGRADES.map(item=>`<article class="al-upgrade"><div><strong>${esc(item.name)}</strong><small>${esc(item.desc)} · ${item.stamina?'+ '+item.stamina+' stamina':''}</small></div>${artistLifeHasUpgrade(home.id,item.id)?'<span class="al-owned">Installed</span>':`<button class="re-secondary" onclick="artistLifeBuyUpgrade('${home.id}','${item.id}')">${fmtMoney(item.cost)} · Install</button>`}</article>`).join('');
  const staff=ARTIST_LIFE_STAFF.map(item=>`<article class="al-staff"><div><strong>${esc(item.name)}</strong><small>${esc(item.desc)} · ${fmtMoney(item.weekly)}/week</small></div><button class="re-secondary" onclick="artistLifeToggleStaff('${item.id}')">${data.staff[item.id]?'Release':'Hire'}</button></article>`).join('');
  const isActive=artistLifeCurrentHomeId()===home.id;
  const owned=realEstateOwned(home.id);
  const rental=data.rentedHomes[home.id];
  return `<section class="al-detail-block"><div class="al-neighborhood"><div><small>NEIGHBORHOOD PROFILE</small><strong>${esc(home.city)} · ${esc(home.address.split(',')[0])}</strong></div><span>Music scene ${home.musicScene||3}/5</span><span>Privacy ${home.privacy||3}/5</span><span>Paparazzi ${home.paparazzi||2}/5</span></div>
    ${isActive?`<div class="al-detail-block"><h3>Home upgrades</h3><div class="al-upgrade-list">${upgrades}</div><h3>Household staff</h3><div class="al-upgrade-list">${staff}</div><div class="al-tour-care"><div><strong>Tour home care</strong><small>When you’re on tour: weekly check-ins and extra security for $1,250/week.</small></div><button class="re-secondary" onclick="artistLifeToggleTourCare()">${data.tourCare?'Turn off':'Arrange'}</button></div><div class="al-events"><h3>Host at home</h3><button class="re-secondary" onclick="artistLifeHostEvent('listening')">Listening party · $6,500</button><button class="re-secondary" onclick="artistLifeHostEvent('writing')">Writing camp · $12,500</button><button class="re-secondary" onclick="artistLifeHostEvent('afterparty')">Afterparty · $18,000</button></div></div>`:''}
    ${owned&&!isActive?`<div class="al-investment"><div><strong>Investment property</strong><small>${rental?'Listed for rent':'Not currently earning rental income'} · ${fmtMoney(realEstateWeeklyRent(home))}/week gross rent before vacancy</small></div><button class="re-secondary" onclick="artistLifeToggleRental('${home.id}')">${rental?'Remove from rental market':'List for rent'}</button></div>`:''}
  </section>`;
}

function artistLifeManagementPanel() {
  ensureArtistLifestyle(state);
  const data=state.industry.realEstate.lifestyle,home=realEstateHome(artistLifeCurrentHomeId());
  const owned=state.industry.realEstate.ownedHomes.map(record=>{
    const property=realEstateHome(record.propertyId);if(!property)return '';
    const rental=data.rentedHomes[property.id],current=artistLifeCurrentHomeId()===property.id;
    return `<article class="al-owned-home"><div><strong>${esc(property.name)}</strong><small>${current?'Your residence':rental?'Rental listing':'Owned investment'} · ${fmtMoney(record.weeklyCost)}/week carrying cost</small></div>${!current?`<button class="re-secondary" onclick="artistLifeToggleRental('${property.id}')">${rental?'Stop renting':'Rent it out'}</button>`:''}</article>`;
  }).join('')||'<div class="re-empty">You do not own a property yet. Renting does not add a property to your portfolio.</div>';
  const events=(data.events||[]).slice(0,3).map(event=>`<small class="al-event-log">${esc(event.name)} · ${esc(event.home)} · ${esc(event.date)}</small>`).join('');
  return `<section class="al-management"><div class="al-management-head"><div><span class="re-kicker">ARTIST HOUSEHOLD</span><h2>Homes, staff & life on the road</h2><p>Property bills, staff, and investment rentals are tracked each in-game week.</p></div>${home?`<button class="re-secondary" onclick="artistLifeRestAtHome()">Rest at ${esc(home.name)} · +${artistLifeExtraStamina(home.id)} energy</button>`:''}</div><div class="al-owned-list">${owned}</div>${events?`<div class="al-recent-events"><strong>Recent home events</strong>${events}</div>`:''}</section>`;
}

function renderArtistLifeZillow() {
  ensureArtistLifestyle(state);
  const base=renderRealEstateAppGuarded();
  let html=base;
  if(REAL_ESTATE_UI.selected) {
    const home=realEstateHome(REAL_ESTATE_UI.selected);
    if(!home)return html;
    if(REAL_ESTATE_UI.mode==='buy'&&!realEstateOwned(home.id)) {
      const finance=artistLifeFinanceTerms(home,'standard');
      const artistEligible=state.artist.popularity>=35||state.artist.fans>=500000;
      const financePanel=`<div class="al-finance"><label>Financing offer<select id="artist-finance-choice" onchange="artistLifeRefreshFinance('${home.id}')"><option value="standard">Conventional · 20% down · 6.5%</option><option value="artist" ${artistEligible?'':'disabled'}>Artist income · 10% down · 8.2% ${artistEligible?'':'(unlocks at 35 popularity or 500K fans)'}</option></select></label><div><span>Estimated upfront</span><b id="artist-finance-upfront">${fmtMoney(finance.upfront)}</b></div><div><span>Weekly mortgage, tax & upkeep</span><b id="artist-finance-weekly">${fmtMoney(finance.weekly)}</b></div></div>`;
      html=html.replace(/<div class="re-cost-row">[\s\S]*?<\/div>/,financePanel);
      html=html.replace(`onclick="realEstateBuy('${home.id}')"`,`onclick="artistLifeBuyHome('${home.id}')"`);
    }
    if(REAL_ESTATE_UI.mode==='rent')html=html.replace(`onclick="realEstateRent('${home.id}')"`,`onclick="artistLifeRentHome('${home.id}')"`);
    if(!artistLifeUnlocked(home)) {
      const btn=REAL_ESTATE_UI.mode==='rent'?`<button class="re-primary" onclick="artistLifeRentHome('${home.id}')">Apply to rent</button>`:`<button class="re-primary" onclick="artistLifeBuyHome('${home.id}')">Buy home</button>`;
      html=html.replace(btn,`<button class="re-primary" disabled>Career milestone required</button><small class="al-unlock-note">Unlocks with ${esc(artistLifeUnlockText(home))}.</small>`);
    }
    html=html.replace('</main>',artistLifeDetailExtras(home)+'</main>');
    return html;
  }
  html=html.replace('<option value="5000000" ${REAL_ESTATE_UI.maxPrice===5000000?\'selected\':\'\'}>Up to ${realEstateMoney(5000000)}</option>','<option value="5000000" ${REAL_ESTATE_UI.maxPrice===5000000?\'selected\':\'\'}>Up to ${realEstateMoney(5000000)}</option><option value="10000000" ${REAL_ESTATE_UI.maxPrice===10000000?\'selected\':\'\'}>Up to ${realEstateMoney(10000000)}</option><option value="25000000" ${REAL_ESTATE_UI.maxPrice===25000000?\'selected\':\'\'}>Up to ${realEstateMoney(25000000)}</option><option value="50000000" ${REAL_ESTATE_UI.maxPrice===50000000?\'selected\':\'\'}>Up to ${realEstateMoney(50000000)}</option>');
  const last=html.lastIndexOf('</div>');
  if(last>=0)html=html.slice(0,last)+artistLifeManagementPanel()+html.slice(last);
  return html;
}

const ARTIST_LIFE_BASE_CARD = realEstateCard;
function artistLifeCardWithUnlock(home) {
  const card=ARTIST_LIFE_BASE_CARD(home);
  if(artistLifeUnlocked(home))return card;
  return card.replace('</article>',`<div class="al-card-lock">Career unlock · ${esc(artistLifeUnlockText(home))}</div></article>`);
}
realEstateCard = artistLifeCardWithUnlock;

function renderArtistLifeZillowApp() {
  return renderArtistLifeZillow();
}

CLBus.onMigrate(ensureArtistLifestyle);
CLBus.onWeek(artistLifeTick);
CLBus.registerApp({
  id: REAL_ESTATE_APP_ID, name: 'Zillow', cat: 'Lifestyle', icon: '🏠',
  bg: 'linear-gradient(135deg,#006aff,#183c8d)', fg: '#ffffff'
}, renderArtistLifeZillowApp);
