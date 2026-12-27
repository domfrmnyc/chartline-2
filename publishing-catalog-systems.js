// CHARTLINE — Catalog ownership, offers, licensing, comparisons and rerecord rollouts.
const pubCatalogUI = { filter: 'all', rerecordTarget: null };

function ensurePubCatalogSystems(s) {
  ensurePubState(s);
  const p = s.industry.publishingIP;
  p.masterMarket ||= { deals: [], licenses: [], timeline: [], plannedRerecords: [] };
  p.masterMarket.deals ||= [];
  p.masterMarket.licenses ||= [];
  p.masterMarket.timeline ||= [];
  p.masterMarket.plannedRerecords ||= [];
  const items = [
    ...(s.catalog.albums || []).map(item => ({ item, kind: 'album' })),
    ...(s.catalog.tracks || []).filter(item => !item.albumId).map(item => ({ item, kind: 'track' }))
  ];
  items.forEach(({ item, kind }) => {
    item.ownershipHistory ||= [];
    if (!item.ownershipHistory.some(entry => entry.type === 'released')) {
      item.ownershipHistory.push({
        type: 'released', date: item.releaseDate || s.meta.date, week: item.releaseWeek || s.meta.week,
        owner: item.releasedUnder || 'Independent', detail: 'Original release'
      });
    }
    if (item.mastersSold && item.mastersSaleDate && !item.ownershipHistory.some(entry => entry.type === 'sold')) {
      item.ownershipHistory.push({
        type: 'sold', date: item.mastersSaleDate, week: item.mastersSaleWeek || s.meta.week,
        owner: item.mastersOwner || item.releasedUnder || 'Label buyer', detail: fmtMoney(item.mastersSalePrice || getMasterValuation(item))
      });
    }
  });
}

function pubCatalogRecord(item, kind, type, owner, detail) {
  const p = state.industry.publishingIP;
  p.masterMarket ||= { deals: [], licenses: [], timeline: [], plannedRerecords: [] };
  const entry = { id: uid('own_'), itemId: item.id, itemTitle: item.title, kind, type, owner, detail, date: state.meta.date, week: state.meta.week };
  item.ownershipHistory ||= [];
  item.ownershipHistory.push(entry);
  state.industry.publishingIP.masterMarket.timeline.unshift(entry);
  if (state.industry.publishingIP.masterMarket.timeline.length > 160) state.industry.publishingIP.masterMarket.timeline.length = 160;
}

function pubCatalogCandidates(asset) {
  const labels = typeof LABELS !== 'undefined' ? LABELS : [];
  const pop = Number(state.artist.popularity || 0);
  let candidates = labels.filter(label => pop + 12 >= Number(label.minPop || 0));
  if (candidates.length < 3) {
    labels.forEach(label => { if (candidates.length < 3 && !candidates.some(candidate => candidate.id === label.id)) candidates.push(label); });
  }
  const streamFactor = Math.min(0.18, Math.log10(1 + Number(asset.totalStreams || 0)) / 45);
  return candidates.slice(-3).map((label, index) => {
    const tier = String(label.tier || '');
    const eagerPremium = tier.includes('Big 3') ? 0.31 : tier.includes('Mid') ? 0.17 : tier.includes('Major') ? 0.13 : 0.07;
    const multiplier = Math.min(2.3, 1.08 + eagerPremium + Math.min(0.36, Number(label.streamBonus || 0) / 220) + streamFactor + index * 0.025);
    return { label, multiplier, amount: Math.round(getMasterValuation(asset) * multiplier) };
  });
}

function pubCatalogAsset(kind, id) {
  return (kind === 'album' ? state.catalog.albums : state.catalog.tracks).find(item => item.id === id);
}

function pubCatalogSellMaster(kind, id, labelId, amount) {
  const item = pubCatalogAsset(kind, id);
  const buyer = typeof LABELS !== 'undefined' ? LABELS.find(label => label.id === labelId) : null;
  if (!item || !buyer || !item.ownsMasters || item.mastersSold) return showToast('That offer is no longer available.');
  const payout = Math.max(0, Math.round(Number(amount) || 0));
  if (!payout) return;
  const previousOwner = item.releasedUnder || 'Independent';
  state.artist.cash += payout;
  Object.assign(item, {
    ownsMasters: false, mastersSold: true, releasedUnder: buyer.name, mastersOwner: buyer.name,
    mastersSalePrice: payout, mastersSaleDate: state.meta.date, mastersSaleWeek: state.meta.week
  });
  pubCatalogRecord(item, kind, 'sold', buyer.name, `Sold for ${fmtMoney(payout)}; 15% master residual retained.`);
  if (kind === 'album') {
    state.catalog.tracks.filter(track => track.albumId === item.id).forEach(track => {
      Object.assign(track, {
        ownsMasters: false, mastersSold: true, releasedUnder: buyer.name, mastersOwner: buyer.name,
        mastersSalePrice: payout, mastersSaleDate: state.meta.date, mastersSaleWeek: state.meta.week
      });
      pubCatalogRecord(track, 'track', 'sold', buyer.name, `Included in the ${item.title} catalog sale; prior owner: ${previousOwner}.`);
    });
  }
  addCareerLog(`Catalog Masters Sold: ${item.title}`, `${buyer.name} paid ${fmtMoney(payout)}. You keep 15% master residuals.`);
  saveCurrentSlot(); renderAll();
  showToast(`💼 ${buyer.name} bought the masters for ${fmtMoney(payout)}. You keep 15% residuals.`);
}

