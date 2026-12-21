// ============================================================
// CHARTLINE — INBOX MAIL: EXECUTIVE CLIENT (mail.js)
// 2-pane executive email app for Feature Requests, Movie
// Soundtracks/OST, Labels, VIP & Brands, Security, Awards & Press.
// Load LAST in index.html: <script src="mail.js"></script>
// ============================================================

(function injectMailCss() {
  if (document.getElementById('cl-mail-css')) return;
  const s = document.createElement('style');
  s.id = 'cl-mail-css';
  s.textContent = `
    .ml-hero { background:#111319; border:1px solid rgba(255,255,255,0.09); border-radius:16px; padding:18px 22px; display:flex; align-items:center; justify-content:space-between; gap:14px; flex-wrap:wrap; }
    .ml-hero-left { display:flex; align-items:center; gap:14px; }
    .ml-hero-ico { width:46px; height:46px; border-radius:12px; background:rgba(230,184,92,0.14); border:1px solid rgba(230,184,92,0.4); color:#e6b85c; display:flex; align-items:center; justify-content:center; font-size:1.35rem; flex-shrink:0; }
    .ml-pills { display:flex; flex-wrap:wrap; gap:8px; }
    .ml-pill { background:#151821; border:1px solid rgba(255,255,255,0.09); color:#cbd5e1; padding:7px 14px; border-radius:999px; font-size:0.8rem; font-weight:700; cursor:pointer; transition:0.12s; }
    .ml-pill:hover { border-color:rgba(255,255,255,0.22); color:#fff; }
    .ml-pill.active { background:var(--accent); color:var(--accent-fg); border-color:var(--accent); }
    .ml-split { display:grid; grid-template-columns:360px 1fr; gap:14px; align-items:start; min-height:540px; }
    @media(max-width:960px){ .ml-split { grid-template-columns:1fr; } }
    .ml-list { display:flex; flex-direction:column; gap:8px; max-height:68vh; overflow-y:auto; padding-right:4px; }
    .ml-item { background:#111319; border:1px solid rgba(255,255,255,0.07); border-radius:14px; padding:13px 14px; display:flex; gap:12px; align-items:flex-start; cursor:pointer; transition:0.12s; text-align:left; color:var(--text); width:100%; }
    .ml-item:hover { background:#171a23; border-color:rgba(255,255,255,0.16); }
    .ml-item.selected { background:linear-gradient(135deg,rgba(230,184,92,0.14),#141720); border-color:rgba(230,184,92,0.5); }
    .ml-item.unread { border-left:3px solid var(--accent); }
    .ml-ico { width:38px; height:38px; border-radius:999px; display:flex; align-items:center; justify-content:center; font-size:1.05rem; flex-shrink:0; }
    .ml-ico.feats { background:rgba(16,185,129,0.18); color:#34d399; }
    .ml-ico.soundtracks { background:rgba(245,158,11,0.18); color:#fbbf24; }
    .ml-ico.labels { background:rgba(59,130,246,0.18); color:#60a5fa; }
    .ml-ico.vip { background:rgba(236,72,153,0.18); color:#f472b6; }
    .ml-ico.security { background:rgba(239,68,68,0.18); color:#f87171; }
    .ml-ico.awards { background:rgba(230,184,92,0.2); color:#f5d07a; }
    .ml-ico.press { background:rgba(168,85,247,0.2); color:#c084fc; }
    .ml-item-top { display:flex; justify-content:space-between; align-items:center; gap:8px; width:100%; }
    .ml-sender { font-size:0.78rem; color:#94a3b8; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
    .ml-date { font-family:'JetBrains Mono',monospace; font-size:0.65rem; color:#64748b; white-space:nowrap; flex-shrink:0; }
    .ml-subj { font-size:0.86rem; font-weight:700; color:#f4f6fb; margin:3px 0 4px; display:-webkit-box; -webkit-line-clamp:1; -webkit-box-orient:vertical; overflow:hidden; }
    .ml-prev { font-size:0.73rem; color:#8a93a8; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
    .ml-tag { font-size:0.66rem; font-weight:800; margin-right:6px; }
    .ml-tag.feats { color:#34d399; }
    .ml-tag.soundtracks { color:#fbbf24; }
    .ml-tag.labels { color:#60a5fa; }
    .ml-tag.vip { color:#f472b6; }
    .ml-tag.security { color:#f87171; }
    .ml-tag.awards { color:#f5d07a; }
    .ml-tag.press { color:#c084fc; }
    .ml-reader { background:#111319; border:1px solid rgba(255,255,255,0.09); border-radius:16px; padding:24px; display:flex; flex-direction:column; gap:18px; min-height:460px; }
    .ml-reader-kicker { font-size:0.7rem; font-weight:800; letter-spacing:0.12em; text-transform:uppercase; }
    .ml-reader-title { font-family:'Outfit',sans-serif; font-size:1.55rem; font-weight:800; line-height:1.18; color:#fff; margin-top:4px; }
    .ml-reader-meta { display:flex; justify-content:space-between; align-items:center; gap:12px; flex-wrap:wrap; padding-bottom:14px; border-bottom:1px solid rgba(255,255,255,0.08); }
    .ml-body-box { background:#171a23; border:1px solid rgba(255,255,255,0.08); border-radius:14px; padding:18px; font-size:0.9rem; line-height:1.62; color:#e2e8f0; white-space:pre-line; }
    .ml-terms { display:grid; grid-template-columns:repeat(auto-fit,minmax(140px,1fr)); gap:10px; background:#0d0f14; border:1px solid rgba(255,255,255,0.08); border-radius:12px; padding:14px; }
    .ml-term-lbl { font-size:0.65rem; font-weight:800; color:#64748b; text-transform:uppercase; letter-spacing:0.06em; }
    .ml-term-val { font-family:'JetBrains Mono',monospace; font-size:0.98rem; font-weight:800; margin-top:3px; color:#fff; }
    .ml-actions { display:flex; justify-content:space-between; align-items:center; gap:10px; flex-wrap:wrap; margin-top:auto; }
    .ml-top-btn { position:relative; }
    .ml-top-dot { position:absolute; top:-5px; right:-5px; min-width:17px; height:17px; border-radius:99px; background:#e6b85c; color:#0b0c10; font-size:0.62rem; font-weight:900; display:flex; align-items:center; justify-content:center; padding:0 4px; }
  `;
  document.head.appendChild(s);
})();

