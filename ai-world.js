// ============================================================
// CHARTLINE — PHASE 1: LIVING AI MUSIC INDUSTRY (ai-world.js)
// 30 real-world artists with persistent fanbases, monthly
// listeners, real catalogs, labels/contracts, management teams,
// release schedules, tours, awards, net worth & career history.
// Runs on CLBus (load RIGHT AFTER core-bus.js in index.html).
// ============================================================

(function injectAiWorldCss() {
  if (document.getElementById('cl-aiw-css')) return;
  const s = document.createElement('style');
  s.id = 'cl-aiw-css';
  s.textContent = `
    .aiw-grid { display:grid; grid-template-columns:repeat(auto-fill,minmax(275px,1fr)); gap:12px; }
    .aiw-card { background:var(--surface-2); border:1px solid var(--border); border-radius:14px; padding:15px; display:flex; flex-direction:column; gap:10px; cursor:pointer; transition:0.14s; }
    .aiw-card:hover { border-color:var(--accent); transform:translateY(-2px); background:var(--surface-3); }
    .aiw-top { display:flex; align-items:center; gap:12px; }
    .aiw-ava { width:48px; height:48px; border-radius:999px; display:flex; align-items:center; justify-content:center; font-family:'Outfit',sans-serif; font-weight:900; font-size:1.15rem; color:#09090d; flex-shrink:0; }
    .aiw-stat-row { display:grid; grid-template-columns:repeat(3,1fr); gap:6px; background:rgba(0,0,0,0.22); border-radius:9px; padding:8px; text-align:center; }
    .aiw-hero { background:linear-gradient(125deg,#111827 0%,#0f172a 55%,rgba(230,184,92,0.14) 100%); border:1px solid var(--border-strong); border-radius:16px; padding:22px; display:flex; justify-content:space-between; align-items:center; gap:18px; flex-wrap:wrap; }
    .aiw-lbl-row { display:grid; grid-template-columns:1.4fr 1fr 0.7fr 0.8fr; gap:10px; align-items:center; padding:10px 12px; border-radius:10px; background:var(--surface-2); border:1px solid var(--border); }
    @media(max-width:720px){ .aiw-lbl-row { grid-template-columns:1.3fr 1fr 0.8fr; } .aiw-hide { display:none; } }
  `;
  document.head.appendChild(s);
})();