function pubCatalogTimelineFor(item) {
  const history = [...(item.ownershipHistory || [])];
  if (!history.some(entry => entry.type === 'sold') && item.mastersSold) {
    history.push({ type: 'sold', date: item.mastersSaleDate || state.meta.date, owner: item.mastersOwner || item.releasedUnder, detail: item.mastersSalePrice ? fmtMoney(item.mastersSalePrice) : 'Masters sold' });
  }
  return history.sort((a,b) => String(a.date || '').localeCompare(String(b.date || '')));
}

function pubCatalogBuybackReserve(item) {
  const streams = Number(item.totalStreams || 0);
  const performancePremium = Math.min(0.55, streams / 600000000);
  return Math.round(getMasterValuation(item) * (1.28 + performancePremium));
}

function pubCatalogBuyback(kind, id) {
  const item = pubCatalogAsset(kind, id);
  if (!item || !item.mastersSold) return showToast('These masters are not currently available for buyback.');
  const field = document.getElementById(`pub-buyback-${kind}-${id}`);
  const offered = Math.round(Number(field?.value || 0));
  if (offered <= 0) return showToast('Enter a buyback offer.');
  const reserve = pubCatalogBuybackReserve(item);
  if (offered < reserve) {
    item.buybackCounteroffer = reserve;
    saveCurrentSlot(); renderAll();
    return showToast(`${item.mastersOwner || item.releasedUnder} countered at ${fmtMoney(reserve)}.`);
  }
  if (state.artist.cash < offered) return showToast(`Need ${fmtMoney(offered)} to complete the buyback.`);
  state.artist.cash -= offered;
  const owner = state.industry.ownedLabel?.name || 'Independent';
  Object.assign(item, { ownsMasters: true, mastersSold: false, releasedUnder: owner, contractSplit: 100, mastersOwner: null, mastersSalePrice: null, mastersSaleDate: null, buybackCounteroffer: null });
  pubCatalogRecord(item, kind, 'bought back', owner, `Paid ${fmtMoney(offered)} after catalog negotiations.`);
  if (kind === 'album') state.catalog.tracks.filter(track => track.albumId === item.id).forEach(track => {
    Object.assign(track, { ownsMasters: true, mastersSold: false, releasedUnder: owner, contractSplit: 100, mastersOwner: null, mastersSalePrice: null, mastersSaleDate: null });
    pubCatalogRecord(track, 'track', 'bought back', owner, `Returned with the ${item.title} masters.`);
  });
  addCareerLog(`Masters Bought Back: ${item.title}`, `Paid ${fmtMoney(offered)} to regain ownership.`);
  saveCurrentSlot(); renderAll();
  showToast(`👑 Bought back the masters for ${fmtMoney(offered)}.`);
}

function pubCatalogPlanForm(album) {
  const songs = state.catalog.tracks.filter(track => track.albumId === album.id);
  const value = pubCatalogUI.rerecordTarget === album.id;
  if (!value) return `<button class="btn btn-sm" onclick="pubCatalogUI.rerecordTarget='${album.id}';renderAll();">Plan a new version</button>`;
  const defaultDate = state.meta.date || new Date().toISOString().slice(0,10);
  return `<div class="pb-rollout-form">
    <div class="pb-rollout-title"><strong>New-version rollout</strong><button class="btn btn-ghost btn-sm" onclick="pubCatalogUI.rerecordTarget=null;renderAll();">Close</button></div>
    <label>Release title<input id="pub-rerecord-title" value="${esc(album.title)} (Re-recorded Version)" /></label>
    <label>Cover image URL<input id="pub-rerecord-cover" value="${esc(album.coverUrl || '')}" placeholder="Optional cover URL" /></label>
    <label>Lead single<select id="pub-rerecord-lead">${songs.map((track,index) => `<option value="${track.id}" ${index===0?'selected':''}>${esc(track.title)}</option>`).join('')}</select></label>
    <label>Release date<input id="pub-rerecord-date" type="date" min="${defaultDate}" value="${defaultDate}" /></label>
    <button class="btn btn-sm" onclick="pubCatalogSubmitRerecord('${album.id}')">Save rollout</button>
  </div>`;
}