// 1. Register Inbox Mail app right near Management / Forbes
(function registerMailApp() {
  if (typeof APPS_LIST === 'undefined') return;
  if (!APPS_LIST.some(a => a.id === 'inbox')) {
    const idx = APPS_LIST.findIndex(a => a.id === 'management');
    const app = { id: 'inbox', name: 'Inbox Mail', cat: 'Career', icon: '✉️', bg: 'linear-gradient(135deg,#b45309,#e6b85c)', fg: '#0b0c10' };
    if (idx >= 0) APPS_LIST.splice(idx, 0, app);
    else APPS_LIST.unshift(app);
  }
})();

// 2. Templates for realistic incoming industry emails
const ML_CATS = [
  ['all', 'All'],
  ['feats', 'Feats & Offers'],
  ['soundtracks', 'Soundtracks'],
  ['labels', 'Labels'],
  ['vip', 'VIP & Brands'],
  ['security', 'Security'],
  ['awards', 'Awards'],
  ['press', 'Press']
];

const ML_CAT_META = {
  feats: { icon: '🤝', tag: 'Feat Invite', kicker: 'FEATURE REQUEST' },
  soundtracks: { icon: '🎬', tag: 'Soundtrack', kicker: 'MOVIE / TV SOUNDTRACK (OST)' },
  labels: { icon: '🏛️', tag: 'Labels', kicker: 'LABEL & A&R' },
  vip: { icon: '✨', tag: 'VIP', kicker: 'VIP & BRAND INVITATION' },
  security: { icon: '🛡️', tag: 'Security', kicker: 'SECURITY ALERT' },
  awards: { icon: '🏆', tag: 'Awards', kicker: 'AWARDS & RECORDS' },
  press: { icon: '🎙️', tag: 'Press', kicker: 'PRESS & MEDIA' }
};