// 30 Real-World Recording Artists Seed Roster
const REAL_WORLD_AI_ROSTER = [
  { id:'taylor_swift', name:'Taylor Swift', genre:'Pop', label:'Republic Records', mgr:'13 Management', listeners:92000000, fans:48000000, pop:98, nw:1600000000, awards:14, hot1s:12, color:'#60a5fa',
    albums:['Midnights','The Tortured Poets Department','1989 (Taylor’s Version)'], songs:['Cruel Summer','Anti-Hero','Fortnight'] },
  { id:'the_weeknd', name:'The Weeknd', genre:'R&B', label:'Republic Records', mgr:'Sal & Co.', listeners:108000000, fans:42000000, pop:96, nw:320000000, awards:4, hot1s:7, color:'#ef4444',
    albums:['After Hours','Dawn FM'], songs:['Blinding Lights','Save Your Tears','Starboy'] },
  { id:'drake', name:'Drake', genre:'Hip-Hop/Rap', label:'Republic Records', mgr:'OVO Sound / Future the Prince', listeners:78000000, fans:44000000, pop:94, nw:350000000, awards:5, hot1s:13, color:'#e6b85c',
    albums:['For All the Dogs','Take Care'], songs:['One Dance','God’s Plan','Rich Flex'] },
  { id:'kendrick_lamar', name:'Kendrick Lamar', genre:'Hip-Hop/Rap', label:'Interscope', mgr:'pgLang', listeners:81000000, fans:34000000, pop:95, nw:140000000, awards:22, hot1s:5, color:'#f59e0b',
    albums:['GNX','DAMN.'], songs:['Not Like Us','HUMBLE.','Luther'] },
  { id:'sza', name:'SZA', genre:'R&B', label:'Columbia Records', mgr:'Top Dawg Entertainment', listeners:76000000, fans:28000000, pop:92, nw:32000000, awards:5, hot1s:2, color:'#06b6d4',
    albums:['SOS','Ctrl'], songs:['Kill Bill','Snooze','Saturn'] },
  { id:'beyonce', name:'Beyoncé', genre:'R&B', label:'Columbia Records', mgr:'Parkwood Entertainment', listeners:64000000, fans:46000000, pop:95, nw:780000000, awards:35, hot1s:9, color:'#eab308',
    albums:['Cowboy Carter','RENAISSANCE'], songs:['TEXAS HOLD ’EM','CUFF IT','Halo'] },
  { id:'billie_eilish', name:'Billie Eilish', genre:'Pop', label:'Interscope', mgr:'Darkroom / Lighthouse', listeners:94000000, fans:41000000, pop:94, nw:95000000, awards:9, hot1s:1, color:'#3b82f6',
    albums:['HIT ME HARD AND SOFT','Happier Than Ever'], songs:['BIRDS OF A FEATHER','bad guy','LUNCH'] },
  { id:'sabrina_carpenter', name:'Sabrina Carpenter', genre:'Pop', label:'Republic Records', mgr:'Volara Management', listeners:68000000, fans:21000000, pop:91, nw:38000000, awards:2, hot1s:1, color:'#f472b6',
    albums:['Short n’ Sweet','emails i can’t send'], songs:['Espresso','Please Please Please','Taste'] },
  { id:'bad_bunny', name:'Bad Bunny', genre:'Latin', label:'Independent', mgr:'Rimas Entertainment', listeners:79000000, fans:45000000, pop:95, nw:185000000, awards:3, hot1s:1, color:'#f97316',
    albums:['DeBÍ TiRAR MáS FOToS','Un Verano Sin Ti'], songs:['Tití Me Preguntó','MONACO','DtMF'] },
  { id:'ariana_grande', name:'Ariana Grande', genre:'Pop', label:'Republic Records', mgr:'Good World Management', listeners:84000000, fans:43000000, pop:93, nw:240000000, awards:2, hot1s:9, color:'#c084fc',
    albums:['eternal sunshine','Positions'], songs:['we can’t be friends','7 rings','thank u, next'] },
  { id:'dua_lipa', name:'Dua Lipa', genre:'Pop', label:'Atlantic Records', mgr:'Radical22 Management', listeners:69000000, fans:30000000, pop:88, nw:115000000, awards:3, hot1s:0, color:'#ec4899',
    albums:['Radical Optimism','Future Nostalgia'], songs:['Levitating','Don’t Start Now','Houdini'] },
  { id:'travis_scott', name:'Travis Scott', genre:'Hip-Hop/Rap', label:'Columbia Records', mgr:'Cactus Jack / Electric Feel', listeners:66000000, fans:29000000, pop:90, nw:92000000, awards:0, hot1s:4, color:'#a16207',
    albums:['UTOPIA','ASTROWORLD'], songs:['SICKO MODE','FE!N','HIGHEST IN THE ROOM'] },
  { id:'olivia_rodrigo', name:'Olivia Rodrigo', genre:'Pop', label:'Interscope', mgr:'Lighthouse Management', listeners:54000000, fans:22000000, pop:88, nw:30000000, awards:3, hot1s:3, color:'#8b5cf6',
    albums:['GUTS','SOUR'], songs:['vampire','good 4 u','drivers license'] },
  { id:'morgan_wallen', name:'Morgan Wallen', genre:'Country', label:'Republic Records', mgr:'The Neal Agency', listeners:52000000, fans:25000000, pop:90, nw:45000000, awards:0, hot1s:3, color:'#d97706',
    albums:['One Thing at a Time','Dangerous: The Double Album'], songs:['Last Night','Wasted on You','Love Somebody'] },
  { id:'chappell_roan', name:'Chappell Roan', genre:'Indie/Alt', label:'Republic Records', mgr:'State51 / Amusement', listeners:44000000, fans:14000000, pop:86, nw:14000000, awards:1, hot1s:0, color:'#f43f5e',
    albums:['The Rise and Fall of a Midwest Princess'], songs:['Good Luck, Babe!','HOT TO GO!','Pink Pony Club'] },
  { id:'doja_cat', name:'Doja Cat', genre:'Pop', label:'Columbia Records', mgr:'Sal & Co.', listeners:58000000, fans:23000000, pop:86, nw:28000000, awards:1, hot1s:2, color:'#e879f9',
    albums:['Scarlet','Planet Her'], songs:['Paint The Town Red','Say So','Kiss Me More'] },
  { id:'nicki_minaj', name:'Nicki Minaj', genre:'Hip-Hop/Rap', label:'Republic Records', mgr:'Heavy On It', listeners:51000000, fans:36000000, pop:86, nw:160000000, awards:0, hot1s:3, color:'#fb7185',
    albums:['Pink Friday 2','The Pinkprint'], songs:['Super Freaky Girl','Super Bass','Anaconda'] },
  { id:'rihanna', name:'Rihanna', genre:'R&B', label:'Independent', mgr:'Roc Nation', listeners:85000000, fans:55000000, pop:94, nw:1400000000, awards:9, hot1s:14, color:'#facc15',
    albums:['ANTI','Unapologetic'], songs:['Umbrella','Diamonds','Work'] },
  { id:'bruno_mars', name:'Bruno Mars', genre:'Pop', label:'Atlantic Records', mgr:'Full Stop Management', listeners:112000000, fans:44000000, pop:96, nw:210000000, awards:16, hot1s:9, color:'#f59e0b',
    albums:['24K Magic','An Evening with Silk Sonic'], songs:['Die With A Smile','Uptown Funk','APT.'] },
  { id:'lady_gaga', name:'Lady Gaga', genre:'Pop', label:'Interscope', mgr:'Haus of Gaga / Bobby C.', listeners:96000000, fans:46000000, pop:94, nw:320000000, awards:14, hot1s:6, color:'#94a3b8',
    albums:['Chromatica','The Fame Monster'], songs:['Die With A Smile','Shallow','Bad Romance'] },
  { id:'justin_bieber', name:'Justin Bieber', genre:'Pop', label:'Republic Records', mgr:'Independent / Bieber Time', listeners:79000000, fans:49000000, pop:90, nw:310000000, awards:2, hot1s:8, color:'#38bdf8',
    albums:['Justice','Purpose'], songs:['Peaches','Stay','Sorry'] },
  { id:'future', name:'Future', genre:'Hip-Hop/Rap', label:'Columbia Records', mgr:'Freebandz', listeners:55000000, fans:20000000, pop:87, nw:68000000, awards:4, hot1s:3, color:'#64748b',
    albums:['WE DON’T TRUST YOU','I NEVER LIKED YOU'], songs:['Like That','Mask Off','WAIT FOR U'] },
  { id:'j_cole', name:'J. Cole', genre:'Hip-Hop/Rap', label:'Interscope', mgr:'Dreamville', listeners:42000000, fans:22000000, pop:84, nw:85000000, awards:2, hot1s:0, color:'#10b981',
    albums:['2014 Forest Hills Drive','The Off-Season'], songs:['No Role Modelz','MIDDLE CHILD','Power Trip'] },
  { id:'tyler_creator', name:'Tyler, The Creator', genre:'Hip-Hop/Rap', label:'Columbia Records', mgr:'Clancy / Fourstrike', listeners:46000000, fans:19000000, pop:86, nw:42000000, awards:2, hot1s:0, color:'#22c55e',
    albums:['CHROMAKOPIA','IGOR'], songs:['See You Again','EARFQUAKE','Sticky'] },
  { id:'karol_g', name:'Karol G', genre:'Latin', label:'Interscope', mgr:'Bichota / Noah Assad', listeners:54000000, fans:26000000, pop:87, nw:58000000, awards:1, hot1s:0, color:'#fb7185',
    albums:['MAÑANA SERÁ BONITO'], songs:['TQG','Si Antes Te Hubiera Known','PROVENZA'].map(t => t.replace('Known','Conocido')) },
  { id:'jung_kook', name:'Jung Kook', genre:'K-Pop', label:'HYBE Labels', mgr:'BigHit Music', listeners:24000000, fans:35000000, pop:88, nw:52000000, awards:0, hot1s:1, color:'#818cf8',
    albums:['GOLDEN'], songs:['Seven','Standing Next to You','3D'] },
  { id:'tate_mcrae', name:'Tate McRae', genre:'Pop', label:'Columbia Records', mgr:'RCK / Sal & Co.', listeners:48000000, fans:12000000, pop:84, nw:16000000, awards:0, hot1s:0, color:'#2dd4bf',
    albums:['THINK LATER','So Close To What'], songs:['greedy','Sports car','you broke me first'] },
  { id:'lana_del_rey', name:'Lana Del Rey', genre:'Indie/Alt', label:'Interscope', mgr:'TaP Management', listeners:62000000, fans:29000000, pop:87, nw:42000000, awards:0, hot1s:0, color:'#a5b4fc',
    albums:['Born To Die','Ocean Blvd'], songs:['Summertime Sadness','Young and Beautiful','West Coast'] },
  { id:'post_malone', name:'Post Malone', genre:'Pop', label:'Republic Records', mgr:'Electric Feel', listeners:72000000, fans:31000000, pop:90, nw:95000000, awards:0, hot1s:6, color:'#f59e0b',
    albums:['F-1 Trillion','Hollywood’s Bleeding'], songs:['I Had Some Help','Sunflower','Circles'] },
  { id:'charli_xcx', name:'Charli XCX', genre:'Pop', label:'Atlantic Records', mgr:'Three Six Zero', listeners:38000000, fans:11000000, pop:85, nw:18000000, awards:3, hot1s:1, color:'#84cc16',
    albums:['BRAT','CRASH'], songs:['360','Apple','Guess'] }
];

