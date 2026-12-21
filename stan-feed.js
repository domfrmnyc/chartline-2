// ============================================================
// CHARTLINE — AI-POWERED X (TWITTER) SIMULATOR (stan-feed.js)
// Load AFTER core-bus.js and apps-ui.js.
// NO API KEYS in game files — calls your backend server only.
// ============================================================
(function () {
  'use strict';
  if (window.CLStanFeed) return;

  // Your exact Giphy reaction GIFs (add more keys/URLs here anytime!)
  const BASE_GIFS = {
    tired: 'https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExOHYxaHJ4bzVnZTRlenhmdGN2MXQ1bnE4bXpqcWIzeWNybHl1dDAxcSZlcD12MV9naWZzX3NlYXJjaCZjdD1n/CWcX5y4VHbffnkIry2/giphy.gif',
    reaction: 'https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExOHYxaHJ4bzVnZTRlenhmdGN2MXQ1bnE4bXpqcWIzeWNybHl1dDAxcSZlcD12MV9naWZzX3NlYXJjaCZjdD1n/B0TudeElIBHiP3tAVd/giphy.gif',
    okay: 'https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExOHYxaHJ4bzVnZTRlenhmdGN2MXQ1bnE4bXpqcWIzeWNybHl1dDAxcSZlcD12MV9naWZzX3NlYXJjaCZjdD1n/A8W98zpQUlbqjvfgxK/giphy.gif',
    stan: 'https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExOHYxaHJ4bzVnZTRlenhmdGN2MXQ1bnE4bXpqcWIzeWNybHl1dDAxcSZlcD12MV9naWZzX3NlYXJjaCZjdD1n/nxVnFXBsfqZVT0InEI/giphy.gif'
  };
  const GIF_LABELS = {
    tired: 'Tired at work',
    reaction: 'Twitter reaction',
    okay: 'Going to be okay',
    stan: 'Stan reaction'
  };
  function getGifs() {
    return (window.CLStanGifs && typeof window.CLStanGifs === 'object')
      ? { ...BASE_GIFS, ...window.CLStanGifs }
      : BASE_GIFS;
  }
  function gifKeys() { return Object.keys(getGifs()); }

  // 10 distinct fictional accounts with personalities & fandom loyalties
  const ACCOUNTS = [
    { name: 'Chart Desk', handle: 'chartdesk', role: 'news', color: '#1d9bf0', verified: true, loyalty: 'neutral', bio: 'Crisp chart reporter. Quotes ONLY verified numbers from game data.' },
    { name: 'Pop Era Files', handle: 'poperafiles', role: 'stan', color: '#ec4899', verified: false, loyalty: 'player', bio: 'Ride-or-die player stan account. Hypes aesthetics, visuals, and defends the era playfully.' },
    { name: 'RivalHiveHQ', handle: 'rivalhivehq', role: 'rival', color: '#ef4444', verified: false, loyalty: 'rival', bio: 'Cheeky rival fandom account. Friendly chart comparisons and playful stan rivalry banter.' },
    { name: 'Album Enjoyer', handle: 'albumenjoyer', role: 'critic', color: '#8b5cf6', verified: false, loyalty: 'neutral', bio: 'Album-sequencing & deep-cut nerd. Dry humor, appreciates cohesion and production.' },
    { name: 'Tour Updates', handle: 'tourupdates', role: 'tour', color: '#10b981', verified: true, loyalty: 'neutral', bio: 'Live-show tracker obsessed with setlists, crowd clips, ticket queues, and stage production.' },
    { name: 'Bridge Enthusiast', handle: 'bridgehours', role: 'stan', color: '#f59e0b', verified: false, loyalty: 'player', bio: 'Dramatic 2am listener obsessed with bridges, outros, vocals, and screaming lyrics in the car.' },
    { name: 'Industry Notes', handle: 'industrynotes', role: 'news', color: '#6366f1', verified: true, loyalty: 'neutral', bio: 'Wry music-business watcher covering labels, merch drops, deluxes, and fictional legal filings.' },
    { name: 'Late Night Listener', handle: 'latenightlisten', role: 'stan', color: '#a855f7', verified: false, loyalty: 'casual', bio: 'Chill casual listener giving honest first-listen playlist reactions.' },
    { name: 'Vinyl & Variants', handle: 'vinylvariants', role: 'collector', color: '#f97316', verified: false, loyalty: 'casual', bio: 'Physical-media collector joking about signed vinyls, CD variants, and shipping boxes.' },
    { name: 'Stan Debate Club', handle: 'standebateclub', role: 'stan', color: '#06b6d4', verified: false, loyalty: 'neutral', bio: 'Instigator hosting fun chart debates, single-choice arguments, and friendly era polls.' }
  ];

  const DEFAULT_BACKEND_URL = 'http://localhost:8787';
  const WEEKLY_FREE_CREDITS = 20;
  const COST_BATCH_10 = 1;
  const COST_MAJOR_EVENT = 2;

  let view = {
    tab: 'For you', gif: null, picker: false, target: null, thread: null,
    filterHandle: null, draft: '', settingsOpen: false, busy: false, busyLabel: '', healthStatus: ''
  };
  let generator = null;
  let displayedState = null;

  const safe = x => String(x ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const short = x => {
    const n = Number(x || 0);
    if (n >= 1e9) return (n / 1e9).toFixed(1) + 'B';
    if (n >= 1e6) return (n / 1e6).toFixed(1) + 'M';
    if (n >= 1e3) return (n / 1e3).toFixed(1) + 'K';
    return String(Math.round(n));
  };
  const current = () => (typeof state !== 'undefined' ? state : null);
  const save = () => { if (typeof saveCurrentSlot === 'function') saveCurrentSlot(); };
  const redraw = () => { if (typeof renderAll === 'function') renderAll(); };
  const toast = m => { if (typeof showToast === 'function') showToast(m); };

  function cleanBackendUrl(url) {
    const s = String(url || '').trim().replace(/\/+$/, '');
    return /^https?:\/\//i.test(s) ? s : DEFAULT_BACKEND_URL;
  }

  function ensure(s) {
    if (!s || !s.industry) return null;
    const f = s.industry.stanFeed ||= {
      version: 2, next: 1, posts: [], seen: [], lastWeek: null, likes: {}, reposts: {}, following: {}
    };
    f.version = Math.max(f.version || 1, 2);
    f.posts ||= []; f.seen ||= []; f.likes ||= {}; f.reposts ||= {}; f.following ||= {}; f.next ||= 1;
    if (typeof f.credits !== 'number' || !Number.isFinite(f.credits)) f.credits = WEEKLY_FREE_CREDITS;
    if (typeof f.creditsWeek !== 'number') f.creditsWeek = s.meta?.week || 1;
    f.creditsSpentTotal ||= 0;
    f.aiEnabled = f.aiEnabled !== false;
    f.backendUrl = cleanBackendUrl(f.backendUrl || DEFAULT_BACKEND_URL);
    f.lastSource ||= 'local';
    f.lastAiError ||= '';

    const wk = s.meta?.week || 1;
    if (f.creditsWeek !== wk) { f.credits = WEEKLY_FREE_CREDITS; f.creditsWeek = wk; }
    return f;
  }

  function playerHandle() {
    return String(current()?.artist?.name || 'artist').replace(/[^a-zA-Z0-9_]/g, '').slice(0, 20) || 'artist';
  }

  function findAccount(h) {
    const low = String(h || '').replace(/^@/, '').toLowerCase();
    return ACCOUNTS.find(a => a.handle.toLowerCase() === low) || null;
  }

  function addPost(s, account, text, opts = {}) {
    const f = ensure(s); if (!f) return null;
    const isArr = Array.isArray(account);
    const name = isArr ? account[0] : account.name;
    const handle = isArr ? account[1] : account.handle;
    const role = isArr ? account[2] : account.role;
    const color = isArr ? account[3] : account.color;
    const verified = isArr ? (role === 'news' || role === 'tour' || !!opts.you) : !!account.verified;
    const id = f.next++;
    const cleanText = String(text || '').trim().slice(0, 280);
    const gifs = getGifs();
    const validGif = opts.gif && gifs[opts.gif] ? opts.gif : null;
    if (!cleanText && !validGif) return null;

    const p = {
      id, name, handle, role, color, verified, text: cleanText, week: s.meta?.week || 1,
      likes: opts.you ? 0 : (120 + ((id * 7919) % 24000) + Math.round((s.artist?.popularity || 10) * 60)),
      replies: 0,
      reposts: opts.you ? 0 : (12 + (id % 620)),
      gif: validGif, parent: opts.parent || null, quote: opts.quote || null,
      you: !!opts.you, ai: !!opts.ai, tag: opts.tag || null
    };
    f.posts.unshift(p);
    if (p.parent) {
      const par = f.posts.find(q => q.id === p.parent);
      if (par) par.replies = (par.replies || 0) + 1;
    }
    f.posts = f.posts.slice(0, 200);
    return p;
  }

  // Only verified live game data is sent to the backend
  function buildGameContext(s) {
    const a = s.artist || {}, i = s.industry || {}, cat = s.catalog || {}, f = ensure(s);
    const hotPlayer = (i.hot100 || []).filter(x => x.isPlayer).slice(0, 4).map(x => ({
      title: x.title, position: x.position, peak: x.peak, lastWeek: x.lastWeek, woc: x.woc,
      points: x.pts, weekStreams: x.streams, weekSales: x.sales
    }));
    const rivalTop = (i.hot100 || []).find(x => !x.isPlayer) || null;
    const bbPlayer = (i.bb200 || []).filter(x => x.isPlayer).slice(0, 3).map(x => ({
      title: x.title, position: x.position, peak: x.peak, units: x.units, woc: x.woc
    }));
    const topTracks = [...(cat.tracks || [])].sort((x, y) => (y.totalStreams || 0) - (x.totalStreams || 0)).slice(0, 5).map(t => ({
      title: t.title, type: t.type, featuredArtist: t.featuredArtist || null, quality: t.quality,
      totalStreams: t.totalStreams || 0, lastClosedWeekStreams: t.lastClosedWeekStreams || 0,
      totalSales: t.totalSales || 0, peakHot100: t.peakHot100 || null, certs: t.certs || []
    }));
    const topAlbums = (cat.albums || []).slice(0, 3).map(al => ({
      title: al.title, format: al.format || 'Album', eraName: al.eraName || null,
      quality: al.quality, totalStreams: al.totalStreams || 0, totalUnits: al.totalUnits || 0,
      peakBB200: al.peakBB200 || null, deluxeAdded: !!al.deluxeAdded
    }));
    const tour = i.worldTour || i.activeTour || null;
    const activeTour = tour ? {
      name: tour.name, region: tour.region || 'World', stage: tour.stage || 'active',
      showsCompleted: tour.showsCompleted || 0, totalShows: tour.totalShows || 0,
      totalTicketsSold: tour.totalTicketsSold || 0, grossRevenue: tour.grossRevenue || 0
    } : null;
    const legalCases = (i.legal?.activeCases || []).slice(0, 3).map(c => ({ title: c.title || 'Pending Fictional Case', status: c.status || 'active' }));
    const activeBeef = i.beef?.active?.rival ? { rival: i.beef.active.rival, heat: i.beef.active.heat || null } : null;

    return {
      artist: {
        name: a.name || 'Artist', genre: a.genre || 'Pop', fandom: a.fandom || 'Fans',
        popularity: a.popularity || 0, hype: a.hype || 0, reputation: a.reputation || 50,
        monthlyListeners: a.monthlyListeners || 0, fans: a.fans || 0, eraName: s.meta?.eraName || 'Debut Era',
        label: i.labelContract ? i.labelContract.name : (i.ownedLabel ? i.ownedLabel.name : 'Independent')
      },
      meta: { year: s.meta?.year || 2027, week: s.meta?.week || 1, date: s.meta?.date || '' },
      facts: {
        hot100Player: hotPlayer,
        topRivalSong: rivalTop ? { title: rivalTop.title, artist: rivalTop.artist, position: rivalTop.position, points: rivalTop.pts } : null,
        bb200Player: bbPlayer,
        topTracks, topAlbums, activeTour, legalCases, activeBeef,
        rivalName: activeBeef?.rival || rivalTop?.artist || 'the current #1 rival',
        recentAwards: (i.awardsWon || []).slice(0, 3).map(w => `${w.show} (${w.year}) — ${w.work}`),
        recentEvents: (i.careerLog || []).filter(l => l.title && l.title !== 'Career Launched').slice(0, 6).map(l => ({ title: l.title, desc: String(l.desc || '').slice(0, 140) }))
      },
      recentPosts: (f?.posts || []).slice(0, 10).map(p => ({ ref: `post:${p.id}`, handle: p.handle, name: p.name, text: p.text, isPlayer: !!p.you })),
      accounts: ACCOUNTS.map(ac => ({ handle: ac.handle, name: ac.name, role: ac.role, loyalty: ac.loyalty, bio: ac.bio })),
      allowedGifs: gifKeys().map(k => ({ key: k, meaning: GIF_LABELS[k] || k }))
    };
  }

  function detectMajorEvent(s) {
    const i = s.industry || {}, cat = s.catalog || {};
    if (i.beef?.active?.rival) return { key: `beef:${i.beef.active.rival}`, kind: 'beef', subject: i.beef.active.rival, tag: 'BeefWatch' };
    if (i.legal?.activeCases?.[0]?.title) return { key: `legal:${i.legal.activeCases[0].title}`, kind: 'legal', subject: i.legal.activeCases[0].title, tag: 'IndustryNews' };
    const hot = (i.hot100 || []).find(x => x.isPlayer && x.position <= 10);
    if (hot) return { key: `hot:${hot.title}:${hot.position}`, kind: 'chart', subject: hot.title, position: hot.position, tag: 'Hot100' };
    const bb = (i.bb200 || []).find(x => x.isPlayer && x.position <= 10);
    if (bb) return { key: `bb:${bb.title}:${bb.position}`, kind: 'album', subject: bb.title, position: bb.position, tag: 'Billboard200' };
    const tour = i.worldTour || i.activeTour;
    if (tour?.name) return { key: `tour:${tour.name}`, kind: 'tour', subject: tour.name, tag: 'TourLife' };
    if (cat.tracks?.[0]) return { key: `track:${cat.tracks[0].title}`, kind: 'release', subject: cat.tracks[0].title, tag: 'NewMusic' };
    return { key: 'intro', kind: 'intro', subject: s.artist?.name || 'the artist', tag: 'MusicTalk' };
  }

  function buildEventList(s) {
    const i = s.industry || {}, a = s.artist || {}, out = [];
    if (i.beef?.active?.rival) out.push({ key: 'beef:' + i.beef.active.rival, kind: 'beef', subject: i.beef.active.rival, tag: 'BeefWatch' });
    const chart = (i.hot100 || []).find(x => x.isPlayer);
    if (chart?.title) out.push({ key: `chart:${chart.title}:${chart.position}`, kind: 'chart', subject: chart.title, position: chart.position, tag: 'Hot100' });
    const alb = (i.bb200 || []).find(x => x.isPlayer);
    if (alb?.title) out.push({ key: `alb:${alb.title}:${alb.position}`, kind: 'album', subject: alb.title, position: alb.position, tag: 'Billboard200' });
    const tour = i.worldTour || i.activeTour;
    if (tour?.name) out.push({ key: 'tour:' + tour.name, kind: 'tour', subject: tour.name, tag: 'TourLife' });
    if (i.legal?.activeCases?.[0]?.title) out.push({ key: 'legal:' + i.legal.activeCases[0].title, kind: 'legal', subject: i.legal.activeCases[0].title, tag: 'IndustryNews' });
    for (const log of (i.careerLog || []).slice(0, 8)) {
      if (log.title && log.title !== 'Career Launched') out.push({ key: `log:${log.date}:${log.title}`, kind: 'log', subject: log.title, tag: 'CareerUpdates' });
    }
    if (!out.length) out.push({ key: 'intro', kind: 'intro', subject: a.name || 'the artist', tag: 'MusicTalk' });
    return out;
  }

  // Free local fallback generator (used when out of credits or backend offline)
  function localGeneratePosts(s, mode) {
    const ctx = buildGameContext(s);
    const a = ctx.artist, f = ctx.facts, ev = detectMajorEvent(s);
    const leadSong = f.topTracks[0]?.title || f.hot100Player[0]?.title || 'the new single';
    const leadAlb = f.topAlbums[0]?.title || f.bb200Player[0]?.title || a.eraName;
    const rival = f.rivalName;
    const hot = f.hot100Player[0], bb = f.bb200Player[0];

    if (mode === 'event') {
      const threads = {
        beef: [
          { h: 'chartdesk', k: 'tweet', t: `TIMELINE WATCH: ${a.name} and ${rival} fandoms are both trending tonight as the rivalry heats up.`, g: 'reaction' },
          { h: 'poperafiles', k: 'quote', r: 'batch:0', t: `all we did was mind our business and stream ${leadSong}!! ${a.fandom} staying unbothered tbh`, g: 'okay' },
          { h: 'rivalhivehq', k: 'reply', r: 'batch:0', t: `mind your business?? be serious 😭 wait till next tracking week`, g: 'stan' },
          { h: 'standebateclub', k: 'quote', r: 'batch:0', t: `two fandoms typing paragraphs at midnight is peak music twitter`, g: 'tired' },
          { h: 'bridgehours', k: 'reply', r: 'batch:1', t: `meanwhile i'm still levitating to the bridge on ${leadSong}`, g: 'okay' },
          { h: 'albumenjoyer', k: 'tweet', t: `drama aside, friendly rivalry always pushes better eras. we win either way.`, g: null }
        ],
        legal: [
          { h: 'industrynotes', k: 'tweet', t: `Industry note: fictional case “${ev.subject}” is currently active for ${a.name}. Waiting on official updates.`, g: 'reaction' },
          { h: 'poperafiles', k: 'quote', r: 'batch:0', t: `${a.fandom} breathe!! we're going to be okay, just keep streaming ${leadSong} in peace`, g: 'okay' },
          { h: 'rivalhivehq', k: 'reply', r: 'batch:0', t: `not the courtroom subplot starting mid-rollout… lawyers clocked in early`, g: 'tired' },
          { h: 'chartdesk', k: 'tweet', t: `${a.name} currently holds ${short(a.monthlyListeners)} monthly listeners and ${short(a.fans)} ${a.fandom}.`, g: null },
          { h: 'latenightlisten', k: 'reply', r: 'batch:3', t: `me clocking in just to follow music news every single week`, g: 'tired' },
          { h: 'standebateclub', k: 'quote', r: 'batch:0', t: `who had a whole legal arc on their ${ctx.meta.year} bingo card??`, g: 'stan' }
        ],
        chart: [
          { h: 'chartdesk', k: 'tweet', t: `HOT 100: “${hot.title}” by ${a.name} is #${hot.position} (peak #${hot.peak}, ${hot.woc} wk(s), ${short(hot.weekStreams)} weekly streams).`, g: 'stan' },
          { h: 'poperafiles', k: 'quote', r: 'batch:0', t: `OH WE ARE SO UP!! #${hot.position} ON THE HOT 100!! ${a.fandom} really did that`, g: 'stan' },
          { h: 'rivalhivehq', k: 'reply', r: 'batch:0', t: `cute week! let's check back next Friday when ${rival}'s fans wake up`, g: 'reaction' },
          { h: 'bridgehours', k: 'reply', r: 'batch:0', t: `that hook had no business being that addictive, deserved!!`, g: 'okay' },
          { h: 'vinylvariants', k: 'quote', r: 'batch:0', t: `if a signed CD drops before Friday this chart race is actually locked`, g: 'tired' },
          { h: 'tourupdates', k: 'tweet', t: `hearing “${hot.title}” scream-sung by a packed crowd is going to hit DIFFERENT`, g: null }
        ],
        album: [
          { h: 'chartdesk', k: 'tweet', t: `BILLBOARD 200: “${bb.title}” by ${a.name} lands at #${bb.position} (peak #${bb.peak}, ${short(bb.units)} units).`, g: 'stan' },
          { h: 'albumenjoyer', k: 'quote', r: 'batch:0', t: `real album listeners still exist!! cohesive tracklists always age best.`, g: 'okay' },
          { h: 'vinylvariants', k: 'reply', r: 'batch:0', t: `my bank account after one more variant for “${bb.title}”`, g: 'tired' },
          { h: 'poperafiles', k: 'tweet', t: `${a.fandom} really carried ${bb.title} straight to #${bb.position}! ${a.eraName} forever.`, g: 'stan' },
          { h: 'rivalhivehq', k: 'reply', r: 'batch:3', t: `let's check the chart stability in a month 👀`, g: 'reaction' },
          { h: 'standebateclub', k: 'quote', r: 'batch:0', t: `drop your #1 deep cut from “${bb.title}” right now, no basic answers`, g: null }
        ],
        tour: [
          { h: 'tourupdates', k: 'tweet', t: `TOUR WATCH: “${f.activeTour.name}” (${f.activeTour.region}) — ${f.activeTour.showsCompleted}/${f.activeTour.totalShows} shows done, ${short(f.activeTour.grossRevenue)} gross.`, g: 'stan' },
          { h: 'poperafiles', k: 'quote', r: 'batch:0', t: `every single clip from ${f.activeTour.name} gives me chills!!`, g: 'okay' },
          { h: 'latenightlisten', k: 'reply', r: 'batch:0', t: `me fighting the ticket queue at work pretending to take notes`, g: 'tired' },
          { h: 'rivalhivehq', k: 'reply', r: 'batch:0', t: `nice staging! still think my fave's tour visuals edge it out slightly`, g: 'reaction' },
          { h: 'bridgehours', k: 'quote', r: 'batch:0', t: `if ${leadSong} stays on the setlist i am losing my voice in the nosebleeds`, g: 'stan' },
          { h: 'industrynotes', k: 'tweet', t: `solid boxscore momentum for ${a.name}. touring keeps an era alive way past debut week.`, g: null }
        ]
      };
      return (threads[ev.kind] || [
        { h: 'chartdesk', k: 'tweet', t: `${a.name} update: “${ev.subject}” is trending (${short(a.monthlyListeners)} monthly listeners, ${short(a.fans)} ${a.fandom}).`, g: null },
        { h: 'poperafiles', k: 'quote', r: 'batch:0', t: `we are locked in for ${a.eraName}!!`, g: 'stan' },
        { h: 'rivalhivehq', k: 'reply', r: 'batch:0', t: `alright let's see how the numbers hold past week one`, g: 'reaction' },
        { h: 'albumenjoyer', k: 'reply', r: 'batch:0', t: `watching how this rollout plays out in ${ctx.meta.year}.`, g: 'okay' },
        { h: 'bridgehours', k: 'tweet', t: `still replaying ${leadSong} on loop on the way home`, g: 'tired' },
        { h: 'standebateclub', k: 'quote', r: 'batch:0', t: `club single, ballad, or deluxe next? pick one`, g: 'reaction' }
      ]).map(x => ({ accountHandle: x.h, kind: x.k, targetPostRef: x.r || null, text: x.t, gif: x.g }));
    }

    const prevRef = ctx.recentPosts[0]?.ref || null;
    return [
      { accountHandle: 'chartdesk', kind: 'tweet', targetPostRef: null, text: hot ? `Hot 100 check: “${hot.title}” by ${a.name} sits at #${hot.position} (${short(hot.weekStreams)} weekly streams).` : `${a.name} sits at ${short(a.monthlyListeners)} monthly listeners and ${short(a.fans)} ${a.fandom} in Week ${ctx.meta.week}.`, gif: null },
      { accountHandle: 'poperafiles', kind: 'quote', targetPostRef: 'batch:0', text: `${a.fandom} waking up grateful during ${a.eraName}!!`, gif: 'stan' },
      { accountHandle: 'rivalhivehq', kind: 'reply', targetPostRef: 'batch:0', text: `cute stats! wait till ${rival}'s next push though 👀`, gif: 'reaction' },
      { accountHandle: 'albumenjoyer', kind: 'tweet', targetPostRef: null, text: `spun “${leadAlb}” front to back again — the tracklist flow really holds up.`, gif: 'okay' },
      { accountHandle: 'bridgehours', kind: 'reply', targetPostRef: 'batch:3', text: `everyone ignores transitions when they're too busy refreshing charts`, gif: null },
      { accountHandle: 'vinylvariants', kind: 'tweet', targetPostRef: null, text: `me after my shift swearing i won't buy another variant if ${a.name} drops one`, gif: 'tired' },
      { accountHandle: 'tourupdates', kind: 'tweet', targetPostRef: null, text: f.activeTour ? `${f.activeTour.name}: ${f.activeTour.showsCompleted}/${f.activeTour.totalShows} dates played (${short(f.activeTour.grossRevenue)} gross).` : `already bracing for the ticket queue whenever ${a.name} announces tour dates.`, gif: null },
      { accountHandle: 'industrynotes', kind: 'tweet', targetPostRef: null, text: `label desk: ${a.name} moving under ${a.label}. pacing matters way more than panic-dropping.`, gif: null },
      { accountHandle: 'latenightlisten', kind: 'quote', targetPostRef: prevRef || 'batch:0', text: `ok wait “${leadSong}” actually hits crazy at midnight, i get it now`, gif: 'stan' },
      { accountHandle: 'standebateclub', kind: 'tweet', targetPostRef: null, text: `unpopular opinion check: what song from ${a.name} deserved way more hype as a single?`, gif: 'reaction' }
    ];
  }

  function applyGeneratedPosts(s, rawPosts, source, tag = null) {
    const f = ensure(s); if (!f || !Array.isArray(rawPosts)) return 0;
    const refs = [];
    let count = 0;
    for (let idx = 0; idx < rawPosts.length; idx++) {
      const item = rawPosts[idx];
      if (!item || !item.text) continue;
      const acct = findAccount(item.accountHandle) || ACCOUNTS[idx % ACCOUNTS.length];
      let parentId = null, quoteId = null;
      // Resolve references against this batch or the saved timeline.
      const ref = String(item.targetPostRef ?? item.targetRef ?? item.replyTo ?? '').trim();
      const batchMatch = /^batch:(\d+)$/.exec(ref);
      const postMatch = /^post:(\d+)$/.exec(ref);
      let targetId = null;
      if (batchMatch) targetId = refs[Number(batchMatch[1])]?.id ?? null;
      else if (postMatch) {
        const id = Number(postMatch[1]);
        if (f.posts.some(p => Number(p.id) === id)) targetId = id;
      }
      const kind = String(item.kind || 'tweet').toLowerCase();
      // Gemini occasionally omits a reply reference. Attach to the first
      // successfully created post in this batch so the conversation stays visible.
      if ((kind === 'reply' || kind === 'quote') && targetId === null) {
        targetId = refs.find(p => p && p.id != null)?.id ?? null;
      }
      if (kind === 'reply') parentId = targetId;
      else if (kind === 'quote') quoteId = targetId;

      const p = addPost(s, acct, item.text, { gif: item.gif, parent: parentId, quote: quoteId, ai: source === 'gemini', tag });
      refs[idx] = p;
      if (p) count++;
    }
    if (count > 0) f.lastSource = source;
    return count;
  }

  async function callBackendGenerate(s, mode, replyRequest = null) {
    const f = ensure(s);
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 30000);
    try {
      const res = await fetch(`${cleanBackendUrl(f.backendUrl)}/api/stan/generate`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ mode, context: { ...buildGameContext(s), ...(replyRequest ? { replyRequest } : {}) } }),
        signal: ctrl.signal
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || `Backend HTTP ${res.status}`);
      if (!Array.isArray(data.posts) || !data.posts.length) throw new Error('No posts returned.');
      return data;
    } finally { clearTimeout(timer); }
  }

  async function runGeneration(mode) {
    const s = current(), f = ensure(s);
    if (!s || !f || view.busy) return;
    const cost = mode === 'event' ? COST_MAJOR_EVENT : COST_BATCH_10;

    if (!f.aiEnabled || f.credits < cost || !f.backendUrl) {
      const msg = !f.aiEnabled
        ? 'AI disabled — posted local templates (0 credits used).'
        : f.credits < cost
          ? `Out of weekly AI credits (${f.credits}/${WEEKLY_FREE_CREDITS}) — using local templates.`
          : 'No backend URL configured — using local templates.';
      applyGeneratedPosts(s, localGeneratePosts(s, mode), 'local', mode === 'event' ? 'MajorEvent' : 'Batch10');
      f.lastAiError = '';
      save(); redraw(); toast(msg);
      return;
    }

    view.busy = true;
    view.busyLabel = mode === 'event' ? 'Gemini writing event conversation...' : 'Gemini writing 10 stan posts...';
    redraw();
    try {
      const data = await callBackendGenerate(s, mode);
      if (current() !== s) return;
      const n = applyGeneratedPosts(s, data.posts, 'gemini', mode === 'event' ? 'MajorEvent' : 'Batch10');
      if (n > 0) {
        f.credits = Math.max(0, f.credits - cost);
        f.creditsSpentTotal = (f.creditsSpentTotal || 0) + cost;
        f.lastAiError = '';
        toast(`✨ Gemini generated ${n} posts (-${cost} credit${cost > 1 ? 's' : ''} · ${f.credits} left)`);
      }
    } catch (err) {
      if (current() !== s) return;
      f.lastAiError = String(err.message || 'Backend offline').slice(0, 140);
      applyGeneratedPosts(s, localGeneratePosts(s, mode), 'local', mode === 'event' ? 'MajorEvent' : 'Batch10');
      toast('Backend unreachable — used local templates (0 credits charged).');
    } finally {
      view.busy = false; view.busyLabel = '';
      save(); redraw();
    }
  }

  const generateBatch = () => runGeneration('batch');
  const generateMajorEvent = () => runGeneration('event');

  // Weekly automatic refresh (free + resets AI credits to 20)
  function tick(s) {
    const f = ensure(s); if (!f || f.lastWeek === s.meta?.week) return;
    f.lastWeek = s.meta.week;
    f.credits = WEEKLY_FREE_CREDITS;
    f.creditsWeek = s.meta.week;

    const list = buildEventList(s);
    const fresh = list.filter(e => !f.seen.includes(e.key));
    const e = fresh[0] || list[s.meta.week % list.length];
    if (!e) return;
    const root = addPost(s, ACCOUNTS[e.kind === 'tour' ? 4 : 0],
      e.kind === 'chart' ? `Hot 100 watch: “${e.subject}” by ${s.artist.name} is #${e.position} this week.`
        : e.kind === 'album' ? `Billboard 200: “${e.subject}” by ${s.artist.name} holds #${e.position}.`
        : e.kind === 'tour' ? `${s.artist.name}'s “${e.subject}” is buzzing on the timeline.`
        : e.kind === 'beef' ? `${s.artist.name} and ${e.subject} fandoms are both trending tonight.`
        : e.kind === 'legal' ? `Industry watch: fictional case “${e.subject}” is active.`
        : `${s.artist.name} — ${e.subject}.`,
      { gif: e.kind === 'beef' || e.kind === 'legal' ? 'reaction' : 'stan', tag: e.tag }
    );
    if (root) {
      addPost(s, ACCOUNTS[1], `we're going to be okay AND we're streaming every day!!`, { quote: root.id, gif: 'okay' });
      addPost(s, ACCOUNTS[2], `let's see how next Friday looks before celebrating 👀`, { parent: root.id, gif: 'reaction' });
    }
    f.seen = [...f.seen, e.key].slice(-250);
  }

  function capture() { const el = document.getElementById('clsf-draft'); if (el) view.draft = el.value; }
  function change(tab) { capture(); view.tab = tab; view.thread = null; view.filterHandle = null; redraw(); }
  function thread(id) {
    capture();
    view.thread = id == null ? null : Number(id);
    view.filterHandle = null;
    view.settingsOpen = false;
    redraw();
  }

  // Show ancestors first, then the full reply tree and associated quote posts.
  // A quote is a separate post, but its replies can still be viewed from here.
  function threadPosts(posts, selectedId) {
    const byId = new Map(posts.map(p => [Number(p.id), p]));
    const selected = byId.get(Number(selectedId));
    if (!selected) return [];
    const ancestors = [];
    const visited = new Set([Number(selected.id)]);
    let p = selected;
    while (p.parent != null) {
      const id = Number(p.parent);
      if (visited.has(id) || !byId.has(id)) break;
      visited.add(id);
      p = byId.get(id);
      ancestors.unshift(p);
    }
    const result = [...ancestors, selected];
    const queue = [Number(selected.id)];
    const chronological = [...posts].reverse();
    while (queue.length) {
      const id = queue.shift();
      for (const child of chronological) {
        const cid = Number(child.id);
        if (visited.has(cid)) continue;
        const isReply = child.parent != null && Number(child.parent) === id;
        const isQuote = child.quote != null && Number(child.quote) === id;
        if (!isReply && !isQuote) continue;
        visited.add(cid);
        result.push(child);
        queue.push(cid);
      }
    }
    return result;
  }

  function directReplyCount(posts, id) {
    return posts.filter(p => p.parent != null && Number(p.parent) === Number(id)).length;
  }
  function filterAccount(h) { capture(); view.filterHandle = view.filterHandle === h ? null : h; view.thread = null; redraw(); }
  function picker() { capture(); view.picker = !view.picker; redraw(); }
  function gif(k) { capture(); view.gif = getGifs()[k] ? k : null; view.picker = false; redraw(); }
  function target(id, mode) {
    capture(); const f = ensure(current());
    if (!f || !f.posts.some(p => p.id === id)) return;
    view.target = { id, mode }; view.draft = ''; redraw();
    document.getElementById('clsf-draft')?.focus();
  }
  function cancel() { capture(); view.target = null; view.draft = ''; view.gif = null; view.picker = false; redraw(); }
  function toggle(id, type) {
    const f = ensure(current()); if (!f || !f.posts.some(p => p.id === id)) return;
    capture(); const map = type === 'like' ? f.likes : f.reposts; map[id] = !map[id]; save(); redraw();
  }
  function follow(idx) {
    const f = ensure(current()); if (!f || !ACCOUNTS[idx]) return;
    capture(); f.following[idx] = !f.following[idx]; save(); redraw();
  }
  function openSettings() { capture(); view.settingsOpen = !view.settingsOpen; view.healthStatus = ''; redraw(); }

  async function testBackend() {
    const f = ensure(current()); if (!f) return;
    const url = cleanBackendUrl(document.getElementById('clsf-backend-url')?.value || f.backendUrl);
    const showStatus = message => {
      view.healthStatus = message;
      const el = document.getElementById('clsf-health-status');
      if (el) el.textContent = message;
    };
    showStatus('Checking...');
    try {
      const res = await fetch(`${url}/health`);
      const j = await res.json().catch(() => ({}));
      showStatus(res.ok && j.ok
        ? (j.hasKey ? `✅ Connected (${j.model} ready)` : '⚠️ Server running, but GEMINI_API_KEY is missing in server/.env')
        : `❌ HTTP ${res.status}`);
    } catch { showStatus(`❌ Could not reach ${url}`); }
  }

  function saveSettings() {
    const f = ensure(current()); if (!f) return;
    const urlEl = document.getElementById('clsf-backend-url');
    const aiEl = document.getElementById('clsf-ai-toggle');
    if (urlEl) f.backendUrl = cleanBackendUrl(urlEl.value);
    if (aiEl) f.aiEnabled = !!aiEl.checked;
    f.lastAiError = ''; view.settingsOpen = false;
    save(); redraw(); toast(`Saved (${f.aiEnabled ? 'Live Gemini ON' : 'Local Mode Only'}).`);
  }

  function post() {
    capture(); const s = current(), f = ensure(s); if (!f) return;
    const text = view.draft.trim().slice(0, 280);
    if (!text && !view.gif) return;
    const t = view.target && f.posts.find(p => p.id === view.target.id);
    const p = addPost(s, [s.artist.name, playerHandle(), 'you', '#1d9bf0'], text, {
      you: true, gif: view.gif,
      parent: t && view.target.mode === 'reply' ? t.id : null,
      quote: t && view.target.mode === 'quote' ? t.id : null
    });
    view = { ...view, draft: '', gif: null, target: null, picker: false };
    save(); redraw();
    if (p) respondToPlayer(s, p, t);
  }

  async function respondToPlayer(s, p, context) {
    const f = ensure(s); if (!f) return;
    const acct = ACCOUNTS[(p.id + (s.meta?.week || 1)) % ACCOUNTS.length];
    const replyPool = [
      { text: 'ok we are locked in!! stan twitter is awake', gif: 'stan' },
      { text: 'deep breath everybody, it’s going to be okay', gif: 'okay' },
      { text: 'me opening the timeline mid-shift to read this', gif: 'tired' },
      { text: 'the quote tweets are about to go crazy', gif: 'reaction' }
    ];
    let pick = replyPool[p.id % replyPool.length];
    let answer = context ? `the timeline has THOUGHTS on “${context.text.slice(0, 68)}”!!` : pick.text;
    let gKey = pick.gif;

    if (generator) {
      try {
        const g = await generator({ post: p.text, context: context?.text || '', artist: s.artist.name, account: acct, week: s.meta.week });
        if (typeof g === 'string' && g.trim()) answer = g.trim().slice(0, 280);
      } catch {}
    } else if (f.aiEnabled && f.credits >= 1 && f.backendUrl) {
      try {
        const data = await callBackendGenerate(s, 'reply', {
          post: p.text, replyingTo: context?.text || '', account: acct.handle
        });
        const text = data.posts.find(item => typeof item.text === 'string' && item.text.trim())?.text;
        if (text && current() === s && f.posts.some(x => x.id === p.id)) {
          answer = text.trim().slice(0, 280);
          f.credits = Math.max(0, f.credits - 1);
          f.creditsSpentTotal = (f.creditsSpentTotal || 0) + 1;
        }
      } catch {
        // Keep the local response when the backend is unavailable.
      }
    }
    if (current() !== s || !f.posts.some(x => x.id === p.id)) return;
    addPost(s, acct, answer, { parent: p.id, gif: gKey });
    capture(); save(); redraw();
  }

  function gifHtml(key) {
    const src = key && getGifs()[key];
    if (!src) return '';
    return `<img class="clsf-gif" src="${safe(src)}" alt="${safe(GIF_LABELS[key] || key)}" loading="lazy" />`;
  }

  function card(p, f) {
    const q = p.quote && f.posts.find(x => x.id === p.quote);
    const parent = p.parent && f.posts.find(x => x.id === p.parent);
    const liked = !!f.likes[p.id], repost = !!f.reposts[p.id];
    const verified = p.verified || p.role === 'news' || p.role === 'tour' || p.you;
    return `<article class="clsf-post">
      <div class="clsf-avatar" style="background:${safe(p.color)}" onclick="CLStanFeed.filterAccount('${safe(p.handle)}')">${safe((p.name || 'A')[0])}</div>
      <div class="clsf-body">
        <div class="clsf-meta">
          <b style="cursor:pointer" onclick="CLStanFeed.filterAccount('${safe(p.handle)}')">${safe(p.name)}</b>
          ${verified ? '<span class="clsf-check" title="Verified">✓</span>' : ''}
          <span>@${safe(p.handle)} · W${safe(p.week)}</span>
          ${p.ai ? '<span class="clsf-ai-chip" title="Generated with Gemini">AI</span>' : ''}
        </div>
        ${parent ? `<div class="clsf-muted">Replying to @${safe(parent.handle)}</div>` : ''}
        <div class="clsf-text">${safe(p.text)}</div>
        ${gifHtml(p.gif)}
        ${q ? `<div class="clsf-quote" style="cursor:pointer" onclick="CLStanFeed.thread(${q.id})"><b>${safe(q.name)}</b> <span class="clsf-muted">@${safe(q.handle)}</span><div>${safe(q.text)}</div></div>` : ''}
        <div class="clsf-actions">
          <button onclick="CLStanFeed.thread(${p.id})">Thread</button>
          <button onclick="CLStanFeed.target(${p.id},'reply')">💬 ${short(directReplyCount(f.posts, p.id))}</button>
          <button onclick="CLStanFeed.target(${p.id},'quote')">❝ Quote</button>
          <button class="${repost ? 'on' : ''}" onclick="CLStanFeed.toggle(${p.id},'repost')">↻ ${short((p.reposts || 0) + Number(repost))}</button>
          <button class="${liked ? 'liked' : ''}" onclick="CLStanFeed.toggle(${p.id},'like')">${liked ? '♥' : '♡'} ${short((p.likes || 0) + Number(liked))}</button>
        </div>
      </div>
    </article>`;
  }

  function render() {
    const s = current(), f = ensure(s); if (!f) return '';
    if (displayedState !== s) {
      displayedState = s;
      view = { tab: 'For you', gif: null, picker: false, target: null, thread: null, filterHandle: null, draft: '', settingsOpen: false, busy: false, busyLabel: '', healthStatus: '' };
    }
    if (f.lastWeek === null) tick(s);

    const trends = buildEventList(s);
    const posts = view.thread !== null ? threadPosts(f.posts, view.thread) : f.posts.filter(p => {
      if (view.filterHandle) return p.handle === view.filterHandle;
      if (view.tab === 'Following') return p.you || ACCOUNTS.some((a, i) => a.handle === p.handle && f.following[i]);
      return true;
    });
    const t = view.target && f.posts.find(p => p.id === view.target.id);
    const keys = gifKeys();

    return `${CLBus.backBar('X (Twitter)')}
    <section class="clsf">
      <div class="clsf-top">
        <strong>𝕏</strong>
        <div style="flex:1;min-width:0">
          <b>Stan Timeline</b>
          <div class="clsf-muted">${safe(s.artist?.name)} · W${safe(s.meta?.week)} · ${f.aiEnabled ? (f.credits > 0 ? 'Gemini Ready' : 'Out of Credits · Local') : 'Local Mode'}</div>
        </div>
        <div class="clsf-credits-box">
          <span class="clsf-credit-pill" title="20 free credits reset every game week">✨ <b>${f.credits}</b>/${WEEKLY_FREE_CREDITS}</span>
          <button class="clsf-gen-btn" ${view.busy ? 'disabled' : ''} onclick="CLStanFeed.generateBatch()">+10 (${f.aiEnabled && f.credits >= COST_BATCH_10 ? '1 cr' : 'Free'})</button>
          <button class="clsf-gen-btn ev" ${view.busy ? 'disabled' : ''} onclick="CLStanFeed.generateMajorEvent()">🔥 Event (${f.aiEnabled && f.credits >= COST_MAJOR_EVENT ? '2 cr' : 'Free'})</button>
          <button class="clsf-gear" title="AI Settings" onclick="CLStanFeed.openSettings()">⚙</button>
        </div>
      </div>

      ${view.settingsOpen ? `<div class="clsf-settings">
        <div class="clsf-set-row">
          <label><input id="clsf-ai-toggle" type="checkbox" ${f.aiEnabled ? 'checked' : ''} style="width:auto;margin-right:6px" />Use Live Gemini AI (falls back to local templates when offline or at 0 credits)</label>
          <span class="clsf-muted">Spent total: ${f.creditsSpentTotal || 0} cr · Viewing posts: Free</span>
        </div>
        <div class="clsf-set-row" style="margin-top:8px">
          <input id="clsf-backend-url" value="${safe(f.backendUrl)}" placeholder="http://localhost:8787" />
          <button class="clsf-mini-btn" onclick="CLStanFeed.testBackend()">Test</button>
          <button class="clsf-submit" onclick="CLStanFeed.saveSettings()">Save</button>
        </div>
        <div id="clsf-health-status" class="clsf-muted" style="margin-top:6px">${safe(view.healthStatus)}</div>
      </div>` : ''}

      ${view.busy ? `<div class="clsf-banner">⏳ ${safe(view.busyLabel)}</div>` : ''}
      ${!view.busy && f.lastAiError ? `<div class="clsf-banner err">⚠️ ${safe(f.lastAiError)} (used free local templates)</div>` : ''}

      <div class="clsf-grid">
        <main>
          <div class="clsf-tabs">${['For you', 'Following'].map(tab => `<button class="${view.tab === tab && !view.filterHandle ? 'selected' : ''}" onclick="CLStanFeed.change('${tab}')">${tab}</button>`).join('')}</div>
          ${view.thread !== null ? `<div class="clsf-subbar"><button onclick="CLStanFeed.thread(null)">← Back</button><b>Conversation</b></div>` : ''}
          ${view.filterHandle ? `<div class="clsf-subbar"><button onclick="CLStanFeed.filterAccount(null)">← All posts</button><b>@${safe(view.filterHandle)}</b></div>` : ''}
          <div class="clsf-compose">
            <div class="clsf-avatar" style="background:#1d9bf0">${safe((s.artist?.name || 'A')[0])}</div>
            <div class="clsf-body">
              ${t ? `<div class="clsf-quote">${view.target.mode === 'reply' ? 'Replying to' : 'Quoting'} @${safe(t.handle)} <button onclick="CLStanFeed.cancel()">Cancel</button></div>` : ''}
              <textarea id="clsf-draft" maxlength="280" placeholder="What's happening?">${safe(view.draft)}</textarea>
              ${view.gif ? `${gifHtml(view.gif)}<button class="clsf-muted" onclick="CLStanFeed.gif(null)">Remove GIF</button>` : ''}
              ${view.picker ? `<div class="clsf-picker">${keys.map(k => `<button onclick="CLStanFeed.gif('${safe(k)}')">${gifHtml(k)}<span>${safe(GIF_LABELS[k] || k)}</span></button>`).join('')}</div>` : ''}
              <div class="clsf-compose-actions"><button onclick="CLStanFeed.picker()">▣ GIF</button>${f.aiEnabled && f.credits > 0 ? '<span class="clsf-muted">AI response · 1 cr</span>' : ''}<button class="clsf-submit" onclick="CLStanFeed.post()">Post</button></div>
            </div>
          </div>
          ${posts.map(p => card(p, f)).join('') || '<p class="clsf-empty">No posts in this view yet.</p>'}
          ${view.thread !== null && posts.length === 1 ? '<p class="clsf-empty">No replies saved for this post yet. Use the reply button to start the conversation.</p>' : ''}
        </main>
        <aside>
          <div class="clsf-panel"><h3>Trends for you</h3>${trends.slice(0, 5).map(e => `<div class="clsf-trend"><span class="clsf-muted">Music · Trending</span><b>#${safe(e.tag)}</b><span>${safe(e.subject)}</span></div>`).join('')}</div>
          <div class="clsf-panel"><h3>Who to follow</h3>${ACCOUNTS.map((a, i) => `<div class="clsf-follow"><div class="clsf-avatar" style="background:${a.color}" onclick="CLStanFeed.filterAccount('${a.handle}')">${a.name[0]}</div><div class="clsf-body"><b style="cursor:pointer" onclick="CLStanFeed.filterAccount('${a.handle}')">${a.name}</b><div class="clsf-muted">@${a.handle}</div></div><button onclick="CLStanFeed.follow(${i})">${f.following[i] ? 'Following' : 'Follow'}</button></div>`).join('')}</div>
        </aside>
      </div>
    </section>`;
  }

  window.CLStanFeed = {
    change, thread, filterAccount, picker, gif, target, cancel, toggle, follow, post,
    generateBatch, generateMajorEvent, openSettings, testBackend, saveSettings, render,
    setGenerator(fn) { generator = typeof fn === 'function' ? fn : null; },
    tick, ensure
  };

  if (!window.CLBus) { console.warn('Load stan-feed.js after core-bus.js'); return; }
  const css = document.createElement('style');
  css.textContent = `
    .clsf{background:#000;color:#e7e9ea;border:1px solid #2f3336;border-radius:16px;overflow:hidden;font-family:system-ui,-apple-system,sans-serif}
    .clsf *{box-sizing:border-box}.clsf button{cursor:pointer;color:inherit;background:transparent;border:0;font:inherit}
    .clsf button:disabled{opacity:.45;cursor:not-allowed}
    .clsf-top{display:flex;align-items:center;gap:12px;padding:14px 18px;border-bottom:1px solid #2f3336;flex-wrap:wrap}
    .clsf-top>strong{font-size:28px;line-height:1}
    .clsf-credits-box{display:flex;align-items:center;gap:6px;flex-wrap:wrap}
    .clsf-credit-pill{font-size:12px;padding:5px 10px;border-radius:99px;background:#16181c;border:1px solid #2f3336;color:#e7e9ea}
    .clsf .clsf-gen-btn{background:#1d9bf0;color:#fff;border-radius:99px;padding:6px 12px;font-size:12px;font-weight:700}
    .clsf .clsf-gen-btn.ev{background:#f91880}
    .clsf .clsf-gear{width:32px;height:32px;border-radius:99px;background:#16181c;border:1px solid #2f3336;font-size:14px}
    .clsf-settings{padding:12px 18px;background:#0d1117;border-bottom:1px solid #2f3336;font-size:13px}
    .clsf-set-row{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap}
    .clsf-set-row input[type="text"],.clsf-set-row input:not([type="checkbox"]){flex:1;min-width:200px;background:#000;border:1px solid #2f3336;color:#fff;padding:7px 10px;border-radius:8px;font-size:13px}
    .clsf .clsf-mini-btn{border:1px solid #2f3336;background:#16181c;border-radius:99px;padding:7px 14px;font-size:12px;font-weight:700}
    .clsf-banner{padding:8px 18px;background:#0f172a;color:#93c5fd;font-size:12px;border-bottom:1px solid #2f3336}
    .clsf-banner.err{background:#2a1215;color:#fca5a5}
    .clsf-grid{display:grid;grid-template-columns:minmax(0,1fr) 265px}
    .clsf-grid main{min-width:0}.clsf-grid aside{padding:14px;border-left:1px solid #2f3336}
    .clsf-tabs{display:flex;border-bottom:1px solid #2f3336}.clsf-tabs button{flex:1;padding:13px;font-weight:700;color:#71767b}
    .clsf-tabs .selected{color:#fff;border-bottom:3px solid #1d9bf0}
    .clsf-subbar{display:flex;align-items:center;gap:12px;padding:10px 16px;border-bottom:1px solid #2f3336;background:#0a0a0c}
    .clsf-subbar button{color:#1d9bf0;font-weight:700;font-size:13px}
    .clsf-compose,.clsf-post,.clsf-follow{display:flex;gap:12px}.clsf-compose,.clsf-post{padding:14px 16px;border-bottom:1px solid #2f3336}
    .clsf-avatar{flex:none;width:40px;height:40px;border-radius:50%;display:grid;place-items:center;color:#fff;font-weight:800;cursor:pointer}
    .clsf-body{flex:1;min-width:0}.clsf-meta{display:flex;align-items:center;gap:5px;flex-wrap:wrap;font-size:14px}
    .clsf-meta span,.clsf-muted{color:#71767b;font-size:13px}.clsf-meta .clsf-check{color:#1d9bf0;font-weight:900}
    .clsf-ai-chip{background:rgba(29,155,240,.18);color:#60a5fa!important;border:1px solid rgba(29,155,240,.35);padding:1px 6px;border-radius:99px;font-size:10px!important;font-weight:800}
    .clsf-text{white-space:pre-wrap;overflow-wrap:anywhere;margin:4px 0;line-height:1.45;font-size:15px}
    .clsf textarea{width:100%;min-height:60px;resize:vertical;background:transparent;color:#fff;border:0;font:inherit;padding:6px 0;outline:none}
    .clsf-actions,.clsf-compose-actions{display:flex;align-items:center;gap:16px;flex-wrap:wrap;margin-top:8px}
    .clsf-actions button{color:#71767b;font-size:13px;padding:2px}.clsf-actions .liked{color:#f91880}.clsf-actions .on{color:#00ba7c}
    .clsf-compose-actions{justify-content:space-between;color:#1d9bf0}.clsf .clsf-submit{background:#1d9bf0;border-radius:99px;color:#fff;padding:7px 18px;font-weight:700;font-size:13px}
    .clsf-panel{background:#16181c;border-radius:16px;padding:14px;margin-bottom:14px}.clsf-panel h3{font-size:17px;margin:0 0 8px}
    .clsf-trend{display:flex;flex-direction:column;gap:2px;padding:9px 0;border-bottom:1px solid #2f3336;font-size:13px}
    .clsf-follow{align-items:center;gap:8px;padding:8px 0;border-bottom:1px solid #2f3336}.clsf-follow .clsf-avatar{width:32px;height:32px}.clsf-follow b{font-size:13px}
    .clsf-follow button{background:#eff3f4;color:#0f1419;border-radius:99px;padding:5px 11px;font-weight:700;font-size:11px}
    .clsf-gif{display:block;width:100%;max-width:320px;max-height:220px;object-fit:cover;border-radius:12px;margin:8px 0;border:1px solid #2f3336;background:#111}
    .clsf-picker{display:grid;grid-template-columns:repeat(2,1fr);gap:8px;margin:8px 0}
    .clsf-picker button{background:#16181c;border:1px solid #2f3336;border-radius:10px;padding:6px;display:flex;flex-direction:column;gap:4px;font-size:11px;color:#e7e9ea}
    .clsf-picker .clsf-gif{max-height:92px;margin:0}
    .clsf-quote{border:1px solid #2f3336;border-radius:12px;padding:9px 11px;margin:7px 0;font-size:13px;background:#09090b}
    .clsf-empty{padding:18px;color:#71767b}
    @media(max-width:850px){.clsf-grid{grid-template-columns:minmax(0,1fr)}.clsf-grid aside{border-left:0;border-top:1px solid #2f3336}}
  `;
  document.head.appendChild(css);
  CLBus.onMigrate(ensure);
  CLBus.onWeek(tick);
  CLBus.registerApp({ id: 'twitter', name: 'X (Twitter)', cat: 'Social', icon: '𝕏', bg: '#09090b', fg: '#fff' }, render);
})();