const ML_FEAT_ARTISTS = [
  { name: 'Beyoncé', listeners: 62100000, genre: 'R&B/Pop', titles: ['Glass Crown', 'Silver Rodeo', 'VELVET RAIN'], baseFee: 85000, boost: 46 },
  { name: 'aespa', listeners: 22900000, genre: 'K-Pop', titles: ['Electric Heart', 'CHROME PULSE', 'SUPERDRIVE'], baseFee: 42000, boost: 34 },
  { name: 'SZA', listeners: 68400000, genre: 'R&B', titles: ['Midnight Text', 'After Hours', 'Low Tide'], baseFee: 78000, boost: 44 },
  { name: 'Kendrick Lamar', listeners: 74200000, genre: 'Hip-Hop/Rap', titles: ['Westside Ghost', 'Gold Blooded', 'Crown Talk'], baseFee: 95000, boost: 48 },
  { name: 'Bad Bunny', listeners: 79500000, genre: 'Latin', titles: ['NOCHE ROJA', 'SOLO TÚ', 'VERANO 27'], baseFee: 92000, boost: 49 },
  { name: 'Sabrina Carpenter', listeners: 54000000, genre: 'Pop', titles: ['Sugar Rush', 'Espresso Shot', 'Velvet Kiss'], baseFee: 56000, boost: 38 },
  { name: 'Billie Eilish', listeners: 81000000, genre: 'Pop/Alt', titles: ['Quiet Riot', 'Blue Echo', 'Glass Lungs'], baseFee: 74000, boost: 45 },
  { name: 'Travis Scott', listeners: 58300000, genre: 'Hip-Hop/Rap', titles: ['ASTRA', 'NOCTURNE', 'SKYLINE RAGE'], baseFee: 72000, boost: 42 },
  { name: 'Dua Lipa', listeners: 64200000, genre: 'Pop', titles: ['Disco Mirage', 'Hologram', 'Neon Fever'], baseFee: 62000, boost: 40 },
  { name: 'The Weeknd', listeners: 96000000, genre: 'R&B/Pop', titles: ['Afterlight', 'Phantom Drive', 'Crimson Dawn'], baseFee: 110000, boost: 52 },
  { name: 'Jung Kook', listeners: 38700000, genre: 'K-Pop', titles: ['Starlight Fever (Remix)', '7AM TOKYO', 'Static Love'], baseFee: 68000, boost: 44 },
  { name: 'Doja Cat', listeners: 51400000, genre: 'Pop/Rap', titles: ['Velvet Fang', 'Viper', 'Cyber Doll'], baseFee: 58000, boost: 38 }
];

const ML_OST_OFFERS = [
  { studio: 'Fortiche / Netflix & Riot Music Supervision', project: 'Arcane: Piltover Chronicles', song: 'Shattered Gold', baseFee: 120000, shazams: 85000, hype: 18 },
  { studio: 'A24 Music Supervision', project: 'Neon Requiem (Feature Film)', song: 'Static Memory', baseFee: 95000, shazams: 62000, hype: 16 },
  { studio: 'Warner Bros. Pictures Music Dept.', project: 'Dune: Edge of Dust (Trailer & OST)', song: 'Desert Crown', baseFee: 210000, shazams: 130000, hype: 24 },
  { studio: 'HBO Original Series Audio Team', project: 'Euphoric Nights (Season Finale)', song: 'Midnight Static', baseFee: 110000, shazams: 74000, hype: 17 },
  { studio: 'Rockstar / EA Sports Soundtrack Team', project: 'Global Launch Soundtrack', song: 'Fastlane Anthem', baseFee: 145000, shazams: 92000, hype: 20 },
  { studio: 'Disney / Pixar Feature Animation', project: 'Starbound (End Credits Single)', song: 'Paper Stars', baseFee: 185000, shazams: 115000, hype: 22 }
];

const ML_VIP_OFFERS = [
  { sender: 'Met Gala Committee · Vogue', subject: 'Official Met Gala Carpet & Afterparty Invitation', fee: 0, prestige: 6, hype: 16, fans: 14000, body: 'Anna & the Vogue Committee formally invite you to attend this year’s Met Gala in New York City, including exclusive Vogue red-carpet press coverage and the private afterparty.' },
  { sender: 'Paris Fashion Week · Luxury House', subject: 'VIP Front-Row Show & Private Campaign Invite', fee: 65000, prestige: 5, hype: 14, fans: 11000, body: 'Our creative director would love to host you front-row during Paris Fashion Week with a paid appearance package and global editorial coverage.' },
  { sender: 'Mnet / JTBC Prime Production', subject: 'Guest Judge Invite: Global Survival Show Finale', fee: 90000, prestige: 4, hype: 15, fans: 22000, body: 'Join our live televised finale broadcast as a celebrity guest mentor and performer — reaching millions of viewers across Asia and worldwide.' },
  { sender: 'Coachella / Goldenvoice Talent', subject: 'Surprise Guest Performance Slot Invitation', fee: 45000, prestige: 5, hype: 18, fans: 18000, body: 'Our desert mainstage team would love to bring you out for a surprise live set in front of 80,000+ festivalgoers and millions watching the livestream.' }
];

// 3. State helpers & migration
function ensureInbox(s) {
  if (!s) return null;
  s.industry.inbox ||= [];
  s.industry.inboxUI ||= { filter: 'all', selectedId: null };
  return s.industry.inbox;
}

function mlShortDate(iso) {
  return new Date(iso).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }).toUpperCase();
}

