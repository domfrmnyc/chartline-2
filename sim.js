// ============================================================
// RADIO, CHARTS & 2026 BILLBOARD ENGINE
// ============================================================
function getRadioFormatFit(genre, formatId) {
  const format = RADIO_FORMATS.find(f => f.id === formatId);
  if (!format) return 0.4;
  if (format.genres.includes(genre)) return 1;
  if (format.adjacent.includes(genre)) return 0.7;
  return 0.35;
}

function getRecommendedRadioFormat(genre) {
  return RADIO_FORMATS.find(f => f.genres.includes(genre))?.id ||
    RADIO_FORMATS.find(f => f.adjacent.includes(genre))?.id || RADIO_FORMATS[0].id;
}

function getRadioLabelMultiplier() {
  const tierBoost = { 'Indie': 1.12, 'Mid-Major': 1.28, 'Big 3 Major': 1.5, 'K-Pop Major': 1.45 };
  const contractBoost = tierBoost[state.industry.labelContract?.tier] || 1;
  const owned = state.industry.ownedLabel;
  const ownedBoost = owned ? clamp(1 + ((owned.marketingBudget || 0) + (owned.playlistBudget || 0)) / 500000, 1, 1.3) : 1;
  return Math.max(contractBoost, ownedBoost);
}

function advanceRadioCampaigns() {
  const fadeFactors = [0.65, 0.4, 0.2];
  state.industry.radioCampaigns = (state.industry.radioCampaigns || []).map(c => {
    const trk = state.catalog.tracks.find(t => t.id === c.targetId);
    const callout = trk ? trk.calloutScore : 70;
    const calloutMult = clamp(0.55 + callout / 140, 0.6, 1.2);
    if (trk) {
      const burnoutGain = trk.quality >= 85 ? 4 : trk.quality >= 70 ? 8 : 14;
      trk.radioBurnout = clamp((trk.radioBurnout || 0) + burnoutGain, 0, 90);
    }
    const burnoutMult = trk ? clamp(1 - (trk.radioBurnout || 0) / 140, 0.35, 1) : 1;

    c.weeksActive = (c.weeksActive || 0) + 1;
    const activeWeeks = Math.max(1, c.totalWeeks || 4);
    if (c.weeksActive <= activeWeeks) {
      const ramp = [0.35, 0.65, 0.85, 1];
      c.phase = c.weeksActive < Math.min(4, activeWeeks) ? 'Ramping up' : (callout >= 80 ? 'Power Rotation' : 'At peak');
      c.audience = Math.round(c.maxAudience * c.formatFit * c.labelMultiplier * calloutMult * burnoutMult * (ramp[c.weeksActive - 1] || 1));
    } else {
      const fadeWeek = c.weeksActive - activeWeeks;
      c.phase = 'Fading';
      c.audience = Math.round(c.maxAudience * c.formatFit * c.labelMultiplier * calloutMult * (fadeFactors[fadeWeek - 1] || 0));
    }
    c.spins = Math.round(c.audience / 2500);
    c.remainingWeeks = Math.max(0, activeWeeks + fadeFactors.length - c.weeksActive + 1);
    return c;
  }).filter(c => c.remainingWeeks > 0 && c.audience > 0);
}

function getHot100TrackMetrics(track, projectedStreamOverride = null) {
  const wStreams = projectedStreamOverride !== null ? projectedStreamOverride : (track.lastClosedWeekStreams || track.weekStreams || 0);
  const wSales = track.weekSales || 0;
  const mvObj = state.industry.videos.find(v => v.trackId === track.id);
  const mvViews = mvObj ? (mvObj.weekViews || mvObj.dailyViews * 7) : 0;
  const radioCampaigns = (state.industry.radioCampaigns || []).filter(c => c.remainingWeeks > 0 && c.targetType === 'track' && c.targetId === track.id);
  const campaignRadioAudience = radioCampaigns.reduce((sum, c) => sum + c.audience, 0);

  const paidShare = 0.62;
  const paidStreams = wStreams * paidShare;
  const adStreams = wStreams * (1 - paidShare);
  const streamingUnits = (paidStreams / 1000) + (adStreams / 2500);

  const useYouTubeForUS = state.meta.year < 2026;
  const videoUnits = useYouTubeForUS ? (mvViews / 1250) : 0;
  const salesUnits = wSales;

  const hasRadioPush = campaignRadioAudience > 0;
  const canCrossover = (track.isFocusSingle && state.artist.popularity >= 25) || wStreams >= 1500000;
  const organicRadioReach = (hasRadioPush || canCrossover)
    ? state.artist.monthlyListeners * (state.artist.popularity / 100) * (track.quality / 100) * (hasRadioPush ? 0.85 : 0.45)
    : 0;
  const radioAudience = clamp(Math.round(organicRadioReach + campaignRadioAudience + (state.industry.deepWeb.payola || 0) * 800), 0, 20000000);
  const radioUnits = radioAudience / 1000;

  const naWeight = 0.58 + (state.artist.regions['North America'] || 15) / 145;
  const pts = Math.round((streamingUnits + videoUnits + salesUnits + radioUnits) * naWeight);

  return {
    wStreams, wSales, mvViews, radioUnits, radioAudience, campaignRadioAudience,
    streamingUnits, videoUnits, salesUnits, pts
  };
}

function isHot100Recurrent(track) {
  const woc = track.woc || 0;
  const lw = track.lastWeekHot100;
  if (!lw) return false;
  return (woc >= 52 && lw > 10) || (woc >= 26 && lw > 25) || (woc >= 20 && lw > 50);
}

function isBillboard200Recurrent(album) {
  const woc = album.woc || 0;
  const lw = album.lastWeekBB200;
  return woc >= 52 && lw && lw > 100 && (album.weekUnits || 0) < 10000;
}

function spawnDynamicNpcReleases(d) {
  const month = d.getMonth();
  state.industry.npcTracks.forEach(n => {
    if (n.isHoliday) {
      if (month === 11) n.pts = Math.max(2400, Math.round(n.pts * 1.65));
      else if (month === 0 && n.pts > 100) n.pts = Math.round(n.pts * 0.25);
    }
  });

  if (state.meta.week % 2 !== 0) return;
  const title = NPC_SPAWN_TRACK_TITLES[Math.floor(Math.random() * NPC_SPAWN_TRACK_TITLES.length)] + (Math.random() > 0.7 ? ' (Remix)' : '');
  const artist = NPC_SPAWN_ARTISTS[Math.floor(Math.random() * NPC_SPAWN_ARTISTS.length)];
  const debutPts = Math.round(rand(850, 3900));
  state.industry.npcTracks.push({
    id: uid('npc_'), title, artist, pts: debutPts, trend: rand(0.92, 1.04),
    lastWeek: null, peak: 100, gLastWeek: null, gPeak: 200, woc: 1,
    streams: debutPts * 1350, ytdStreams: debutPts * 1350,
    sales: Math.round(debutPts * 0.22), radio: Math.round(debutPts * 0.16), mv: Math.round(debutPts * 0.15)
  });

  const nonRoster = state.industry.npcTracks.filter(n => !n.rosterArtistId && !n.isHoliday);
  if (nonRoster.length > 42) {
    const dropId = nonRoster.sort((a, b) => a.pts - b.pts)[0].id;
    state.industry.npcTracks = state.industry.npcTracks.filter(n => n.id !== dropId);
  }
}

function getPredictedChartList(board) {
  const daysElapsed = (new Date(state.meta.date).getDay() - 5 + 7) % 7;
  if (daysElapsed === 0 || board === 'artist100') {
    const baseList = board === 'bb200' ? state.industry.bb200 : board === 'global200' ? state.industry.global200 : board === 'artist100' ? state.industry.artist100 : state.industry.hot100;
    return baseList.map(r => {
      const predFactor = 0.97 + (((state.meta.week * 13 + (r.position || 1) * 7) % 7) / 100);
      return board === 'bb200' || board === 'artist100' ? { ...r } : { ...r, pts: Math.round(r.pts * predFactor) };
    });
  }

  const pace = 7 / daysElapsed;
  if (board === 'bb200') {
    const rows = state.industry.npcAlbums.map(a => ({
      id: a.id, title: a.title, artist: a.artist, coverColor: a.coverColor,
      units: Math.round(a.units * (0.97 + (((state.meta.week * 13 + (a.lastWeek || 1) * 7) % 7) / 100))),
      isPlayer: false, isRoster: !!a.rosterArtistId, lastWeek: a.lastWeek, peak: a.peak, woc: a.woc
    }));
    state.catalog.albums.filter(a => !isBillboard200Recurrent(a)).forEach(alb => {
      const trks = state.catalog.tracks.filter(t => t.albumId === alb.id);
      const paceStreams = Math.round(trks.reduce((s, t) => s + (t.weekStreams || 0), 0) * pace);
      const paceSales = Math.round(trks.reduce((s, t) => s + Math.max(0, (t.weekSales || 0) - (t.weekPhysicalSales || 0)), 0) * pace);
      const projectedUnits = Math.round(paceStreams / 1150 + paceSales * 0.4 + (alb.weekUnits || 0) * 0.25);
      if (projectedUnits >= 1500) {
        rows.push({
          id: alb.id, title: alb.title, artist: state.artist.name, coverUrl: alb.coverUrl, coverColor: alb.coverColor,
          units: projectedUnits, physicalSales: alb.weekPhysicalSales || 0, isPlayer: true,
          lastWeek: alb.lastWeekBB200, peak: alb.peakBB200 || 1, woc: alb.woc + 1
        });
      }
    });
    rows.sort((a, b) => b.units - a.units);
    return rows.slice(0, 200).map((e, i) => ({ ...e, position: i + 1, peak: e.peak ? Math.min(e.peak, i + 1) : i + 1 }));
  }

  const hot = state.industry.npcTracks.map(n => {
    const predFactor = 0.97 + (((state.meta.week * 13 + (n.lastWeek || 1) * 7) % 7) / 100);
    return {
      id: n.id, title: n.title, artist: n.artist, coverColor: n.coverColor,
      pts: Math.round(n.pts * predFactor), streams: Math.round(n.streams * predFactor),
      sales: n.sales, radio: n.radio, mv: n.mv,
      isPlayer: false, isRoster: !!n.rosterArtistId, lastWeek: n.lastWeek, peak: n.peak,
      gLastWeek: n.gLastWeek || n.lastWeek, gPeak: n.gPeak || n.peak, woc: n.woc
    };
  });

  state.catalog.tracks.forEach(t => {
    if (isHot100Recurrent(t)) return;
    const projectedStreams = t.weekStreams > 0 ? Math.round(t.weekStreams * pace) : (t.lastClosedWeekStreams || 0);
    const metrics = getHot100TrackMetrics(t, projectedStreams);
    if (metrics.pts >= 25) {
      hot.push({
        id: t.id, title: t.featuredArtist ? `${t.title} (feat. ${t.featuredArtist})` : t.title,
        artist: state.artist.name, coverUrl: t.coverUrl, coverColor: t.coverColor, pts: metrics.pts,
        streams: metrics.wStreams, sales: Math.round(metrics.wSales * pace),
        radio: metrics.radioAudience, mv: metrics.mvViews,
        streamingUnits: metrics.streamingUnits, videoUnits: metrics.videoUnits,
        salesUnits: metrics.salesUnits, radioUnits: metrics.radioUnits,
        campaignRadioAudience: metrics.campaignRadioAudience,
        isPlayer: true, lastWeek: board === 'global200' ? t.lastWeekG200 : t.lastWeekHot100,
        peak: board === 'global200' ? t.peakG200 : t.peakHot100, woc: t.woc + 1
      });
    }
  });

  if (board === 'global200') {
    hot.sort((a, b) => b.streams - a.streams);
    return hot.slice(0, 200).map((e, i) => ({ ...e, position: i + 1, peak: e.peak ? Math.min(e.peak, i + 1) : i + 1 }));
  }
  hot.sort((a, b) => b.pts - a.pts);
  return hot.slice(0, 100).map((e, i) => ({ ...e, position: i + 1, peak: e.peak ? Math.min(e.peak, i + 1) : i + 1 }));
}

function computeAllCharts(isInit) {
  ensureFullNpcCharts(state);
  if (!isInit) {
    state.industry.npcTracks.forEach(n => {
      n.pts = Math.max(8, Math.round(n.pts * n.trend * rand(0.91, 1.08)));
      n.streams = Math.round(n.pts * 1400 * rand(0.95, 1.05));
      n.sales = Math.round(n.pts * 0.22);
      n.radio = Math.round(n.pts * 0.18);
      n.mv = Math.round(n.pts * 0.1);
      n.ytdStreams = (n.ytdStreams || 0) + n.streams;
      n.woc += 1;
    });
    state.industry.npcAlbums.forEach(a => {
      a.units = Math.max(1400, Math.round(a.units * rand(0.89, 1.08)));
      a.woc += 1;
    });
  }

  const hot = state.industry.npcTracks.map(n => ({
    id: n.id, title: n.title, artist: n.artist, coverColor: n.coverColor, pts: n.pts,
    streams: n.streams, chartStreams: n.streams, ytdStreams: n.ytdStreams || n.streams, sales: n.sales, radio: n.radio, mv: n.mv,
    isPlayer: false, isRoster: !!n.rosterArtistId, rosterLabel: n.labelName || null,
    lastWeek: n.lastWeek, peak: n.peak, gLastWeek: n.gLastWeek || n.lastWeek, gPeak: n.gPeak || n.peak, woc: n.woc
  }));

  const globalRegionAvg = Object.values(state.artist.regions).reduce((s, v) => s + v, 0) / 5;
  const globalWeight = 0.65 + globalRegionAvg / 140;

  state.catalog.tracks.forEach(t => {
    const metrics = getHot100TrackMetrics(t);
    const recurrent = isHot100Recurrent(t);
    t.recurrent = recurrent;
    if (metrics.pts >= 25 && !recurrent) {
      hot.push({
        id: t.id, title: t.featuredArtist ? `${t.title} (feat. ${t.featuredArtist})` : t.title,
        artist: state.artist.name, coverUrl: t.coverUrl, coverColor: t.coverColor, pts: metrics.pts,
        streams: metrics.wStreams, chartStreams: Math.round((metrics.wStreams + metrics.mvViews * 0.6) * globalWeight),
        ytdStreams: t.ytdStreams || t.totalStreams || 0, sales: metrics.wSales,
        radio: metrics.radioAudience, mv: metrics.mvViews,
        streamingUnits: metrics.streamingUnits, videoUnits: metrics.videoUnits,
        salesUnits: metrics.salesUnits, radioUnits: metrics.radioUnits,
        campaignRadioAudience: metrics.campaignRadioAudience,
        isPlayer: true, lastWeek: t.lastWeekHot100, peak: t.peakHot100,
        gLastWeek: t.lastWeekG200 || null, gPeak: t.peakG200 || null,
        woc: t.woc + (isInit ? 0 : 1), ref: t
      });
    } else if (!isInit) {
      t.lastWeekHot100 = null;
      t.currentHot100 = null;
      t.lastWeekG200 = null;
    }
  });

  hot.sort((a, b) => b.pts - a.pts);
  hot.forEach((e, idx) => {
    const pos = idx + 1;
    e.position = pos;
    e.peak = e.peak ? Math.min(e.peak, pos) : pos;
    if (e.isPlayer && e.ref) {
      if (pos <= 100) {
        e.ref.lastWeekHot100 = pos;
        e.ref.currentHot100 = pos;
        e.ref.peakHot100 = e.peak;
        e.ref.woc = e.woc;
        if (!isInit && pos === 1 && e.ref.prevWeekHot100 !== 1) {
          addCareerLog(`#1 Hot 100: ${e.ref.title}`, `Hit #1 on the Billboard Hot 100 with ${fmtInt(e.pts)} pts!`);
          pushFeed('@billboardcharts', 'Billboard Charts', `🏆 #1 ON THE HOT 100: "${e.ref.title}" by ${state.artist.name} claims #1!`, 48000);
        }
      } else {
        e.ref.lastWeekHot100 = null;
        e.ref.currentHot100 = null;
      }
    } else {
      const npc = state.industry.npcTracks.find(n => n.id === e.id);
      if (npc) { npc.lastWeek = pos; npc.peak = Math.min(npc.peak, pos); }
    }
  });
  state.industry.hot100 = hot.slice(0, 100);

  const gSorted = [...hot].sort((a, b) => (b.chartStreams || b.streams) - (a.chartStreams || a.streams));
  state.industry.global200 = gSorted.slice(0, 200).map((e, i) => {
    const pos = i + 1;
    const prev = e.gLastWeek || null;
    const pk = e.gPeak ? Math.min(e.gPeak, pos) : pos;
    if (e.isPlayer && e.ref) { e.ref.lastWeekG200 = pos; e.ref.peakG200 = pk; }
    else {
      const npc = state.industry.npcTracks.find(n => n.id === e.id);
      if (npc) { npc.gLastWeek = pos; npc.gPeak = pk; }
    }
    return { ...e, position: pos, lastWeek: prev, peak: pk };
  });

  const bb2 = state.industry.npcAlbums.map(a => ({
    id: a.id, title: a.title, artist: a.artist, coverColor: a.coverColor, units: a.units,
    isPlayer: false, isRoster: !!a.rosterArtistId, lastWeek: a.lastWeek, peak: a.peak, woc: a.woc
  }));
  state.catalog.albums.filter(a => a.weekUnits >= 1500 && !isBillboard200Recurrent(a)).forEach(alb => {
    bb2.push({
      id: alb.id, title: alb.title, artist: state.artist.name, coverUrl: alb.coverUrl, coverColor: alb.coverColor,
      units: alb.weekUnits, physicalSales: alb.weekPhysicalSales || 0,
      isPlayer: true, lastWeek: alb.lastWeekBB200, peak: alb.peakBB200, woc: alb.woc + 1, ref: alb
    });
  });
  bb2.sort((a, b) => b.units - a.units);
  bb2.forEach((e, idx) => {
    const pos = idx + 1;
    e.position = pos;
    e.peak = e.peak ? Math.min(e.peak, pos) : pos;
    if (e.isPlayer && e.ref) {
      if (pos <= 200) { e.ref.lastWeekBB200 = pos; e.ref.peakBB200 = e.peak; e.ref.woc = e.woc; }
      else e.ref.lastWeekBB200 = null;
    } else {
      const npc = state.industry.npcAlbums.find(n => n.id === e.id);
      if (npc) { npc.lastWeek = pos; npc.peak = Math.min(npc.peak, pos); }
    }
  });
  state.industry.bb200 = bb2.slice(0, 200);

  const artistMap = {};
  hot.forEach(e => { artistMap[e.artist] = (artistMap[e.artist] || 0) + e.pts; });
  state.industry.artist100 = Object.entries(artistMap)
    .map(([artist, pts]) => ({ artist, pts, isPlayer: artist === state.artist.name }))
    .sort((a, b) => b.pts - a.pts)
    .slice(0, 100)
    .map((e, i) => ({ ...e, position: i + 1 }));
}

function addCareerLog(title, desc) {
  state.industry.careerLog.unshift({ title, desc, date: state.meta.date });
  state.industry.careerLog = state.industry.careerLog.slice(0, 30);
}