function pubCatalogSubmitRerecord(albumId) {
  const original = state.catalog.albums.find(album => album.id === albumId);
  if (!original || !original.mastersSold) return showToast('Sell this album’s masters before planning a new version.');
  if (state.catalog.albums.some(album => album.rerecordOf === original.id) || state.industry.publishingIP.masterMarket.plannedRerecords.some(plan => plan.originalId === original.id && plan.status === 'scheduled')) return showToast('A new version of this album is already planned or released.');
  const tracks = state.catalog.tracks.filter(track => track.albumId === original.id);
  if (!tracks.length) return showToast('This album has no linked songs to re-record.');
  const leadId = document.getElementById('pub-rerecord-lead')?.value;
  const releaseDate = document.getElementById('pub-rerecord-date')?.value;
  const title = String(document.getElementById('pub-rerecord-title')?.value || '').trim();
  const coverUrl = String(document.getElementById('pub-rerecord-cover')?.value || '').trim();
  if (!title || !releaseDate) return showToast('Enter a title and release date.');
  const ordered = [...tracks].sort((a,b) => Number(b.id === leadId) - Number(a.id === leadId));
  const plan = {
    id: uid('rrp_'), originalId, title, coverUrl, leadId, releaseDate, status: 'scheduled',
    tracks: ordered.map(track => ({
      id: uid('rerec_'), title: track.title, genre: track.genre || state.artist.genre, theme: track.theme || '',
      duration: track.duration || 195, quality: clamp((track.quality || original.quality || 60) + 3, 40, 100),
      producer: 'Re-recorded', coverUrl: coverUrl || original.coverUrl || track.coverUrl || '', coverColor: original.coverColor || track.coverColor
    }))
  };
  state.industry.publishingIP.masterMarket.plannedRerecords.unshift(plan);
  pubCatalogUI.rerecordTarget = null;
  if (releaseDate <= state.meta.date) pubCatalogReleasePlan(plan);
  else { saveCurrentSlot(); renderAll(); showToast(`Rollout saved for ${releaseDate}.`); }
}

function pubCatalogReleasePlan(plan) {
  const original = state.catalog.albums.find(album => album.id === plan.originalId);
  if (!original || plan.status === 'released') return;
  const releasedUnder = state.industry.labelContract?.name || state.industry.ownedLabel?.name || 'Independent';
  publishProject({
    format: 'Album', title: plan.title, eraName: original.eraName, coverUrl: plan.coverUrl || original.coverUrl || '',
    tracks: plan.tracks, ownsMasters: true, releasedUnder, preSaveBonus: 12, preSaveLaunchBoost: 0.16
  });
  const created = state.catalog.albums[0];
  if (created) {
    created.rerecordOf = original.id;
    created.rerecordedVersion = true;
    created.plannedReleaseDate = plan.releaseDate;
    pubCatalogRecord(created, 'album', 're-recorded release', releasedUnder, `New version of ${original.title}; masters owned by artist.`);
  }
  plan.status = 'released';
  plan.releasedDate = state.meta.date;
  addCareerLog(`Re-recorded Album: ${original.title}`, `Released ${plan.title} with masters owned by ${state.artist.name}.`);
  saveCurrentSlot();
}

function pubCatalogAcceptDeal(dealId, labelId, amount) {
  const market = state.industry.publishingIP.masterMarket;
  const deal = market.deals.find(entry => entry.id === dealId && entry.status === 'open');
  if (!deal) return showToast('That offer has expired.');
  const offer = deal.offers.find(entry => entry.labelId === labelId);
  if (!offer || offer.status !== 'open') return showToast('That label offer is no longer available.');
  const finalAmount = Math.max(0, Math.round(Number(amount) || offer.amount));
  const buyer = LABELS.find(label => label.id === labelId);
  const item = pubCatalogAsset(deal.kind, deal.itemId);
  if (!item || !item.ownsMasters || !buyer) return showToast('The catalog rights changed before this offer was accepted.');
  deal.status = 'sold'; deal.acceptedLabelId = labelId; deal.acceptedAmount = finalAmount;
  deal.offers.forEach(entry => { entry.status = entry.labelId === labelId ? 'accepted' : 'outbid'; });
  pubCatalogSellMaster(deal.kind, deal.itemId, labelId, finalAmount);
}