const AIW_NEW_SINGLES = ['Midnight Velvet','Silver Skyline','Neon Heart','Glass Throne','Afterlight','Redline','Wild Roses','Paper Stars','Ghost Protocol','Ocean Drive','Fever Dream','Electric Soul','Golden Hour','Runaway Love','Sugar Crash','Shadow Dance','Diamond Dust','Broken Radio'];
const AIW_NEW_ALBUMS = ['DELUXE NIGHTS','THE FINAL ACT','STATIC & GOLD','MIRAGE','CITY OF ANGELS','EMPIRE II','OVERDRIVE','BLOOM','VELVET HOURS','NO TURNING BACK'];
const AIW_TOUR_NAMES = ['World Stadium Tour','After Midnight Arena Tour','Global Dominion Tour','Intimate Theater Run','The Era Live'];
const AIW_MAJORS = ['Republic Records','Interscope','Columbia Records','Atlantic Records','HYBE Labels','Independent'];

let aiwUI = { tab: 'artists', genre: 'All', sort: 'listeners', search: '', selectedId: null };

function ensureAiWorld(s) {
  if (!s) return;
  s.industry.aiWorldFeed ||= [];
  if (!Array.isArray(s.industry.aiArtists) || s.industry.aiArtists.length < 20) {
    const curYear = s.meta.year || 2027;
    s.industry.aiArtists = REAL_WORLD_AI_ROSTER.map((d, idx) => ({
      id: d.id, name: d.name, genre: d.genre, color: d.color,
      label: d.label, contractYearsLeft: Math.floor(rand(1, 5)), contractSplit: d.label === 'Independent' ? 100 : Math.floor(rand(55, 78)),
      manager: d.mgr, listeners: d.listeners, fans: d.fans, pop: d.pop, netWorth: d.nw,
      awards: d.awards, hot1s: d.hot1s, status: idx % 7 === 0 ? 'On Tour' : 'Active',
      nextReleaseWeek: s.meta.week + Math.floor(rand(2, 16)),
      activeTour: idx % 7 === 0 ? { name: `${d.name} ${AIW_TOUR_NAMES[idx % AIW_TOUR_NAMES.length]}`, weeksLeft: Math.floor(rand(4, 14)), gross: Math.round(rand(8, 38) * 1000000) } : null,
      albums: d.albums.map(t => ({ title: t, year: curYear - Math.floor(rand(1, 5)), units: Math.round(rand(180000, 2600000)) })),
      songs: d.songs.map(t => ({ title: t, year: curYear - Math.floor(rand(0, 4)), peak: Math.floor(rand(1, 14)), streams: Math.round(rand(80, 1400) * 1000000) })),
      history: [{ date: s.meta.date, text: `Signed with ${d.label} (${d.mgr}).` }]
    }));
    s.industry.aiWorldFeed.unshift({ date: s.meta.date, tag: 'WORLD', text: 'Living AI Music Industry initialized — 30 real-world artists are actively releasing, touring, signing deals & competing on the charts!' });
  }
}