function pushFeed(handle, name, text, likes) {
  state.industry.feed.unshift({ handle, name, text, likes, date: state.meta.date });
  state.industry.feed = state.industry.feed.slice(0, 40);
}

// ============================================================
// TIME, RECAPS, WRAPPED & DAILY/WEEKLY SIMULATION
// ============================================================
function quickAdvance() {
  if (!state?.meta?.date) return;
  const cur = new Date(state.meta.date);
  if (!Number.isFinite(cur.getTime())) return showToast('The saved career date is invalid.');
  const step = ['week', 'month', 'year'].includes(state.meta.quickStep) ? state.meta.quickStep : 'week';
  if (step === 'week') {
    const day = cur.getDay();
    const diff = day === 5 ? 7 : ((5 - day + 7) % 7) || 7;
    advanceDays(diff, false, 'week');
    return;
  }
  const target = new Date(cur);
  const originalDay = target.getDate();
  target.setDate(1);
  if (step === 'month') target.setMonth(target.getMonth() + 1);
  else target.setFullYear(target.getFullYear() + 1);
  const finalDay = new Date(target.getFullYear(), target.getMonth() + 1, 0).getDate();
  target.setDate(Math.min(originalDay, finalDay));
  const days = Math.max(1, Math.round((target.getTime() - cur.getTime()) / 86400000));
  advanceDays(days, false, step);
}

function buildPeriodRecap(periodRecaps, kind, startDate, startWeek, startFans, startListeners, startPop) {
  const isYear = kind === 'year';
  const sum = (k) => periodRecaps.reduce((acc, r) => acc + (r[k] || 0), 0);
  const songMap = {};
  periodRecaps.forEach(r => {
    (r.topSongs || []).forEach(s => {
      if (!songMap[s.title]) songMap[s.title] = { ...s };
      else {
        songMap[s.title].weekStreams += s.weekStreams || 0;
        songMap[s.title].totalStreams = Math.max(songMap[s.title].totalStreams, s.totalStreams || 0);
        if (s.pos && (!songMap[s.title].pos || s.pos < songMap[s.title].pos)) songMap[s.title].pos = s.pos;
      }
    });
  });
  const moveMap = {};
  periodRecaps.forEach(r => {
    (r.movements || []).forEach(m => {
      const k = m.board + '|' + m.title;
      if (!moveMap[k]) moveMap[k] = { ...m };
      else { moveMap[k].pos = m.pos; moveMap[k].peak = Math.min(moveMap[k].peak || m.pos, m.peak || m.pos); moveMap[k].pts = m.pts; }
    });
  });

  const last = periodRecaps[periodRecaps.length - 1];
  const firstCash = Number.isFinite(periodRecaps[0]?.cashStart) ? periodRecaps[0].cashStart : null;
  const lastCash = Number.isFinite(last?.cashEnd) ? last.cashEnd : null;
  return {
    week: last.week, date: last.date,
    cashStart: firstCash, cashEnd: lastCash, cashChange: firstCash !== null && lastCash !== null ? Math.round(lastCash - firstCash) : null,
    badgeLabel: isYear ? `YEARLY SUMMARY · ${periodRecaps.length} WEEKS` : `MONTHLY SUMMARY · WEEKS ${startWeek}–${last.week}`,
    dateRange: `${fmtDateStr(startDate).slice(5)} → ${fmtDateStr(last.date).slice(5)}`,
    periodWord: isYear ? 'Year' : 'Month',
    periodDesc: isYear ? 'over the past year' : 'over the past month',
    totalStreams: sum('totalStreams'),
    streamRev: Math.round(sum('streamRev')), salesRev: Math.round(sum('salesRev')),
    ytRev: Math.round(sum('ytRev')), tourRev: Math.round(sum('tourRev')),
    labelNet: Math.round(sum('labelNet')), brandRev: Math.round(sum('brandRev')),
    ownBrandRev: Math.round(sum('ownBrandRev')), managerCosts: Math.round(sum('managerCosts')),
    certificationCosts: Math.round(sum('certificationCosts')), tourOverhead: Math.round(sum('tourOverhead')),
    digitalSalesRev: Math.round(sum('digitalSalesRev')), albumSalesRev: Math.round(sum('albumSalesRev')),
    merchRev: Math.round(sum('merchRev')), communityRev: Math.round(sum('communityRev')),
    investmentRev: Math.round(sum('investmentRev')), platformRev: Math.round(sum('platformRev')), assetUpkeep: Math.round(sum('assetUpkeep')),
    incomeBreakdown: {
      streaming: Math.round(sum('streamRev')), videos: Math.round(sum('ytRev')),
      digitalSales: Math.round(sum('digitalSalesRev')), albumSales: Math.round(sum('albumSalesRev')),
      merchandise: Math.round(sum('merchRev')), touring: Math.round(sum('tourRev')),
      label: Math.round(sum('labelNet')), brandDeals: Math.round(sum('brandRev')),
      ownBrands: Math.round(sum('ownBrandRev')), community: Math.round(sum('communityRev')),
      investments: Math.round(sum('investmentRev')), platform: Math.round(sum('platformRev')),
      expenses: { management: Math.round(sum('managerCosts')), certifications: Math.round(sum('certificationCosts')), tourOverhead: Math.round(sum('tourOverhead')), assetUpkeep: Math.round(sum('assetUpkeep')) }
    },
    totalEarned: Math.round(sum('totalEarned')),
    fansGained: Math.max(0, state.artist.fans - startFans),
    listenersDelta: state.artist.monthlyListeners - startListeners,
    popDelta: state.artist.popularity - startPop,
    ticketsSold: sum('ticketsSold'), showsPlayed: sum('showsPlayed'),
    tourName: [...periodRecaps].reverse().find(r => r.tourName)?.tourName || null,
    topSongs: Object.values(songMap).sort((a, b) => b.weekStreams - a.weekStreams).slice(0, 6),
    movements: Object.values(moveMap).sort((a, b) => a.pos - b.pos),
    newCerts: [...new Set(periodRecaps.flatMap(r => r.newCerts || []))]
  };
}

function advanceDays(days, suppressMultiModal, recapKind) {
  normalizeWeekAcc();
  const startDate = state.meta.date;
  const startWeek = state.meta.week;
  const startFans = state.artist.fans;
  const startListeners = state.artist.monthlyListeners;
  const startPop = state.artist.popularity;

  const periodRecaps = [];
  let latestRecap = null;
  for (let i = 0; i < days; i++) {
    const r = stepOneDay();
    if (r) { latestRecap = r; periodRecaps.push(r); }
  }

  let modalRecap = latestRecap;
  if ((recapKind === 'month' || recapKind === 'year') && periodRecaps.length > 0) {
    modalRecap = buildPeriodRecap(periodRecaps, recapKind, startDate, startWeek, startFans, startListeners, startPop);
    state.industry.lastWeeklyRecap = modalRecap;
  }

  saveCurrentSlot();
  renderAll();
  if (modalRecap && !suppressMultiModal) openWeeklyRecapModal(modalRecap);
}

function generateYearlyWrapped(yearJustEnded) {
  const tracks = state.catalog.tracks;
  const ytdTotal = tracks.reduce((s, t) => s + (t.ytdStreams || 0), 0);
  const topSongObj = [...tracks].sort((a, b) => (b.ytdStreams || 0) - (a.ytdStreams || 0))[0] || null;
  const topAlbObj = [...state.catalog.albums].sort((a, b) => (b.totalUnits || 0) - (a.totalUnits || 0))[0] || null;
  const topRegions = Object.entries(state.artist.regions).sort((a, b) => b[1] - a[1]).slice(0, 3).map(([r]) => r);
  const peakHot = tracks.reduce((best, t) => (t.peakHot100 && (!best || t.peakHot100 < best)) ? t.peakHot100 : best, null);
  const peakBB = state.catalog.albums.reduce((best, a) => (a.peakBB200 && (!best || a.peakBB200 < best)) ? a.peakBB200 : best, null);

  const wrapped = {
    year: yearJustEnded,
    totalStreams: ytdTotal,
    minutesListened: Math.round(ytdTotal * 3.15),
    listeners: state.artist.monthlyListeners,
    topFans: Math.max(100, Math.round(state.artist.fans * 0.01)),
    topSong: topSongObj ? { title: topSongObj.title, streams: topSongObj.ytdStreams || 0 } : null,
    topAlbum: topAlbObj ? { title: topAlbObj.title, units: topAlbObj.totalUnits || 0 } : null,
    peakHot100: peakHot,
    peakBB200: peakBB,
    topRegions,
    awardsCount: state.industry.awardsWon.filter(w => w.year === yearJustEnded).length
  };
  state.meta.wrappedArchive.unshift(wrapped);
  state.meta.lastWrappedYear = yearJustEnded;
  addCareerLog(`${yearJustEnded} Artist Wrapped Ready`, `${fmtCompact(ytdTotal)} streams across ${yearJustEnded}! View inside Apps → Yearly Wrapped.`);
}

function createRosterRelease(artist, format, title, isAuto = false) {
  const ownedLabel = state.industry.ownedLabel;
  if (!ownedLabel) return;
  artist.releases ||= [];
  artist.releases.unshift({
    id: uid('roster_release_'), title, format, releaseDate: state.meta.date, totalStreams: 0, isAuto
  });

  const parentLabel = IMPRINT_PARTNERS.find(label => label.id === ownedLabel.partnerLabelId);
  const parentMult = parentLabel ? 1 + parentLabel.streamBonus / 100 : 1;
  const promoMult = getRosterPromoMultiplier(artist);

  if (format === 'Single') {
    const pts = Math.round((artist.baseDailyStreams / 1400) * 7 * parentMult * promoMult * rand(0.9, 1.35));
    state.industry.npcTracks.push({
      id: uid('npc_r_'), title, artist: artist.name, rosterArtistId: artist.artistId, labelName: ownedLabel.name,
      coverColor: COVER_COLORS[Math.floor(Math.random() * COVER_COLORS.length)],
      pts: Math.max(180, pts), trend: rand(0.95, 1.05), lastWeek: null, peak: 100, gLastWeek: null, gPeak: 200, woc: 1,
      streams: Math.max(250000, pts * 1400), ytdStreams: Math.max(250000, pts * 1400),
      sales: Math.round(pts * 0.25), radio: Math.round(pts * 0.2), mv: Math.round(pts * 0.14)
    });
  } else {
    const units = Math.round((artist.baseDailyStreams / 120) * parentMult * promoMult * rand(1.1, 1.6));
    state.industry.npcAlbums.push({
      id: uid('npca_r_'), title, artist: artist.name, rosterArtistId: artist.artistId, labelName: ownedLabel.name,
      coverColor: COVER_COLORS[Math.floor(Math.random() * COVER_COLORS.length)],
      units: Math.max(8000, units), lastWeek: null, peak: 200, woc: 1
    });
  }

  addCareerLog(`${artist.name} ${isAuto ? 'Auto-' : ''}Released ${format}: ${title}`, `Released under ${ownedLabel.name}.`);
  pushFeed('@PopBase', 'Pop Base', `🚨 ${esc(ownedLabel.name).toUpperCase()}: ${artist.name} dropped new ${format.toLowerCase()} "${title}"!`, Math.round(artist.baseDailyStreams * 0.04));
}

function stepOneDay() {
  const d = new Date(state.meta.date);
  d.setDate(d.getDate() + 1);
  state.meta.date = d.toISOString();

  let dayRevTotal = 0;
  const contract = state.industry.labelContract;
  if (contract && contract.endDate && new Date(state.meta.date) >= new Date(contract.endDate)) {
    state.industry.labelContract = null;
    addCareerLog(`Contract Expired: ${contract.name}`, `Your ${contract.years}-year deal has ended. You are independent again.`);
  }

  const management = state.industry.management;
  const monthKey = getManagementMonthKey();
  if (management.monthKey !== monthKey) {
    resetManagementMonth(management, monthKey);
    const manager = MANAGER_TIERS.find(t => t.id === management.managerId);
    if (manager && state.artist.cash >= manager.monthlyFee) {
      dayRevTotal -= manager.monthlyFee;
      weekAcc.managerCosts += manager.monthlyFee;
      management.lastHiredMonth = monthKey;
      addCareerLog('Manager Retainer Paid', `${manager.name} renewed for ${fmtMoney(manager.monthlyFee)} this month.`);
    } else if (manager) {
      management.managerId = null;
      addCareerLog('Management Contract Ended', `Not enough cash to renew ${manager.name}.`);
    } else {
      management.managerId = null;
    }
  }

  management.activeBrandDeals = management.activeBrandDeals.filter(deal => {
    if (deal.nextPaymentMonthKey !== monthKey) return deal.paymentsRemaining > 0;
    dayRevTotal += deal.monthlyPayout;
    weekAcc.brandRev += deal.monthlyPayout;
    deal.paymentsRemaining -= 1;
    deal.paymentsMade += 1;
    addCareerLog(`Brand Deal Payment: ${deal.brandName}`, `Received ${fmtMoney(deal.monthlyPayout)} monthly payment (${deal.paymentsRemaining} remaining).`);
    if (deal.paymentsRemaining <= 0) {
      addCareerLog(`Brand Deal Completed: ${deal.brandName}`, `Completed all ${deal.termMonths} monthly payments.`);
      return false;
    }
    deal.nextPaymentMonthKey = getNextManagementMonthKey();
    return true;
  });

  state.catalog.preSaves = state.catalog.preSaves.filter(ps => {
    if (new Date(ps.releaseDate) <= d && state.industry.automation?.releasePlanner !== false) { finalizeReleaseFromPreSave(ps); return false; }
    ps.count += Math.round((state.artist.fans * 0.04 + state.artist.hype * 120) * rand(0.7, 1.3));
    return true;
  });

  const tour = state.industry.activeTour;
  const tourWasActiveBeforePresale = !!(tour && tour.stage === 'active');
  if (tour && tour.stage === 'presale') {
    dayRevTotal += runTourPresaleDay(tour);
  }

  const tourStreamBoost = (tour && tour.stage === 'active') ? 1.22 : 1;
  const ownLblName = state.industry.ownedLabel ? state.industry.ownedLabel.name : null;
  const botDay = state.industry.deepWeb.bots || 0;

  state.catalog.tracks.forEach(trk => {
    const isOwnLbl = ownLblName && trk.releasedUnder === ownLblName;
    const trkBoost = isOwnLbl ? (1 + OWN_LABEL_STREAM_BONUS / 100) : (state.industry.labelContract && trk.releasedUnder === state.industry.labelContract.name ? (1 + state.industry.labelContract.streamBonus / 100) : 1);
    let trkCut = trk.mastersSold ? 0.15 : (trk.ownsMasters || isOwnLbl) ? 1.0 : ((trk.contractSplit || (state.industry.labelContract ? state.industry.labelContract.split : 65)) / 100);
    if (trk.featureSplit) trkCut *= Math.max(0.5, 1 - trk.featureSplit / 100);

    const daysOld = Math.max(0, Math.round((d - new Date(trk.releaseDate)) / 86400000));
    const isFirstWeek = daysOld < 7;
    const albumCutDrop = (!trk.isFocusSingle && !isFirstWeek) ? 0.48 : 1.0;
    const decay = (daysOld <= 10 ? 1.1 : Math.pow(0.975, daysOld - 10)) * albumCutDrop;
    const featBoost = trk.featuredArtist ? 1.25 : 1.0;
    const demand =
      (900 + state.artist.fans * 0.36 + state.artist.popularity * 850) *
      (0.42 + trk.quality / 92) *
      (1 + state.artist.hype / 110) *
      (1 + (trk.visBoost || 0) / 55) *
      (1 + (trk.mvBoost || 0) / 80) *
      (trk.satMult || 1) * trkBoost * tourStreamBoost * featBoost *
      (trk.distributionWeeks > 0 ? 1.15 : 1) *
      (isFirstWeek ? 1 + (trk.firstWeekStreamBoost || 0) : 1) *
      (Number(trk.careerCampaignUntilWeek) >= Number(state.meta.week) ? 1 + (Number(trk.careerCampaignBoostPct) || 0) : 1);

    const dStreams = Math.max(80, Math.round(demand * decay * rand(0.88, 1.15) + botDay / Math.max(1, state.catalog.tracks.length)));
    const firstWeekSalesBoost = isFirstWeek ? 1 + (trk.firstWeekSalesBoost || 0) : 1;
    const dSales = Math.round((dStreams / 1400) * (0.45 + state.artist.hype / 140) * (trk.discountActive ? 2.4 : 1) * (trk.signedCopies ? 1.6 : 1) * firstWeekSalesBoost);

    const gSplit = GENRE_PLATFORM_SPLITS[trk.genre] || GENRE_PLATFORM_SPLITS['Pop'];
    const pSp = Math.round(dStreams * gSplit.spotify);
    const pAp = Math.round(dStreams * gSplit.apple);
    const pTi = Math.round(dStreams * gSplit.tidal);
    const pDe = Math.round(dStreams * gSplit.deezer);
    const pSc = Math.round(dStreams * gSplit.soundcloud);
    const pAs = Math.round(dStreams * gSplit.asia);
    const dYouTube = Math.round(dStreams * (trk.hasMV ? gSplit.ytRatio : 0.08));

    trk.todayStreams = dStreams;
    trk.weekStreams += dStreams;
    trk.totalStreams += dStreams;
    trk.ytdStreams = (trk.ytdStreams || 0) + dStreams;
    trk.weekSales += dSales;
    trk.totalSales += dSales;
    trk.platforms.spotify += pSp;
    trk.platforms.apple += pAp;
    trk.platforms.tidal += pTi;
    trk.platforms.deezer += pDe;
    trk.platforms.soundcloud += pSc;
    trk.platforms.asia += pAs;
    trk.platforms.youtube += dYouTube;
    trk.saves = (trk.saves || 0) + Math.round(pSp * rand(0.06, 0.11));
    trk.shazams = (trk.shazams || 0) + Math.round(pAp * rand(0.03, 0.07));

    trk.visBoost = Math.max(0, (trk.visBoost || 0) * 0.92);
    trk.mvBoost = Math.max(0, (trk.mvBoost || 0) * 0.95);

    const grossStreamRev = pSp * PLATFORM_RATES.spotify + pAp * PLATFORM_RATES.apple + pTi * PLATFORM_RATES.tidal +
      pDe * PLATFORM_RATES.deezer + pSc * PLATFORM_RATES.soundcloud + pAs * PLATFORM_RATES.asia;
    let sRev = grossStreamRev * trkCut;
    let pRev = dSales * 0.72 * trkCut;

    if (!trk.ownsMasters && !isOwnLbl && state.industry.labelContract && trk.releasedUnder === state.industry.labelContract.name && state.industry.labelContract.recoupBalance > 0) {
      const totalRoyalty = sRev + pRev;
      const applied = Math.min(state.industry.labelContract.recoupBalance, totalRoyalty);
      state.industry.labelContract.recoupBalance -= applied;
      state.industry.labelContract.recoupedTotal = (state.industry.labelContract.recoupedTotal || 0) + applied;
      const ratio = totalRoyalty > 0 ? (totalRoyalty - applied) / totalRoyalty : 0;
      sRev *= ratio;
      pRev *= ratio;
    }

    trk.totalRev = (trk.totalRev || 0) + sRev + pRev;
    weekAcc.streamRev += sRev;
    weekAcc.salesRev += pRev;
    weekAcc.digitalSalesRev += pRev;
    dayRevTotal += sRev + pRev;
  });

  state.industry.videos.forEach(v => {
    const newV = Math.max(120, Math.round(v.dailyViews * 0.94 * rand(0.9, 1.12)));
    v.dailyViews = newV; v.weekViews += newV; v.totalViews += newV;
    const yRev = newV * PLATFORM_RATES.youtube;
    weekAcc.ytRev += yRev;
    dayRevTotal += yRev;
  });

  if (state.industry.ownedLabel) {
    const lbl = state.industry.ownedLabel;
    const parentLabel = IMPRINT_PARTNERS.find(label => label.id === lbl.partnerLabelId);
    const parentStreamMultiplier = parentLabel ? 1 + parentLabel.streamBonus / 100 : 1;
    let lblRev = 0;
    lbl.roster.forEach(act => {
      if (act.autoReleaseEnabled !== false) {
        if (act.nextSingleDate && new Date(act.nextSingleDate) <= d) {
          const autoTitle = NPC_SPAWN_TRACK_TITLES[Math.floor(Math.random() * NPC_SPAWN_TRACK_TITLES.length)];
          createRosterRelease(act, 'Single', autoTitle, true);
          act.nextSingleDate = getRosterNextAutoReleaseDate(d, false);
        }
        if (act.nextAlbumDate && new Date(act.nextAlbumDate) <= d) {
          const autoAlb = NPC_SPAWN_TRACK_TITLES[Math.floor(Math.random() * NPC_SPAWN_TRACK_TITLES.length)] + ' (LP)';
          createRosterRelease(act, 'Album', autoAlb, true);
          act.nextAlbumDate = getRosterNextAutoReleaseDate(d, true);
        }
      }

      const mktMult = 1 + (lbl.marketingBudget / 50000) * 0.4 + (lbl.playlistBudget / 50000) * 0.5;
      let promoExpense = 0;
      if (act.promoActive && act.promoBudget > 0 && act.promoNextPaymentDate && new Date(act.promoNextPaymentDate) <= d) {
        if (state.artist.cash + dayRevTotal + lblRev >= act.promoBudget) {
          promoExpense = act.promoBudget;
          act.promoNextPaymentDate = getRosterPromoNextDate(act.promoNextPaymentDate, act.promoCadence);
        } else {
          act.promoActive = false;
          addCareerLog(`${act.name} Promo Paused`, `The label could not cover the ${fmtMoney(act.promoBudget)} ${act.promoCadence} promotion budget.`);
        }
      }
      const promoMultiplier = getRosterPromoMultiplier(act);
      const releaseMultiplier = 1 + getRosterReleaseBoost(act, d);
      const streams = Math.round(act.baseDailyStreams * mktMult * parentStreamMultiplier * promoMultiplier * releaseMultiplier * rand(0.85, 1.15));
      act.totalStreams += streams;
      const grossRev = streams * 0.0038;
      const artistShare = act.artistSplit ?? 55;
      const labelShare = act.labelSplit ?? (100 - artistShare);
      act.totalArtistEarnings = (act.totalArtistEarnings || 0) + grossRev * artistShare / 100;
      lblRev += grossRev * labelShare / 100 - promoExpense;
    });
    const budgetDrain = (lbl.marketingBudget + lbl.playlistBudget) / 7;
    const net = lblRev - budgetDrain;
    lbl.totalProfit += net;
    weekAcc.labelNet += net;
    dayRevTotal += net;
  }

  dayRevTotal += settleBrandsDaily();

  state.artist.cash += Math.round(dayRevTotal);
  state.meta.lastDayRev = Math.round(dayRevTotal);

  if (state.catalog.unreleased.length > 0 && Math.random() < 0.007 && !state.industry.security.vault) {
    const secScore = (state.industry.security.encryption * 25) + (state.industry.security.twoFA ? 30 : 0);
    if (Math.random() * 100 > secScore + 35) {
      const leaked = state.catalog.unreleased[0];
      if (!state.industry.security.leakedTitles.includes(leaked.title)) {
        state.industry.security.leakedTitles.push(leaked.title);
        state.artist.hype = clamp(state.artist.hype - 6, 0, 100);
        addCareerLog('Demo Leaked!', `"${leaked.title}" leaked online. Upgrade Drive Security!`);
      }
    }
  }

  if (d.getDay() === 5) return closeTrackingWeek(d, tourWasActiveBeforePresale);
  return null;
}