function pubCatalogCounterDeal(dealId, labelId) {
  const market = state.industry.publishingIP.masterMarket;
  const deal = market.deals.find(entry => entry.id === dealId && entry.status === 'open');
  const offer = deal?.offers.find(entry => entry.labelId === labelId);
  const input = document.getElementById(`pub-counter-${dealId}-${labelId}`);
  const requested = Math.round(Number(input?.value || 0));
  if (!deal || !offer || requested <= 0) return showToast('Enter a valid counteroffer.');
  if (requested <= offer.amount) return pubCatalogAcceptDeal(dealId, labelId, requested);
  const item = pubCatalogAsset(deal.kind, deal.itemId);
  if (!item) return showToast('This catalog is no longer available.');
  const max = Math.round(getMasterValuation(item) * Math.min(2.8, Number(offer.multiplier || 1) + 0.42));
  if (requested > max) {
    offer.amount = max;
    deal.round = (deal.round || 1) + 1;
    deal.lastCounter = { labelId, amount: max, week: state.meta.week };
    saveCurrentSlot(); renderAll();
    return showToast(`${offer.labelName} countered at ${fmtMoney(max)}. Other bidders are watching.`);
  }
  offer.amount = requested;
  deal.round = (deal.round || 1) + 1;
  deal.offers.filter(entry => entry.labelId !== labelId && entry.status === 'open').forEach(entry => {
    entry.amount = Math.max(entry.amount, Math.round(requested * 0.94));
  });
  deal.lastCounter = { labelId, amount: requested, week: state.meta.week };
  saveCurrentSlot(); renderAll();
  showToast('A bidding round started. Rival labels raised their offers.');
}

function pubCatalogRespondLicense(id, accept) {
  const market = state.industry.publishingIP.masterMarket;
  const request = market.licenses.find(entry => entry.id === id && entry.status === 'pending');
  if (!request) return showToast('This licensing request is no longer open.');
  const item = pubCatalogAsset(request.kind, request.itemId);
  if (!item) { request.status = 'expired'; saveCurrentSlot(); renderAll(); return showToast('That catalog item could not be found.'); }
  if (!accept) {
    request.status = 'declined'; saveCurrentSlot(); renderAll(); return showToast('Licensing request declined.');
  }
  const masterShare = item.mastersSold ? 0.15 : item.ownsMasters ? 1 : (Number(item.contractSplit || 65) / 100);
  const publishingShare = request.kind === 'track' ? Math.max(0.15, (pubGetTrackSplit(item).artistPct - pubGetTrackSplit(item).soldPct) / 100) : 1;
  const payout = Math.round(request.fee * masterShare * publishingShare);
  state.artist.cash += payout;
  request.status = 'licensed'; request.payout = payout; request.answeredWeek = state.meta.week;
  pubCatalogRecord(item, request.kind, 'licensed', item.mastersOwner || item.releasedUnder || 'Artist', `${request.requester} · ${fmtMoney(payout)} paid`);
  addCareerLog(`Sync License: ${item.title}`, `${request.requester} licensed the catalog. Your share: ${fmtMoney(payout)}.`);
  saveCurrentSlot(); renderAll(); showToast(`🎬 License accepted: ${fmtMoney(payout)} paid to you.`);
}

function pubCatalogTick(s) {
  ensurePubCatalogSystems(s);
  const market = s.industry.publishingIP.masterMarket;
  market.deals.filter(deal => deal.status === 'open' && deal.expiresWeek < s.meta.week).forEach(deal => {
    deal.status = 'expired';
  });
  market.licenses.filter(request => request.status === 'pending' && request.deadlineWeek < s.meta.week).forEach(request => {
    request.status = 'expired';
  });
  market.plannedRerecords.filter(plan => plan.status === 'scheduled' && plan.releaseDate <= s.meta.date).forEach(plan => pubCatalogReleasePlan(plan));
  if (s.meta.week > 0 && s.meta.week % 4 === 0) {
    const openDeals = market.deals.filter(deal => deal.status === 'open');
    const assets = [
      ...(s.catalog.albums || []).filter(item => item.ownsMasters && !item.mastersSold).map(item => ({item,kind:'album'})),
      ...(s.catalog.tracks || []).filter(item => !item.albumId && item.ownsMasters && !item.mastersSold).map(item => ({item,kind:'track'}))
    ].filter(({item,kind}) => !openDeals.some(deal => deal.itemId === item.id && deal.kind === kind));
    if (assets.length && openDeals.length < 4) {
      const picked = assets[Math.floor(Math.random() * assets.length)];
      const buyers = pubCatalogCandidates(picked.item);
      const offers = buyers.map(({label,multiplier,amount}) => ({
        labelId: label.id, labelName: label.name, multiplier, amount, status:'open',
        eagerness: multiplier >= 1.65 ? 'Very eager' : multiplier >= 1.4 ? 'Eager' : 'Interested'
      }));
      market.deals.unshift({
        id: uid('deal_'), kind: picked.kind, itemId: picked.item.id, itemTitle: picked.item.title,
        offers, status:'open', createdWeek:s.meta.week, expiresWeek:s.meta.week+3, round:1
      });
      if (market.deals.length > 60) market.deals.length = 60;
    }
    const pendingLicenses = market.licenses.filter(request => request.status === 'pending');
    if (assets.length && pendingLicenses.length < 3) {
      const picked = assets[Math.floor(Math.random() * assets.length)];
      const requesters = ['Northstar Pictures', 'Blue Hour Television', 'Open Road Games', 'Lighthouse Film'];
      const requester = requesters[Math.floor(Math.random() * requesters.length)];
      const fee = Math.round(getMasterValuation(picked.item) * (0.12 + Math.random() * 0.16));
      market.licenses.unshift({
        id: uid('sync_'), kind:picked.kind, itemId:picked.item.id, itemTitle:picked.item.title,
        requester, fee, status:'pending', createdWeek:s.meta.week, deadlineWeek:s.meta.week+3
      });
      if (market.licenses.length > 80) market.licenses.length = 80;
    }
  }
}

