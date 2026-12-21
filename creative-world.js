// Chartline Creative Studio. Saved projects and interactive career events.
(function () {
  'use strict';
  const tabs = [
    ['video','🎬 Music videos'], ['awards','🏆 Award broadcast'],
    ['relationships','🤝 Relationships'], ['era','🎨 Era builder'],
    ['listening','🎧 Listening parties'], ['news','📰 Music news'],
    ['physical','💿 Physical editions'], ['concert','🎤 Live concerts']
  ];
  const palettes = {
    gold: ['Gold','#e6b85c','#161008'], midnight: ['Midnight','#8b9dff','#10142e'],
    rose: ['Rose','#f08ab4','#260d19'], mint: ['Mint','#6cdbb4','#08271d'],
    scarlet: ['Scarlet','#ff6868','#280909'], ice: ['Ice','#78d7f5','#09232c']
  };
  const outlets = ['The Chartline Ledger','After Hours Review','Sound Industry Daily'];
  let tab = 'video', broadcastStep = 0, broadcastId = null, pendingNews = false, newsError = '';
  const h = x => esc(String(x ?? ''));
  const money = n => fmtMoney(n);
  const bound = (n,a,b) => Math.max(a,Math.min(b,n));
  const pick = (a,b) => a.find(x => String(x.id) === String(b));
  const uidLocal = p => uid(p);
  function ensure(s) {
    if (!s || !s.industry) return null;
    const c = s.industry.creativeWorld ||= {};
    ['videos','relationships','parties','articles','editions','concerts','eras','broadcasts'].forEach(k => {
      if (!Array.isArray(c[k])) c[k] = [];
    });
    c.era ||= null;
    c.newsWeek ||= '';
    return c;
  }
  function save(message) {
    saveCurrentSlot(); renderAll();
    if (message) showToast(message);
  }
  function eventLog(title, desc) {
    addCareerLog(title, desc);
    const c = ensure(state);
    const outlet = outlets[c.articles.length % outlets.length];
    c.articles.unshift({id:uidLocal('news_'), outlet, headline:title, body:desc, date:state.meta.date, source:'Career report'});
    c.articles = c.articles.slice(0,60);
  }
  function contacts() {
    if (typeof ensureAiWorld === 'function') ensureAiWorld(state);
    const artists = state.industry.aiArtists || [];
    return artists.map(a => ({id:String(a.id), name:a.name, genre:a.genre || 'Music', pop:a.pop || 30}));
  }
  function relation(id) {
    const c = ensure(state);
    let r = c.relationships.find(x => x.id === id);
    if (!r) { r = {id, score:25, status:'Acquaintance', lastWeek:''}; c.relationships.push(r); }
    return r;
  }
  function weekKey() { return state.meta.year + ':' + state.meta.week; }
  function field(label, name, inner) {
    return '<label class="cw-field"><span>' + h(label) + '</span>' + inner + '</label>';
  }
  function select(name, options, selected) {
    return '<select name="' + h(name) + '">' + options.map(o =>
      '<option value="' + h(o[0]) + '"' + (String(o[0]) === String(selected) ? ' selected' : '') + '>' + h(o[1]) + '</option>'
    ).join('') + '</select>';
  }
  function input(name, value, type, attrs) {
    return '<input name="' + h(name) + '" type="' + h(type || 'text') + '" value="' + h(value) + '" ' + (attrs || '') + '>';
  }
  function form(action, fields, label) {
    return '<form data-cw-form="' + h(action) + '">' + fields + '<button class="btn" type="submit">' + h(label) + '</button></form>';
  }
  function button(action, id, label) {
    return '<button type="button" class="btn btn-ghost btn-sm" data-cw-action="' + h(action) + '" data-id="' + h(id) + '">' + h(label) + '</button>';
  }
  function card(title, body) {
    return '<div class="card cw-card"><h3>' + h(title) + '</h3>' + body + '</div>';
  }
  function rows(items, render, empty) {
    return items.length ? '<div class="cw-list">' + items.map(render).join('') + '</div>' : '<p class="muted">' + h(empty) + '</p>';
  }
  function trackOptions() { return state.catalog.tracks.map(t => [t.id,t.title]); }
  function albumOptions() { return state.catalog.albums.map(a => [a.id,a.title]); }
  function videoView(c) {
    const tracks = state.catalog.tracks.filter(t => !t.hasMV);
    return card('Direct a music video', '<p class="muted">Choose a released song, concept and production tier. Premieres also appear in your regular video library.</p>' +
      (tracks.length ? form('video',
        field('Song','track',select('track',tracks.map(t => [t.id,t.title]))) +
        field('Concept','concept',select('concept',[['Cinematic','Cinematic'],['Dance performance','Dance performance'],['Story film','Story film'],['Live session','Live session'],['Fashion editorial','Fashion editorial']])) +
        field('Director','director',input('director','Independent director','text','maxlength="60" required')) +
        field('Production','tier',select('tier',MV_TIERS.map(t => [t.id,t.name + ' · ' + money(t.cost)]),'indie')),
        'Produce and premiere') : '<p class="muted">Release a song without a music video to begin.</p>')) +
      card('Video portfolio',rows(c.videos,v => '<div><b>' + h(v.title) + '</b><p class="muted">' + h(v.concept) + ' · ' + h(v.director) + ' · ' + h(v.tier) + '</p></div>','No directed videos yet.'));
  }
  function awardView(c) {
    const shows = [['grammy','Grammy Awards'],['vma','MTV VMAs'],['ama','American Music Awards'],['bbma','Billboard Music Awards'],['oscar','Oscars'],['emmy','Emmys'],['tony','Tony Awards']];
    const b = c.broadcasts.find(x => x.id === broadcastId) || c.broadcasts[0];
    let viewer = '';
    if (b) {
      const stages = ['Red carpet','Nominees','Winners','Acceptance speech'];
      const step = Math.min(broadcastStep,3);
      const content = step === 0 ? state.artist.name + ' arrives for ' + b.show + '.' :
        step === 1 ? b.categories.map(x => x.category + ' — ' + x.nominees.join(', ')).join(' | ') :
        step === 2 ? b.categories.map(x => x.category + ' — ' + x.winner).join(' | ') :
        b.wins ? '“Thank you to everyone who helped bring this work to life.”' : 'The team celebrates the nomination and heads back to the studio.';
      viewer = '<div class="cw-broadcast"><small>LIVE BROADCAST · ' + h(b.year) + '</small><h3>' + h(b.show) + '</h3><b>' + h(stages[step]) + '</b><p>' + h(content) + '</p>' +
        button('broadcast','prev','← Previous') + ' ' + button('broadcast','next','Next →') + '</div>' +
        '<div class="cw-tabs">' + c.broadcasts.map(x => button('broadcast-select',x.id,x.show + ' ' + x.year)).join('') + '</div>';
    }
    return card('Awards night', '<p class="muted">Enter an existing awards ceremony, choose your performance and open the envelopes. The broadcast records the actual results.</p>' +
      form('awards',field('Award show','show',select('show',shows)),'Enter ceremony')) +
      card('Broadcast replay', viewer || '<p class="muted">Complete a ceremony to watch its broadcast.</p>');
  }
  function relationshipView(c) {
    const list = contacts();
    return card('Industry relationships', '<p class="muted">Build a connection with artists in the simulated industry. Each artist can receive one interaction per week.</p>' +
      (list.length ? form('relationship',
        field('Artist','artist',select('artist',list.map(a => [a.id,a.name + ' · ' + a.genre]))) +
        field('Interaction','kind',select('kind',[['meet','Meet backstage · free'],['support','Support a release · free'],['collab','Arrange a writing session · $2,500'],['disagree','Public creative disagreement · free'],['repair','Clear the air · free']])),
        'Interact') : '<p class="muted">Industry artists will appear when the world simulation initializes.</p>')) +
      card('Connections',rows(c.relationships,r => {
        const a = pick(list,r.id);
        return '<div><b>' + h(a?.name || r.id) + '</b><p class="muted">' + h(r.status) + ' · Trust ' + r.score + '/100</p></div>';
      },'Meet an artist to start a relationship.'));
  }
  function eraView(c) {
    const e = c.era || {};
    return card('Design an era', form('era',
      field('Era name','name',input('name',e.name || state.meta.eraName,'text','maxlength="50" required')) +
      field('Visual palette','palette',select('palette',Object.entries(palettes).map(([k,v]) => [k,v[0]]),e.palette || 'gold')) +
      field('Visual direction / outfits','look',input('look',e.look || '','text','maxlength="100" placeholder="e.g. silver stage looks"')) +
      field('Campaign focus','focus',select('focus',[['Visual storytelling','Visual storytelling'],['Live performances','Live performances'],['Fan community','Fan community'],['Radio promotion','Radio promotion']],e.focus)) +
      field('Launch budget','budget',select('budget',[['0','Independent · $0'],['5000','Campaign · $5,000'],['25000','Major campaign · $25,000']])),
      'Launch era') + '<p class="muted">The palette changes the game accent. Paid campaigns boost current tracks and hype.</p>' + button('reset-palette','','Restore game theme')) +
      card('Era history',rows(c.eras,r => '<div><b>' + h(r.name) + '</b><p class="muted">' + h(r.focus) + ' · ' + h(r.date) + '</p></div>','No custom eras yet.'));
  }
  function partyView(c) {
    const albums = state.catalog.albums;
    return card('Host a listening party', '<p class="muted">Invite a specific audience to react to a released album. Reactions reflect its track quality.</p>' +
      (albums.length ? form('party',
        field('Album','album',select('album',albumOptions())) +
        field('Audience','audience',select('audience',[['Fans','Fans · $1,000'],['Critics','Critics · $3,000'],['Industry','Industry · $6,000']])),
        'Host party') : '<p class="muted">Release an album first.</p>')) +
      card('Party reactions',rows(c.parties,p => '<div><b>' + h(p.album) + ' · ' + h(p.audience) + '</b><p class="muted">Score ' + p.score + '/100 · ' + h(p.reaction) + ' · Highlight: ' + h(p.favorite || p.album) + '</p></div>','No parties hosted yet.'));
  }
  function newsView(c) {
    return card('Music news network', '<p class="muted">Career events produce local headlines automatically. Generate a fresh Gemini report using your X backend and one AI credit.</p>' +
      button('news-ai','',pendingNews ? 'Generating…' : 'Generate with Gemini · 1 cr') + ' ' + button('news-local','','Publish local report') + (newsError ? '<p class="muted" role="status">' + h(newsError) + '</p>' : '')) +
      card('Latest reports',rows(c.articles,a => '<article><small class="muted">' + h(a.outlet) + ' · ' + h(a.date) + ' · ' + h(a.source) + '</small><h3>' + h(a.headline) + '</h3><p>' + h(a.body) + '</p></article>','No articles yet. Publish a report or advance a week.'));
  }
  const editionTypes = [['cd','CD'],['vinyl','Color vinyl'],['signed_vinyl','Signed vinyl'],['cassette','Cassette'],['box_set','Collector box']];
  function physicalView(c) {
    return card('Design a physical edition', '<p class="muted">Create a named edition linked to an album. It launches as a limited merch drop with real stock and weekly sales.</p>' +
      (state.catalog.albums.length ? form('edition',
        field('Album','album',select('album',albumOptions())) +
        field('Format','format',select('format',editionTypes)) +
        field('Edition name','name',input('name','Collector Edition','text','maxlength="60" required')) +
        field('Price per unit','price',input('price',45,'number','min="7" max="400" required')) +
        field('Stock','stock',input('stock',1000,'number','min="1" max="25000" required')),
        'Manufacture edition') : '<p class="muted">Release an album first.</p>')) +
      card('Editions',rows(c.editions,e => {
        const d = state.industry.merchStore?.drops?.find(x => x.id === e.dropId);
        return '<div><b>' + h(e.name) + '</b><p class="muted">' + h(e.album) + ' · ' + (d ? d.unitsSold + ' sold / ' + d.remainingStock + ' left' : 'Archived') + '</p></div>';
      },'No editions manufactured yet.'));
  }
  function concertView(c) {
    const tracks = state.catalog.tracks;
    return card('Produce a one-off concert', '<p class="muted">Pick up to five songs, stage production and an optional guest. Ticket income and costs are settled immediately.</p>' +
      (tracks.length ? form('concert',
        field('Show name','name',input('name','Live at the Arena','text','maxlength="60" required')) +
        field('Venue','venue',select('venue',[['club','Club · 900 capacity'],['arena','Arena · 12,000 capacity'],['stadium','Stadium · 50,000 capacity']])) +
        field('Stage','stage',select('stage',[['simple','Simple · $3,000'],['production','Production · $18,000'],['spectacle','Spectacle · $65,000']])) +
        field('Ticket price','price',input('price',45,'number','min="10" max="500" required')) +
        field('Surprise guest','guest',select('guest',[['','None'],...contacts().map(a => [a.id,a.name])])) +
        '<fieldset><legend>Setlist · select 1–5 songs</legend>' + tracks.slice(0,100).map(t => '<label class="cw-check"><input type="checkbox" name="songs" value="' + h(t.id) + '"> ' + h(t.title) + '</label>').join('') + '</fieldset>',
        'Perform concert') : '<p class="muted">Release a song first.</p>')) +
      card('Concert reviews',rows(c.concerts,r => '<div><b>' + h(r.name) + '</b><p class="muted">' + h(r.venue) + ' · ' + r.attendance.toLocaleString() + ' attendees · Net ' + money(r.net) + '</p><p>' + h(r.review) + '</p></div>','No concerts performed yet.'));
  }
  function render() {
    const c = ensure(state); if (!c) return '';
    const views = {video:videoView, awards:awardView, relationships:relationshipView, era:eraView, listening:partyView, news:newsView, physical:physicalView, concert:concertView};
    return CLBus.backBar('Creative Studio') + '<section class="cw-root"><div class="card"><h2>Creative Studio</h2><p class="muted">Plan your visuals, appearances and live experiences.</p><div class="cw-tabs">' +
      tabs.map(t => '<button type="button" data-cw-action="tab" data-id="' + t[0] + '" class="' + (tab === t[0] ? 'active' : '') + '">' + h(t[1]) + '</button>').join('') +
      '</div></div>' + views[tab](c) + '</section>';
  }
  function launchEra(name, palette, focus, budget, look) {
    const c = ensure(state);
    if (!name || !palettes[palette] || ![0,5000,25000].includes(budget)) return;
    if (c.era?.week === weekKey()) return showToast('An era already launched this week.');
    if (state.artist.cash < budget) return showToast('Not enough cash for this campaign.');
    state.artist.cash -= budget;
    state.meta.eraName = name;
    c.era = {name,palette,focus,look,date:state.meta.date,week:weekKey()};
    c.eras.unshift({...c.era}); c.eras = c.eras.slice(0,30);
    state.artist.hype = bound(state.artist.hype + (budget ? budget === 25000 ? 15 : 6 : 0),0,100);
    if (budget) state.catalog.tracks.slice(0,3).forEach(t => { t.visBoost = (t.visBoost || 0) + (budget === 25000 ? 25 : 10); });
    if (budget && focus === 'Fan community') state.artist.fans += Math.round(budget / 5);
    if (budget && focus === 'Live performances') state.artist.prestige = bound(state.artist.prestige + (budget === 25000 ? 3 : 1),0,100);
    if (budget && focus === 'Radio promotion') state.catalog.tracks.slice(0,2).forEach(t => { t.calloutScore = bound((t.calloutScore || 50) + (budget === 25000 ? 5 : 2),1,98); });
    applyTheme(state.meta.theme);
    eventLog('Era launched: ' + name, state.artist.name + ' launches a ' + focus.toLowerCase() + ' campaign.');
    save('Era launched.');
  }
  function applyPalette() {
    const p = state?.industry?.creativeWorld?.era?.palette;
    if (!palettes[p]) return;
    const v = palettes[p], style = document.documentElement.style;
    style.setProperty('--accent',v[1]); style.setProperty('--accent-fg',v[2]); style.setProperty('--accent-soft',v[1] + '24');
  }
  const originalTheme = applyTheme;
  applyTheme = function(id) { originalTheme(id); applyPalette(); };
  function interact(id, kind) {
    const a = pick(contacts(),id); if (!a || !['meet','support','collab','disagree','repair'].includes(kind)) return;
    const r = relation(id);
    if (r.lastWeek === weekKey()) return showToast('You already interacted with this artist this week.');
    const cost = kind === 'collab' ? 2500 : 0;
    if (state.artist.cash < cost) return showToast('Not enough cash for the session.');
    state.artist.cash -= cost;
    r.score = bound(r.score + (kind === 'collab' ? 18 : kind === 'support' ? 10 : kind === 'disagree' ? -25 : kind === 'repair' ? 15 : 7),0,100);
    r.status = r.score < 20 ? 'Strained' : r.score >= 75 ? 'Close collaborator' : r.score >= 45 ? 'Friend' : 'Acquaintance';
    if (kind === 'disagree') state.artist.reputation = bound(state.artist.reputation - 3,0,100);
    const worldArtist = (state.industry.aiArtists || []).find(x => String(x.id) === String(id));
    if (worldArtist) {
      worldArtist.history ||= [];
      worldArtist.history.unshift({date:state.meta.date,text:state.artist.name + ' · ' + r.status});
      worldArtist.history = worldArtist.history.slice(0,20);
    }
    r.lastWeek = weekKey();
    if (kind === 'collab') {
      state.artist.hype = bound(state.artist.hype + 4,0,100);
      if (state.catalog.tracks[0]) state.catalog.tracks[0].visBoost = (state.catalog.tracks[0].visBoost || 0) + 8;
    }
    eventLog(state.artist.name + ' connects with ' + a.name, 'Their industry relationship is now ' + r.status.toLowerCase() + '.');
    save('Relationship updated.');
  }
  function party(albumId, audience) {
    const a = pick(state.catalog.albums,albumId);
    const costs = {Fans:1000,Critics:3000,Industry:6000}, cost = costs[audience];
    if (!a || !cost) return;
    if (state.artist.cash < cost) return showToast('Not enough cash for the party.');
    const c = ensure(state);
    if (c.parties.some(p => p.albumId === albumId && p.audience === audience)) return showToast('This audience has already attended a party for this album.');
    state.artist.cash -= cost;
    const score = bound(Math.round((a.quality || 60) * 0.85 + (a.cohesionScore || 65) * 0.15 + (audience === 'Fans' ? 3 : audience === 'Critics' ? -3 : 0)),1,100);
    const reaction = score >= 80 ? 'Rave reception' : score >= 65 ? 'Positive reactions' : 'Mixed reactions';
    const tracks = state.catalog.tracks.filter(t => t.albumId === a.id).sort((x,y) => (y.quality || 0) - (x.quality || 0));
    const favorite = tracks[0]?.title || a.title;
    c.parties.unshift({albumId,album:a.title,audience,score,reaction,favorite,date:state.meta.date});
    state.artist.hype = bound(state.artist.hype + Math.round(score / 12),0,100);
    state.catalog.tracks.filter(t => t.albumId === a.id).forEach(t => { t.visBoost = (t.visBoost || 0) + Math.round(score / 10); });
    eventLog(a.title + ' listening party draws ' + reaction.toLowerCase(), audience + ' gave the album a score of ' + score + '/100.');
    save('Listening party complete.');
  }
  function video(trackId, concept, director, tier) {
    const t = pick(state.catalog.tracks,trackId), v = MV_TIERS.find(x => x.id === tier);
    if (!t || !v || t.hasMV || !director) return;
    if (state.artist.cash < v.cost || (state.meta.difficulty !== 'Sandbox' && state.artist.energy < v.energy)) return showToast('Not enough cash or energy for this production.');
    shootMV(t.id,tier);
    if (!t.hasMV) return;
    ensure(state).videos.unshift({trackId:t.id,title:t.title,concept,director,tier:v.name,date:state.meta.date});
    const conceptBoost = concept === 'Story film' || concept === 'Dance performance' ? 5 : 3;
    t.visBoost = (t.visBoost || 0) + conceptBoost;
    save('Director credits added to your portfolio.');
  }
  function edition(albumId, format, name, price, stock) {
    const a = pick(state.catalog.albums,albumId), t = MERCH_DROP_TEMPLATES.find(x => x.id === format && x.chartEligible);
    price = Number(price); stock = Number(stock);
    if (!a || !t || !name || !Number.isFinite(price) || price < t.unitCost + 2 || price > 400 || !Number.isInteger(stock) || stock < 1 || stock > 25000) return showToast('Check the edition price and stock.');
    const cost = Math.round(stock * t.unitCost * 0.35);
    if (state.artist.cash < cost) return showToast('Need ' + money(cost) + ' for the production deposit.');
    state.artist.cash -= cost;
    const dropId = uidLocal('drop_');
    state.industry.merchStore.drops.unshift({id:dropId,tmplId:t.id,name,category:t.category,albumId:a.id,price,unitCost:t.unitCost,demand:t.demand,chartEligible:true,tourBonus:0,limited:true,stock,remainingStock:stock,unitsSold:0,revenue:0,profit:-cost,active:true,createdDate:state.meta.date});
    ensure(state).editions.unshift({dropId,name,album:a.title,date:state.meta.date});
    eventLog(name + ' edition announced', 'A limited run of ' + stock + ' copies of ' + a.title + ' is available.');
    save('Physical edition launched.');
  }
  function concert(data) {
    if (ensure(state).concerts.some(x => x.week === weekKey())) return showToast('You already performed a concert this week.');
    const name = String(data.get('name') || '').trim(), venue = data.get('venue'), stage = data.get('stage');
    const venues = {club:[900,1500],arena:[12000,12000],stadium:[50000,40000]};
    const stages = {simple:3000,production:18000,spectacle:65000};
    const v = venues[venue], cost = stages[stage], price = Number(data.get('price'));
    const songs = data.getAll('songs').map(id => pick(state.catalog.tracks,id)).filter(Boolean);
    const guest = data.get('guest'), a = guest ? pick(contacts(),guest) : null;
    if (!name || !v || !cost || !Number.isFinite(price) || price < 10 || price > 500 || !songs.length || songs.length > 5) return showToast('Choose a valid venue, ticket price and 1–5 songs.');
    const r = a ? relation(a.id) : null;
    if (a && r.score < 45) return showToast('Reach Friend status before inviting a guest.');
    const expense = cost + v[1] + (a ? 2500 : 0);
    if (state.artist.cash < expense) return showToast('Need ' + money(expense) + ' upfront.');
    const quality = songs.reduce((n,t) => n + (t.quality || 60),0) / songs.length;
    const attendance = Math.round(v[0] * bound(0.18 + state.artist.popularity / 120 + quality / 400 - (price - 45) / 600 + (a ? 0.05 : 0),0.05,1));
    const gross = attendance * price, net = Math.round(gross * 0.82 - expense);
    state.artist.cash += net;
    const score = bound(Math.round(quality * 0.6 + (stage === 'spectacle' ? 35 : stage === 'production' ? 26 : 17) + (a ? 5 : 0)),1,100);
    const review = score >= 80 ? 'A standout live show with strong audience energy.' : 'A lively show with room for a tighter production.';
    ensure(state).concerts.unshift({name,venue,stage,attendance,net,score,review,songs:songs.map(t => t.title),guest:a?.name || null,date:state.meta.date,week:weekKey()});
    state.artist.hype = bound(state.artist.hype + 7,0,100);
    state.artist.fans += Math.round(attendance * 0.08);
    eventLog(name + ' opens live', state.artist.name + ' performed for ' + attendance.toLocaleString() + ' people. ' + review);
    save('Concert complete.');
  }
  function localNews() {
    const c = ensure(state);
    const chart = (state.industry.hot100 || []).find(x => x.isPlayer);
    const track = [...state.catalog.tracks].sort((a,b) => (b.totalStreams || 0) - (a.totalStreams || 0))[0];
    const title = chart ? state.artist.name + ' reaches #' + chart.position + ' with “' + chart.title + '”' :
      track ? 'Inside ' + state.artist.name + '’s catalog' : state.artist.name + ' begins a new music career';
    const body = chart ? 'The latest in-game Hot 100 places “' + chart.title + '” at #' + chart.position + '. The track has ' + (chart.woc || 1) + ' chart week(s) recorded.' :
      track ? '“' + track.title + '” leads the current catalog with ' + fmtCompact(track.totalStreams || 0) + ' total streams.' :
      'The artist is preparing for a debut in ' + state.artist.genre + '. No releases are charting yet.';
    c.articles.unshift({id:uidLocal('news_'),outlet:outlets[c.articles.length % outlets.length],headline:title,body,date:state.meta.date,source:'Local report'});
    c.articles = c.articles.slice(0,60);
  }
  async function aiNews() {
    if (pendingNews) return;
    const s = state, f = window.CLStanFeed?.ensure(s);
    if (!f?.aiEnabled || f.credits < 1 || !f.backendUrl) return showToast('Enable Gemini in X settings and check your credits.');
    pendingNews = true; newsError = ''; renderAll();
    try {
      const facts = {
        artist:s.artist.name, genre:s.artist.genre, era:s.meta.eraName, year:s.meta.year,
        chart:(s.industry.hot100 || []).filter(x => x.isPlayer).slice(0,4).map(x => ({title:x.title,position:x.position})),
        releases:s.catalog.tracks.slice(0,5).map(t => ({title:t.title,streams:t.totalStreams || 0})),
        events:(s.industry.careerLog || []).slice(0,5).map(x => ({title:x.title,description:x.desc})),
        outlets
      };
      const controller = new AbortController(), timer = setTimeout(() => controller.abort(),50000);
      let response;
      try {
        response = await fetch(f.backendUrl.replace(/\/+$/,'') + '/api/news/generate',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({facts}),signal:controller.signal});
      } finally { clearTimeout(timer); }
      const data = await response.json().catch(() => ({}));
      if (!response.ok) throw Error(response.status === 404 ? 'News endpoint unavailable. Redeploy the latest Render backend.' : data.error || 'News service returned HTTP ' + response.status + '.');
      const articles = Array.isArray(data.articles) ? data.articles : [];
      if (!articles.length) throw Error('No articles returned');
      if (state !== s) return;
      const c = ensure(s);
      const valid = articles.slice(0,3).filter(a => a && typeof a.headline === 'string' && a.headline.trim() && typeof a.body === 'string' && a.body.trim());
      if (!valid.length) throw Error('No valid articles returned');
      valid.forEach(a => {
        c.articles.unshift({id:uidLocal('news_'),outlet:outlets.includes(a.outlet) ? a.outlet : outlets[0],headline:a.headline.slice(0,180),body:a.body.slice(0,1500),date:s.meta.date,source:'Gemini'});
      });
      c.articles = c.articles.slice(0,60);
      f.credits = Math.max(0,f.credits - 1); f.creditsSpentTotal = (f.creditsSpentTotal || 0) + 1;
      save('News reports published.');
    } catch (error) {
      newsError = (error.name === 'AbortError' ? 'The news request timed out.' : error.message === 'Failed to fetch' ? 'Could not reach the Render backend. Check the X backend URL.' : error.message || 'News generation failed.') + ' No credits charged.';
      showToast(newsError);
    }
    finally { pendingNews = false; if (state === s) renderAll(); }
  }
  function weekly(s) {
    const c = ensure(s); if (!c) return;
    const key = s.meta.year + ':' + s.meta.week;
    if (c.newsWeek === key) return;
    c.newsWeek = key;
    if ((s.catalog.tracks || []).length) localNews();
  }
  const originalReveal = revealCeremonyWinners;
  revealCeremonyWinners = function() {
    const ceremony = ceremonyState;
    const wasRevealed = ceremony?.categories?.every(c => c.revealed);
    originalReveal();
    if (!ceremony || wasRevealed || !ceremony.categories.every(c => c.revealed)) return;
    const c = ensure(state);
    c.broadcasts.unshift({id:uidLocal('broadcast_'),show:ceremony.showName,year:ceremony.year,wins:ceremony.categories.filter(x => x.won).length,categories:ceremony.categories.map(x => ({category:x.cat,nominees:x.nominees.map(n => n.artist),winner:x.nominees[x.winnerIdx]?.artist || 'Unknown'}))});
    c.broadcasts = c.broadcasts.slice(0,20); broadcastStep = 0; broadcastId = c.broadcasts[0].id;
    saveCurrentSlot();
  };
  document.addEventListener('click',function(e) {
    const b = e.target.closest('[data-cw-action]'); if (!b || !b.closest('.cw-root')) return;
    const action = b.dataset.cwAction, id = b.dataset.id;
    if (action === 'tab' && tabs.some(t => t[0] === id)) { tab = id; renderAll(); }
    if (action === 'broadcast-select') { broadcastId = id; broadcastStep = 0; renderAll(); }
    if (action === 'broadcast') { broadcastStep = bound(broadcastStep + (id === 'next' ? 1 : -1),0,3); renderAll(); }
    if (action === 'reset-palette') { const c = ensure(state); if (c.era) c.era.palette = null; applyTheme(state.meta.theme); save('Game theme restored.'); }
    if (action === 'news-local') { localNews(); save('Report published.'); }
    if (action === 'news-ai') aiNews();
  });
  document.addEventListener('submit',function(e) {
    const formEl = e.target.closest('[data-cw-form]'); if (!formEl) return;
    e.preventDefault();
    const d = new FormData(formEl), action = formEl.dataset.cwForm;
    if (action === 'video') video(d.get('track'),d.get('concept'),String(d.get('director') || '').trim(),d.get('tier'));
    if (action === 'awards') submitForAward(d.get('show'));
    if (action === 'relationship') interact(d.get('artist'),d.get('kind'));
    if (action === 'era') launchEra(String(d.get('name') || '').trim(),d.get('palette'),d.get('focus'),Number(d.get('budget')),String(d.get('look') || '').trim());
    if (action === 'party') party(d.get('album'),d.get('audience'));
    if (action === 'edition') edition(d.get('album'),d.get('format'),String(d.get('name') || '').trim(),d.get('price'),d.get('stock'));
    if (action === 'concert') concert(d);
  });
  const style = document.createElement('style');
  style.textContent = '.cw-root{display:grid;gap:14px}.cw-tabs{display:flex;gap:7px;flex-wrap:wrap}.cw-tabs button,.cw-broadcast button{padding:8px 12px;border:1px solid var(--border);border-radius:10px;background:var(--surface-2);color:var(--text);cursor:pointer}.cw-tabs button.active{background:var(--accent);color:var(--accent-fg)}.cw-card form{display:grid;gap:12px;max-width:650px}.cw-field{display:grid;gap:5px}.cw-field input,.cw-field select{width:100%}.cw-list{display:grid;gap:12px}.cw-list>div,.cw-list>article,.cw-broadcast{padding:12px;border:1px solid var(--border);border-radius:12px}.cw-check{display:inline-flex;align-items:center;gap:5px;margin:5px}.cw-check input{width:auto}.cw-broadcast{background:var(--surface-2)}.cw-card p{overflow-wrap:anywhere}';
  document.head.appendChild(style);
  CLBus.onMigrate(ensure);
  CLBus.onWeek(weekly);
  CLBus.registerApp({id:'creative_studio',name:'Creative Studio',cat:'Career',icon:'🎨',bg:'#6d28d9',fg:'#fff'},render);
  window.ChartlineCreative = {ensure,render};
})();