function closeTrackingWeek(d, allowTourShows = true) {
  state.meta.week += 1;
  if (d.getFullYear() !== state.meta.year) {
    generateYearlyWrapped(state.meta.year);
    state.catalog.tracks.forEach(t => { t.ytdStreams = 0; });
    state.industry.npcTracks.forEach(n => { n.ytdStreams = 0; });
  }
  state.meta.year = d.getFullYear();

 if (state.meta.difficulty === 'Sandbox') state.artist.energy = 100;
  else state.artist.energy = 100;

  const tour = state.industry.activeTour;
  const tourNameSnapshot = (tour || state.industry.pastTours[0])?.name || null;
  if (allowTourShows && tour && tour.stage === 'active') {
    runTourShowWeek(tour, d);
  }

  state.catalog.tracks.forEach(t => {
    t.prevWeekHot100 = t.lastWeekHot100;
    t.lastClosedWeekPhysicalSales = t.weekPhysicalSales || 0;
    t.lastClosedWeekStreams = t.weekStreams;
    t.discountActive = false;
    t.signedCopies = false;
    if (t.debutStreams === 0 && t.weekStreams > 0) t.debutStreams = t.weekStreams;
    t.distributionWeeks = Math.max(0, (t.distributionWeeks || 0) - 1);
  });
  state.catalog.albums.forEach(a => { a.prevWeekBB200 = a.lastWeekBB200; });

  const merchStore = state.industry.merchStore ||= {};
  merchStore.restockSpentThisWeek = 0;
  try {
    runChartlineWeeklyAutomation();
  } catch (err) {
    addCareerLog('Weekly automation skipped', err?.message || 'An automation could not run this week.');
  }
  if (typeof settleOwnedStreamingServiceWeek === 'function') settleOwnedStreamingServiceWeek();
  const weekStreamsSum = state.catalog.tracks.reduce((s, t) => s + t.weekStreams, 0);

  const merchAlbumUnits = settleMerchSales();
  state.catalog.albums.forEach(alb => {
    const trks = state.catalog.tracks.filter(t => t.albumId === alb.id);
    const wStreams = trks.reduce((s, t) => s + t.weekStreams, 0);
    const wTrackSales = trks.reduce((s, t) => s + Math.max(0, (t.weekSales || 0) - (t.weekPhysicalSales || 0)), 0);
    const pureSales = Math.round((state.artist.fans * 0.05 + state.artist.hype * 80) * Math.pow(0.76, Math.max(0, state.meta.week - alb.releaseWeek - 1)));
    const albCut = getAlbumRoyaltyShare(alb);
    let pureRev = Math.round(pureSales * 6.5 * albCut);
    if (!alb.ownsMasters && state.industry.labelContract && alb.releasedUnder === state.industry.labelContract.name && state.industry.labelContract.recoupBalance > 0) {
      const applied = Math.min(state.industry.labelContract.recoupBalance, pureRev);
      state.industry.labelContract.recoupBalance -= applied;
      state.industry.labelContract.recoupedTotal = (state.industry.labelContract.recoupedTotal || 0) + applied;
      pureRev -= applied;
    }
    alb.weekStreams = wStreams;
    alb.totalStreams += wStreams;
    alb.weekPhysicalSales = merchAlbumUnits[alb.id] || 0;
    alb.totalPhysicalSales = (alb.totalPhysicalSales || 0) + alb.weekPhysicalSales;
    alb.weekUnits = Math.round(wStreams / 1200 + wTrackSales / 10 + pureSales + alb.weekPhysicalSales);
    alb.totalUnits += alb.weekUnits;
    state.artist.cash += pureRev;
    weekAcc.salesRev += pureRev;
    weekAcc.albumSalesRev += pureRev;
    alb.totalRev += Math.round(wStreams * 0.0038 * albCut + pureRev);
  });

  const lc = state.industry.labelContract;
  if (lc && lc.albumsDone >= lc.albumsReq && lc.singlesDone >= lc.singlesReq && lc.mvsDone >= lc.mvsReq && !lc.completed) {
    lc.completed = true;
    lc.terminationFee = 0;
    addCareerLog(`Contract Fulfilled: ${lc.name}`, 'You met every commitment! You can leave free anytime or finish out the term.');
  }

  const listenerTarget = Math.round(weekStreamsSum * 0.48 + state.artist.fans * 1.15);
  state.artist.monthlyListeners = Math.round(state.artist.monthlyListeners * 0.55 + listenerTarget * 0.45);
  state.artist.fans += Math.round(weekStreamsSum / 420);
  const popDelta = weekStreamsSum > 4000000 ? 3 : weekStreamsSum > 700000 ? 2 : weekStreamsSum > 75000 ? 1 : 0;
  state.artist.popularity = clamp(state.artist.popularity + popDelta, 1, 100);
  state.artist.hype = clamp(Math.round(state.artist.hype * 0.9 + 3), 10, 100);
  const payoutMonth = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0');
  const patreonPayout = state.industry.community.lastPatreonPayoutMonth === payoutMonth
    ? 0
    : Math.round((Number(state.industry.community.patreonMembers) || 0) * 5);
  if (patreonPayout > 0) {
    state.artist.cash += patreonPayout;
    weekAcc.salesRev += patreonPayout;
    weekAcc.communityRev += patreonPayout;
  }
  state.industry.community.lastPatreonPayoutMonth = payoutMonth;

  const dw = state.industry.deepWeb;
  if (dw && (dw.bots > 0 || dw.payola > 0) && dw.suspicion >= 40 && Math.random() < (dw.suspicion / 160)) {
    const purged = Math.round(dw.bots * 14);
    dw.totalPurged = (dw.totalPurged || 0) + purged;
    dw.bots = 0; dw.payola = 0;
    dw.suspicion = Math.max(0, dw.suspicion - 45);
    state.artist.reputation = clamp(state.artist.reputation - 12, 0, 100);
    state.artist.prestige = clamp(state.artist.prestige - 8, 0, 100);
    addCareerLog('Streaming Audit & Purge!', `Platforms purged ${fmtCompact(purged)} artificial streams.`);
    pushFeed('@ChartData', 'Chart Data', `⚠️ AUDIT: Platforms purged ${fmtCompact(purged)} artificial streams from ${state.artist.name}'s catalog.`, 18000);
  } else if (dw && dw.bots === 0 && dw.payola === 0 && dw.suspicion > 0) {
    dw.suspicion = Math.max(0, dw.suspicion - 5);
  }

  Object.keys(state.artist.regions).forEach(reg => {
    state.artist.regions[reg] = clamp(Math.round(state.artist.regions[reg] + popDelta * rand(0.6, 1.2)), 1, 100);
  });

  spawnDynamicNpcReleases(d);
  advanceRadioCampaigns();
  computeAllCharts(false);

  const topSongs = [...state.catalog.tracks]
    .sort((a, b) => b.lastClosedWeekStreams - a.lastClosedWeekStreams)
    .slice(0, 4)
    .map(t => ({ title: t.title, weekStreams: t.lastClosedWeekStreams, totalStreams: t.totalStreams, pos: t.currentHot100 }));

  const hotMoves = state.industry.hot100.filter(e => e.isPlayer).map(e => ({
    board: 'Hot 100', title: e.title, pos: e.position, prev: e.ref ? e.ref.prevWeekHot100 : null, peak: e.peak, pts: e.pts
  }));
  const bbMoves = state.industry.bb200.filter(e => e.isPlayer).map(e => ({
    board: 'Billboard 200', title: e.title, pos: e.position, prev: e.ref ? e.ref.prevWeekBB200 : null, peak: e.peak, pts: e.units
  }));

  const cashStart = Number.isFinite(weekAcc.cashStart) ? weekAcc.cashStart : state.artist.cash;
  const cashEnd = state.artist.cash;
  const recap = {
    week: state.meta.week - 1,
    date: d.toISOString(),
    cashStart: Math.round(cashStart), cashEnd: Math.round(cashEnd), cashChange: Math.round(cashEnd - cashStart),
    totalStreams: weekStreamsSum,
    streamRev: Math.round(weekAcc.streamRev), salesRev: Math.round(weekAcc.salesRev),
    ytRev: Math.round(weekAcc.ytRev), tourRev: Math.round(weekAcc.tourRev),
    labelNet: Math.round(weekAcc.labelNet), brandRev: Math.round(weekAcc.brandRev),
    ownBrandRev: Math.round(weekAcc.ownBrandRev),
    digitalSalesRev: Math.round(weekAcc.digitalSalesRev), albumSalesRev: Math.round(weekAcc.albumSalesRev),
    merchRev: Math.round(weekAcc.merchRev), communityRev: Math.round(weekAcc.communityRev),
    investmentRev: Math.round(weekAcc.investmentRev), platformRev: Math.round(weekAcc.platformRev || 0), assetUpkeep: Math.round(weekAcc.assetUpkeep),
    managerCosts: Math.round(weekAcc.managerCosts), certificationCosts: Math.round(weekAcc.certificationCosts),
    tourOverhead: Math.round(weekAcc.tourOverhead),
    totalEarned: Math.round(weekAcc.streamRev + weekAcc.salesRev + weekAcc.ytRev + weekAcc.tourRev + weekAcc.labelNet + weekAcc.brandRev + weekAcc.ownBrandRev + weekAcc.investmentRev + (weekAcc.platformRev || 0) - weekAcc.managerCosts - weekAcc.certificationCosts - weekAcc.tourOverhead - weekAcc.assetUpkeep),
    fansGained: Math.max(0, state.artist.fans - weekAcc.fansStart),
    listenersDelta: state.artist.monthlyListeners - weekAcc.listenersStart,
    popDelta: state.artist.popularity - weekAcc.popStart,
    ticketsSold: weekAcc.ticketsSold, showsPlayed: weekAcc.showsPlayed,
    tourName: (weekAcc.ticketsSold > 0 || weekAcc.showsPlayed > 0) ? tourNameSnapshot : null,
    topSongs, movements: [...hotMoves, ...bbMoves], newCerts: [...weekAcc.newCerts]
  };
  recap.incomeBreakdown = {
    streaming: recap.streamRev, videos: recap.ytRev, digitalSales: recap.digitalSalesRev,
    albumSales: recap.albumSalesRev, merchandise: recap.merchRev,
    touring: recap.tourRev, label: recap.labelNet, brandDeals: recap.brandRev,
    ownBrands: recap.ownBrandRev, community: recap.communityRev,
    investments: recap.investmentRev, platform: recap.platformRev,
    expenses: { management: recap.managerCosts, certifications: recap.certificationCosts, tourOverhead: recap.tourOverhead, assetUpkeep: recap.assetUpkeep }
  };
  const incomeHistory = state.industry.incomeHistory ||= [];
  incomeHistory.push({ week: recap.week, date: recap.date, incomeBreakdown: recap.incomeBreakdown, totalEarned: recap.totalEarned, cashStart: recap.cashStart, cashEnd: recap.cashEnd, cashChange: recap.cashChange });
  if (incomeHistory.length > 520) incomeHistory.splice(0, incomeHistory.length - 520);

  state.industry.lastWeeklyRecap = recap;
  state.catalog.tracks.forEach(t => { t.weekStreams = 0; t.weekSales = 0; t.weekPhysicalSales = 0; });
  state.industry.videos.forEach(v => { v.weekViews = 0; });
  resetWeekAcc();
  return recap;
}

