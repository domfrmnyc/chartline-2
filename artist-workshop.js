// Artist Workshop: sequencing, voting, songwriting, rehearsals, playlists and documentaries.
(function () {
  'use strict';
  const tabs = [['sequence','💿 Sequencing'],['polls','🗳️ Fan voting'],['writing','✍️ Songwriting'],
    ['rehearsal','🎤 Rehearsals'],['playlists','📻 Playlists'],['documentary','🎥 Documentaries'],['creative','🧠 Creativity']];
  let tab = 'sequence', seqAlbum = '', seqDraft = [], seqTransition = 'natural';
  const h = x => esc(String(x ?? ''));
  const cap = (n,a,b) => Math.max(a,Math.min(b,n));
  const key = s => s.meta.year + ':' + s.meta.week;
  const id = p => uid(p);
  const byId = (xs,k) => xs.find(x => String(x.id) === String(k));
  function ensure(s) {
    if (!s?.industry) return null;
    const w = s.industry.artistWorkshop ||= {};
    ['polls','playlists','films','rehearsals'].forEach(k => { if (!Array.isArray(w[k])) w[k] = []; });
    w.creativity ||= {load:0,inspiration:0,lastBreak:'',lastWeek:''};
    w.sequences ||= {};
    return w;
  }
  function save(msg) { saveCurrentSlot(); renderAll(); if (msg) showToast(msg); }
  function log(title,desc) { addCareerLog(title,desc); }
  function field(label,inner) { return '<label class="aw-field"><span>' + h(label) + '</span>' + inner + '</label>'; }
  function input(name,value,type,attrs) { return '<input name="' + h(name) + '" type="' + h(type || 'text') + '" value="' + h(value) + '" ' + (attrs || '') + '>'; }
  function select(name,opts,selected) {
    return '<select name="' + h(name) + '">' + opts.map(o => '<option value="' + h(o[0]) + '"' +
      (String(o[0]) === String(selected) ? ' selected' : '') + '>' + h(o[1]) + '</option>').join('') + '</select>';
  }
  function form(action,body,label) { return '<form data-aw-form="' + h(action) + '">' + body + '<button class="btn" type="submit">' + h(label) + '</button></form>'; }
  function btn(action,value,label) { return '<button type="button" class="btn btn-ghost btn-sm" data-aw-action="' + h(action) + '" data-id="' + h(value) + '">' + h(label) + '</button>'; }
  function card(title,body) { return '<div class="card aw-card"><h3>' + h(title) + '</h3>' + body + '</div>'; }
  function list(xs,fn,empty) { return xs.length ? '<div class="aw-list">' + xs.map(x => '<div>' + fn(x) + '</div>').join('') + '</div>' : '<p class="muted">' + h(empty) + '</p>'; }
  function checks(name,opts) {
    return '<fieldset class="aw-checks"><legend>Choose tracks</legend>' + opts.map(o =>
      '<label><input type="checkbox" name="' + h(name) + '" value="' + h(o[0]) + '"> ' + h(o[1]) + '</label>').join('') + '</fieldset>';
  }
  function tracks() { return state.catalog.tracks || []; }
  function albums() { return state.catalog.albums || []; }
  function vault() { return state.catalog.unreleased || []; }
  function trackPool() { return [...tracks(),...vault()]; }
  function seqTracks(albumId) { return tracks().filter(t => t.albumId === albumId); }
  function initSequence(albumId) {
    const a = byId(albums(),albumId); if (!a && albumId !== '__vault__') return;
    seqAlbum = a ? String(a.id) : '__vault__';
    const ts = a ? seqTracks(a.id) : vault(), saved = ensure(state).sequences[seqAlbum];
    const order = saved?.order || [];
    seqDraft = [...order.filter(x => byId(ts,x)),...ts.map(t => String(t.id)).filter(x => !order.includes(x))];
    seqTransition = saved?.transition || 'natural';
  }
  function sequenceView(w) {
    const opts = [...(vault().length >= 3 ? [['__vault__','Upcoming album · vault order']] : []),...albums().map(a => [a.id,a.title])];
    if (!opts.length) return card('Album sequencing','<p class="muted">Release an album to arrange a new edition of its track order.</p>');
    if (!opts.some(o => String(o[0]) === seqAlbum)) initSequence(opts[0][0]);
    const currentTracks = seqAlbum === '__vault__' ? vault() : seqTracks(seqAlbum);
    if (seqDraft.length !== currentTracks.length || seqDraft.some(tid => !byId(currentTracks,tid))) initSequence(seqAlbum);
    const a = byId(albums(),seqAlbum) || {title:'Upcoming album'};
    const order = seqDraft.map((tid,i) => {
      const t = byId(seqAlbum === '__vault__' ? vault() : tracks(),tid);
      if (!t) return '';
      return '<div><b>' + (i+1) + '. ' + h(t.title) + '</b><span class="muted"> · ' + h(t.theme || t.genre) + '</span> ' +
        (i > 0 ? btn('up',tid,'↑') : '') + ' ' + (i < seqDraft.length-1 ? btn('down',tid,'↓') : '') + '</div>';
    }).join('');
    return card('Choose an album',form('choose-album',field('Album',select('album',opts,seqAlbum)),'Open track order')) +
      card('Sequence · ' + a.title,'<p class="muted">Move tracks to set the opening, transitions and closing. Publishing updates the album order and its review.</p>' +
        '<div class="aw-list">' + order + '</div>' +
        form('sequence',field('Transition style',select('transition',[['natural','Natural flow'],['crossfade','Crossfades'],['spoken','Spoken interludes'],['silent','Clean gaps']],seqTransition)),'Publish sequence'));
  }
  function publishSequence(transition) {
    const a = byId(albums(),seqAlbum), isVault = seqAlbum === '__vault__', ts = isVault ? vault() : a ? seqTracks(a.id) : [];
    if ((!a && !isVault) || !ts.length || seqDraft.length !== ts.length || new Set(seqDraft).size !== ts.length || seqDraft.some(x => !byId(ts,x))) return;
    if (!['natural','crossfade','spoken','silent'].includes(transition)) return;
    const w = ensure(state), previous = w.sequences[seqAlbum];
    const ordered = seqDraft.map(x => byId(ts,x));
    let matches = 0;
    for (let i=1;i<ordered.length;i++) {
      const a = ordered[i-1], b = ordered[i];
      matches += (a.theme === b.theme ? 0.45 : 0) + (a.genre === b.genre ? 0.35 : 0) +
        Math.max(0,1-Math.abs((a.quality || 60)-(b.quality || 60))/50) * 0.2;
    }
    const flow = cap(Math.round(48 + 44 * matches / Math.max(1,ordered.length-1) + (transition === 'crossfade' ? 4 : transition === 'natural' ? 3 : 0)),1,100);
    const bonus = Math.round((flow-55)/9);
    const delta = bonus - (previous?.bonus || 0);
    if (a) a.cohesionScore = cap((a.cohesionScore || 65) + delta,1,100);
    if (isVault) {
      state.catalog.unreleased = ordered;
      w.sequences[seqAlbum] = {order:[...seqDraft],transition,flow,bonus,date:state.meta.date};
      log('Vault sequence arranged','Upcoming album transitions scored ' + flow + '/100.');
      return save('Vault order saved. Select your album tracks in the Release Studio.');
    }
    const positions = [];
    state.catalog.tracks.forEach((t,i) => { if (t.albumId === a.id) positions.push(i); });
    positions.forEach((pos,i) => { state.catalog.tracks[pos] = ordered[i]; });
    const review = (state.industry.reviews || []).find(r => r.title === a.title);
    if (review) {
      review.score = cap((review.score || 60) + delta,1,99);
      review.verdict = review.score >= 85 ? 'Universal Acclaim' : review.score >= 70 ? 'Generally Favorable' : 'Mixed Reviews';
    }
    w.sequences[seqAlbum] = {order:[...seqDraft],transition,flow,bonus,date:state.meta.date};
    log('Sequence published: ' + a.title,'Track order and ' + transition + ' transitions scored ' + flow + '/100.');
    save('Album sequence published.');
  }
  function pollsView(w) {
    const opts = trackPool().map(t => [t.id,t.title + (byId(vault(),t.id) ? ' · Vault' : '')]);
    return card('Create a fan poll','<p class="muted">Fans vote over one game week. Pick 2–4 tracks; adopt the winner for a small promotional boost.</p>' +
      (opts.length >= 2 ? form('poll',field('Decision',select('kind',[['single','Next single'],['encore','Tour encore'],['deluxe','Deluxe favorite']])) +
        checks('tracks',opts),'Open voting') : '<p class="muted">Record at least two songs first.</p>')) +
      card('Poll history',list(w.polls,p => '<b>' + h(p.kind) + '</b> · ' + h(p.status) +
        '<p class="muted">' + p.options.map(o => h(o.title) + (p.status === 'Open' ? '' : ' · ' + o.votes.toLocaleString() + ' votes')).join(' | ') + '</p>' +
        (p.status === 'Closed' ? btn('adopt',p.id,'Adopt winner') : ''),'No polls yet.'));
  }
  function createPoll(kind,ids) {
    const selected = [...new Set(ids)].map(x => byId(trackPool(),x)).filter(Boolean), w = ensure(state);
    if (!['single','encore','deluxe'].includes(kind) || selected.length < 2 || selected.length > 4) return showToast('Choose 2–4 tracks.');
    if (kind === 'encore' && selected.some(t => !byId(tracks(),t.id))) return showToast('Choose released songs for a tour encore.');
    if (kind === 'deluxe' && selected.some(t => !byId(vault(),t.id))) return showToast('Choose vault songs for a deluxe poll.');
    if (w.polls.some(p => p.status === 'Open' && p.kind === kind)) return showToast('This type of poll is already open.');
    w.polls.unshift({id:id('poll_'),kind,status:'Open',openedWeek:state.meta.week,options:selected.map(t => ({id:t.id,title:t.title,votes:0}))});
    w.polls = w.polls.slice(0,30); save('Fan voting opened.');
  }
  function adopt(pid) {
    const p = byId(ensure(state).polls,pid);
    if (!p || p.status !== 'Closed') return;
    const winner = byId(trackPool(),p.winner);
    if (!winner) return showToast('The winning track is no longer available.');
    if (byId(tracks(),winner.id)) winner.visBoost = (winner.visBoost || 0) + 8;
    else winner.featureBoost = (winner.featureBoost || 0) + 5;
    if (p.kind === 'encore') {
      state.industry.tourSetlist ||= {openerId:'',acousticId:'',encoreId:''};
      state.industry.tourSetlist.encoreId = winner.id;
    }
    p.status = 'Adopted'; state.artist.hype = cap(state.artist.hype + 3,0,100);
    log('Fan choice: ' + winner.title,'Fans selected the ' + p.kind + ' poll winner.');
    save('Fan choice adopted.');
  }
  function writingView(w) {
    return card('Songwriting session','<p class="muted">Write a new demo for your vault. Theme, mood and approach influence the session.</p>' +
      form('write',field('Song title',input('title','','text','maxlength="80" required')) +
        field('Genre',select('genre',['Pop','Hip-Hop/Rap','R&B','Indie/Alt','Latin','K-Pop','Country'].map(x => [x,x]),state.artist.genre)) +
        field('Theme',select('theme',['Standard','Love / Romance','Club Anthem','Heartbreak','Diss Track'].map(x => [x,x]))) +
        field('Mood',select('mood',[['bright','Bright'],['dark','Dark'],['reflective','Reflective'],['energetic','Energetic']])) +
        field('Approach',select('approach',[['solo','Solo writing · $500'],['collab','Co-writing · $2,500'],['camp','Writing camp · $5,000']])),'Write demo')) +
      card('Recent sessions',list(w.sessions || [],s => '<b>' + h(s.title) + '</b> · ' + h(s.mood) +
        '<p class="muted">Quality ' + s.quality + '/100 · ' + h(s.approach) + '</p>','No workshop demos yet.'));
  }
  function writeDemo(d) {
    const title = String(d.get('title') || '').trim(), genre = d.get('genre'), theme = d.get('theme'), mood = d.get('mood'), approach = d.get('approach');
    const costs = {solo:500,collab:2500,camp:5000}, cost = costs[approach];
    if (!title || !cost) return;
    if (state.artist.cash < cost || (state.meta.difficulty !== 'Sandbox' && state.artist.energy < 10)) return showToast('Need more cash or energy for this session.');
    const w = ensure(state), c = w.creativity;
    const match = (theme === 'Heartbreak' && ['dark','reflective'].includes(mood)) ||
      (theme === 'Club Anthem' && ['bright','energetic'].includes(mood)) ||
      (theme === 'Love / Romance' && ['bright','reflective'].includes(mood)) ||
      (theme === 'Diss Track' && ['dark','energetic'].includes(mood)) || theme === 'Standard';
    const quality = cap(Math.round(state.artist.skills.songwriting * 0.55 + state.artist.skills.vocals * 0.25 +
      (approach === 'camp' ? 18 : approach === 'collab' ? 13 : 9) + (match ? 5 : 0) + modifier(c)),22,100);
    state.artist.cash -= cost;
    if (state.meta.difficulty !== 'Sandbox') state.artist.energy = cap(state.artist.energy - 10,-100,100);
    state.catalog.unreleased.unshift({id:id('u_'),title,genre,theme,duration:195,quality,producer:'Songwriting Workshop',
      prodTier:'Demo',featuredArtist:null,featureSplit:0,featureBoost:0,featureRegion:null,coverUrl:'',
      coverColor:COVER_COLORS[Math.floor(Math.random()*COVER_COLORS.length)],mood});
    w.sessions ||= []; w.sessions.unshift({title,mood,approach,quality,date:state.meta.date}); w.sessions = w.sessions.slice(0,30);
    work(c,1); save('Demo added to your vault.');
  }
  function modifier(c) { return Math.round(c.inspiration / 4 - Math.max(0,c.load - 45) / 4); }
  function work(c,count) { c.load = cap(c.load + count * 9,0,100); c.inspiration = cap(c.inspiration - count * 2,0,40); }
  function creativeView(w) {
    const c = w.creativity, m = modifier(c);
    return card('Creative health','<p>Workload <b>' + c.load + '/100</b> · Inspiration <b>' + c.inspiration + '/40</b></p>' +
      '<p class="muted">Current recording quality modifier: ' + (m >= 0 ? '+' : '') + m + '. Workload rises with recording and falls each week.</p>' +
      (c.event ? '<p>' + h(c.event) + '</p>' : '') + btn('break','','Take an inspiration break') + ' ' + btn('rest','','Rest artist'));
  }
  function rehearsalView(w) {
    return card('Prepare a live show','<p class="muted">Rehearse before a tour. Your latest rehearsal affects the next three game weeks of shows.</p>' +
      form('rehearse',field('Focus',select('focus',[['vocals','Vocals'],['choreo','Choreography'],['transitions','Transitions']])) +
        field('Session',select('tier',[['basic','Studio run · $1,500'],['full','Full production · $7,500']])),'Rehearse')) +
      card('Rehearsal log',list(w.rehearsals,r => '<b>' + h(r.focus) + '</b> · ' + r.score + '/100 <p class="muted">' + h(r.date) + '</p>','No rehearsals yet.'));
  }
  function rehearse(focus,tier) {
    if (!['vocals','choreo','transitions'].includes(focus) || !['basic','full'].includes(tier)) return;
    const cost = tier === 'full' ? 7500 : 1500, w = ensure(state);
    if (w.rehearsals[0]?.week === state.meta.week) return showToast('Already rehearsed this week.');
    if (state.artist.cash < cost || (state.meta.difficulty !== 'Sandbox' && state.artist.energy < 12)) return showToast('Not enough cash or energy.');
    state.artist.cash -= cost;
    if (state.meta.difficulty !== 'Sandbox') state.artist.energy = cap(state.artist.energy - 12,-100,100);
    const skill = focus === 'vocals' ? state.artist.skills.vocals : focus === 'choreo' ? state.artist.skills.charisma : state.artist.skills.songwriting;
    const score = cap(Math.round(skill * 0.65 + (tier === 'full' ? 35 : 22)),1,100);
    w.rehearsals.unshift({focus,tier,score,week:state.meta.week,date:state.meta.date,used:0});
    w.rehearsals = w.rehearsals.slice(0,30); save('Rehearsal complete.');
  }
  function applyShowReview(s,played,name) {
    if (played <= 0) return;
    const w = ensure(s), r = w.rehearsals[0];
    if (!r || s.meta.week - r.week > 3 || s.meta.week < r.week) return;
    const bonus = Math.round(r.score * played / 25);
    s.artist.fans += bonus; s.artist.hype = cap(s.artist.hype + Math.round(r.score / 30),0,100);
    r.used = (r.used || 0) + played;
    r.review = name + ' · ' + played + ' show(s) benefited from rehearsal.';
    log('Live review: ' + name, 'Rehearsal score ' + r.score + '/100. The performance drew ' + bonus + ' new fans.');
  }
  function playlistOptions() {
    return [...tracks().map(t => ['p:' + t.id,'You · ' + t.title]),
      ...(state.industry.npcTracks || []).slice(0,70).map(t => ['n:' + t.id,t.artist + ' · ' + t.title])];
  }
  function playlistsView(w) {
    const opts = playlistOptions();
    return card('Create a playlist','<p class="muted">Curate 2–12 tracks. Active playlists gain followers and give selected artists weekly exposure.</p>' +
      form('playlist',field('Playlist name',input('name','','text','maxlength="60" required')) +
        field('Mood',select('mood',[['Focus','Focus'],['Party','Party'],['Discovery','Discovery'],['Late Night','Late Night']])) +
        checks('tracks',opts),'Launch playlist · $1,500')) +
      card('Your playlists',list(w.playlists,p => '<b>' + h(p.name) + '</b> · ' + h(p.mood) +
        '<p class="muted">' + p.followers.toLocaleString() + ' followers · ' + p.tracks.length + ' tracks · ' + (p.active ? 'Active' : 'Paused') + '</p>' +
        btn('playlist-toggle',p.id,p.active ? 'Pause' : 'Resume'),'No playlists yet.'));
  }
  function createPlaylist(d) {
    const name = String(d.get('name') || '').trim(), mood = d.get('mood'), w = ensure(state);
    const valid = new Set(playlistOptions().map(x => x[0]));
    const ts = [...new Set(d.getAll('tracks'))].filter(x => valid.has(x));
    if (!name || !['Focus','Party','Discovery','Late Night'].includes(mood) || ts.length < 2 || ts.length > 12) return showToast('Choose 2–12 tracks.');
    if (w.playlists.length >= 20) return showToast('Your curator library has 20 playlists.');
    if (state.artist.cash < 1500) return showToast('Need $1,500 to launch.');
    state.artist.cash -= 1500;
    w.playlists.unshift({id:id('pl_'),name,mood,tracks:ts,followers:Math.round(100 + state.artist.fans * 0.01),active:true,date:state.meta.date});
    save('Playlist launched.');
  }
  function filmsView(w) {
    const milestones = (state.industry.careerLog || []).length + (state.industry.awardsWon || []).length + (state.industry.pastTours || []).length;
    return card('Produce a career documentary','<p class="muted">Use your career log, awards and tour history as footage. Production takes two game weeks.</p>' +
      '<p class="muted">Available career milestones: ' + milestones + '</p>' +
      form('film',field('Title',input('title','','text','maxlength="80" required')) +
        field('Focus',select('focus',[['Origin story','Origin story'],['On tour','On tour'],['In the studio','In the studio'],['Awards season','Awards season']])) +
        field('Distribution',select('tier',[['indie','Independent · $10,000'],['streamer','Streaming release · $40,000'],['cinema','Cinema release · $100,000']])),
        'Start production')) +
      card('Documentary library',list(w.films,f => '<b>' + h(f.title) + '</b> · ' + h(f.status) +
        '<p class="muted">' + h(f.focus) + ' · ' + (f.status === 'Released' ? f.views.toLocaleString() + ' viewers · Review ' + f.score + '/100' : 'Premiere in week ' + f.readyWeek) + '</p><p class="muted">Footage: ' + h((f.footage || []).join(' · ') || 'Studio interviews') + '</p>','No documentaries yet.'));
  }
  function createFilm(d) {
    const title = String(d.get('title') || '').trim(), focus = d.get('focus'), tier = d.get('tier');
    const cost = {indie:10000,streamer:40000,cinema:100000}[tier], w = ensure(state);
    if (!title || !cost || !['Origin story','On tour','In the studio','Awards season'].includes(focus)) return;
    if (w.films.some(f => f.status === 'In production')) return showToast('Finish the current documentary first.');
    if (state.artist.cash < cost) return showToast('Not enough cash for production.');
    state.artist.cash -= cost;
    const terms = {'Origin story':/launch|debut|era/i,'On tour':/tour|show|concert/i,'In the studio':/record|release|album|song|studio/i,'Awards season':/award|grammy|win|trophy/i};
    const logs = state.industry.careerLog || [], pattern = terms[focus];
    const footage = [...logs.filter(x => pattern.test(x.title || '')),...logs.filter(x => !pattern.test(x.title || ''))].slice(0,12).map(x => x.title);
    w.films.unshift({id:id('doc_'),title,focus,tier,cost,footage,status:'In production',readyWeek:state.meta.week+2,date:state.meta.date});
    w.films = w.films.slice(0,30); save('Documentary production started.');
  }
  function weekly(s) {
    const w = ensure(s); if (!w) return;
    const wk = s.meta.week, c = w.creativity;
    if (c.lastWeek === key(s)) return;
    c.lastWeek = key(s); c.load = Math.max(0,c.load-12); c.inspiration = Math.max(0,c.inspiration-3);
    c.event = c.load >= 65 ? 'Creative block · take a break or rest to recover.' : c.inspiration >= 15 ? 'Creative breakthrough · inspiration is boosting your sessions.' : '';
    w.polls.filter(p => p.status === 'Open' && wk > p.openedWeek).forEach(p => {
      p.options.forEach((o,i) => {
        const t = byId([...s.catalog.tracks,...s.catalog.unreleased],o.id);
        const seed = String(o.id) + ':' + p.openedWeek;
        let hash = 0; for (const ch of seed) hash = (hash * 31 + ch.charCodeAt(0)) >>> 0;
        o.votes = Math.max(1,Math.round((s.artist.fans || 500) * (0.015 + (t?.quality || 50)/4500) * (0.96 + (hash % 81)/1000)));
      });
      const winner = [...p.options].sort((a,b) => b.votes-a.votes)[0];
      p.winner = winner.id; p.status = 'Closed';
      log('Fan poll result: ' + winner.title,'Fans chose the ' + p.kind + ' winner.');
    });
    const boosted = new Set();
    w.playlists.filter(p => p.active).forEach(p => {
      const gain = Math.max(10,Math.round((s.artist.fans || 500) * 0.002 + p.tracks.length * 8));
      p.followers += gain;
      p.tracks.forEach(ref => {
        if (boosted.has(ref)) return; boosted.add(ref);
        if (ref.startsWith('p:')) {
          const t = byId(s.catalog.tracks,ref.slice(2));
          if (t) t.visBoost = (t.visBoost || 0) + Math.min(4,1+Math.floor(p.followers/10000));
        } else if (ref.startsWith('n:')) {
          const t = byId(s.industry.npcTracks || [],ref.slice(2));
          if (t) t.pts = Math.round((t.pts || 0) * 1.003);
        }
      });
    });
    w.films.filter(f => f.status === 'In production' && wk >= f.readyWeek).forEach(f => {
      f.status = 'Released';
      f.score = cap(Math.round(50 + Math.min(20,f.footage.length * 2) + (f.tier === 'cinema' ? 14 : f.tier === 'streamer' ? 9 : 5)),1,99);
      f.views = Math.round((s.artist.fans || 500) * (0.3 + f.score/100));
      f.revenue = Math.round(f.views * 0.18);
      s.artist.cash += f.revenue; s.artist.hype = cap(s.artist.hype+5,0,100);
      log('Documentary premiered: ' + f.title,'Review ' + f.score + '/100 · ' + f.views.toLocaleString() + ' viewers.');
    });
  }
  function render() {
    const w = ensure(state); if (!w) return '';
    const views = {sequence:sequenceView,polls:pollsView,writing:writingView,rehearsal:rehearsalView,playlists:playlistsView,documentary:filmsView,creative:creativeView};
    return CLBus.backBar('Artist Workshop') + '<section class="aw-root"><div class="card"><h2>Artist Workshop</h2><div class="aw-tabs">' +
      tabs.map(t => '<button type="button" data-aw-action="tab" data-id="' + t[0] + '" class="' + (tab === t[0] ? 'active' : '') + '">' + h(t[1]) + '</button>').join('') +
      '</div></div>' + views[tab](w) + '</section>';
  }
  document.addEventListener('click',function(e) {
    const b = e.target.closest('[data-aw-action]'); if (!b || !b.closest('.aw-root')) return;
    const action = b.dataset.awAction, value = b.dataset.id;
    if (action === 'tab' && tabs.some(t => t[0] === value)) { tab = value; renderAll(); }
    if (action === 'up' || action === 'down') {
      const i = seqDraft.indexOf(value), j = i + (action === 'up' ? -1 : 1);
      if (i >= 0 && j >= 0 && j < seqDraft.length) { [seqDraft[i],seqDraft[j]] = [seqDraft[j],seqDraft[i]]; renderAll(); }
    }
    if (action === 'adopt') adopt(value);
    if (action === 'playlist-toggle') { const p = byId(ensure(state).playlists,value); if (p) { p.active = !p.active; save(); } }
    if (action === 'break') {
      const c = ensure(state).creativity;
      if (c.lastBreak === key(state)) return showToast('You already took an inspiration break this week.');
      c.lastBreak = key(state); c.load = Math.max(0,c.load-18); c.inspiration = cap(c.inspiration+12,0,40);
      if (state.meta.difficulty !== 'Sandbox') state.artist.energy = cap(state.artist.energy-8,-100,100);
      save('Inspiration restored.');
    }
    if (action === 'rest') restArtist();
  });
  document.addEventListener('submit',function(e) {
    const f = e.target.closest('[data-aw-form]'); if (!f) return;
    e.preventDefault(); const d = new FormData(f), action = f.dataset.awForm;
    if (action === 'choose-album') { initSequence(d.get('album')); renderAll(); }
    if (action === 'sequence') publishSequence(d.get('transition'));
    if (action === 'poll') createPoll(d.get('kind'),d.getAll('tracks'));
    if (action === 'write') writeDemo(d);
    if (action === 'rehearse') rehearse(d.get('focus'),d.get('tier'));
    if (action === 'playlist') createPlaylist(d);
    if (action === 'film') createFilm(d);
  });
  const originalPublish = publishProject;
  publishProject = function(project) {
    const before = new Set(albums().map(a => a.id));
    const result = originalPublish(project);
    const album = albums().find(a => !before.has(a.id)), draft = state.industry.artistWorkshop?.sequences?.__vault__;
    if (album && draft && project.format === 'Album') {
      const ids = (project.tracks || []).map(t => String(t.id));
      const ordered = draft.order.filter(t => ids.includes(t));
      if (ids.length >= 3 && ordered.length === ids.length && ordered.every((t,i) => t === ids[i])) {
        const bonus = Math.min(4,draft.bonus || 0);
        ensure(state).sequences[String(album.id)] = {order:seqTracks(album.id).map(t => String(t.id)),transition:draft.transition,flow:draft.flow,bonus,date:state.meta.date};
        album.cohesionScore = cap((album.cohesionScore || 65) + bonus,1,100);
        const review = (state.industry.reviews || []).find(r => r.title === album.title);
        if (review) {
          review.score = cap((review.score || 60) + bonus,1,99);
          review.verdict = review.score >= 85 ? 'Universal Acclaim' : review.score >= 70 ? 'Generally Favorable' : 'Mixed Reviews';
        }
      }
    }
    return result;
  };
  const originalQuality = calcLiveQualityRange;
  calcLiveQualityRange = function() {
    const q = originalQuality(), c = state?.industry?.artistWorkshop?.creativity;
    const mod = c ? modifier(c) : 0;
    return {...q,minQ:cap(q.minQ+mod,1,100),maxQ:cap(q.maxQ+mod,1,100)};
  };
  const originalRecord = recordStudio;
  recordStudio = function() {
    const before = new Set(vault().map(t => t.id));
    originalRecord();
    const added = vault().filter(t => !before.has(t.id)).length;
    if (added) { work(ensure(state).creativity,added); saveCurrentSlot(); renderAll(); }
  };
  const originalRest = restArtist;
  restArtist = function() {
    const before = state.industry.lastRestWeek;
    originalRest();
    if (before !== state.industry.lastRestWeek) {
      const c = ensure(state).creativity; c.load = Math.max(0,c.load-15); saveCurrentSlot(); renderAll();
    }
  };
  const originalTour = runTourShowWeek;
  runTourShowWeek = function(tour,d) {
    const before = tour.showsCompleted || 0;
    const result = originalTour(tour,d);
    applyShowReview(state,(tour.showsCompleted || 0)-before,tour.name || 'Tour');
    return result;
  };
  if (typeof wtPlayShows === 'function') {
    const originalWorld = wtPlayShows;
    wtPlayShows = function(count) {
      const tour = state?.industry?.worldTour, before = tour?.showsPlayed || 0;
      const result = originalWorld(count);
      if (tour) applyShowReview(state,(tour.showsPlayed || 0)-before,tour.name || 'World Tour');
      return result;
    };
  }
  const originalStudio = renderStudio;
  renderStudio = function() {
    return '<div class="card" style="margin-bottom:12px"><button class="btn btn-ghost" onclick="openAppDirect(&quot;artist_workshop&quot;)">Artist Workshop →</button></div>' + originalStudio();
  };
  const style = document.createElement('style');
  style.textContent = '.aw-root,.aw-list{display:grid;gap:12px}.aw-tabs{display:flex;gap:7px;flex-wrap:wrap}.aw-tabs button{padding:8px 12px;border:1px solid var(--border);border-radius:10px;background:var(--surface-2);color:var(--text);cursor:pointer}.aw-tabs .active{background:var(--accent);color:var(--accent-fg)}.aw-card form,.aw-field{display:grid;gap:8px}.aw-card form{max-width:680px;gap:12px}.aw-field input,.aw-field select{width:100%}.aw-list>div,.aw-checks{padding:10px;border:1px solid var(--border);border-radius:10px}.aw-checks{max-height:220px;overflow:auto;display:grid;gap:6px}.aw-checks input{width:auto}.aw-checks label{display:flex;gap:6px;align-items:center}';
  document.head.appendChild(style);
  CLBus.onMigrate(ensure); CLBus.onWeek(weekly);
  CLBus.registerApp({id:'artist_workshop',name:'Artist Workshop',cat:'Career',icon:'🛠️',bg:'#155e75',fg:'#fff'},render);
  window.ChartlineWorkshop = {ensure,render};
})();