function addMail(opts) {
  const inbox = ensureInbox(state);
  const mail = {
    id: uid('mail_'),
    cat: opts.cat || 'vip',
    sender: opts.sender || 'Industry Desk',
    subject: opts.subject || 'New Industry Message',
    body: opts.body || '',
    date: opts.date || state.meta.date,
    read: !!opts.read,
    status: opts.actionable ? 'pending' : 'info', // 'pending' | 'accepted' | 'declined' | 'info'
    action: opts.action || null, // { type: 'feature'|'ost'|'vip'|'goto', ... }
    relatedApp: opts.relatedApp || null,
    relatedTab: opts.relatedTab || null,
    relatedPressTab: opts.relatedPressTab || null
  };
  inbox.unshift(mail);
  if (inbox.length > 60) state.industry.inbox = inbox.slice(0, 60);
  if (!state.industry.inboxUI.selectedId) state.industry.inboxUI.selectedId = mail.id;
  return mail;
}

function spawnFeatureMail() {
  const art = ML_FEAT_ARTISTS[Math.floor(Math.random() * ML_FEAT_ARTISTS.length)];
  const song = art.titles[Math.floor(Math.random() * art.titles.length)];
  const isRemix = Math.random() > 0.55;
  const popScale = clamp(0.45 + state.artist.popularity / 75, 0.45, 2.2);
  const fee = Math.round(art.baseFee * popScale * rand(0.85, 1.25));
  const fansGain = Math.round(art.listeners * 0.00055 * rand(0.8, 1.25));
  const title = isRemix ? `${song} (Remix)` : song;
  addMail({
    cat: 'feats',
    sender: `${art.name} Management & A&R`,
    subject: `Feature Invite: "${title}" (${art.name} feat. ${state.artist.name})`,
    body: `Hi ${state.artist.name}'s team,\n\n${art.name} (${fmtCompact(art.listeners)} monthly listeners · ${art.genre}) is finalizing their upcoming single "${title}" and would love you to record a guest verse.\n\nThis release will get full playlist pitching, global social rollout, and a real charting credit under your discography.\n\nLet us know before the offer expires!`,
    actionable: true,
    action: { type: 'feature', partner: art.name, title, genre: art.genre.split('/')[0], fee, fansGain, listenersGain: Math.round(fansGain * 6), boost: art.boost, quality: clamp(Math.round(76 + state.artist.skills.vocals * 0.14 + rand(-4, 8)), 68, 98), expiresWeek: state.meta.week + 4 }
  });
}

function spawnSoundtrackMail() {
  const o = ML_OST_OFFERS[Math.floor(Math.random() * ML_OST_OFFERS.length)];
  const popScale = clamp(0.55 + state.artist.popularity / 70, 0.55, 2.4);
  const fee = Math.round(o.baseFee * popScale * rand(0.85, 1.25));
  addMail({
    cat: 'soundtracks',
    sender: o.studio,
    subject: `🎬 Official Soundtrack (OST) Invite: ${o.project}`,
    body: `Hello ${state.artist.name},\n\nOur music supervision team is looking for a flagship original song for "${o.project}" and selected you as our top choice to record "${o.song}".\n\nAccepting pays an upfront studio licensing fee, releases "${o.song}" as a charting Soundtrack single, surges your Shazams & Global 200 streams, and unlocks Academy Award (Oscar) & Emmy eligibility!`,
    actionable: true,
    action: { type: 'ost', project: o.project, song: o.song, studio: o.studio, fee, shazams: o.shazams, hype: o.hype, quality: clamp(Math.round(80 + state.artist.skills.songwriting * 0.12 + rand(-3, 7)), 74, 99), expiresWeek: state.meta.week + 5 }
  });
}

function spawnVipMail() {
  const v = ML_VIP_OFFERS[Math.floor(Math.random() * ML_VIP_OFFERS.length)];
  addMail({
    cat: 'vip',
    sender: v.sender,
    subject: v.subject,
    body: `Dear ${state.artist.name},\n\n${v.body}\n\nWe'd love to confirm your spot on our executive guest list.`,
    actionable: true,
    action: { type: 'vip', fee: v.fee, prestige: v.prestige, hype: v.hype, fans: v.fans, label: v.sender, expiresWeek: state.meta.week + 4 }
  });
}

function seedStarterInbox() {
  const inbox = ensureInbox(state);
  if (inbox.length > 0) return;
  addMail({
    cat: 'awards',
    sender: 'Guinness World Records',
    subject: `Welcome to the Global Music Charts, ${state.artist.name}!`,
    body: `Congratulations, ${state.artist.name}! Your official executive inbox is now live.\n\nWatch this inbox for guest feature invites from major stars, Hollywood movie soundtrack (OST) offers, label scouting messages, VIP gala invitations, security leak warnings, and official award certifications.`,
    relatedApp: 'awards'
  });
  spawnVipMail();
  spawnSoundtrackMail();
  spawnFeatureMail();
  spawnFeatureMail();
  if (!state.industry.labelContract) {
    addMail({
      cat: 'labels',
      sender: 'Industry A&R Scouting Desk',
      subject: `A&R Teams Are Watching ${state.artist.name}`,
      body: `Our executive scouts flagged your profile (${fmtCompact(state.artist.monthlyListeners)} monthly listeners · Pop ${state.artist.popularity}/100).\n\nKeep stacking releases, Billboard peaks, and viral clips to unlock major advances — or head to the Labels app to review active contracts and bidding wars.`,
      relatedApp: 'labels'
    });
  }
}