function aiwPushWorld(artist, tag, text) {
  state.industry.aiWorldFeed.unshift({ date: state.meta.date, tag, artistId: artist?.id || null, text });
  if (state.industry.aiWorldFeed.length > 45) state.industry.aiWorldFeed.length = 45;
  if (artist) {
    artist.history.unshift({ date: state.meta.date, text });
    if (artist.history.length > 20) artist.history.length = 20;
  }
}

// Fast, lightweight weekly AI artist simulation (no DOM, safe for +1 Year!)
function tickAiWorldWeekly() {
  ensureAiWorld(state);
  const wk = state.meta.week;
  const yr = state.meta.year;
  const list = state.industry.aiArtists;

  for (let i = 0; i < list.length; i++) {
    const a = list[i];

    // Gentle organic listener/fan/net worth drift
    const drift = rand(0.985, 1.02);
    a.listeners = clamp(Math.round(a.listeners * drift), 4000000, 135000000);
    a.fans = clamp(Math.round(a.fans * rand(0.996, 1.012)), 1000000, 95000000);
    a.netWorth = Math.round(a.netWorth + a.listeners * 0.0022);

    // 1. Active Tour tick
    if (a.activeTour) {
      a.activeTour.weeksLeft -= 1;
      a.activeTour.gross += Math.round((a.pop * 55000) * rand(0.8, 1.3));
      if (a.activeTour.weeksLeft <= 0) {
        const tg = a.activeTour.gross;
        a.netWorth += Math.round(tg * 0.35);
        aiwPushWorld(a, 'TOUR', `${a.name} wrapped "${a.activeTour.name}" with ${fmtMoney(tg)} gross!`);
        a.activeTour = null;
        a.status = 'Active';
      }
    } else if (Math.random() < 0.018 && a.pop >= 78) {
      const tName = `${a.name} ${AIW_TOUR_NAMES[Math.floor(Math.random() * AIW_TOUR_NAMES.length)]}`;
      a.activeTour = { name: tName, weeksLeft: Math.floor(rand(8, 18)), gross: 0 };
      a.status = 'On Tour';
      aiwPushWorld(a, 'TOUR', `${a.name} announced "${tName}"!`);
      if (Math.random() < 0.45 && typeof pushFeed === 'function') {
        pushFeed('@TouringData', 'Touring Data', `🎟️ ON SALE: ${a.name} announces "${tName}"!`, Math.round(a.fans * 0.008));
      }
    }

    // 2. Scheduled Releases (Single or Album directly onto Billboard!)
    if (wk >= a.nextReleaseWeek) {
      const isAlbum = Math.random() < 0.25;
      if (isAlbum) {
        const title = AIW_NEW_ALBUMS[Math.floor(Math.random() * AIW_NEW_ALBUMS.length)];
        const units = Math.round((a.pop * 1600 + rand(25000, 140000)));
        a.albums.unshift({ title, year: yr, units });
        if (a.albums.length > 24) a.albums.length = 24;
        a.listeners = Math.min(135000000, Math.round(a.listeners * 1.12));
        a.status = 'New Album';
        state.industry.npcAlbums.push({ id: uid('ai_alb_'), title, artist: a.name, units, lastWeek: null, peak: 200, woc: 1, coverColor: a.color });
        aiwPushWorld(a, 'ALBUM', `${a.name} dropped new album "${title}" (${fmtCompact(units)} proj. units)!`);
        if (typeof pushFeed === 'function') pushFeed('@PopBase', 'Pop Base', `🚨 OUT NOW: ${a.name} releases new album "${title}"!`, Math.round(a.fans * 0.01));
      } else {
        const title = AIW_NEW_SINGLES[Math.floor(Math.random() * AIW_NEW_SINGLES.length)];
        const pts = Math.round((a.pop * 32) * rand(0.65, 1.38));
        const streams = pts * 1400;
        a.songs.unshift({ title, year: yr, peak: pts >= 3000 ? 1 : Math.floor(rand(2, 28)), streams });
        if (a.songs.length > 24) a.songs.length = 24;
        if (pts >= 3000) a.hot1s += 1;
        state.industry.npcTracks.push({
          id: uid('ai_trk_'), title, artist: a.name, pts, trend: rand(0.92, 1.03),
          lastWeek: null, peak: 100, gLastWeek: null, gPeak: 200, woc: 1,
          streams, ytdStreams: streams, sales: Math.round(pts * 0.22), radio: Math.round(pts * 0.19), mv: Math.round(pts * 0.12), coverColor: a.color
        });
        aiwPushWorld(a, 'DROP', `${a.name} released new single "${title}"!`);
      }
      a.nextReleaseWeek = wk + Math.floor(rand(7, 18));
    }

    // 3. Rare viral moment
    if (Math.random() < 0.009) {
      a.listeners = Math.min(135000000, Math.round(a.listeners * 1.08));
      a.status = 'Viral';
      aiwPushWorld(a, 'VIRAL', `${a.name} exploded on TikTok — monthly listeners surged!`);
    }

    // 4. Label Free Agency / Switching (yearly check by week modulo)
    if (wk % 52 === (i % 52)) {
      a.contractYearsLeft -= 1;
      if (a.contractYearsLeft <= 0) {
        const nextLbl = AIW_MAJORS[Math.floor(Math.random() * AIW_MAJORS.length)];
        a.label = nextLbl;
        a.contractYearsLeft = Math.floor(rand(2, 5));
        a.contractSplit = nextLbl === 'Independent' ? 100 : Math.floor(rand(60, 82));
        aiwPushWorld(a, 'DEAL', nextLbl === 'Independent' ? `${a.name} went Independent after contract expiry!` : `${a.name} signed a new deal with ${nextLbl}!`);
      }
    }
  }
}