function openWeeklyRecapModal(recap) {
  if (!recap) return;
  const moveHtml = (m) => {
    if (!m.prev) return `<span class="badge badge-accent">NEW</span>`;
    const diff = m.prev - m.pos;
    if (diff > 0) return `<span style="color:var(--green); font-weight:700;">▲ +${diff}</span>`;
    if (diff < 0) return `<span style="color:var(--red); font-weight:700;">▼ ${diff}</span>`;
    return `<span class="muted">—</span>`;
  };
  const pLower = (recap.periodWord || 'Week').toLowerCase();

  openModal(`
    <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:12px; margin-bottom:16px;">
      <div>
        <div class="badge badge-accent" style="margin-bottom:6px;">${recap.badgeLabel || `WEEKLY RECAP · WEEK ${recap.week}`}</div>
        <h2>${recap.dateRange || fmtDateStr(recap.date)}</h2>
        <div class="muted" style="font-size:0.82rem;">Here's how ${esc(state.artist.name)} performed ${recap.periodDesc || 'this tracking week'}.</div>
      </div>
      <div style="text-align:right;">
        <div class="muted" style="font-size:0.68rem; text-transform:uppercase;">TRACKED ${(recap.periodWord || 'WEEK').toUpperCase()}LY INCOME</div>
        <div class="mono" style="font-size:1.45rem; font-weight:800; color:${recap.totalEarned >= 0 ? 'var(--green)' : 'var(--red)'};">${fmtMoney(recap.totalEarned)}</div>
      </div>
    </div>

    <div class="grid-3" style="gap:8px;margin-bottom:12px;">
      <div class="list-row" style="flex-direction:column;align-items:flex-start;padding:10px;"><span class="muted" style="font-size:.68rem;">STARTING BANK</span><strong class="mono">${Number.isFinite(recap.cashStart)?fmtMoney(recap.cashStart):'Not tracked'}</strong></div>
      <div class="list-row" style="flex-direction:column;align-items:flex-start;padding:10px;"><span class="muted" style="font-size:.68rem;">BANK CHANGE</span><strong class="mono" style="color:${(recap.cashChange||0)>=0?'var(--green)':'var(--red)'};">${Number.isFinite(recap.cashChange)?fmtMoney(recap.cashChange):'Not tracked'}</strong></div>
      <div class="list-row" style="flex-direction:column;align-items:flex-start;padding:10px;"><span class="muted" style="font-size:.68rem;">ENDING BANK</span><strong class="mono">${Number.isFinite(recap.cashEnd)?fmtMoney(recap.cashEnd):'Not tracked'}</strong></div>
    </div>
    <div class="muted" style="font-size:.7rem;margin-bottom:12px;">Tracked income and bank change differ when money is spent or moved outside the listed income sources.</div>
    <div class="grid-3" style="gap:8px;margin-bottom:12px;">
      <div class="list-row" style="flex-direction:column;align-items:flex-start;padding:10px;"><span class="muted" style="font-size:.68rem;">STARTING BANK</span><strong class="mono">${Number.isFinite(recap.cashStart)?fmtMoney(recap.cashStart):'Not tracked'}</strong></div>
      <div class="list-row" style="flex-direction:column;align-items:flex-start;padding:10px;"><span class="muted" style="font-size:.68rem;">BANK CHANGE</span><strong class="mono" style="color:${(recap.cashChange||0)>=0?'var(--green)':'var(--red)'};">${Number.isFinite(recap.cashChange)?fmtMoney(recap.cashChange):'Not tracked'}</strong></div>
      <div class="list-row" style="flex-direction:column;align-items:flex-start;padding:10px;"><span class="muted" style="font-size:.68rem;">ENDING BANK</span><strong class="mono">${Number.isFinite(recap.cashEnd)?fmtMoney(recap.cashEnd):'Not tracked'}</strong></div>
    </div>
    <div class="muted" style="font-size:.7rem;margin-bottom:12px;">Tracked income and bank change differ when money is spent or moved outside the listed income sources.</div>
    <div class="grid-4" style="gap:8px; margin-bottom:16px;">
      <div class="list-row" style="flex-direction:column; align-items:flex-start; padding:10px;"><span class="muted" style="font-size:0.68rem;">STREAMING</span><strong class="mono">${fmtMoney(recap.streamRev)}</strong></div>
      <div class="list-row" style="flex-direction:column; align-items:flex-start; padding:10px;"><span class="muted" style="font-size:0.68rem;">SALES / MERCH</span><strong class="mono">${fmtMoney(recap.salesRev)}</strong></div>
      <div class="list-row" style="flex-direction:column; align-items:flex-start; padding:10px;"><span class="muted" style="font-size:0.68rem;">TOURING NET</span><strong class="mono">${fmtMoney(recap.tourRev - (recap.tourOverhead || 0))}</strong></div>
      <div class="list-row" style="flex-direction:column; align-items:flex-start; padding:10px;"><span class="muted" style="font-size:0.68rem;">LABEL / BRANDS</span><strong class="mono">${fmtMoney(recap.labelNet + (recap.ownBrandRev || 0) + (recap.brandRev || 0))}</strong></div>
    </div>

    <div style="margin-bottom:16px;">
      <label>Income by source</label>
      <div class="list-stack">
        ${incomeRowsForRecap(recap).map(([label, amount]) => `<div class="list-row" style="padding:8px 12px;"><span>${label}</span><strong class="mono">${fmtMoney(amount)}</strong></div>`).join('')}
        ${incomeExpenseRowsForRecap(recap).map(([label, amount]) => `<div class="list-row" style="padding:8px 12px;"><span>${label}</span><strong class="mono" style="color:var(--red);">−${fmtMoney(amount)}</strong></div>`).join('')}
      </div>
      <div class="muted" style="font-size:.7rem;margin-top:6px;">Amounts are simulated career earnings and tracked costs.</div>
    </div>

    <div class="grid-3" style="gap:8px; margin-bottom:16px;">
      <div class="list-row" style="padding:10px;"><span>Total Streams</span><strong class="mono">${fmtCompact(recap.totalStreams)}</strong></div>
      <div class="list-row" style="padding:10px;"><span>Fans Gained</span><strong class="mono" style="color:var(--green);">+${fmtCompact(recap.fansGained)}</strong></div>
      <div class="list-row" style="padding:10px;"><span>Listeners</span><strong class="mono">${recap.listenersDelta >= 0 ? '+' : ''}${fmtCompact(recap.listenersDelta)}</strong></div>
    </div>

    <div style="margin-bottom:14px;">
      <label>Highest Streamed Songs This ${recap.periodWord || 'Week'}</label>
      <div class="list-stack">
        ${recap.topSongs.length === 0 ? `<div class="muted" style="font-size:0.82rem;">No tracks streaming yet. Record & release music in Studio!</div>` : recap.topSongs.map((s, i) => `
          <div class="list-row" style="padding:9px 12px;">
            <div><strong class="mono" style="margin-right:8px;">#${i + 1}</strong> <strong>${esc(s.title)}</strong> ${s.pos ? `<span class="badge">Hot 100 #${s.pos}</span>` : ''}</div>
            <div class="mono" style="font-size:0.82rem;"><strong>+${fmtCompact(s.weekStreams)}</strong> <span class="muted">(${fmtCompact(s.totalStreams)} total)</span></div>
          </div>
        `).join('')}
      </div>
    </div>

    <div style="margin-bottom:18px;">
      <label>Billboard Chart Movements</label>
      <div class="list-stack">
        ${recap.movements.length === 0 ? `<div class="muted" style="font-size:0.82rem;">No Billboard entries this ${pLower}.</div>` : recap.movements.map(m => `
          <div class="list-row" style="padding:9px 12px;">
            <div><span class="badge">${m.board}</span> <strong style="margin-left:6px;">#${m.pos} ${esc(m.title)}</strong> <span class="muted" style="font-size:0.75rem;">(PK #${m.peak})</span></div>
            <div class="mono">${moveHtml(m)}</div>
          </div>
        `).join('')}
      </div>
    </div>

    <button class="btn" style="width:100%;" onclick="closeModal()">Continue Career →</button>
  `);
}

// ============================================================
// STUDIO, FEATURES, RELEASES, DELUXE & EDITORIAL PITCHES
// ============================================================
function trainSkill(sk) {
  if (state.artist.cash < 1200) return showToast('Need $1,200 to train.');
  if (state.meta.difficulty !== 'Sandbox' && state.artist.energy < 15) return showToast('Need 15% energy.');
  if (state.artist.skills[sk] >= 100) return showToast('Already 100/100!');
  state.artist.cash -= 1200;
  if (state.meta.difficulty !== 'Sandbox') state.artist.energy -= 15;
  state.artist.skills[sk] = clamp(state.artist.skills[sk] + (state.artist.skills[sk] >= 80 ? 2 : 4), 0, 100);
  saveCurrentSlot(); renderAll();
  showToast(`${sk.toUpperCase()} trained to ${state.artist.skills[sk]}/100!`);
}

function restArtist() {
  if (state.industry.lastRestWeek === state.meta.week) return showToast('Already rested this week!');
  state.industry.lastRestWeek = state.meta.week;
  state.artist.energy = clamp(state.artist.energy + 35, -100, 100);
  saveCurrentSlot(); renderAll();
  showToast('Rested! Energy +35%.');
}

function calcLiveQualityRange() {
  const prod = PROD_TIERS.find(p => p.id === studioState.prodId);
  const sup = SUPER_PRODUCERS.find(s => s.id === studioState.superProdId);
  const wr = SONGWRITERS.find(w => w.id === studioState.writerId);
  const feat = FEATURE_ARTISTS.find(f => f.id === studioState.featureId) || FEATURE_ARTISTS[0];
  const base = state.artist.skills.songwriting * 0.45 + state.artist.skills.vocals * 0.35 + prod.bonus + sup.bonus + wr.bonus + feat.bonus;
  const minQ = Math.max(sup.floor, clamp(Math.round(base - 5), 22, 100));
  const maxQ = clamp(Math.round(base + 7), minQ, 100);
  const batchCount = studioState.mode === 'batch'
    ? Math.max(1, Math.min(20, (studioState.batchText || '').split(/\r?\n/).map(x => x.trim()).filter(Boolean).length))
    : 1;
  return { minQ, maxQ, cost: prod.cost * batchCount + sup.fee + wr.fee + (studioState.mode === 'single' ? feat.fee : 0), energy: prod.energy, batchCount };
}

function recordStudio() {
  const prod = PROD_TIERS.find(p => p.id === studioState.prodId);
  const sup = SUPER_PRODUCERS.find(s => s.id === studioState.superProdId);
  const wr = SONGWRITERS.find(w => w.id === studioState.writerId);
  const feat = studioState.mode === 'single' ? (FEATURE_ARTISTS.find(f => f.id === studioState.featureId) || FEATURE_ARTISTS[0]) : FEATURE_ARTISTS[0];
  const calc = calcLiveQualityRange();

  let titles = [];
  if (studioState.mode === 'single') {
    const t = (document.getElementById('trkTitleInput')?.value ?? studioState.title).trim();
    if (!t) return showToast('Enter a track title!');
    const safeMins = clamp(Number(studioState.mins) || 3, 1, 9);
    const safeSecs = clamp(Number(studioState.secs) || 0, 0, 59);
    titles = [{ title: t, secs: safeMins * 60 + safeSecs }];
  } else {
    const rawBatch = document.getElementById('batchInput')?.value ?? studioState.batchText;
    const lines = rawBatch.split(/\r?\n/).map(x => x.trim()).filter(Boolean);
    if (!lines.length) return showToast('Enter at least 1 track line.');
    titles = lines.slice(0, 20).map(l => {
      const m = l.match(/^(.+?)\s*[-–]\s*(\d+):(\d{2})$/);
      return m ? { title: m[1].trim(), secs: parseInt(m[2],10)*60 + parseInt(m[3],10) } : { title: l, secs: 195 };
    });
  }

  const totalCost = prod.cost * titles.length + sup.fee + wr.fee + feat.fee;
  const totalEnergy = Math.round(prod.energy * (titles.length === 1 ? 1 : titles.length * 0.65));
  if (state.artist.cash < totalCost) return showToast(`Need ${fmtMoney(totalCost)}.`);
  if (state.meta.difficulty !== 'Sandbox' && state.artist.energy - totalEnergy < -100) return showToast('Too exhausted (-100% limit). Rest or advance week!');

  state.artist.cash -= totalCost;
  if (state.meta.difficulty !== 'Sandbox') state.artist.energy = clamp(state.artist.energy - totalEnergy, -100, 100);

  const recorded = titles.map(item => {
    const q = clamp(Math.round(rand(calc.minQ, calc.maxQ + 1)), sup.floor, 100);
    return {
      id: uid('u_'), title: item.title, genre: studioState.genre, theme: studioState.theme, duration: item.secs,
      quality: q, producer: sup.name, prodTier: prod.name,
      featuredArtist: feat.id !== 'none' ? feat.name : null,
      featureSplit: feat.split, featureBoost: feat.boost, featureRegion: feat.region,
      coverUrl: studioState.mode === 'single' ? (studioState.pendingCoverUrl || '') : '',
      coverColor: COVER_COLORS[Math.floor(Math.random() * COVER_COLORS.length)]
    };
  });
  state.catalog.unreleased.unshift(...recorded);
  studioState.pendingCoverUrl = '';
  if (studioState.mode === 'single') { studioState.title = ''; studioState.featureId = 'none'; }
  else studioState.batchText = '';

  saveCurrentSlot(); renderAll();
  showToast(`Recorded ${titles.length} track(s)! Added to Vault.`);
}

function getSaturationMultiplier() {
  if (state.meta.difficulty === 'Easy' || state.meta.difficulty === 'Sandbox') return { mult: 1, pct: 0 };
  const recent = state.catalog.tracks.filter(t => t.type === 'Single' && (state.meta.week - t.releaseWeek) <= 2).length;
  if (recent >= 2) return { mult: 0.3, pct: 70 };
  if (recent === 1) return { mult: 0.6, pct: 40 };
  return { mult: 1, pct: 0 };
}