const _mlOrigMigrate = migrateState;
migrateState = function(s) {
  s = _mlOrigMigrate(s);
  ensureInbox(s);
  return s;
};

// 4. Weekly auto-email generator on Friday close
const _mlOrigStepOneDay = stepOneDay;
stepOneDay = function() {
  if (!state) return _mlOrigStepOneDay();
  const prevTracks = state.catalog.tracks.length;
  const res = _mlOrigStepOneDay();
  if (res) {
    ensureInbox(state);
    // Expire old pending offers gently
    state.industry.inbox.forEach(m => {
      if (m.status === 'pending' && m.action?.expiresWeek && m.action.expiresWeek < state.meta.week) {
        m.status = 'declined';
      }
    });
    // Generate realistic fresh weekly emails
    if (Math.random() < 0.65) spawnFeatureMail();
    if (Math.random() < 0.45) spawnSoundtrackMail();
    if (Math.random() < 0.35 && state.artist.popularity >= 15) spawnVipMail();
    // Security leak alert email
    if (state.catalog.unreleased.length > 0 && !state.industry.security?.vault && state.meta.week % 5 === 0) {
      addMail({
        cat: 'security',
        sender: 'Vault Security Monitor',
        subject: `⚠ Warning: ${state.catalog.unreleased.length} Unreleased Demo(s) Unprotected`,
        body: `Our cloud scanner detected ${state.catalog.unreleased.length} unreleased track(s) without an Air-Gapped Offline Vault.\n\nUpgrade your Drive Security to stop hackers from leaking demos ahead of release day.`,
        relatedApp: 'security'
      });
    }
    // RIAA plaque ready notice
    if (prevTracks > 0 && state.meta.week % 4 === 0) {
      const ready = state.catalog.tracks.find(t => RIAA_TIERS.some(r => !(t.certs || []).includes(r.name) && getTrackRiaaUnits(t) >= r.units));
      if (ready) {
        addMail({
          cat: 'awards',
          sender: 'RIAA Certifications Office',
          subject: `Plaque Ready: "${ready.title}" Qualifies for Certification!`,
          body: `Good news, ${state.artist.name}!\n\n"${ready.title}" has crossed an official RIAA certification threshold (${fmtCompact(getTrackRiaaUnits(ready))} certified units). Open the RIAA Plaques app to claim your mounted plaque.`,
          relatedApp: 'riaa'
        });
      }
    }
  }
  return res;
};

// 5. Email Actions
function mlSelectMail(id) {
  const inbox = ensureInbox(state);
  const m = inbox.find(x => x.id === id);
  if (!m) return;
  m.read = true;
  state.industry.inboxUI.selectedId = id;
  saveCurrentSlot(); renderAll();
}

function mlMarkAllRead() {
  ensureInbox(state).forEach(m => { m.read = true; });
  saveCurrentSlot(); renderAll();
  showToast('All emails marked read.');
}

function mlDeleteMail(id) {
  state.industry.inbox = ensureInbox(state).filter(m => m.id !== id);
  if (state.industry.inboxUI.selectedId === id) {
    state.industry.inboxUI.selectedId = state.industry.inbox[0]?.id || null;
  }
  saveCurrentSlot(); renderAll();
}

function mlCreateCatalogTrack(title, opts) {
  return {
    id: uid('mlt_'), title, type: 'Single', albumId: opts.albumId || null, albumTitle: opts.albumTitle || null,
    eraName: state.meta.eraName, coverUrl: '', coverColor: COVER_COLORS[Math.floor(Math.random() * COVER_COLORS.length)],
    quality: opts.quality, genre: opts.genre || state.artist.genre, duration: 198,
    releaseDate: state.meta.date, releaseWeek: state.meta.week,
    ownsMasters: true, releasedUnder: opts.releasedUnder, contractSplit: 100, mastersSold: false,
    featuredArtist: opts.partner || null, featureSplit: 0, isFocusSingle: true,
    calloutScore: clamp(Math.round(opts.quality * 0.85 + 8), 25, 98),
    radioBurnout: 0, saves: 0, shazams: opts.shazams || 0, playlistReach: 0,
    todayStreams: 0, weekStreams: 0, lastClosedWeekStreams: 0, totalStreams: 0, ytdStreams: 0, debutStreams: 0,
    weekSales: 0, totalSales: 0, totalRev: 0, certs: [],
    platforms: { spotify: 0, youtube: 0, apple: 0, asia: 0, tidal: 0, deezer: 0, soundcloud: 0 },
    distributionWeeks: 0, woc: 0, peakHot100: null, lastWeekHot100: null, prevWeekHot100: null,
    peakG200: null, lastWeekG200: null, recurrent: false, currentHot100: null,
    visBoost: opts.visBoost || 35, firstWeekStreamBoost: 0.4, firstWeekSalesBoost: 0.25,
    mvBoost: 0, hasMV: false, liked: false, satMult: 1
  };
}