function aiwAnnualAwards() {
  ensureAiWorld(state);
  const top = [...state.industry.aiArtists].sort((x, y) => (y.pop * 0.5 + y.listeners / 2000000) - (x.pop * 0.5 + x.listeners / 2000000))[0];
  if (top) {
    top.awards += 1;
    top.pop = clamp(top.pop + 1, 50, 99);
    aiwPushWorld(top, 'AWARD', `${top.name} took home a major ${state.meta.year - 1} industry award!`);
  }
}

// Actions from an AI Artist Profile
function aiwBeefArtist(id) {
  const a = CLBus.getRealArtists().find(x => x.id === id);
  if (!a) return;
  if (typeof startBeef === 'function') startBeef(a.name, null);
  else showToast(`Press & Beef app required to feud with ${a.name}.`);
}

function aiwOpenWiki(id) {
  const a = CLBus.getRealArtists().find(x => x.id === id);
  if (!a) return;
  if (typeof wikiSelectedArtist !== 'undefined') {
    wikiSelectedArtist = a.name;
    if (typeof wikiSubTab !== 'undefined') wikiSubTab = 'article';
    openAppDirect('wikipedia');
  } else showToast('Wikipedia app not loaded.');
}

function aiwPitchCollab(id) {
  const a = CLBus.getRealArtists().find(x => x.id === id);
  if (!a) return;
  if (typeof openAppDirect === 'function') {
    openAppDirect('collab_desk');
    showToast(`Pitch a collab to ${a.name} inside Collab Desk!`);
  }
}