function openReleaseModal(preSelectedId) {
  if (state.catalog.unreleased.length === 0) return showToast('Record at least 1 track first!');
  const sat = getSaturationMultiplier();
  const c = state.industry.labelContract;
  const o = state.industry.ownedLabel;
  const gameDate = new Date(state.meta.date);
  const minReleaseDate = new Date(gameDate);
  minReleaseDate.setDate(minReleaseDate.getDate() + 1);
  const suggestedReleaseDate = new Date(gameDate);
  suggestedReleaseDate.setDate(suggestedReleaseDate.getDate() + 7);
  const dateInputValue = date => `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;

  let imprintOpts = '';
  if (o) imprintOpts += `<option value="own:${esc(o.name)}">👑 ${esc(o.name)} (Own Label · 100% Masters +${OWN_LABEL_STREAM_BONUS}% Boost)</option>`;
  if (c) imprintOpts += `<option value="contract:${esc(c.name)}">🏛️ ${esc(c.name)} (Label Owns Masters · +${c.streamBonus}% Boost)</option>`;
  if (!c) imprintOpts += `<option value="indie">🎵 Independent (Own 100% Masters)</option>`;

  openModal(`
    <h2 style="margin-bottom:6px;">Launch Project / Release</h2>
    <p class="muted" style="font-size:0.84rem; margin-bottom:14px;">Drop immediately or schedule a Pre-Save campaign.</p>
    ${sat.pct > 0 ? `<div class="warn-banner" style="margin-bottom:12px;">⚠️ Single Saturation: Dropping another standalone single now gives a <strong>-${sat.pct}% debut stream penalty</strong>.</div>` : ''}
    <div style="margin-bottom:12px;"><label>Release Under (Label / Imprint)</label><select id="relImprint">${imprintOpts}</select></div>
    <div class="grid-2" style="gap:10px; margin-bottom:12px;">
      <div><label>Format</label><select id="relFormat"><option value="Single">Single (1 Track)</option><option value="Album">EP / Album (3+ Tracks)</option></select></div>
      <div><label>Era Name</label><input id="relEra" value="${esc(state.meta.eraName)}" /></div>
    </div>
    <div class="grid-2" style="gap:10px; margin-bottom:12px;">
      <div><label>Album Title (for Album)</label><input id="relAlbTitle" placeholder="Album Title" /></div>
      <div><label>Release Mode</label><select id="relMode" onchange="toggleReleaseDatePicker()"><option value="now">Drop Immediately</option><option value="presave">Schedule Pre-Save</option></select></div>
    </div>
    <div id="relDatePicker" style="display:none; margin-bottom:12px;">
      <label for="relDate">Scheduled Release Date</label>
      <input id="relDate" type="date" min="${dateInputValue(minReleaseDate)}" value="${dateInputValue(suggestedReleaseDate)}" />
    </div>
    <div style="margin-bottom:12px;">
      <label>Import Cover / Title From Spotify Link (Optional)</label>
      <div style="display:flex; gap:8px;">
        <input id="spReleaseLink" placeholder="https://open.spotify.com/album/... or /track/..." />
        <button type="button" class="btn btn-ghost btn-sm" onclick="importSpotifyToRelease()">Import</button>
      </div>
    </div>
    <div style="margin-bottom:12px;"><label>Cover Art Image URL (Optional)</label><input id="relCoverUrl" placeholder="https://..." /></div>
    <label>Select Tracks from Vault (First checked = Focus Single)</label>
    <div class="list-stack" style="max-height:200px; overflow-y:auto; margin-bottom:16px;">
      ${state.catalog.unreleased.map(u => `
        <label class="list-row" style="text-transform:none; letter-spacing:0; cursor:pointer; margin:0;">
          <div style="display:flex; align-items:center; gap:10px;">
            <input type="checkbox" class="rel-trk-cb" value="${u.id}" ${preSelectedId === u.id ? 'checked' : ''} style="width:auto;" />
            <div><strong>${esc(u.title)}</strong>${u.featuredArtist ? ` <span class="badge badge-blue">feat. ${esc(u.featuredArtist)}</span>` : ''} <span class="muted">(${esc(u.genre)} · ${esc(u.producer)})</span></div>
          </div>
          <span class="badge badge-green">Q: ${u.quality}</span>
        </label>
      `).join('')}
    </div>
    <div style="display:flex; gap:10px; justify-content:flex-end;">
      <button class="btn btn-ghost" onclick="closeModal()">Cancel</button>
      <button class="btn" onclick="executeRelease()">Confirm Release →</button>
    </div>
  `);
}

function toggleReleaseDatePicker() {
  const picker = document.getElementById('relDatePicker');
  if (picker) picker.style.display = document.getElementById('relMode').value === 'presave' ? 'block' : 'none';
}

function executeRelease() {
  const format = document.getElementById('relFormat').value;
  const eraName = document.getElementById('relEra').value.trim() || state.meta.eraName;
  const albTitle = document.getElementById('relAlbTitle').value.trim();
  const mode = document.getElementById('relMode').value;
  const coverUrl = document.getElementById('relCoverUrl').value.trim();
  const imprintRaw = document.getElementById('relImprint').value;
  const ids = [...document.querySelectorAll('.rel-trk-cb:checked')].map(c => c.value);

  if (format === 'Single' && ids.length !== 1) return showToast('Select exactly 1 track for a Single.');
  if (format === 'Album' && (ids.length < 3 || !albTitle)) return showToast('Select 3+ tracks and enter an Album Title.');

  let scheduledReleaseDate = null;
  if (mode === 'presave') {
    const releaseDate = document.getElementById('relDate').value;
    const minReleaseDate = new Date(state.meta.date);
    minReleaseDate.setDate(minReleaseDate.getDate() + 1);
    const minDateValue = `${minReleaseDate.getFullYear()}-${String(minReleaseDate.getMonth() + 1).padStart(2, '0')}-${String(minReleaseDate.getDate()).padStart(2, '0')}`;
    if (!releaseDate || releaseDate < minDateValue) return showToast('Choose a future release date.');
    scheduledReleaseDate = new Date(`${releaseDate}T12:00:00`);
  }

  const ownsMasters = !imprintRaw.startsWith('contract:');
  const releasedUnder = imprintRaw === 'indie' ? 'Independent' : imprintRaw.split(':').slice(1).join(':');
  const picked = state.catalog.unreleased.filter(u => ids.includes(u.id));

  if (!ownsMasters && state.industry.labelContract && state.industry.labelContract.tier.includes('Big 3')) {
    const topQ = Math.max(...picked.map(t => t.quality));
    if (topQ < 55) return showToast(`🏛️ ${releasedUnder} shelved this drop: lead track needs at least 55 Quality!`);
  }

  state.catalog.unreleased = state.catalog.unreleased.filter(u => !ids.includes(u.id));
  state.meta.eraName = eraName;
  const finalCover = coverUrl || (picked[0] && picked[0].coverUrl) || '';

  if (mode === 'presave') {
    state.catalog.preSaves.push({
      id: uid('ps_'), format, title: format === 'Single' ? picked[0].title : albTitle,
      eraName, coverUrl: finalCover, tracks: picked, ownsMasters, releasedUnder,
      releaseDate: scheduledReleaseDate.toISOString(), count: Math.round(state.artist.fans * 0.08 + 500),
      launchBoost: 0, promos: {}, editorialPitched: false
    });
    closeModal(); saveCurrentSlot(); renderAll();
    return showToast(`Pre-Save scheduled for ${fmtDateStr(scheduledReleaseDate.toISOString())}! Pitch it in Spotify for Artists!`);
  }

  publishProject({ format, title: format === 'Single' ? picked[0].title : albTitle, eraName, coverUrl: finalCover, tracks: picked, ownsMasters, releasedUnder });
  closeModal(); saveCurrentSlot(); renderAll();
}

function finalizeReleaseFromPreSave(ps) {
  publishProject({
    ...ps,
    preSaveBonus: Math.min(80, Math.round(ps.count / 5000)) + (ps.editorialPitched ? 28 : 0),
    preSaveLaunchBoost: getPreSaveLaunchBoost(ps) + (ps.editorialPitched ? 0.25 : 0)
  });
  const merchResult = ps.autoMerchSingle && ps.format === 'Single' && typeof autoListReleasedSingleMerch === 'function'
    ? autoListReleasedSingleMerch(state.catalog.tracks.find(t => t.id === ps.tracks?.[0]?.id)) : 'off';
  showToast(merchResult === 'added' ? `📅 "${ps.title}" released and auto-listed in Merch Store!`
    : merchResult === 'no-funds' ? `📅 "${ps.title}" released; auto-listing needs $1,500.`
    : `📅 Pre-Save Released: "${ps.title}" is now out!`);
}

function publishProject({ format, title, eraName, coverUrl, tracks, ownsMasters = true, releasedUnder = 'Independent', preSaveBonus = 0, preSaveLaunchBoost = 0 }) {
  const sat = format === 'Single' ? getSaturationMultiplier().mult : 0.78;
  const hiatusMult = state.meta.hiatusMultiplier || 1;
  const contractSplit = ownsMasters ? 100 : (state.industry.labelContract ? state.industry.labelContract.split : 65);
  state.meta.hiatusMultiplier = 1;

  let albumId = null;
  if (format === 'Album') {
    albumId = uid('alb_');
    const avgQ = Math.round(tracks.reduce((s, t) => s + t.quality, 0) / tracks.length);
    const uniqueGenres = new Set(tracks.map(t => t.genre)).size;
    const uniqueThemes = new Set(tracks.map(t => t.theme)).size;
    const cohesion = clamp(100 - (uniqueGenres - 1) * 14 - (uniqueThemes - 1) * 6, 45, 100);
    const genreMatchBonus = tracks[0].genre === state.artist.genre ? 3 : -4;
    state.catalog.albums.unshift({
      id: albumId, title, eraName, coverUrl, coverColor: tracks[0].coverColor,
      releaseDate: state.meta.date, releaseWeek: state.meta.week,
      quality: avgQ, trackCount: tracks.length, ownsMasters, releasedUnder, contractSplit, mastersSold: false,
      weekStreams: 0, totalStreams: 0, weekUnits: 0, totalUnits: 0, totalRev: 0,
      weekPhysicalSales: 0, totalPhysicalSales: 0, deluxeAdded: false, cohesionScore: cohesion,
      peakBB200: null, lastWeekBB200: null, prevWeekBB200: null, woc: 0
    });
    const score = clamp(Math.round(avgQ * 0.72 + cohesion * 0.14 + genreMatchBonus + rand(4, 15)), 32, 99);
    state.industry.reviews.unshift({
      title, score, outlet: 'Pitchfork / Metacritic',
      verdict: score >= 85 ? `Universal Acclaim (Cohesion ${cohesion}%)` : score >= 70 ? `Generally Favorable (Cohesion ${cohesion}%)` : 'Mixed Reviews',
      date: state.meta.date
    });
    if (state.industry.labelContract && releasedUnder === state.industry.labelContract.name) state.industry.labelContract.albumsDone += 1;
  } else if (state.industry.labelContract && releasedUnder === state.industry.labelContract.name) {
    state.industry.labelContract.singlesDone += 1;
  }

  const newTracks = tracks.map((t, idx) => {
    if (t.featureRegion) {
      state.artist.regions[t.featureRegion] = clamp((state.artist.regions[t.featureRegion] || 10) + 5, 1, 100);
    }
    return {
      id: t.id, title: t.title, type: format === 'Single' ? 'Single' : 'Album Track',
      albumId, albumTitle: format === 'Album' ? title : null,
      eraName, coverUrl: coverUrl || t.coverUrl || '', coverColor: t.coverColor, quality: t.quality, genre: t.genre || state.artist.genre, duration: t.duration || 195,
      releaseDate: state.meta.date, releaseWeek: state.meta.week,
      ownsMasters, releasedUnder, contractSplit, mastersSold: false,
      featuredArtist: t.featuredArtist || null, featureSplit: t.featureSplit || 0,
      isFocusSingle: format === 'Single' || idx === 0,
      calloutScore: clamp(Math.round(t.quality * 0.85 + rand(4, 16)), 25, 98),
      radioBurnout: 0, saves: 0, shazams: 0, playlistReach: Math.round(preSaveBonus * 35000),
      todayStreams: 0, weekStreams: 0, lastClosedWeekStreams: 0, totalStreams: 0, ytdStreams: 0, debutStreams: 0,
      weekSales: 0, totalSales: 0, totalRev: 0, certs: [],
      platforms: { spotify: 0, youtube: 0, apple: 0, asia: 0, tidal: 0, deezer: 0, soundcloud: 0 },
      distributionWeeks: 0,
      woc: 0, peakHot100: null, lastWeekHot100: null, prevWeekHot100: null,
      peakG200: null, lastWeekG200: null, recurrent: false, currentHot100: null,
      visBoost: Math.round((idx === 0 ? 22 : 8) * hiatusMult + preSaveBonus + (t.featureBoost || 0)),
      firstWeekStreamBoost: preSaveLaunchBoost,
      firstWeekSalesBoost: Math.min(0.4, preSaveLaunchBoost * 0.6),
      mvBoost: 0, hasMV: false, liked: false, satMult: sat * hiatusMult
    };
  });
  state.catalog.tracks.unshift(...newTracks);

  addCareerLog(`Released ${format}: ${title}`, `Via ${releasedUnder} (${ownsMasters ? 'Masters Owned' : 'Label-Owned Masters'}).`);
  pushFeed('@PopBase', 'Pop Base', `🚨 OUT NOW: ${state.artist.name} released "${title}" via ${releasedUnder}!`, Math.round(state.artist.fans * 0.14) + 180);
  showToast(`Released "${title}" under ${releasedUnder}!`);
}

function openDeluxeModal(albumId) {
  const alb = state.catalog.albums.find(a => a.id === albumId);
  if (!alb || alb.deluxeAdded) return showToast('This album already has a Deluxe Edition!');
  if (state.catalog.unreleased.length < 2) return showToast('Record at least 2 unreleased tracks in Studio for a Deluxe Edition!');
  openModal(`
    <h2 style="margin-bottom:6px;">Launch Deluxe Edition · ${esc(alb.title)}</h2>
    <p class="muted" style="font-size:0.84rem; margin-bottom:14px;">Select 2–5 vault tracks to append to "${esc(alb.title)}" for a Week-1 Billboard 200 surge!</p>
    <div class="list-stack" style="max-height:220px; overflow-y:auto; margin-bottom:16px;">
      ${state.catalog.unreleased.map(u => `
        <label class="list-row" style="text-transform:none; letter-spacing:0; cursor:pointer; margin:0;">
          <div style="display:flex; align-items:center; gap:10px;"><input type="checkbox" class="dlx-cb" value="${u.id}" style="width:auto;" /><strong>${esc(u.title)}</strong></div>
          <span class="badge badge-green">Q: ${u.quality}</span>
        </label>
      `).join('')}
    </div>
    <div style="display:flex; gap:10px; justify-content:flex-end;">
      <button class="btn btn-ghost" onclick="closeModal()">Cancel</button>
      <button class="btn" onclick="executeDeluxe('${alb.id}')">Drop Deluxe Edition →</button>
    </div>
  `);
}

function executeDeluxe(albumId) {
  const alb = state.catalog.albums.find(a => a.id === albumId);
  const ids = [...document.querySelectorAll('.dlx-cb:checked')].map(c => c.value);
  if (!alb || ids.length < 2 || ids.length > 5) return showToast('Pick 2 to 5 vault tracks.');
  const picked = state.catalog.unreleased.filter(u => ids.includes(u.id));
  state.catalog.unreleased = state.catalog.unreleased.filter(u => !ids.includes(u.id));

  alb.deluxeAdded = true;
  alb.title = `${alb.title} (Deluxe)`;
  alb.trackCount += picked.length;
  const newTracks = picked.map((t, idx) => ({
    id: t.id, title: t.title, type: 'Album Track', albumId: alb.id, albumTitle: alb.title,
    eraName: alb.eraName, coverUrl: alb.coverUrl, coverColor: alb.coverColor,
    quality: t.quality, genre: t.genre, duration: t.duration || 195,
    releaseDate: state.meta.date, releaseWeek: state.meta.week,
    ownsMasters: alb.ownsMasters, releasedUnder: alb.releasedUnder, contractSplit: alb.contractSplit, mastersSold: alb.mastersSold,
    featuredArtist: t.featuredArtist || null, featureSplit: t.featureSplit || 0,
    isFocusSingle: idx === 0, calloutScore: clamp(Math.round(t.quality * 0.85 + 8), 25, 98),
    radioBurnout: 0, saves: 0, shazams: 0, playlistReach: 0,
    todayStreams: 0, weekStreams: 0, lastClosedWeekStreams: 0, totalStreams: 0, ytdStreams: 0, debutStreams: 0,
    weekSales: 0, totalSales: 0, totalRev: 0, certs: [],
    platforms: { spotify: 0, youtube: 0, apple: 0, asia: 0, tidal: 0, deezer: 0, soundcloud: 0 },
    distributionWeeks: 0, woc: 0, peakHot100: null, lastWeekHot100: null, prevWeekHot100: null,
    peakG200: null, lastWeekG200: null, recurrent: false, currentHot100: null,
    visBoost: idx === 0 ? 32 : 14, firstWeekStreamBoost: 0.25, firstWeekSalesBoost: 0.2,
    mvBoost: 0, hasMV: false, liked: false, satMult: 0.9
  }));
  state.catalog.tracks.unshift(...newTracks);
  addCareerLog(`Deluxe Edition: ${alb.title}`, `Added ${picked.length} bonus tracks!`);
  pushFeed('@PopBase', 'Pop Base', `💿 DELUXE OUT NOW: ${state.artist.name} dropped "${alb.title}" with ${picked.length} new songs!`, Math.round(state.artist.fans * 0.12) + 250);
  closeModal(); saveCurrentSlot(); renderAll();
  showToast(`Dropped ${alb.title}!`);
}

function pitchSpotifyEditorial(preSaveId) {
  const ps = state.catalog.preSaves.find(p => p.id === preSaveId);
  if (!ps) return;
  if (ps.editorialPitched) return showToast('Already pitched to Spotify Editors!');
  ps.editorialPitched = true;
  ps.count += Math.round(state.artist.fans * 0.12 + 1200);
  state.industry.spotifyEditorialPitches.push(ps.id);
  addCareerLog(`Spotify Editorial Pitch: ${ps.title}`, 'Submitted for Today’s Top Hits & New Music Friday consideration.');
  saveCurrentSlot(); renderAll();
  showToast(`📈 Pitched "${ps.title}" to Spotify Editorial Playlists!`);
}

function getMasterValuation(item) {
  const base = Math.max(25000, Math.round((item.totalStreams || 50000) * 0.012 + (item.quality || 50) * 1200));
  return item.trackCount ? Math.round(base * 1.35) : base;
}

function buyBackMaster(kind, id) {
  const list = kind === 'album' ? state.catalog.albums : state.catalog.tracks;
  const item = list.find(x => x.id === id);
  if (!item || item.ownsMasters) return;
  const cost = Math.round(getMasterValuation(item) * 1.25);
  if (state.artist.cash < cost) return showToast(`Need ${fmtMoney(cost)} to buy back masters.`);
  state.artist.cash -= cost;
  item.ownsMasters = true; item.mastersSold = false; item.contractSplit = 100;
  if (kind === 'album') {
    state.catalog.tracks.filter(t => t.albumId === item.id).forEach(t => { t.ownsMasters = true; t.mastersSold = false; t.contractSplit = 100; });
  }
  state.artist.prestige = clamp(state.artist.prestige + 4, 0, 100);
  addCareerLog(`Bought Back Masters: ${item.title}`, `Paid ${fmtMoney(cost)} to reclaim 100% ownership!`);
  saveCurrentSlot(); renderAll();
  showToast(`👑 Reclaimed 100% masters for "${item.title}"!`);
}

function sellMaster(kind, id) {
  const list = kind === 'album' ? state.catalog.albums : state.catalog.tracks;
  const item = list.find(x => x.id === id);
  if (!item || item.mastersSold || !item.ownsMasters) return;
  const payout = getMasterValuation(item);
  state.artist.cash += payout;
  item.ownsMasters = false; item.mastersSold = true; item.releasedUnder = 'Shamrock / Private Equity';
  if (kind === 'album') {
    state.catalog.tracks.filter(t => t.albumId === item.id).forEach(t => { t.ownsMasters = false; t.mastersSold = true; t.releasedUnder = 'Shamrock / Private Equity'; });
  }
  addCareerLog(`Sold Masters: ${item.title}`, `Sold master rights for ${fmtMoney(payout)} (retains 15% residuals).`);
  saveCurrentSlot(); renderAll();
  showToast(`💼 Sold masters for ${fmtMoney(payout)}!`);
}

// ============================================================
// TOURING (NET PROFIT, REGIONS, FESTIVALS & OPENERS)
// ============================================================
function startTourPresale(tierId) {
  if (state.industry.activeTour) return showToast('You already have an active tour or pre-sale running!');
  const tier = TOUR_TIERS.find(t => t.id === tierId);
  if (!tier) return;
  if (state.artist.popularity < tier.minPop) return showToast(`Requires Popularity ${tier.minPop}/100.`);
  if (state.artist.cash < tier.cost) return showToast(`Need ${fmtMoney(tier.cost)} production setup fee.`);

  const tourName = (document.getElementById('tourNameInput')?.value || '').trim() || `${state.meta.eraName} Tour`;
  const rawShows = parseInt(document.getElementById('tourShowsInput')?.value, 10) || tier.showsMin;
  const shows = clamp(rawShows, tier.showsMin, tier.showsMax);
  const region = document.getElementById('tourRegionSelect')?.value || 'World';

  state.artist.cash -= tier.cost;
  state.industry.activeTour = {
    id: uid('tour_'), name: tourName, tierId: tier.id, tierName: tier.name,
    tourType: 'headline', region, stage: 'presale', presaleDaysLeft: 7,
    totalShows: shows, showsCompleted: 0,
    ticketPrice: tier.price, capacityPerShow: tier.cap, merchPerTicket: tier.merchPerTicket,
    weeklyOverhead: tier.weeklyOverhead, venueCut: tier.venueCut,
    ticketsSoldPresale: 0, totalTicketsSold: 0,
    ticketRev: 0, merchRev: 0, grossRevenue: 0, netRevenue: -tier.cost,
    socialBoost: 15, lastShowGross: 0, canceled: false
  };
  state.artist.hype = clamp(state.artist.hype + 14, 0, 100);
  addCareerLog(`Pre-Sale Started: ${tourName}`, `${shows}-date ${tier.name} (${region}) opened for Ticketmaster Pre-Sale!`);
  pushFeed('@Ticketmaster', 'Ticketmaster', `🎟️ PRESALE LIVE: Register now for ${state.artist.name}'s "${tourName}" (${region}, ${shows} dates)!`, Math.round(state.artist.fans * 0.18) + 300);
  saveCurrentSlot(); renderAll();
  showToast(`🎟️ "${tourName}" Pre-Sale is LIVE!`);
}

function bookFestival(festId) {
  if (state.industry.activeTour) return showToast('Finish or cancel your active tour first.');
  const f = FESTIVALS.find(x => x.id === festId);
  if (!f) return;
  if (state.artist.popularity < f.minPop) return showToast(`Requires Popularity ${f.minPop}/100.`);
  if (state.meta.difficulty !== 'Sandbox' && state.artist.energy < 20) return showToast('Need 20% energy.');

  if (state.meta.difficulty !== 'Sandbox') state.artist.energy -= 20;
  state.artist.cash += f.fee;
  state.artist.fans += f.fanGain;
  state.artist.hype = clamp(state.artist.hype + f.hype, 0, 100);
  state.artist.regions[f.region] = clamp((state.artist.regions[f.region] || 10) + 4, 1, 100);
  if (weekAcc) weekAcc.tourRev += f.fee;
  addCareerLog(`Festival Set: ${f.name}`, `Played to ${fmtCompact(f.crowd)} fans! Earned ${fmtMoney(f.fee)} & +${fmtCompact(f.fanGain)} fans.`);
  pushFeed('@TouringData', 'Touring Data', `🎪 FESTIVAL SET: ${state.artist.name} drew a massive ${fmtCompact(f.crowd)} crowd at ${f.name}!`, Math.round(f.crowd * 0.15));
  saveCurrentSlot(); renderAll();
  showToast(`🎪 Slayed ${f.name}! +${fmtMoney(f.fee)} & +${fmtCompact(f.fanGain)} fans!`);
}

function bookOpeningSlot(slotId) {
  if (state.industry.activeTour) return showToast('Already on a tour!');
  const s = OPENING_ACT_SLOTS.find(x => x.id === slotId);
  if (!s) return;
  if (state.artist.popularity < s.minPop) return showToast(`Need Popularity ${s.minPop}/100.`);
  if (state.artist.popularity > s.maxPop) return showToast(`Too big to open (${s.maxPop}+ Pop) — headline your own tour!`);

  state.industry.activeTour = {
    id: uid('open_'), name: s.name, tierId: s.id, tierName: 'Support / Opener',
    tourType: 'opener', region: s.region, stage: 'active', presaleDaysLeft: 0,
    totalShows: s.shows, showsCompleted: 0,
    ticketPrice: 0, capacityPerShow: s.cap, merchPerTicket: 7,
    weeklyOverhead: 1500, venueCut: 0,
    fixedFeePerShow: s.payoutPerShow, fanStealPerShow: s.fanSteal,
    ticketsSoldPresale: s.shows * s.cap, totalTicketsSold: 0,
    ticketRev: 0, merchRev: 0, grossRevenue: 0, netRevenue: 0,
    socialBoost: 10, lastShowGross: 0, canceled: false
  };
  addCareerLog(`Joined Tour: ${s.name}`, `Opening ${s.shows} dates for ${fmtMoney(s.payoutPerShow)}/show + merch.`);
  saveCurrentSlot(); renderAll();
  showToast(`🎤 Joined ${s.name}!`);
}

function kickoffTourNow() {
  const t = state.industry.activeTour;
  if (!t || t.stage !== 'presale') return;
  t.stage = 'active'; t.presaleDaysLeft = 0;
  addCareerLog(`Tour Kickoff: ${t.name}`, `Opened General Sale with ${fmtInt(t.ticketsSoldPresale)} pre-sale tickets sold!`);
  saveCurrentSlot(); renderAll();
  showToast(`🎤 ${t.name} General Sale is LIVE!`);
}

function cancelTour() {
  const t = state.industry.activeTour;
  if (!t) return;
  if (!confirm(`Cancel "${t.name}"?`)) return;
  state.industry.pastTours.unshift({ ...t, canceled: true, finishedDate: state.meta.date });
  state.industry.activeTour = null;
  state.industry.lastTourFinishedWeek = state.meta.week;
  addCareerLog(`Tour Canceled: ${t.name}`, `Canceled after ${t.showsCompleted}/${t.totalShows} shows.`);
  saveCurrentSlot(); renderAll();
  showToast(`Canceled "${t.name}".`);
}