function mlAcceptMail(id) {
  const m = ensureInbox(state).find(x => x.id === id);
  if (!m || m.status !== 'pending' || !m.action) return;
  const act = m.action;

  if (act.type === 'feature') {
    state.artist.cash += act.fee;
    state.artist.fans += act.fansGain;
    state.artist.monthlyListeners += act.listenersGain;
    state.artist.hype = clamp(state.artist.hype + 12, 0, 100);
    if (typeof weekAcc !== 'undefined' && weekAcc) weekAcc.salesRev += act.fee;
    const trk = mlCreateCatalogTrack(`${act.title} (with ${act.partner})`, {
      quality: act.quality, genre: act.genre, partner: act.partner,
      releasedUnder: `${act.partner} / Feature`, visBoost: act.boost
    });
    state.catalog.tracks.unshift(trk);
    addCareerLog(`Guest Feature: ${act.partner}`, `Earned ${fmtMoney(act.fee)} & released "${trk.title}"!`);
    pushFeed('@PopBase', 'Pop Base', `🚨 COLLAB OUT NOW: ${act.partner} taps ${state.artist.name} for "${act.title}"!`, Math.round(act.fansGain * 1.4) + 1200);
    showToast(`🤝 Feature released! +${fmtMoney(act.fee)} & +${fmtCompact(act.fansGain)} fans!`);
  } else if (act.type === 'ost') {
    state.artist.cash += act.fee;
    state.artist.hype = clamp(state.artist.hype + act.hype, 0, 100);
    state.artist.prestige = clamp(state.artist.prestige + 4, 0, 100);
    if (typeof weekAcc !== 'undefined' && weekAcc) weekAcc.salesRev += act.fee;
    const albId = uid('ost_');
    state.catalog.albums.unshift({
      id: albId, title: `${act.project} (OST)`, format: 'Soundtrack', eraName: act.project,
      coverUrl: '', coverColor: COVER_COLORS[Math.floor(Math.random() * COVER_COLORS.length)],
      releaseDate: state.meta.date, releaseWeek: state.meta.week,
      quality: act.quality, trackCount: 1, ownsMasters: true, releasedUnder: act.studio,
      contractSplit: 100, mastersSold: false, oscarEmmyEligible: true,
      weekStreams: 0, totalStreams: 0, weekUnits: 0, totalUnits: 0, totalRev: act.fee,
      weekPhysicalSales: 0, totalPhysicalSales: 0, deluxeAdded: false, cohesionScore: 95,
      peakBB200: null, lastWeekBB200: null, prevWeekBB200: null, woc: 0
    });
    const trk = mlCreateCatalogTrack(`${act.song} (from ${act.project})`, {
      albumId: albId, albumTitle: `${act.project} (OST)`, quality: act.quality,
      releasedUnder: act.studio, shazams: act.shazams, visBoost: 55
    });
    state.catalog.tracks.unshift(trk);
    addCareerLog(`Movie Soundtrack: ${act.project}`, `Earned ${fmtMoney(act.fee)} & unlocked Oscar/Emmy eligibility!`);
    pushFeed('@ChartData', 'Chart Data', `🎬 OST ALERT: ${state.artist.name} drops "${act.song}" for "${act.project}"!`, Math.round(act.shazams * 0.5));
    showToast(`🎬 OST Deal Signed! +${fmtMoney(act.fee)} & Oscars/Emmys unlocked!`);
  } else if (act.type === 'vip') {
    state.artist.cash += act.fee || 0;
    state.artist.fans += act.fans || 0;
    state.artist.prestige = clamp(state.artist.prestige + (act.prestige || 0), 0, 100);
    state.artist.hype = clamp(state.artist.hype + (act.hype || 0), 0, 100);
    if (act.fee && typeof weekAcc !== 'undefined' && weekAcc) weekAcc.brandRev += act.fee;
    addCareerLog(`VIP Appearance: ${act.label}`, `Gained +${act.prestige} Prestige, +${act.hype} Hype${act.fee ? ` & ${fmtMoney(act.fee)}` : ''}!`);
    pushFeed('@PopCrave', 'Pop Crave', `✨ ${state.artist.name} stuns at ${act.label}!`, Math.round((act.fans || 5000) * 1.3));
    showToast(`✨ Attended ${act.label}!${act.fee ? ` +${fmtMoney(act.fee)}` : ''}`);
  }
  m.status = 'accepted';
  m.read = true;
  saveCurrentSlot(); renderAll();
}