// App Renderer
function renderAiWorldApp() {
  ensureAiWorld(state);
  const list = state.industry.aiArtists;

  // Individual clickable Artist Profile View
  if (aiwUI.selectedId) {
    const a = list.find(x => x.id === aiwUI.selectedId);
    if (!a) { aiwUI.selectedId = null; return renderAiWorldApp(); }
    return `${CLBus.backBar(a.name, `<button class="btn btn-ghost btn-sm" onclick="aiwUI.selectedId=null;renderAll();">← All Artists</button>`)}
      <div class="aiw-hero">
        <div style="display:flex;align-items:center;gap:18px;flex-wrap:wrap;">
          <div class="aiw-ava" style="width:78px;height:78px;font-size:2rem;background:${a.color};">${esc(a.name[0])}</div>
          <div>
            <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:6px;">
              <span class="badge badge-accent">${esc(a.genre)}</span>
              <span class="badge ${a.status==='On Tour'?'badge-blue':a.status==='Viral'?'badge-green':''}">${esc(a.status)}</span>
              <span class="badge">${esc(a.label)}</span>
            </div>
            <h2 style="font-size:1.85rem;">${esc(a.name)}</h2>
            <div class="muted" style="font-size:0.8rem;margin-top:4px;">Management: <strong>${esc(a.manager)}</strong> · Contract: ${a.label==='Independent'?'100% Independent':`${a.contractYearsLeft}y left (${a.contractSplit}% split)`}</div>
          </div>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button class="btn btn-sm" onclick="aiwPitchCollab('${a.id}')">🤝 Pitch Collab</button>
          <button class="btn btn-danger btn-sm" onclick="aiwBeefArtist('${a.id}')">🔥 Start Beef</button>
          <button class="btn btn-ghost btn-sm" onclick="aiwOpenWiki('${a.id}')">🌐 Wikipedia</button>
        </div>
      </div>

      <div class="grid-4">
        <div class="kpi"><div class="lbl">Monthly Listeners</div><div class="val mono" style="color:var(--green);">${fmtCompact(a.listeners)}</div></div>
        <div class="kpi"><div class="lbl">Fanbase</div><div class="val mono">${fmtCompact(a.fans)}</div></div>
        <div class="kpi"><div class="lbl">Est. Net Worth</div><div class="val mono" style="color:var(--accent);">${fmtCompact(a.netWorth)}</div></div>
        <div class="kpi"><div class="lbl">Hot 100 #1s / Awards</div><div class="val mono">${a.hot1s} / ${a.awards}</div></div>
      </div>

      ${a.activeTour ? `<div class="card" style="border-color:rgba(59,130,246,0.45);background:rgba(59,130,246,0.08);">
        <div class="card-hd" style="margin-bottom:0;"><div><span class="badge badge-blue">CURRENTLY ON TOUR</span><h3 style="margin-top:4px;">${esc(a.activeTour.name)}</h3></div><div class="mono" style="text-align:right;"><strong>${fmtMoney(a.activeTour.gross)}</strong><div class="muted" style="font-size:0.74rem;">${a.activeTour.weeksLeft}w remaining</div></div></div>
      </div>` : ''}

      <div class="grid-2">
        <div class="card">
          <div class="card-hd"><h3>Albums (${a.albums.length})</h3></div>
          <div class="list-stack">${a.albums.slice(0, 8).map(al => `<div class="list-row"><div><strong>${esc(al.title)}</strong><div class="muted" style="font-size:0.72rem;">${al.year}</div></div><span class="mono muted">${fmtCompact(al.units)} units</span></div>`).join('')}</div>
        </div>
        <div class="card">
          <div class="card-hd"><h3>Notable Singles (${a.songs.length})</h3></div>
          <div class="list-stack">${a.songs.slice(0, 8).map(so => `<div class="list-row"><div><strong>${esc(so.title)}</strong><div class="muted" style="font-size:0.72rem;">${so.year} · Peak #${so.peak}</div></div><span class="mono muted">${fmtCompact(so.streams)}</span></div>`).join('')}</div>
        </div>
      </div>

      <div class="card">
        <div class="card-hd"><h3>Career History & Live Activity</h3></div>
        <div class="list-stack">${a.history.map(h => `<div class="list-row"><span style="font-size:0.84rem;">${esc(h.text)}</span><span class="mono muted" style="font-size:0.7rem;">${fmtDateStr(h.date).slice(5)}</span></div>`).join('')}</div>
      </div>`;
  }

  let body = '';
  if (aiwUI.tab === 'artists') {
    const q = aiwUI.search.trim().toLowerCase();
    const genres = ['All','Pop','Hip-Hop/Rap','R&B','Latin','K-Pop','Country','Indie/Alt','On Tour','Independent'];
    const filtered = list.filter(a => {
      const gOk = aiwUI.genre === 'All' || (aiwUI.genre === 'On Tour' ? !!a.activeTour : aiwUI.genre === 'Independent' ? a.label === 'Independent' : a.genre === aiwUI.genre);
      const qOk = !q || a.name.toLowerCase().includes(q) || a.label.toLowerCase().includes(q);
      return gOk && qOk;
    }).sort((x, y) => aiwUI.sort === 'nw' ? y.netWorth - x.netWorth : aiwUI.sort === 'pop' ? y.pop - x.pop : aiwUI.sort === 'hot1s' ? y.hot1s - x.hot1s : y.listeners - x.listeners);

    body = `
      <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;">
        <div class="pill-tabs">${genres.map(g => `<button class="pill-tab ${aiwUI.genre===g?'active':''}" onclick="aiwUI.genre='${g}';renderAll();">${g}</button>`).join('')}</div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <input placeholder="Search artist/label..." style="max-width:190px;padding:7px 12px;" value="${esc(aiwUI.search)}" oninput="aiwUI.search=this.value;renderAll();" />
          <select style="width:auto;padding:7px 10px;" onchange="aiwUI.sort=this.value;renderAll();">
            <option value="listeners" ${aiwUI.sort==='listeners'?'selected':''}>Sort: Listeners</option>
            <option value="nw" ${aiwUI.sort==='nw'?'selected':''}>Sort: Net Worth</option>
            <option value="pop" ${aiwUI.sort==='pop'?'selected':''}>Sort: Popularity</option>
            <option value="hot1s" ${aiwUI.sort==='hot1s'?'selected':''}>Sort: Hot 100 #1s</option>
          </select>
        </div>
      </div>
      <div class="aiw-grid">
        ${filtered.map(a => `<div class="aiw-card" onclick="aiwUI.selectedId='${a.id}';renderAll();">
          <div class="aiw-top">
            <div class="aiw-ava" style="background:${a.color};">${esc(a.name[0])}</div>
            <div style="min-width:0;flex:1;">
              <strong style="font-size:0.95rem;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;display:block;">${esc(a.name)}</strong>
              <div class="muted" style="font-size:0.72rem;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${esc(a.genre)} · ${esc(a.label)}</div>
            </div>
            ${a.activeTour ? `<span class="badge badge-blue" style="font-size:0.58rem;">TOUR</span>` : a.status === 'Viral' ? `<span class="badge badge-green" style="font-size:0.58rem;">VIRAL</span>` : ''}
          </div>
          <div class="aiw-stat-row mono">
            <div><div class="muted" style="font-size:0.6rem;">LISTENERS</div><strong style="font-size:0.78rem;">${fmtCompact(a.listeners)}</strong></div>
            <div><div class="muted" style="font-size:0.6rem;">WORTH</div><strong style="font-size:0.78rem;color:var(--accent);">${fmtCompact(a.netWorth)}</strong></div>
            <div><div class="muted" style="font-size:0.6rem;">#1s / POP</div><strong style="font-size:0.78rem;">${a.hot1s} · ${a.pop}</strong></div>
          </div>
        </div>`).join('')}
      </div>`;
  } else if (aiwUI.tab === 'feed') {
    body = `<div class="card"><div class="card-hd"><h3>Live Industry Wire</h3><span class="muted">Real-time AI artist activity</span></div>
      <div class="list-stack" style="max-height:66vh;overflow-y:auto;">
        ${state.industry.aiWorldFeed.map(f => `<div class="list-row" ${f.artistId?`style="cursor:pointer;" onclick="aiwUI.selectedId='${f.artistId}';renderAll();"`:''}>
          <div><span class="badge ${f.tag==='TOUR'?'badge-blue':f.tag==='ALBUM'?'badge-accent':f.tag==='VIRAL'?'badge-green':''}" style="margin-right:8px;">${esc(f.tag)}</span><span style="font-size:0.84rem;">${esc(f.text)}</span></div>
          <span class="mono muted" style="font-size:0.7rem;">${fmtDateStr(f.date).slice(5)}</span>
        </div>`).join('')}
      </div>
    </div>`;
  } else {
    // Label Market Share Standings
    const map = {};
    list.forEach(a => {
      map[a.label] ||= { name: a.label, artists: 0, listeners: 0, hot1s: 0 };
      map[a.label].artists += 1; map[a.label].listeners += a.listeners; map[a.label].hot1s += a.hot1s;
    });
    const youLbl = state.industry.ownedLabel?.name || state.industry.labelContract?.name || 'Independent';
    map[youLbl] ||= { name: youLbl, artists: 0, listeners: 0, hot1s: 0 };
    map[youLbl].artists += 1; map[youLbl].listeners += state.artist.monthlyListeners;
    map[youLbl].hot1s += state.catalog.tracks.filter(t => t.peakHot100 === 1).length;
    const rows = Object.values(map).sort((x, y) => y.listeners - x.listeners);
    const totalL = Math.max(1, rows.reduce((s, r) => s + r.listeners, 0));
    body = `<div class="card"><div class="card-hd"><h3>Global Label Market Share</h3><span class="muted">All 30 AI artists + You</span></div>
      <div class="list-stack">${rows.map((r, i) => {
        const share = ((r.listeners / totalL) * 100).toFixed(1);
        return `<div class="aiw-lbl-row">
          <div><strong class="mono" style="margin-right:8px;color:var(--muted);">#${i+1}</strong><strong>${esc(r.name)}</strong><div class="muted" style="font-size:0.72rem;">${r.artists} artist(s) · ${r.hot1s} #1s</div></div>
          <div><div class="bar-bg" style="margin:0;height:8px;"><div class="bar-fill" style="width:${Math.min(100, Math.round(share * 2.2))}%;"></div></div></div>
          <strong class="mono aiw-hide" style="text-align:right;">${fmtCompact(r.listeners)}</strong>
          <strong class="mono" style="text-align:right;color:var(--accent);">${share}%</strong>
        </div>`;
      }).join('')}</div>
    </div>`;
  }

  return `${CLBus.backBar('Music World')}
    <div class="card" style="background:linear-gradient(120deg,#0f172a,var(--surface));border-color:rgba(59,130,246,0.4);">
      <div class="card-hd" style="margin-bottom:0;">
        <div>
          <div class="badge badge-blue" style="margin-bottom:6px;">LIVING AI SIMULATION</div>
          <h2>🌍 Global Music World (${list.length} Real Artists)</h2>
          <div class="muted" style="font-size:0.82rem;">Every star independently releases hits, tours, signs deals, wins awards & competes against you.</div>
        </div>
        <div class="pill-tabs">
          <button class="pill-tab ${aiwUI.tab==='artists'?'active':''}" onclick="aiwUI.tab='artists';renderAll();">Artists (${list.length})</button>
          <button class="pill-tab ${aiwUI.tab==='feed'?'active':''}" onclick="aiwUI.tab='feed';renderAll();">World Feed</button>
          <button class="pill-tab ${aiwUI.tab==='labels'?'active':''}" onclick="aiwUI.tab='labels';renderAll();">Label Share</button>
        </div>
      </div>
    </div>${body}`;
}

// Register cleanly on CLBus!
CLBus.onMigrate(ensureAiWorld);
CLBus.onWeek(tickAiWorldWeekly);
CLBus.onYear(aiwAnnualAwards);
CLBus.registerApp({
  id: 'ai_world', name: 'Music World', cat: 'Charts', icon: '🌍',
  bg: 'linear-gradient(135deg,#0f172a,#2563eb)', fg: '#ffffff', afterId: 'gwr'
}, renderAiWorldApp);