function runTourPresaleDay(tour) {
  const totalCap = tour.totalShows * tour.capacityPerShow;
  const remaining = Math.max(0, totalCap - tour.ticketsSoldPresale);
  const regPop = tour.region === 'World'
    ? Object.values(state.artist.regions).reduce((s, v) => s + v, 0) / 5
    : (state.artist.regions[tour.region] || state.artist.popularity);
  const demandBoost = (1 + (tour.socialBoost || 0) / 50 + state.artist.hype / 100) * (0.65 + regPop / 110);
  const dailyTix = Math.min(remaining, Math.round((state.artist.fans * 0.06 + state.artist.popularity * 120) * demandBoost * rand(0.7, 1.3)));
  let netPresale = 0;
  if (dailyTix > 0) {
    const gross = Math.round(dailyTix * tour.ticketPrice);
    netPresale = Math.round(gross * (1 - (tour.venueCut || 0.18)));
    tour.ticketsSoldPresale += dailyTix;
    tour.totalTicketsSold += dailyTix;
    tour.ticketRev = (tour.ticketRev || 0) + gross;
    tour.grossRevenue += gross;
    tour.netRevenue = (tour.netRevenue || 0) + netPresale;
    weekAcc.ticketsSold += dailyTix;
    weekAcc.tourRev += netPresale;
  }
  tour.socialBoost = Math.max(0, (tour.socialBoost || 0) * 0.85);
  tour.presaleDaysLeft -= 1;

  if (tour.ticketsSoldPresale >= totalCap || tour.presaleDaysLeft <= 0) {
    tour.stage = 'active';
    tour.presaleDaysLeft = 0;
    const pct = Math.round((tour.ticketsSoldPresale / Math.max(1, totalCap)) * 100);
    addCareerLog(`Tour Kickoff: ${tour.name}`, `Pre-sale closed at ${pct}% capacity (${fmtInt(tour.ticketsSoldPresale)} tickets)!`);
  }
  return netPresale;
}

function runTourShowWeek(tour, d) {
  const showsThisWeek = Math.min(2, tour.totalShows - tour.showsCompleted);
  if (showsThisWeek <= 0) return;

  if (tour.tourType === 'opener') {
    const merchPerShow = Math.round(tour.capacityPerShow * 0.12 * (tour.merchPerTicket + getTourMerchPerTicketBonus()));
    const wGross = (tour.fixedFeePerShow + merchPerShow) * showsThisWeek;
    const net = wGross - (tour.weeklyOverhead || 1500);
    tour.showsCompleted += showsThisWeek;
    tour.totalTicketsSold += tour.capacityPerShow * showsThisWeek;
    tour.grossRevenue += wGross;
    tour.netRevenue = (tour.netRevenue || 0) + net;
    tour.lastShowGross = wGross;
    state.artist.cash += net;
    state.artist.fans += (tour.fanStealPerShow || 2000) * showsThisWeek;
    weekAcc.tourRev += wGross;
    weekAcc.tourOverhead += (tour.weeklyOverhead || 1500);
    weekAcc.showsPlayed += showsThisWeek;
  } else {
    const totalCap = tour.totalShows * tour.capacityPerShow;
    const basePre = Math.floor(tour.ticketsSoldPresale / tour.totalShows);
    const remPre = tour.ticketsSoldPresale % tour.totalShows;
    const regPop = tour.region === 'World'
      ? Object.values(state.artist.regions).reduce((s, v) => s + v, 0) / 5
      : (state.artist.regions[tour.region] || state.artist.popularity);
    const fatiguePenalty = (state.meta.week - (state.industry.lastTourFinishedWeek || -20)) <= 8 ? 0.82 : 1.0;
    const fillRate = clamp((0.35 + regPop / 115 + (state.artist.hype / 220) + (tour.socialBoost || 0) / 80) * fatiguePenalty, 0.25, 1.0);
    let wTix = 0, wTicketRev = 0, wMerchRev = 0;

    for (let s = 0; s < showsThisWeek; s++) {
      const preForShow = basePre + ((tour.showsCompleted + s) < remPre ? 1 : 0);
      const capLeft = Math.max(0, tour.capacityPerShow - preForShow);
      const remTotal = Math.max(0, totalCap - (tour.totalTicketsSold + wTix));
      const genTix = Math.min(capLeft, remTotal, Math.round(capLeft * fillRate * rand(0.88, 1.0)));
      const showTix = preForShow + genTix;
      wTix += genTix;
      wTicketRev += genTix * tour.ticketPrice;
      wMerchRev += showTix * (tour.merchPerTicket + getTourMerchPerTicketBonus());
    }

    const wGross = Math.round(wTicketRev + wMerchRev);
    const netTicketRev = Math.round(wTicketRev * (1 - (tour.venueCut || 0.18)));
    const overhead = tour.weeklyOverhead || 0;
    const cashDelta = netTicketRev + Math.round(wMerchRev) - overhead;

    tour.showsCompleted += showsThisWeek;
    tour.totalTicketsSold = Math.min(totalCap, tour.totalTicketsSold + wTix);
    tour.ticketRev = (tour.ticketRev || 0) + Math.round(wTicketRev);
    tour.merchRev = (tour.merchRev || 0) + Math.round(wMerchRev);
    tour.grossRevenue += wGross;
    tour.netRevenue = (tour.netRevenue || 0) + cashDelta;
    tour.lastShowGross = wGross;
    tour.socialBoost = Math.max(0, (tour.socialBoost || 0) * 0.72);
    state.artist.cash += cashDelta;
    state.meta.lastDayRev += cashDelta;

    weekAcc.tourRev += netTicketRev + Math.round(wMerchRev);
    weekAcc.tourOverhead += overhead;
    weekAcc.ticketsSold += wTix;
    weekAcc.showsPlayed += showsThisWeek;
  }

  if (tour.region === 'World') {
    Object.keys(state.artist.regions).forEach(r => { state.artist.regions[r] = clamp(state.artist.regions[r] + 2, 1, 100); });
  } else if (state.artist.regions[tour.region] !== undefined) {
    state.artist.regions[tour.region] = clamp(state.artist.regions[tour.region] + 4, 1, 100);
  }

  if (tour.showsCompleted >= tour.totalShows) {
    addCareerLog(`Tour Wrapped: ${tour.name}`, `${tour.totalShows} shows · ${fmtMoney(tour.grossRevenue)} gross (${fmtMoney(tour.netRevenue)} net)!`);
    pushFeed('@TouringData', 'Touring Data', `🎤 BOXSCORE WRAP: ${state.artist.name}'s "${tour.name}" finishes with ${fmtMoney(tour.grossRevenue)} gross across ${tour.totalShows} shows!`, Math.round(tour.totalTicketsSold * 0.15) + 800);
    state.industry.pastTours.unshift({ ...tour, finishedDate: d.toISOString() });
    state.industry.activeTour = null;
    if (tour.tourType === 'headline') state.industry.lastTourFinishedWeek = state.meta.week;
  }
}

// ============================================================
// MERCH STORE REVAMP (DROPS, VARIANTS, BOX SETS, STOCK)
// ============================================================
function createMerchDrop() {
  const tmplId = document.getElementById('merchTmpl')?.value;
  const tmpl = MERCH_DROP_TEMPLATES.find(t => t.id === tmplId);
  if (!tmpl) return;
  const name = (document.getElementById('merchDropName')?.value || '').trim() || tmpl.name;
  const chartTarget = tmpl.chartTarget || (tmpl.chartEligible ? 'album' : null);
  const albumId = chartTarget === 'album' ? (document.getElementById('merchDropAlbum')?.value || null) : null;
  const trackId = chartTarget === 'track' ? (document.getElementById('merchDropTrack')?.value || null) : null;
  const price = clamp(Number(document.getElementById('merchDropPrice')?.value) || tmpl.defaultPrice, tmpl.unitCost + 2, 400);
  const stockRaw = Number(document.getElementById('merchDropStock')?.value || 0);
  const isLimited = stockRaw > 0;
  const setupCost = isLimited ? Math.round(Math.min(stockRaw, 25000) * tmpl.unitCost * 0.35) : 1500;

  if (chartTarget === 'album' && !state.catalog.albums.some(a => a.id === albumId)) return showToast('Select an album for Billboard 200 physical sales.');
  if (chartTarget === 'track' && !state.catalog.tracks.some(t => t.id === trackId && (t.type === 'Single' || t.isFocusSingle))) return showToast('Select a single for Hot 100 physical sales.');
  if (state.artist.cash < setupCost) return showToast(`Need ${fmtMoney(setupCost)} upfront production deposit.`);

  state.artist.cash -= setupCost;
  state.industry.merchStore.drops.unshift({
    id: uid('drop_'), tmplId: tmpl.id, name, category: tmpl.category,
    albumId, trackId, chartTarget, autoRestock: false, price, unitCost: tmpl.unitCost, demand: tmpl.demand,
    chartEligible: tmpl.chartEligible, tourBonus: tmpl.tourBonus || 0,
    limited: isLimited, stock: isLimited ? stockRaw : null, remainingStock: isLimited ? stockRaw : null,
    unitsSold: 0, revenue: 0, profit: -setupCost, active: true, createdDate: state.meta.date
  });
  addCareerLog(`Merch Drop Launched: ${name}`, `${isLimited ? `Limited run (${fmtInt(stockRaw)} units)` : 'Open Pre-Order'} at ${fmtMoney(price)}.`);
  saveCurrentSlot(); renderAll();
  showToast(`🛍️ Launched "${name}"!`);
}

function toggleMerchDrop(dropId) {
  const drop = state.industry.merchStore.drops.find(d => d.id === dropId);
  if (!drop) return;
  drop.active = !drop.active;
  saveCurrentSlot(); renderAll();
}

function restockMerchDrop(dropId, addQty = 5000) {
  const drop = state.industry.merchStore.drops.find(d => d.id === dropId);
  if (!drop || !drop.limited) return;
  const cost = Math.round(addQty * drop.unitCost * 0.35);
  if (state.artist.cash < cost) return showToast(`Need ${fmtMoney(cost)} to restock.`);
  state.artist.cash -= cost;
  drop.stock += addQty;
  drop.remainingStock += addQty;
  drop.profit -= cost;
  drop.active = true;
  saveCurrentSlot(); renderAll();
  showToast(`Restocked +${fmtInt(addQty)} units of "${drop.name}"!`);
}

function setMerchDropPrice(dropId, val) {
  const drop = state.industry.merchStore.drops.find(d => d.id === dropId);
  if (!drop) return;
  const price = Number(val);
  if (!Number.isFinite(price) || price <= drop.unitCost || price > 400) return showToast(`Price must be between $${drop.unitCost + 1} and $400.`);
  drop.price = Math.round(price * 100) / 100;
  saveCurrentSlot(); renderAll();
}

function getTourMerchPerTicketBonus() {
  return (state.industry.merchStore?.drops || []).reduce((sum, d) => sum + (d.active && d.tourBonus ? d.tourBonus : 0), 0);
}

function settleMerchSales() {
  const store = state.industry.merchStore;
  const albumUnits = {};
  let grossSales = 0, netProfit = 0, unitsSold = 0, chartUnits = 0, hot100Units = 0;
  store.lastWeekRevenue = 0; store.lastWeekUnits = 0; store.lastWeekChartUnits = 0; store.lastWeekHot100Units = 0;

  (store.drops || []).forEach(drop => {
    if (drop.limited && drop.remainingStock <= 0) {
      const automation = state.industry.automation || {};
      const storeBudget = Math.max(0, Number(automation.merchRestockBudget) || 0);
      const unitCost = Math.round(drop.stock * drop.unitCost * 0.35);
      const alreadySpent = store.restockSpentThisWeek || 0;
      if (automation.autoRestockMerch && drop.autoRestock && drop.stock > 0 && alreadySpent + unitCost <= storeBudget && state.artist.cash >= unitCost) {
        state.artist.cash -= unitCost; drop.profit -= unitCost; store.restockSpentThisWeek = alreadySpent + unitCost;
        drop.remainingStock = drop.stock; drop.soldOut = false; drop.active = true;
      } else { drop.active = false; return; }
    }
    if (!drop.active) return;
    const album = drop.albumId ? state.catalog.albums.find(a => a.id === drop.albumId) : null;
    const track = drop.trackId ? state.catalog.tracks.find(t => t.id === drop.trackId) : null;
    if ((drop.albumId && !album) || (drop.trackId && !track)) return;
    const release = track || album;

    const ageWeeks = release ? Math.max(0, state.meta.week - release.releaseWeek) : 0;
    const tourMult = state.industry.activeTour?.stage === 'active' ? 1.45 : 1;
    const scarcityMult = drop.limited ? 1.35 : 1.0;
    const baseDemand = release
      ? (state.artist.fans * 0.00018 + state.artist.hype * 2.1) * Math.pow(0.84, ageWeeks)
      : (state.artist.fans * 0.00014 + state.artist.hype * 1.4) * tourMult;

    let units = Math.max(0, Math.round(baseDemand * drop.demand * scarcityMult * rand(0.75, 1.25)));
    if (drop.limited) {
      units = Math.min(units, drop.remainingStock);
      drop.remainingStock -= units;
      if (drop.remainingStock <= 0) { drop.active = false; drop.soldOut = true; }
    }

    const gross = Math.round(units * drop.price);
    const margin = units * (drop.price - drop.unitCost);
    const ownLabel = track && state.industry.ownedLabel?.name === track.releasedUnder;
    let trackShare = track ? (track.mastersSold ? 0.15 : (track.ownsMasters || ownLabel) ? 1 : (track.contractSplit || state.industry.labelContract?.split || 65) / 100) : 1;
    if (track?.featureSplit) trackShare *= Math.max(0.5, 1 - track.featureSplit / 100);
    const net = gross > 0 ? Math.round(margin * (album ? getAlbumRoyaltyShare(album) : trackShare)) : 0;
    if (album) album.totalRev = (album.totalRev || 0) + net;
    if (track && drop.chartEligible) {
      track.weekSales = (track.weekSales || 0) + units;
      track.totalSales = (track.totalSales || 0) + units;
      track.weekPhysicalSales = (track.weekPhysicalSales || 0) + units;
      track.lastClosedWeekPhysicalSales = track.weekPhysicalSales;
      track.totalPhysicalSales = (track.totalPhysicalSales || 0) + units;
      track.totalRev = (track.totalRev || 0) + net;
    }

    drop.unitsSold += units;
    drop.revenue += gross;
    drop.profit += net;
    grossSales += gross; netProfit += net; unitsSold += units;
    if (album && drop.chartEligible) {
      albumUnits[album.id] = (albumUnits[album.id] || 0) + units;
      chartUnits += units;
    }
    if (track && drop.chartEligible) hot100Units += units;
  });

  store.lastWeekRevenue = grossSales;
  store.lastWeekUnits = unitsSold;
  store.lastWeekChartUnits = chartUnits;
  store.lastWeekHot100Units = hot100Units;
  store.totalRevenue += grossSales;
  store.totalProfit += netProfit;
  store.totalUnitsSold += unitsSold;
  state.artist.cash += netProfit;
  if (weekAcc) { weekAcc.salesRev += netProfit; weekAcc.merchRev += netProfit; }
  return albumUnits;
}

// ============================================================
// BRAND EMPIRE & FORBES NET WORTH (REBALANCED)
// ============================================================
function foundBrand() {
  const catId = document.getElementById('brandCatSelect')?.value;
  const cat = BRAND_CATEGORIES.find(c => c.id === catId);
  if (!cat) return;
  const name = (document.getElementById('brandNameInput')?.value || '').trim();
  if (!name) return showToast('Enter a brand name!');
  if (state.artist.cash < cat.startup) return showToast(`Need ${fmtMoney(cat.startup)} startup capital.`);

  state.artist.cash -= cat.startup;
  const starterProd = cat.sampleProducts[0];
  state.industry.brands.unshift({
    id: uid('brand_'), name, category: cat.name, categoryId: cat.id,
    foundedDate: state.meta.date, startupCost: cat.startup, margin: cat.margin, demandMult: cat.demandMult,
    marketingBudget: 5000, retailTierId: 'dtc', brandEquity: clamp(Math.round(25 + state.artist.popularity * 0.45), 20, 95),
    valuation: Math.round(cat.startup * 0.85), smoothedDailyProfit: 0,
    totalRevenue: 0, totalProfit: 0, lastWeekProfit: 0,
    products: [{ id: uid('bp_'), name: starterProd, price: 32, hype: 100, unitsSold: 0, totalProfit: 0 }]
  });
  addCareerLog(`Founded Brand: ${name}`, `Launched ${cat.name} brand with ${fmtMoney(cat.startup)} investment.`);
  pushFeed('@PopBase', 'Pop Base', `💄 BUSINESS MOGUL: ${state.artist.name} officially unveils new ${cat.name} line "${name}"!`, Math.round(state.artist.fans * 0.16) + 400);
  saveCurrentSlot(); renderAll();
  showToast(`💄 "${name}" is officially in business!`);
}

function launchBrandProduct(brandId) {
  const b = state.industry.brands.find(x => x.id === brandId);
  if (!b) return;
  const prodName = (document.getElementById(`bpName_${brandId}`)?.value || '').trim();
  const price = clamp(Number(document.getElementById(`bpPrice_${brandId}`)?.value) || 38, 12, 500);
  const launchCost = 25000;
  if (!prodName) return showToast('Enter a product name.');
  if (state.artist.cash < launchCost) return showToast(`Need ${fmtMoney(launchCost)} R&D / launch fee.`);
  state.artist.cash -= launchCost;
  b.products.unshift({ id: uid('bp_'), name: prodName, price, hype: 100, unitsSold: 0, totalProfit: 0 });
  b.brandEquity = clamp(b.brandEquity + 4, 1, 100);
  saveCurrentSlot(); renderAll();
  showToast(`Launched "${prodName}" under ${b.name}!`);
}

function upgradeBrandRetail(brandId) {
  const b = state.industry.brands.find(x => x.id === brandId);
  if (!b) return;
  const idx = BRAND_RETAIL_TIERS.findIndex(r => r.id === b.retailTierId);
  const next = BRAND_RETAIL_TIERS[idx + 1];
  if (!next) return showToast('Already at Global Luxury Flagships!');
  if (state.artist.popularity < next.minPop) return showToast(`Need Popularity ${next.minPop}/100 to land ${next.name}.`);
  if (state.artist.cash < next.upgradeCost) return showToast(`Need ${fmtMoney(next.upgradeCost)} expansion fee.`);
  state.artist.cash -= next.upgradeCost;
  b.retailTierId = next.id;
  b.brandEquity = clamp(b.brandEquity + 12, 1, 100);
  addCareerLog(`${b.name} Retail Deal`, `Expanded into ${next.name}!`);
  saveCurrentSlot(); renderAll();
  showToast(`🏬 ${b.name} expanded to ${next.name}!`);
}

function setBrandMarketing(brandId, val) {
  const b = state.industry.brands.find(x => x.id === brandId);
  if (!b) return;
  b.marketingBudget = clamp(Number(val) || 0, 0, 250000);
  saveCurrentSlot(); renderAll();
}