function mlDeclineMail(id) {
  const m = ensureInbox(state).find(x => x.id === id);
  if (!m || m.status !== 'pending') return;
  m.status = 'declined';
  m.read = true;
  saveCurrentSlot(); renderAll();
  showToast('Offer declined.');
}

function mlOpenRelated(id) {
  const m = ensureInbox(state).find(x => x.id === id);
  if (!m) return;
  if (m.relatedPressTab) state.industry.pressTab = m.relatedPressTab;
  if (m.relatedApp) openAppDirect(m.relatedApp);
  else if (m.relatedTab) setTab(m.relatedTab);
}

// 6. Renderer
function renderInboxMailApp() {
  seedStarterInbox();
  const inbox = ensureInbox(state);
  const ui = state.industry.inboxUI;
  const unreadCount = inbox.filter(m => !m.read).length;
  const filtered = ui.filter === 'all' ? inbox : inbox.filter(m => m.cat === ui.filter);
  const selected = filtered.find(m => m.id === ui.selectedId) || filtered[0] || null;
  if (selected && ui.selectedId !== selected.id) {
    ui.selectedId = selected.id;
  }

  const backBar = typeof auBackBar === 'function'
    ? auBackBar('Inbox Mail')
    : `<div style="display:flex;align-items:center;gap:12px;"><button class="btn btn-ghost btn-sm" onclick="activeAppId=null;renderAll();">← Apps</button><h2>✉️ Inbox Mail</h2></div>`;

  let readerHtml = `<div class="ml-reader" style="align-items:center;justify-content:center;"><p class="muted">No messages in this folder yet. Advance to Friday for new invites!</p></div>`;
  if (selected) {
    const cm = ML_CAT_META[selected.cat] || ML_CAT_META.vip;
    const act = selected.action;
    let termsHtml = '';
    if (act?.type === 'feature') {
      termsHtml = `<div class="ml-terms">
        <div><div class="ml-term-lbl">Feature Fee</div><div class="ml-term-val" style="color:var(--green);">+${fmtMoney(act.fee)}</div></div>
        <div><div class="ml-term-lbl">Est. New Fans</div><div class="ml-term-val">+${fmtCompact(act.fansGain)}</div></div>
        <div><div class="ml-term-lbl">Quality Est.</div><div class="ml-term-val">${act.quality}/100</div></div>
        <div><div class="ml-term-lbl">Expires</div><div class="ml-term-val">Week ${act.expiresWeek}</div></div>
      </div>`;
    } else if (act?.type === 'ost') {
      termsHtml = `<div class="ml-terms">
        <div><div class="ml-term-lbl">Licensing Fee</div><div class="ml-term-val" style="color:var(--green);">+${fmtMoney(act.fee)}</div></div>
        <div><div class="ml-term-lbl">Shazam Surge</div><div class="ml-term-val" style="color:#38bdf8;">+${fmtCompact(act.shazams)}</div></div>
        <div><div class="ml-term-lbl">Awards Unlock</div><div class="ml-term-val" style="color:#fbbf24;">Oscar / Emmy</div></div>
        <div><div class="ml-term-lbl">Expires</div><div class="ml-term-val">Week ${act.expiresWeek}</div></div>
      </div>`;
    } else if (act?.type === 'vip') {
      termsHtml = `<div class="ml-terms">
        <div><div class="ml-term-lbl">Appearance Fee</div><div class="ml-term-val" style="color:var(--green);">${act.fee ? '+' + fmtMoney(act.fee) : 'VIP Guest'}</div></div>
        <div><div class="ml-term-lbl">Prestige</div><div class="ml-term-val">+${act.prestige}</div></div>
        <div><div class="ml-term-lbl">Hype Boost</div><div class="ml-term-val">+${act.hype}</div></div>
        <div><div class="ml-term-lbl">Fan Gain</div><div class="ml-term-val">+${fmtCompact(act.fans)}</div></div>
      </div>`;
    }

    readerHtml = `
      <div class="ml-reader">
        <div>
          <div class="ml-reader-kicker ml-tag ${selected.cat}">${cm.kicker}</div>
          <div class="ml-reader-title">${esc(selected.subject)}</div>
        </div>
        <div class="ml-reader-meta">
          <div style="display:flex;align-items:center;gap:12px;">
            <div class="ml-ico ${selected.cat}">${cm.icon}</div>
            <div>
              <strong style="font-size:0.9rem;">${esc(selected.sender)}</strong>
              <div class="muted" style="font-size:0.76rem;">To: ${esc(state.artist.name)}</div>
            </div>
          </div>
          <div class="ml-date" style="font-size:0.76rem;">${fmtDateStr(selected.date)}</div>
        </div>
        <div class="ml-body-box">${esc(selected.body)}</div>
        ${termsHtml}
        <div class="ml-actions">
          <button class="btn btn-ghost btn-sm" onclick="mlDeleteMail('${selected.id}')">Delete</button>
          <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
            ${selected.status === 'pending' ? `
              <button class="btn btn-ghost" onclick="mlDeclineMail('${selected.id}')">Decline</button>
              <button class="btn" onclick="mlAcceptMail('${selected.id}')">Accept Offer →</button>
            ` : selected.status === 'accepted' ? `
              <span class="badge badge-green" style="padding:8px 14px;">Accepted ✓</span>
            ` : selected.status === 'declined' ? `
              <span class="badge badge-red" style="padding:8px 14px;">Declined / Expired</span>
            ` : (selected.relatedApp || selected.relatedTab) ? `
              <button class="btn" onclick="mlOpenRelated('${selected.id}')">Open Related App →</button>
            ` : ''}
          </div>
        </div>
      </div>`;
  }

  return `${backBar}
    <div class="ml-hero">
      <div class="ml-hero-left">
        <div class="ml-hero-ico">📥</div>
        <div>
          <h2 style="font-size:1.3rem;">Inbox Mail · Executive Client</h2>
          <div class="muted" style="font-size:0.8rem;">Feature requests, movie soundtracks, label contracts, VIP invitations, security alerts & awards.</div>
        </div>
      </div>
      <div style="display:flex;align-items:center;gap:12px;">
        <span class="mono" style="color:var(--accent);font-weight:800;font-size:0.84rem;">${unreadCount} unread</span>
        ${unreadCount > 0 ? `<button class="btn btn-ghost btn-sm" onclick="mlMarkAllRead()">Mark All Read</button>` : ''}
      </div>
    </div>

    <div class="ml-pills">
      ${ML_CATS.map(([cid, nm]) => {
        const cnt = cid === 'all' ? inbox.length : inbox.filter(m => m.cat === cid).length;
        return `<button class="ml-pill ${ui.filter===cid?'active':''}" onclick="state.industry.inboxUI.filter='${cid}';renderAll();">${nm}${cid==='all'?` (${cnt})`:cnt?` (${cnt})`:''}</button>`;
      }).join('')}
    </div>

    <div class="ml-split">
      <div class="ml-list">
        ${filtered.length ? filtered.map(m => {
          const cm = ML_CAT_META[m.cat] || ML_CAT_META.vip;
          const isSel = selected && selected.id === m.id;
          return `<button class="ml-item ${isSel?'selected':''} ${!m.read?'unread':''}" onclick="mlSelectMail('${m.id}')">
            <div class="ml-ico ${m.cat}">${cm.icon}</div>
            <div style="flex:1;min-width:0;">
              <div class="ml-item-top">
                <span class="ml-sender">${esc(m.sender)}</span>
                <span class="ml-date">${mlShortDate(m.date)}</span>
              </div>
              <div class="ml-subj">${esc(m.subject)}</div>
              <div class="ml-prev"><span class="ml-tag ${m.cat}">${cm.tag}</span>· ${esc(m.body.replace(/\s+/g, ' '))}</div>
            </div>
          </button>`;
        }).join('') : `<div class="card"><p class="muted" style="font-size:0.82rem;">No emails in this category yet.</p></div>`}
      </div>
      ${readerHtml}
    </div>`;
}

// 7. Wire into renderSingleApp, renderAppsGrid & Topbar Mail badge
const _mlOrigRenderSingleApp = renderSingleApp;
renderSingleApp = function(id) {
  if (id === 'inbox') return renderInboxMailApp();
  return _mlOrigRenderSingleApp(id);
};

const _mlOrigRenderAll = renderAll;
renderAll = function() {
  _mlOrigRenderAll();
  if (!state) return;
  const right = document.querySelector('.topbar-right');
  if (right && !document.getElementById('mlTopBtn')) {
    const b = document.createElement('button');
    b.id = 'mlTopBtn';
    b.className = 'btn btn-ghost btn-sm ml-top-btn';
    b.onclick = () => openAppDirect('inbox');
    right.prepend(b);
  }
  const mb = document.getElementById('mlTopBtn');
  if (mb) {
    const unread = ensureInbox(state).filter(m => !m.read).length;
    mb.innerHTML = `✉️ Mail${unread ? `<span class="ml-top-dot">${unread}</span>` : ''}`;
  }
};