function pubCatalogItemStatus(item) {
  return item.mastersSold ? 'sold' : item.ownsMasters ? 'owned' : 'controlled';
}

function pubCatalogSetFilter(filter) {
  pubCatalogUI.filter = filter;
  renderAll();
}

function pubCatalogCompareValue(album, tracks) {
  const albumTracks = tracks.filter(track => track.albumId === album.id);
  return {
    streams: album.totalStreams || albumTracks.reduce((sum,track) => sum + (track.totalStreams || 0),0),
    sales: (album.totalUnits || 0) + (album.totalPhysicalSales || 0) + albumTracks.reduce((sum,track) => sum + (track.totalSales || 0),0),
    peak: album.peakBB200 ? `#${album.peakBB200}` : '—'
  };
}

function renderPublishingCatalogSystems() {
  if (PUB_UI.tab !== 'rights') return renderPublishingApp();
  ensurePubCatalogSystems(state);
  const p = state.industry.publishingIP;
  const market = p.masterMarket;
  const admin = PUB_ADMINS.find(entry => entry.id === p.adminId) || PUB_ADMINS[1];
  const tracks = state.catalog.tracks || [];
  const albums = state.catalog.albums || [];
  const singles = tracks.filter(track => !track.albumId).sort((a,b) => String(a.title || '').localeCompare(String(b.title || '')));
  const songsFor = album => tracks.filter(track => track.albumId === album.id).sort((a,b) => String(a.title || '').localeCompare(String(b.title || '')));
  const catalogItems = [
    ...albums.map(item => ({item,kind:'album'})),
    ...singles.map(item => ({item,kind:'track'}))
  ];
  const visibleItems = catalogItems.filter(({item}) => pubCatalogUI.filter === 'all' || pubCatalogItemStatus(item) === pubCatalogUI.filter);
  const openDeals = market.deals.filter(deal => deal.status === 'open').slice(0,5);
  const openLicenses = market.licenses.filter(request => request.status === 'pending').slice(0,5);
  const latestTimeline = [...market.timeline].sort((a,b) => (b.week || 0) - (a.week || 0)).slice(0,12);
  const comparisonPairs = albums.filter(album => album.rerecordOf).map(version => ({original:albums.find(album=>album.id===version.rerecordOf),version})).filter(pair=>pair.original);
  const dealsHtml = openDeals.map(deal => `<article class="pb-market-deal"><div class="pb-market-deal-head"><div><strong>${esc(deal.itemTitle)}</strong><small>${deal.kind === 'album' ? 'Album masters' : 'Single masters'} · expires after week ${deal.expiresWeek} · bidding round ${deal.round || 1}</small></div><span class="badge badge-blue">${deal.offers.length} bidders</span></div>
    <div class="pb-market-bids">${deal.offers.filter(offer=>offer.status==='open').map(offer=>`<div class="pb-market-bid"><div><strong>${esc(offer.labelName)}</strong><small>${offer.eagerness || 'Interested'}</small></div><b class="mono">${fmtMoney(offer.amount)}</b><div class="pb-market-actions"><button class="btn btn-sm" onclick="pubCatalogAcceptDeal('${deal.id}','${offer.labelId}',${offer.amount})">Accept</button><input id="pub-counter-${deal.id}-${offer.labelId}" type="number" min="1" value="${Math.round(offer.amount*1.08)}" aria-label="Counteroffer amount"><button class="btn btn-ghost btn-sm" onclick="pubCatalogCounterDeal('${deal.id}','${offer.labelId}')">Counter</button></div></div>`).join('')}</div></article>`).join('') || '<div class="pb-market-empty">No label offers yet. Labels review your catalog as your career grows.</div>';
  const licenseHtml = openLicenses.map(request => `<article class="pb-market-license"><div><strong>${esc(request.requester)}</strong><small>${esc(request.itemTitle)} · request expires after week ${request.deadlineWeek}</small></div><b class="mono">${fmtMoney(request.fee)}</b><div class="pb-market-actions"><button class="btn btn-sm" onclick="pubCatalogRespondLicense('${request.id}',true)">Accept</button><button class="btn btn-ghost btn-sm" onclick="pubCatalogRespondLicense('${request.id}',false)">Decline</button></div></article>`).join('') || '<div class="pb-market-empty">No sync requests right now.</div>';
  const itemDashboard = visibleItems.map(({item,kind}) => {
    const status = pubCatalogItemStatus(item);
    const owner = item.mastersOwner || item.releasedUnder || (item.ownsMasters?'Artist':'Label');
    const history = pubCatalogTimelineFor(item);
    const sellOffers = item.ownsMasters ? pubCatalogCandidates(item).map(({label,amount,multiplier})=>`<div class="pb-market-inline-offer"><div><strong>${esc(label.name)}</strong><small>Offer · ${(multiplier*100).toFixed(0)}% of estimate</small></div><b class="mono">${fmtMoney(amount)}</b><button class="btn btn-sm" onclick="pubCatalogSellMaster('${kind}','${item.id}','${label.id}',${amount})">Sell</button></div>`).join('') : '';
    const buyback = item.mastersSold ? `<details class="pb-buyback"><summary>Negotiate buyback${item.buybackCounteroffer? ` · counter ${fmtMoney(item.buybackCounteroffer)}`:''}</summary><div class="pb-buyback-row"><input id="pub-buyback-${kind}-${item.id}" type="number" min="1" value="${item.buybackCounteroffer || pubCatalogBuybackReserve(item)}" aria-label="Buyback offer"><button class="btn btn-sm" onclick="pubCatalogBuyback('${kind}','${item.id}')">Submit offer</button></div><small>Price reflects current catalog performance.</small></details>` : '';
    return `<article class="pb-catalog-item"><div class="pb-catalog-item-main"><div class="pb-rights-art">${kind==='album'?'▤':'♫'}</div><div><strong>${esc(item.title || 'Untitled')}</strong><small>${kind==='album'?'Album':'Single'} · ${esc(owner)}</small></div></div><span class="pb-status pb-status-${status}">${status==='owned'?'Owned':status==='sold'?'Sold':'Label controlled'}</span><div class="pb-catalog-item-actions">${sellOffers}${buyback}</div><details class="pb-history"><summary>Ownership timeline · ${history.length} event${history.length===1?'':'s'}</summary><div>${history.map(entry=>`<p><b>${esc(entry.type || 'ownership')}</b> · ${esc(entry.date || 'Date unavailable')} · ${esc(entry.owner || 'Unknown owner')}<small>${esc(entry.detail || '')}</small></p>`).join('')}</div></details></article>`;
  }).join('') || '<div class="pb-market-empty">No catalog items match this filter.</div>';
  const albumsHtml = albums.map(album => {
    const songs = songsFor(album);
    const masterValue = getMasterValuation(album);
    const offers = album.ownsMasters ? pubCatalogCandidates(album).map(({label,amount,multiplier})=>`<div class="pb-market-inline-offer"><div><strong>${esc(label.name)}</strong><small>${(multiplier*100).toFixed(0)}% of estimated master value</small></div><b class="mono">${fmtMoney(amount)}</b><button class="btn btn-sm" onclick="pubCatalogSellMaster('album','${album.id}','${label.id}',${amount})">Accept</button></div>`).join('') : '';
    const reRecordForm = album.mastersSold ? `<div class="pb-rerecord-shell">${pubCatalogPlanForm(album)}${market.plannedRerecords.filter(plan=>plan.originalId===album.id&&plan.status==='scheduled').map(plan=>`<small>Planned: ${esc(plan.title)} · ${esc(plan.releaseDate)}</small>`).join('')}</div>` : '';
    return `<details class="pb-album-disclosure"><summary><div class="pb-album-cover">▤</div><div class="pb-album-disclosure-title"><strong>${esc(album.title || 'Untitled album')}</strong><small>${songs.length} songs · ${esc(album.format || 'Album')}</small></div><span class="badge">${fmtMoney(masterValue)}</span><span class="pb-album-caret">⌄</span></summary><div class="pb-album-disclosure-body">
      <div class="pb-album-song-list">${songs.map(track=>`<div class="pb-rights-item"><div class="pb-rights-main"><div class="pb-rights-art">♪</div><div><div class="pb-rights-title">${esc(track.title)}</div><div class="pb-rights-meta">${fmtCompact(track.totalStreams||0)} streams</div></div></div><div class="pb-rights-numbers"><strong class="mono">${fmtMoney(pubGetTrackValue(track))}</strong><small>${pubCatalogItemStatus(track)==='owned'?'Masters owned':pubCatalogItemStatus(track)==='sold'?'Masters sold':'Label controlled'}</small></div></div>`).join('') || '<div class="pb-market-empty">No linked songs on this album.</div>'}</div>
      ${offers ? `<div class="pb-market-offer-box"><h4>Label master offers</h4>${offers}</div>` : album.mastersSold ? `<div class="pb-market-sold-note">Masters sold to ${esc(album.mastersOwner || album.releasedUnder || 'buyer')}. You keep 15% master residuals.</div>` : ''}
      ${album.mastersSold ? `<div class="pb-market-buyback-box"><h4>Buy these masters back</h4><input id="pub-buyback-album-${album.id}" type="number" min="1" value="${pubCatalogBuybackReserve(album)}"><button class="btn btn-sm" onclick="pubCatalogBuyback('album','${album.id}')">Make buyback offer</button><small>Seller counteroffers rise with the album’s performance.</small></div>${reRecordForm}` : ''}
    </div></details>`;
  }).join('') || '<div class="pb-rights-item"><span class="muted">No albums released yet.</span></div>';
  const singlesHtml = singles.map(track => {
    const offers = track.ownsMasters ? pubCatalogCandidates(track).map(({label,amount,multiplier})=>`<div class="pb-market-inline-offer"><div><strong>${esc(label.name)}</strong><small>${(multiplier*100).toFixed(0)}% of estimated value</small></div><b class="mono">${fmtMoney(amount)}</b><button class="btn btn-sm" onclick="pubCatalogSellMaster('track','${track.id}','${label.id}',${amount})">Accept</button></div>`).join('') : '';
    const status = pubCatalogItemStatus(track);
    return `<article class="pb-single-market-row"><div class="pb-rights-item"><div class="pb-rights-main"><div class="pb-rights-art">♫</div><div><div class="pb-rights-title">${esc(track.title)}</div><div class="pb-rights-meta">${fmtCompact(track.totalStreams||0)} streams · ${status==='owned'?'masters owned':status==='sold'?'masters sold':'label controlled'}</div></div></div><div class="pb-rights-numbers"><strong class="mono">${fmtMoney(pubGetTrackValue(track))}</strong><small>${Math.max(0,(pubGetTrackSplit(track).artistPct||0)-(pubGetTrackSplit(track).soldPct||0))}% publishing share</small></div></div>
      ${offers ? `<div class="pb-market-offer-box">${offers}</div>` : track.mastersSold ? `<div class="pb-market-sold-note">Sold to ${esc(track.mastersOwner || track.releasedUnder || 'buyer')} · 15% residual retained.</div>` : ''}
      ${track.mastersSold ? `<div class="pb-market-buyback-box"><h4>Negotiate a buyback</h4><input id="pub-buyback-track-${track.id}" type="number" min="1" value="${pubCatalogBuybackReserve(track)}"><button class="btn btn-sm" onclick="pubCatalogBuyback('track','${track.id}')">Make offer</button>${track.buybackCounteroffer?`<small>Label counteroffer: ${fmtMoney(track.buybackCounteroffer)}</small>`:''}</div>` : ''}
    </article>`;
  }).join('') || '<div class="pb-rights-item"><span class="muted">No standalone singles released yet.</span></div>';
  const comparisons = comparisonPairs.map(({original,version}) => {
    const before = pubCatalogCompareValue(original, tracks), after = pubCatalogCompareValue(version, tracks);
    return `<article class="pb-comparison"><h4>${esc(original.title)} <span>↔</span> ${esc(version.title)}</h4><div class="pb-comparison-grid"><div><small>Original</small><strong>${fmtCompact(before.streams)} streams</strong><span>${fmtCompact(before.sales)} units · BB200 peak ${before.peak}</span></div><div><small>New version</small><strong>${fmtCompact(after.streams)} streams</strong><span>${fmtCompact(after.sales)} units · BB200 peak ${after.peak}</span></div></div></article>`;
  }).join('') || '<div class="pb-market-empty">New versions will appear here with side-by-side catalog performance.</div>';
  const timeline = latestTimeline.map(entry => `<div class="pb-market-timeline-row"><span class="pb-timeline-dot"></span><div><strong>${esc(entry.itemTitle || 'Catalog event')} · ${esc(entry.type)}</strong><small>${esc(entry.date || '')} · ${esc(entry.owner || '')} · ${esc(entry.detail || '')}</small></div></div>`).join('') || '<div class="pb-market-empty">Ownership and licensing events will appear here.</div>';
  const dealCount = openDeals.length, licenseCount = openLicenses.length;
  return `${CLBus.backBar('Music Publishing & IP')}
  <div class="pb-app"><div class="pb-hero"><div class="card-hd" style="margin-bottom:10px"><div><div class="badge badge-blue" style="margin-bottom:6px">PHASE 4 · INTELLECTUAL PROPERTY</div><h2>📜 Publishing & Rights Administration</h2><div class="muted" style="font-size:.82rem">Admin: <strong>${esc(admin.name)}</strong> · IP Value: <strong class="mono" style="color:#22d3ee">${fmtCompact(pubGetTotalValue())}</strong></div></div><div class="pill-tabs">${[['rights','Rights'],['splits','Splits'],['samples','Samples'],['catalogs','Buy Catalogs'],['admin','PRO / Admin'],['statements','Statements']].map(([key,name])=>`<button class="pill-tab ${PUB_UI.tab===key?'active':''}" onclick="PUB_UI.tab='${key}';renderAll();">${name}</button>`).join('')}</div></div></div>
  <section class="pb-market-overview"><div><small>Owned masters</small><strong>${catalogItems.filter(({item})=>pubCatalogItemStatus(item)==='owned').length}</strong></div><div><small>Sold catalogs</small><strong>${catalogItems.filter(({item})=>pubCatalogItemStatus(item)==='sold').length}</strong></div><div><small>Open label offers</small><strong>${dealCount}</strong></div><div><small>Sync requests</small><strong>${licenseCount}</strong></div></section>
  <section class="pb-market-panel"><div class="pb-market-section-head"><div><h3>Rights deal inbox</h3><p>Competing labels make time-limited offers. Counteroffers can trigger a bidding round.</p></div><span class="badge badge-blue">${dealCount} open</span></div>${dealsHtml}</section>
  <section class="pb-market-panel"><div class="pb-market-section-head"><div><h3>Sync licensing requests</h3><p>Accept film, television, and game placements. Payout follows your master and publishing share.</p></div><span class="badge">${licenseCount} pending</span></div>${licenseHtml}</section>
  <section class="pb-market-panel"><div class="pb-market-section-head"><div><h3>Catalog ownership dashboard</h3><p>Filter albums and standalone singles by who controls the masters.</p></div><div class="pb-market-filters">${[['all','All'],['owned','Owned'],['controlled','Label controlled'],['sold','Sold']].map(([value,label])=>`<button class="btn btn-sm ${pubCatalogUI.filter===value?'':'btn-ghost'}" onclick="pubCatalogSetFilter('${value}')">${label}</button>`).join('')}</div></div><div class="pb-catalog-dashboard">${itemDashboard}</div></section>
  <div class="pb-rights-head"><div><h3>Rights catalog</h3><div class="muted" style="font-size:.78rem">Open an album to see songs, sale offers, buybacks, and re-recording controls.</div></div></div>
  <div class="pb-rights-columns"><section class="pb-rights-panel"><div class="pb-rights-panel-head"><div><h3>♫ Singles</h3><div class="muted" style="font-size:.72rem">${singles.length} releases</div></div></div><div class="pb-rights-list">${singlesHtml}</div></section><section class="pb-rights-panel"><div class="pb-rights-panel-head"><div><h3>▤ Albums</h3><div class="muted" style="font-size:.72rem">Click an album to open its track list</div></div></div><div class="pb-rights-list">${albumsHtml}</div></section></div>
  <section class="pb-market-panel"><div class="pb-market-section-head"><div><h3>Original vs. re-recorded</h3><p>Compare streams, sales, and Billboard 200 peaks.</p></div></div><div class="pb-comparison-list">${comparisons}</div></section>
  <section class="pb-market-panel"><div class="pb-market-section-head"><div><h3>Master ownership timeline</h3><p>Sales, buybacks, releases, and licenses across your catalog.</p></div></div><div class="pb-market-timeline">${timeline}</div></section></div>`;
}

CLBus.onMigrate(ensurePubCatalogSystems);
CLBus.onWeek(pubCatalogTick);
CLBus.registerApp({
  id: 'publishing_ip', name: 'Publishing & IP', cat: 'Career', icon: '📜',
  bg: 'linear-gradient(135deg,#083344,#06b6d4)', fg: '#ffffff', afterId: 'conglomerate'
}, renderPublishingCatalogSystems);