function settleBrandsDaily() {
  let netDay = 0;
  const retailScale = { dtc: { mult: 1.0, keep: 1.0 }, specialty: { mult: 2.1, keep: 0.65 }, global: { mult: 3.6, keep: 0.58 } };
  const fanBase = Math.sqrt(Math.max(100, state.artist.fans)) * 0.45 + state.artist.popularity * 1.8;

  (state.industry.brands || []).forEach(b => {
    const rCfg = retailScale[b.retailTierId] || retailScale.dtc;
    const mktMult = clamp(1 + Math.log10(1 + (b.marketingBudget || 0) / 15000) * 0.65, 1, 2.1);
    const cannibalize = 1 / Math.pow(Math.max(1, b.products.length), 0.55);
    let bRev = 0, bProfit = 0;

    b.products.forEach(p => {
      const priceElasticity = Math.pow(35 / Math.max(12, p.price), 0.78);
      const units = Math.max(3, Math.round(fanBase * b.demandMult * rCfg.mult * mktMult * cannibalize * priceElasticity * (0.45 + p.hype / 140) * rand(0.86, 1.15)));
      const rev = units * p.price;
      const prof = rev * b.margin * rCfg.keep;
      p.unitsSold += units;
      p.totalProfit += Math.round(prof);
      p.hype = Math.max(25, p.hype * 0.992);
      bRev += rev;
      bProfit += prof;
    });

    const opsDrain = Math.round(b.startupCost * 0.0025 * rCfg.mult);
    const mktDrain = (b.marketingBudget || 0) / 7;
    const net = Math.round(bProfit - mktDrain - opsDrain);
    b.totalRevenue += Math.round(bRev);
    b.totalProfit += net;
    b.lastWeekProfit = net * 7;
    b.smoothedDailyProfit = b.smoothedDailyProfit
      ? (b.smoothedDailyProfit * 0.88 + Math.max(0, net) * 0.12)
      : Math.max(0, net);
    b.valuation = Math.max(
      Math.round(b.startupCost * 0.75),
      Math.round(b.smoothedDailyProfit * 365 * 3.0 + b.brandEquity * 45000)
    );
    netDay += net;
  });

  if (weekAcc) weekAcc.ownBrandRev += netDay;
  return netDay;
}

function getPlayerForbesBreakdown() {
  const cash = Math.max(0, state.artist.cash);
  const catalogVal = state.catalog.tracks.filter(t => t.ownsMasters).reduce((s, t) => s + getMasterValuation(t), 0);
  const labelVal = state.industry.ownedLabel
    ? 500000 + Math.max(0, state.industry.ownedLabel.totalProfit * 4) + state.industry.ownedLabel.roster.length * 1500000
    : 0;
  const brandsVal = (state.industry.brands || []).reduce((s, b) => s + (b.valuation || 0), 0);
  return { cash, catalogVal, labelVal, brandsVal, total: Math.round(cash + catalogVal + labelVal + brandsVal) };
}

// ============================================================
// MVS, SOCIALS, RADIO, LABELS, CEO LABEL, AWARDS
// ============================================================
function shootMV(trackId, tierId) {
  const trk = state.catalog.tracks.find(t => t.id === trackId);
  const tier = MV_TIERS.find(m => m.id === tierId);
  if (!trk || !tier || trk.hasMV) return;
  if (state.artist.cash < tier.cost) return showToast(`Need ${fmtMoney(tier.cost)}.`);
  if (state.meta.difficulty !== 'Sandbox' && state.artist.energy < tier.energy) return showToast(`Need ${tier.energy}% energy.`);

  state.artist.cash -= tier.cost;
  if (state.meta.difficulty !== 'Sandbox') state.artist.energy -= tier.energy;
  state.artist.hype = clamp(state.artist.hype + tier.hype, 0, 100);
  trk.hasMV = true;
  trk.mvBoost += tier.boost;
  trk.visBoost += Math.round(tier.boost * 0.45);
  if (state.industry.labelContract && trk.releasedUnder === state.industry.labelContract.name) {
    state.industry.labelContract.mvsDone += 1;
  }

  const debutViews = Math.round((12000 + state.artist.fans * 1.5 + state.artist.popularity * 3000) * (tier.boost / 40) * rand(0.9, 1.25));
  state.industry.videos.unshift({
    id: uid('mv_'), trackId: trk.id, title: `${state.artist.name} - ${trk.title} (Official Music Video)`,
    tier: tier.name, dailyViews: Math.round(debutViews * 0.35), weekViews: debutViews, totalViews: debutViews,
    duration: fmtDur(trk.duration)
  });
  addCareerLog(`Music Video: ${trk.title}`, `${tier.name} premiered with ${fmtCompact(debutViews)} views.`);
  pushFeed('@YouTubeMusic', 'YouTube Music', `🎬 PREMIERE: ${state.artist.name}'s "${trk.title}" video hits ${fmtCompact(debutViews)} views!`, Math.round(debutViews * 0.05));
  saveCurrentSlot(); renderAll();
  showToast(`Music Video dropped! +${fmtCompact(debutViews)} views.`);
}

function getAlbumRoyaltyShare(album) {
  const ownLabelName = state.industry.ownedLabel ? state.industry.ownedLabel.name : null;
  return album.mastersSold ? 0.15
    : (album.ownsMasters || (ownLabelName && album.releasedUnder === ownLabelName)) ? 1
      : ((album.contractSplit || (state.industry.labelContract ? state.industry.labelContract.split : 65)) / 100);
}

function launchDistributionPush(trackId) {
  const track = state.catalog.tracks.find(t => t.id === trackId);
  if (!track) return;
  if (track.distributionWeeks > 0) return showToast('This track already has an active distribution push.');
  if (state.artist.cash < DISTRIBUTION_PUSH_COST) return showToast(`Need ${fmtMoney(DISTRIBUTION_PUSH_COST)} for the distribution push.`);
  state.artist.cash -= DISTRIBUTION_PUSH_COST;
  track.distributionWeeks = DISTRIBUTION_PUSH_WEEKS;
  addCareerLog('Distribution Push Started', `"${track.title}" received a ${DISTRIBUTION_PUSH_WEEKS}-week digital distribution campaign.`);
  saveCurrentSlot(); renderAll();
  showToast(`Distribution push started for "${track.title}".`);
}

function usePreSavePromo(preSaveId, promoId) {
  const campaign = state.catalog.preSaves.find(ps => ps.id === preSaveId);
  const promo = PRE_SAVE_PROMOS.find(p => p.id === promoId);
  if (!campaign || !promo) return;
  campaign.promos ||= {};
  if (campaign.promos[promo.id]) return showToast('This campaign action has already been used.');
  if (state.artist.cash < promo.cost) return showToast(`Need ${fmtMoney(promo.cost)}.`);
  if (promo.energy && state.meta.difficulty !== 'Sandbox' && state.artist.energy < promo.energy) return showToast(`Need ${promo.energy}% energy.`);

  state.artist.cash -= promo.cost;
  if (state.meta.difficulty !== 'Sandbox') state.artist.energy -= promo.energy;
  if (promo.hype) state.artist.hype = clamp(state.artist.hype + promo.hype, 0, 100);
  const added = Math.round(state.artist.fans * promo.countFactor + promo.countFlat);
  campaign.count += added;
  campaign.launchBoost = Math.min(0.5, (campaign.launchBoost || 0) + promo.launchBoost);
  campaign.promos[promo.id] = true;
  addCareerLog(`Pre-Save Promo: ${promo.name}`, `"${campaign.title}" gained ${fmtCompact(added)} pre-saves.`);
  saveCurrentSlot(); renderAll();
  showToast(`${promo.name} boosted "${campaign.title}" by ${fmtCompact(added)} pre-saves.`);
}

function boostPreSavesFromSocial(platform, viral) {
  const boosts = {
    tiktok: { factor: viral ? 0.35 : 0.12, flat: viral ? 500 : 100, launch: viral ? 0.05 : 0.025 },
    instagram: { factor: 0.1, flat: 120, launch: 0.03 },
    twitter: { factor: 0.08, flat: 90, launch: 0.025 },
    discord: { factor: 0.06, flat: 60, launch: 0.02 },
    patreon: { factor: 0.04, flat: 30, launch: 0.015 },
    twitch: { factor: 0.08, flat: 80, launch: 0.025 }
  };
  const boost = boosts[platform];
  if (!boost || !state.catalog.preSaves.length) return 0;
  return state.catalog.preSaves.reduce((total, campaign) => {
    campaign.promos ||= {};
    const added = Math.round(state.artist.fans * boost.factor + boost.flat);
    campaign.count += added;
    campaign.launchBoost = Math.min(0.5, (campaign.launchBoost || 0) + boost.launch);
    return total + added;
  }, 0);
}

function getPreSaveLaunchBoost(campaign) {
  return Math.min(0.65, (campaign.launchBoost || 0) + Math.min(0.25, (campaign.count || 0) / 200000));
}

function postSocial(platform) {
  if (state.industry.socialCooldowns[platform] >= state.meta.week) return showToast(`Already posted on ${platform} this week.`);
  if (state.catalog.tracks.length === 0 && !state.industry.activeTour && !state.catalog.preSaves.length) return showToast('Release a song, schedule a Pre-Save, or start a Tour Pre-Sale first!');
  if (state.meta.difficulty !== 'Sandbox' && state.artist.energy < 8) return showToast('Need 8% energy.');

  if (state.meta.difficulty !== 'Sandbox') state.artist.energy -= 8;
  state.industry.socialCooldowns[platform] = state.meta.week;

  const trk = state.catalog.tracks[0];
  const tour = state.industry.activeTour;
  const upcomingPreSave = state.catalog.preSaves[0];
  const cFactor = 0.75 + state.artist.skills.charisma / 70;
  let viral = false, vis = 22, fans = 550, hype = 7;

  if (platform === 'tiktok') {
    viral = Math.random() > (0.7 - state.artist.skills.charisma * 0.0025);
    vis = Math.round((viral ? 85 : 28) * cFactor);
    fans = Math.round((viral ? 18000 : 850) + state.artist.fans * (viral ? 0.16 : 0.03));
    hype = viral ? 18 : 6;
    const ttViews = Math.round(fans * rand(6, 18));
    state.industry.tiktokClips.unshift({
      caption: trk ? `${trk.title} snippet ${viral ? '🔥 #Viral' : ''}` : upcomingPreSave ? `${upcomingPreSave.title} pre-save ${viral ? '🔥 #Viral' : ''}` : `${tour.name} backstage`,
      views: ttViews, likes: Math.round(ttViews * 0.14)
    });
    pushFeed('@TikTokMusic', 'TikTok Trending', viral ? `🔥 VIRAL SOUND: ${state.artist.name}'s snippet exploded on For You Pages!` : `🎵 ${state.artist.name} posted a new TikTok clip.`, fans * 2);
  } else if (platform === 'instagram') {
    vis = Math.round(24 * cFactor); fans = Math.round(620 + state.artist.fans * 0.025); hype = 8;
    const tourNote = tour ? ` + dropped ${tour.stage === 'presale' ? 'Pre-Sale' : 'Tour'} ticket links in bio!` : '';
    pushFeed('@PopCrave', 'Pop Crave', `📸 ${state.artist.name} shared era visuals on Instagram${tourNote}`, fans * 1.4);
  } else if (platform === 'discord') {
    const newMembers = Math.max(1, Math.round(15 + state.artist.fans * 0.012 * cFactor));
    state.industry.community.discordMembers += newMembers;
    fans = Math.round(newMembers * 0.3); hype = 8;
    pushFeed('@Discord', 'Fan Community', `💬 ${state.artist.name} checked in with ${fmtCompact(newMembers)} community members.`, newMembers * 3);
  } else if (platform === 'patreon') {
    const newMembers = Math.max(1, Math.round(2 + state.artist.fans * 0.002 * cFactor));
    state.industry.community.patreonMembers += newMembers;
    fans = Math.round(newMembers * 0.2); hype = 5;
    pushFeed('@Patreon', 'Creator Memberships', `⭐ ${fmtCompact(newMembers)} new supporters joined ${state.artist.name}'s membership.`, newMembers * 8);
  } else if (platform === 'twitch') {
    state.industry.community.twitchStreams += 1;
    const viewers = Math.round((state.artist.fans * 0.025 + 80) * cFactor);
    fans = Math.round(viewers * 0.12); hype = 10;
    const streamPayout = Math.round(viewers * 0.08);
    state.artist.cash += streamPayout; weekAcc.streamRev += streamPayout;
    pushFeed('@TwitchMusic', 'Twitch Music', `🔴 ${state.artist.name} went live for ${fmtCompact(viewers)} viewers.`, viewers * 2);
  } else {
    vis = Math.round(20 * cFactor); fans = Math.round(480 + state.artist.fans * 0.02); hype = 6;
    pushFeed('@ChartData', 'Chart Data', `💬 ${state.artist.name} rallied ${state.artist.fandom} on X${tour ? ` ahead of "${tour.name}"` : ''}!`, fans * 1.3);
  }

  const preSavesGained = boostPreSavesFromSocial(platform, viral);
  if (trk) trk.visBoost += vis;
  if (tour) tour.socialBoost = (tour.socialBoost || 0) + (viral ? 45 : 20);
  state.artist.fans += fans;
  state.artist.hype = clamp(state.artist.hype + hype, 0, 100);
  saveCurrentSlot(); renderAll();
  const preSaveNote = preSavesGained ? ` · +${fmtCompact(preSavesGained)} pre-saves` : '';
  showToast(viral ? `🔥 TIKTOK VIRAL! Visibility & Tour demand surged${preSaveNote}!` : `${platform} update posted! +${fmtCompact(fans)} fans${preSaveNote}.`);
}

function startRadioCampaign(trackId, tierId, parentAlbumId = null, formatId = null, managerPitch = false) {
  const tier = RADIO_TIERS.find(t => t.id === tierId);
  if (!tier) return;
  const track = state.catalog.tracks.find(t => t.id === trackId);
  if (!track || (parentAlbumId && track.albumId !== parentAlbumId)) return;
  const format = RADIO_FORMATS.find(f => f.id === formatId);
  if (!format) return showToast('Choose a radio format.');
  const management = state.industry.management;
  const manager = MANAGER_TIERS.find(t => t.id === management.managerId);
  const usesManagerPitch = managerPitch || !!manager;

  if (usesManagerPitch) {
    if (!manager) return showToast('Hire a manager to pitch songs to radio.');
    if (management.radioPitches >= manager.radioPitches) return showToast('You have used this month’s radio pitches.');
    if (management.pitchedTrackIds.includes(trackId)) return showToast('You already pitched this song this month.');
  }

  if ((state.industry.radioCampaigns || []).some(c => c.remainingWeeks > 0 &&
    (c.targetId === trackId || (parentAlbumId && c.parentAlbumId === parentAlbumId))
  )) return showToast('This track or album already has an active radio campaign.');
  if (state.artist.cash < tier.cost) return showToast(`Need ${fmtMoney(tier.cost)}.`);

  state.artist.cash -= tier.cost;
  track.isFocusSingle = true;
  state.industry.radioCampaigns ||= [];
  const labelMultiplier = getRadioLabelMultiplier();
  const formatFit = getRadioFormatFit(track.genre || state.artist.genre, format.id);
  state.industry.radioCampaigns.push({
    id: uid('radio_'), targetType: 'track', targetId: trackId, parentAlbumId, title: track.title,
    tierId: tier.id, tierName: tier.name, formatId: format.id, formatName: format.name,
    formatFit, labelMultiplier, maxAudience: tier.maxAudience,
    audience: 0, spins: 0, phase: 'Scheduled', weeksActive: 0,
    cost: tier.cost, remainingWeeks: tier.weeks + 3, totalWeeks: tier.weeks, radioModelVersion: 2
  });
  if (usesManagerPitch) {
    management.radioPitches += 1;
    management.pitchedTrackIds.push(trackId);
  }
  state.artist.hype = clamp(state.artist.hype + Math.round(tier.maxAudience / 180000), 0, 100);
  addCareerLog(`Radio: ${track.title}`, `${tier.name} on ${format.name} radio started for ${tier.weeks} weeks.`);
  saveCurrentSlot(); renderAll();
  showToast(`${tier.name} on ${format.name} radio started for "${track.title}".`);
}

function managerPitchRadio(trackId) {
  const tierId = document.getElementById(`managerRadioTier_${trackId}`)?.value;
  const formatId = document.getElementById(`managerRadioFormat_${trackId}`)?.value;
  if (!tierId || !formatId) return showToast('Choose a radio package and format.');
  startRadioCampaign(trackId, tierId, null, formatId, true);
}

function updateLeadRadioFormat(albumId) {
  const trackId = document.getElementById(`radioLead_${albumId}`)?.value;
  const track = state.catalog.tracks.find(t => t.id === trackId);
  const select = document.getElementById(`radioFormat_album_${albumId}`);
  if (!track || !select) return;
  select.value = getRecommendedRadioFormat(track.genre || state.artist.genre);
  [...select.options].forEach(option => {
    const format = RADIO_FORMATS.find(f => f.id === option.value);
    if (format) option.textContent = `${format.name} · ${Math.round(getRadioFormatFit(track.genre || state.artist.genre, format.id) * 100)}% fit`;
  });
}

function triggerChartPromo(kind) {
  const top = state.catalog.tracks[0];
  if (!top) return showToast('Release a track first!');
  const key = `${kind}_${state.meta.week}`;
  if (state.industry.promoPushes[key]) return showToast('Already ran this promo push this week!');
  const cost = kind === 'signed' ? 15000 : kind === 'remix' ? 5000 : 2500;
  if (state.artist.cash < cost) return showToast(`Need ${fmtMoney(cost)}.`);
  state.artist.cash -= cost;
  state.industry.promoPushes[key] = true;
  if (kind === 'discount') top.discountActive = true;
  if (kind === 'signed') top.signedCopies = true;
  if (kind === 'remix') top.visBoost += 32;
  saveCurrentSlot(); renderAll();
  showToast('Chart battle boost activated for this tracking week!');
}

function signLabel(labelId) {
  if (state.industry.labelContract) return showToast('Terminate your current deal first.');
  const l = LABELS.find(x => x.id === labelId);
  if (!l) return;
  if (state.artist.monthlyListeners < l.minListeners || state.artist.popularity < l.minPop || state.artist.fans < l.minFans) {
    return showToast('Requirements not met yet.');
  }
  openModal(`
    <h2 style="margin-bottom:6px;">Negotiate with ${esc(l.name)}</h2>
    <p class="muted" style="font-size:0.84rem; margin-bottom:16px;">Note: Your advance is <strong>recoupable</strong> — you earn 0% streaming/sales royalties under this label until your artist share pays back the advance.</p>
    <div class="grid-2" style="gap:12px; margin-bottom:16px;">
      <div><label for="labelContractYears">Contract length (years)</label><input id="labelContractYears" type="number" min="1" max="10" step="1" value="3" /></div>
      <div><label for="labelContractAlbums">Albums required under the label</label><input id="labelContractAlbums" type="number" min="0" max="10" step="1" value="${l.albumsReq}" /></div>
    </div>
    <div class="card" style="padding:12px; margin-bottom:16px;">
      <div class="list-stack">
        <div class="list-row"><span>Recoupable Advance</span><strong class="mono">${fmtMoney(l.advance)}</strong></div>
        <div class="list-row"><span>Artist split (post-recoup)</span><strong class="mono">${l.split}%</strong></div>
        <div class="list-row"><span>Stream boost</span><strong class="mono">+${l.streamBonus}%</strong></div>
        <div class="list-row"><span>Commitments</span><strong class="mono">${l.singlesReq} singles · ${l.mvReq} MVs</strong></div>
      </div>
    </div>
    <div style="display:flex; gap:10px; justify-content:flex-end;">
      <button class="btn btn-ghost" onclick="closeModal()">Cancel</button>
      <button class="btn" onclick="acceptLabelOffer('${l.id}')">Accept Contract →</button>
    </div>
  `);
}

function acceptLabelOffer(labelId) {
  if (state.industry.labelContract) return showToast('Terminate your current deal first.');
  const l = LABELS.find(x => x.id === labelId);
  if (!l) return;
  const years = Number(document.getElementById('labelContractYears').value);
  const albumsReq = Number(document.getElementById('labelContractAlbums').value);
  if (!Number.isInteger(years) || years < 1 || years > 10) return showToast('Choose 1 to 10 years.');
  if (!Number.isInteger(albumsReq) || albumsReq < 0 || albumsReq > 10) return showToast('Choose 0 to 10 albums.');

  const signedDate = state.meta.date;
  state.artist.cash += l.advance;
  state.industry.labelContract = {
    id: l.id, name: l.name, group: l.group, tier: l.tier,
    streamBonus: l.streamBonus, split: l.split, freedom: 82,
    advance: l.advance, recoupBalance: l.advance, recoupedTotal: 0, completed: false,
    years, signedDate, endDate: getLabelContractEndDate(signedDate, years),
    albumsReq, albumsDone: 0, singlesReq: l.singlesReq, singlesDone: 0, mvsReq: l.mvReq, mvsDone: 0,
    terminationFee: Math.round(l.advance * 0.55)
  };
  addCareerLog(`Signed to ${l.name}`, `Received ${fmtMoney(l.advance)} recoupable advance (${l.split}% split, +${l.streamBonus}% streams).`);
  closeModal(); saveCurrentSlot(); renderAll();
  showToast(`Signed with ${l.name}! +${fmtMoney(l.advance)} advance!`);
}

function terminateLabel() {
  const c = state.industry.labelContract;
  if (!c) return;
  if (state.artist.cash < c.terminationFee) return showToast(`Need ${fmtMoney(c.terminationFee)} to buy out contract.`);
  state.artist.cash -= c.terminationFee;
  state.industry.labelContract = null;
  saveCurrentSlot(); renderAll();
  showToast('Contract ended. Independent again!');
}

function hireManager(managerId) {
  const management = state.industry.management;
  const manager = MANAGER_TIERS.find(t => t.id === managerId);
  if (!manager || management.managerId) return showToast('You already have a manager.');
  const monthKey = getManagementMonthKey();
  if (management.lastHiredMonth === monthKey) return showToast('You can only change managers once per month.');
  if (state.artist.cash < manager.monthlyFee) return showToast(`Need ${fmtMoney(manager.monthlyFee)} for this month’s retainer.`);
  state.artist.cash -= manager.monthlyFee;
  if (weekAcc) weekAcc.managerCosts += manager.monthlyFee;
  management.managerId = manager.id;
  management.lastHiredMonth = monthKey;
  addCareerLog(`Hired ${manager.name}`, `Paid ${fmtMoney(manager.monthlyFee)} for this month’s management.`);
  saveCurrentSlot(); renderAll();
  showToast(`${manager.name} hired!`);
}

function endManagerContract() {
  const management = state.industry.management;
  const manager = MANAGER_TIERS.find(t => t.id === management.managerId);
  if (!manager) return;
  management.managerId = null;
  addCareerLog('Management Contract Ended', `${manager.name} was let go.`);
  saveCurrentSlot(); renderAll();
  showToast(`${manager.name} contract ended.`);
}

function getBrandDealPayout(brand) { return Math.round(brand.basePayout * (0.5 + state.artist.popularity / 100)); }
function getBrandDealBoost(brand) {
  return { fans: Math.round(brand.basePayout * 0.02), listeners: Math.round(brand.basePayout * 0.1), popularity: Math.max(1, Math.floor(brand.minPop / 25) + 1) };
}
function getTrackRiaaUnits(track) { return Math.floor((track.totalStreams || 0) / 150) + (track.totalSales || 0); }
function getRiaaCostMultiplier() {
  const contract = state.industry.labelContract;
  if (!contract) return state.industry.ownedLabel ? 0.8 : 1;
  return ({ awal: 0.9, empire: 0.85, bmg: 0.75, virgin: 0.7, republic: 0.6, interscope: 0.62, columbia: 0.6, atlantic: 0.65, hybe: 0.58 })[contract.id] ?? 1;
}
function getRiaaCertificationCost(tier) { return Math.round(tier.fee * getRiaaCostMultiplier()); }

function certifyTrack(trackId, tierId) {
  const track = state.catalog.tracks.find(t => t.id === trackId);
  const tier = RIAA_TIERS.find(t => t.id === tierId);
  if (!track || !tier) return;
  track.certs ||= [];
  if (track.certs.includes(tier.name)) return showToast(`Already certified ${tier.name}.`);
  if (getTrackRiaaUnits(track) < tier.units) return showToast(`Needs ${fmtCompact(tier.units)} certified units.`);
  const cost = getRiaaCertificationCost(tier);
  if (state.artist.cash < cost) return showToast(`Need ${fmtMoney(cost)}.`);
  state.artist.cash -= cost;
  if (weekAcc) { weekAcc.certificationCosts += cost; weekAcc.newCerts.push(`${tier.icon} ${track.title} (${tier.name})`); }
  track.certs.push(tier.name);
  addCareerLog(`RIAA ${tier.name} Plaque`, `"${track.title}" certified for ${fmtMoney(cost)}.`);
  saveCurrentSlot(); renderAll();
  showToast(`${tier.icon} ${tier.name} plaque earned for "${track.title}"!`);
}

function signBrandDeal(brandId) {
  const management = state.industry.management;
  const manager = MANAGER_TIERS.find(t => t.id === management.managerId);
  const brand = BRAND_DEALS.find(b => b.id === brandId);
  if (!manager || !brand) return showToast('Hire a manager before signing brand deals.');
  if (management.brandDeals >= manager.brandDeals) return showToast('Monthly brand-deal limit reached.');
  if (management.signedBrandIds.includes(brandId) || management.activeBrandDeals.some(d => d.brandId === brandId)) return showToast('Already active/signed.');
  if (state.artist.popularity < brand.minPop || state.artist.monthlyListeners < brand.minListeners) return showToast('Requirements not met.');

  const payout = getBrandDealPayout(brand);
  const boost = getBrandDealBoost(brand);
  management.brandDeals += 1;
  management.signedBrandIds.push(brandId);
  management.activeBrandDeals.push({
    brandId: brand.id, brandName: brand.name, monthlyPayout: payout,
    termMonths: 6, paymentsMade: 1, paymentsRemaining: 5, nextPaymentMonthKey: getNextManagementMonthKey()
  });
  state.artist.cash += payout; state.artist.fans += boost.fans;
  state.artist.monthlyListeners += boost.listeners;
  state.artist.popularity = clamp(state.artist.popularity + boost.popularity, 1, 100);
  if (weekAcc) weekAcc.brandRev += payout;
  addCareerLog(`Brand Deal: ${brand.name}`, `6-month partnership paying ${fmtMoney(payout)}/mo.`);
  saveCurrentSlot(); renderAll();
  showToast(`${brand.name} deal signed! +${fmtMoney(payout)}`);
}

function foundCeoLabel() {
  const name = document.getElementById('ceoLblName').value.trim();
  if (!name) return showToast('Enter a label name.');
  if (state.artist.cash < 500000) return showToast('Need $500,000 capital.');
  state.artist.cash -= 500000;
  state.industry.ownedLabel = { name, marketingBudget: 15000, playlistBudget: 10000, totalProfit: 0, partnerLabelId: null, roster: [] };
  addCareerLog(`Founded ${name}`, 'Launched your own record label!');
  saveCurrentSlot(); renderAll();
  showToast(`🏢 ${name} launched!`);
}

function openLabelPartnershipModal() {
  const ownedLabel = state.industry.ownedLabel;
  if (!ownedLabel) return;
  openModal(`
    <h2 style="margin-bottom:6px;">Choose a Parent Label</h2>
    <p class="muted" style="font-size:0.84rem; margin-bottom:14px;">Partner your label as an imprint. The parent's stream boost applies to your entire roster.</p>
    <div style="margin-bottom:16px;"><label for="labelPartnerChoice">Parent label</label>
      <select id="labelPartnerChoice"><option value="">No parent label</option>
        ${IMPRINT_PARTNERS.map(label => `<option value="${label.id}" ${ownedLabel.partnerLabelId === label.id ? 'selected' : ''}>${esc(label.name)} · ${label.tier} · +${label.streamBonus}% streams</option>`).join('')}
      </select>
    </div>
    <div style="display:flex; gap:10px; justify-content:flex-end;">
      <button class="btn btn-ghost" onclick="closeModal()">Cancel</button>
      <button class="btn" onclick="saveLabelPartnership()">Save →</button>
    </div>
  `);
}

function saveLabelPartnership() {
  const ownedLabel = state.industry.ownedLabel;
  if (!ownedLabel) return;
  const partnerId = document.getElementById('labelPartnerChoice').value || null;
  ownedLabel.partnerLabelId = partnerId;
  closeModal(); saveCurrentSlot(); renderAll();
  showToast(partnerId ? 'Parent label partnership saved!' : 'Parent label partnership ended.');
}

function negotiateRosterArtist(idx) {
  const p = CEO_LABEL_ARTISTS[idx];
  const ownedLabel = state.industry.ownedLabel;
  if (!p || !ownedLabel || ownedLabel.roster.some(r => r.artistId === p.id || r.name === p.name)) return;
  if (state.artist.cash < p.fee) return showToast(`Need ${fmtMoney(p.fee)}.`);
  openModal(`
    <h2 style="margin-bottom:6px;">Negotiate with ${esc(p.name)}</h2>
    <p class="muted" style="font-size:0.84rem; margin-bottom:16px;">Signing fee: <strong>${fmtMoney(p.fee)}</strong>. Signed artists auto-release music and chart on Billboard, and you can still trigger manual drops anytime.</p>
    <div class="grid-2" style="gap:12px; margin-bottom:16px;">
      <div><label>Label share (%)</label><input id="artistLabelSplit" type="number" min="0" max="100" value="45" /></div>
      <div><label>Artist share (%)</label><input id="artistArtistSplit" type="number" min="0" max="100" value="55" /></div>
    </div>
    <div class="grid-2" style="gap:12px; margin-bottom:16px;">
      <div><label>Promotion budget ($)</label><input id="artistPromoBudget" type="number" min="0" max="5000000" step="5000" value="0" /></div>
      <div><label>Promo schedule</label><select id="artistPromoCadence"><option value="weekly">Weekly</option><option value="monthly">Monthly</option></select></div>
    </div>
    <div style="display:flex; gap:10px; justify-content:flex-end;">
      <button class="btn btn-ghost" onclick="closeModal()">Cancel</button>
      <button class="btn" onclick="acceptRosterArtist('${p.id}')">Offer Contract →</button>
    </div>
  `);
}

function acceptRosterArtist(artistId) {
  const ownedLabel = state.industry.ownedLabel;
  const prospect = CEO_LABEL_ARTISTS.find(a => a.id === artistId);
  if (!ownedLabel || !prospect) return;
  const labelSplit = Number(document.getElementById('artistLabelSplit').value);
  const artistSplit = Number(document.getElementById('artistArtistSplit').value);
  const promoBudget = Number(document.getElementById('artistPromoBudget').value);
  const promoCadence = document.getElementById('artistPromoCadence').value;
  if (!Number.isInteger(labelSplit) || !Number.isInteger(artistSplit) || labelSplit + artistSplit !== 100) return showToast('Shares must total 100%.');
  const totalCost = prospect.fee + promoBudget;
  if (state.artist.cash < totalCost) return showToast(`Need ${fmtMoney(totalCost)}.`);

  state.artist.cash -= totalCost;
  ownedLabel.roster.push({
    artistId: prospect.id, name: prospect.name, genre: prospect.genre,
    baseDailyStreams: prospect.daily, totalStreams: 0, totalArtistEarnings: 0,
    labelSplit, artistSplit, releases: [],
    autoReleaseEnabled: true,
    nextSingleDate: getRosterNextAutoReleaseDate(state.meta.date, false),
    nextAlbumDate: getRosterNextAutoReleaseDate(state.meta.date, true),
    promoBudget, promoCadence, promoActive: promoBudget > 0,
    promoNextPaymentDate: promoBudget > 0 ? getRosterPromoNextDate(state.meta.date, promoCadence) : null
  });
  addCareerLog(`Signed ${prospect.name}`, `Signed to ${ownedLabel.name} (${labelSplit}/${artistSplit} split).`);
  closeModal(); saveCurrentSlot(); renderAll();
  showToast(`Signed ${prospect.name}!`);
}

function toggleRosterAutoRelease(idx) {
  const artist = state.industry.ownedLabel?.roster[idx];
  if (!artist) return;
  artist.autoReleaseEnabled = artist.autoReleaseEnabled === false;
  saveCurrentSlot(); renderAll();
  showToast(`${artist.name} auto-releases ${artist.autoReleaseEnabled ? 'enabled' : 'paused'}.`);
}

function updateRosterPromo(idx) {
  const ownedLabel = state.industry.ownedLabel;
  const artist = ownedLabel?.roster[idx];
  if (!artist) return;
  const promoBudget = Number(document.getElementById(`rosterPromoBudget_${idx}`).value);
  const promoCadence = document.getElementById(`rosterPromoCadence_${idx}`).value;
  if (state.artist.cash < promoBudget) return showToast(`Need ${fmtMoney(promoBudget)}.`);
  state.artist.cash -= promoBudget;
  artist.promoBudget = promoBudget; artist.promoCadence = promoCadence;
  artist.promoActive = promoBudget > 0;
  artist.promoNextPaymentDate = promoBudget > 0 ? getRosterPromoNextDate(state.meta.date, promoCadence) : null;
  ownedLabel.totalProfit -= promoBudget;
  saveCurrentSlot(); renderAll();
  showToast(promoBudget ? `${artist.name} promo live!` : `${artist.name} promo stopped.`);
}

function openRosterReleaseModal(idx, format) {
  const artist = state.industry.ownedLabel?.roster[idx];
  if (!artist) return;
  openModal(`
    <h2 style="margin-bottom:6px;">Manual ${format} Release · ${esc(artist.name)}</h2>
    <p class="muted" style="font-size:0.84rem; margin-bottom:14px;">This release boosts ${esc(artist.name)}'s streams and enters the Billboard charts.</p>
    <div style="margin-bottom:16px;"><label for="rosterReleaseTitle">Release title</label><input id="rosterReleaseTitle" maxlength="80" placeholder="${format} title" /></div>
    <div style="display:flex; gap:10px; justify-content:flex-end;">
      <button class="btn btn-ghost" onclick="closeModal()">Cancel</button>
      <button class="btn" onclick="releaseRosterProject(${idx}, '${format}')">Release ${format} →</button>
    </div>
  `);
}

function releaseRosterProject(idx, format) {
  const artist = state.industry.ownedLabel?.roster[idx];
  const title = document.getElementById('rosterReleaseTitle').value.trim();
  if (!artist || !title) return showToast('Enter a release title.');
  createRosterRelease(artist, format, title, false);
  closeModal(); saveCurrentSlot(); renderAll();
  showToast(`${artist.name} released "${title}"!`);
}

function setCeoBudget(field, val) {
  state.industry.ownedLabel[field] = Math.max(0, Number(val) || 0);
  saveCurrentSlot(); renderAll();
}

function submitForAward(awardId) {
  if (state.catalog.albums.length === 0 && state.catalog.tracks.length === 0) return showToast('Release music first!');
  const key = awardId + '_' + state.meta.year;
  if (state.industry.submittedAwards[key]) return showToast('Already submitted for ' + state.meta.year + '!');
  state.industry.submittedAwards[key] = true;
  const topTrack = state.catalog.tracks[0];
  const won = (topTrack.peakHot100 && topTrack.peakHot100 <= 20) || state.artist.popularity >= 45 || Math.random() > 0.45;
  if (won) {
    const labelMap = { grammy: 'Grammy Award', vma: 'MTV VMA', ama: 'American Music Award', bbma: 'Billboard Music Award' };
    state.industry.awardsWon.unshift({ show: labelMap[awardId], work: topTrack.title, year: state.meta.year });
    state.artist.prestige = clamp(state.artist.prestige + 6, 0, 100);
    addCareerLog(`Won ${labelMap[awardId]}!`, `"${topTrack.title}" took home major hardware.`);
    showToast(`🏆 WINNER! ${labelMap[awardId]} for "${topTrack.title}"!`);
  } else showToast('Submitted FYC! Tough competition—no win this cycle.');
  saveCurrentSlot(); renderAll();
}

function upgradeSecurity(type) {
  const s = state.industry.security;
  if (type === 'enc' && s.encryption < 2) { if (state.artist.cash < 5000) return showToast('Need $5K.'); state.artist.cash -= 5000; s.encryption += 1; }
  else if (type === '2fa' && !s.twoFA) { if (state.artist.cash < 2000) return showToast('Need $2K.'); state.artist.cash -= 2000; s.twoFA = true; }
  else if (type === 'vault' && !s.vault) { if (state.artist.cash < 25000) return showToast('Need $25K.'); state.artist.cash -= 25000; s.vault = true; }
  saveCurrentSlot(); renderAll(); showToast('Drive Security upgraded!');
}

function buyDeepWeb(kind) {
  if (kind === 'bots') {
    if (state.artist.cash < 8000) return showToast('Need $8K.');
    state.artist.cash -= 8000; state.industry.deepWeb.bots += 35000;
    state.industry.deepWeb.suspicion = clamp(state.industry.deepWeb.suspicion + 22, 0, 100);
  } else {
    if (state.artist.cash < 15000) return showToast('Need $15K.');
    state.artist.cash -= 15000; state.industry.deepWeb.payola += 25;
    state.industry.deepWeb.suspicion = clamp(state.industry.deepWeb.suspicion + 18, 0, 100);
  }
  saveCurrentSlot(); renderAll(); showToast('Deep Web campaign active.');
}

function stopDeepWeb() {
  state.industry.deepWeb.bots = 0; state.industry.deepWeb.payola = 0;
  saveCurrentSlot(); renderAll(); showToast('Stopped bots & shadow payola.');
}

function startHiatus(months) {
  advanceDays(months * 28, true);
  state.artist.energy = 100;
  state.meta.hiatusMultiplier = months >= 12 ? 1.65 : 1.35;
  state.artist.hype = clamp(state.artist.hype + (months >= 12 ? 32 : 18), 0, 100);
  addCareerLog(`Returned from ${months}-Month Hiatus`, `Comeback surge active!`);
  saveCurrentSlot(); renderAll();
  showToast('Welcome back! Comeback Era hype surge active!');
}

