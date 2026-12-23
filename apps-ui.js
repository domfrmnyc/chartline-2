// ============================================================
// CHARTLINE — REAL-APP UI OVERHAUL (apps-ui.js)
// Authentic UIs for Tidal, Deezer, SoundCloud, Twitch, TikTok,
// Instagram, X, Discord, Patreon, YouTube, Spotify, Apple Music,
// Metacritic, RIAA Plaque Wall, Awards/EGOT, Distribution & Security.
// Load AFTER releases.js in index.html: <script src="apps-ui.js"></script>
// ============================================================

(function injectRealAppsCss() {
  if (document.getElementById('cl-real-apps-css')) return;
  const s = document.createElement('style');
  s.id = 'cl-real-apps-css';
  s.textContent = `
    @keyframes clEq { 0%,100% { height: 22%; } 50% { height: 100%; } }
    @keyframes clPulse { 0%,100% { opacity: 1; } 50% { opacity: 0.45; } }
    .cl-eq { display:inline-flex; align-items:flex-end; gap:2px; height:14px; vertical-align:middle; }
    .cl-eq span { width:3px; background:currentColor; border-radius:2px; animation:clEq 0.75s ease-in-out infinite; }
    .cl-eq span:nth-child(2) { animation-delay:0.2s; }
    .cl-eq span:nth-child(3) { animation-delay:0.4s; }
    .cl-back-bar { display:flex; align-items:center; justify-content:space-between; gap:10px; margin-bottom:4px; flex-wrap:wrap; }

    /* Apps Hub search */
    .cl-apps-search { max-width:260px; background:var(--surface-2); border:1px solid var(--border); border-radius:999px; padding:8px 14px; font-size:0.84rem; color:var(--text); }
    .cl-app-badge { position:absolute; top:8px; right:8px; font-size:0.6rem; font-weight:800; padding:2px 6px; border-radius:99px; background:var(--accent); color:var(--accent-fg); letter-spacing:0.04em; }
    .cl-app-badge.live { background:#eb0400; color:#fff; animation:clPulse 1.5s infinite; }
    .app-tile { position:relative; }

    /* ===== TIDAL ===== */
    .td-shell { background:#000000; color:#fff; border-radius:16px; overflow:hidden; border:1px solid rgba(255,255,255,0.12); }
    .td-nav { display:flex; justify-content:space-between; align-items:center; padding:12px 22px; background:#0a0a0a; border-bottom:1px solid rgba(255,255,255,0.08); flex-wrap:wrap; gap:10px; }
    .td-logo { display:inline-flex; align-items:center; gap:8px; font-family:'Outfit',sans-serif; font-weight:900; letter-spacing:0.18em; font-size:0.95rem; }
    .td-qual-pills { display:flex; gap:4px; background:#151515; padding:3px; border-radius:999px; border:1px solid rgba(255,255,255,0.1); }
    .td-qual-btn { background:transparent; border:none; color:#9ca3af; font-size:0.68rem; font-weight:800; padding:5px 10px; border-radius:999px; cursor:pointer; letter-spacing:0.06em; }
    .td-qual-btn.active { background:#00ffff; color:#000; }
    .td-hero { position:relative; padding:42px 26px 26px; background:linear-gradient(125deg, rgba(0,255,255,0.14), #000 58%, rgba(16,185,129,0.08)); display:flex; align-items:flex-end; justify-content:space-between; gap:22px; flex-wrap:wrap; border-bottom:1px solid rgba(255,255,255,0.08); }
    .td-avatar { width:126px; height:126px; border-radius:10px; overflow:hidden; background:#111; display:flex; align-items:center; justify-content:center; font-size:2.8rem; font-weight:800; border:1px solid rgba(255,255,255,0.16); flex-shrink:0; }
    .td-avatar img { width:100%; height:100%; object-fit:cover; }
    .td-badge { display:inline-flex; align-items:center; gap:5px; font-size:0.64rem; font-weight:800; letter-spacing:0.08em; padding:3px 7px; border-radius:4px; border:1px solid rgba(0,255,255,0.45); color:#00ffff; background:rgba(0,255,255,0.08); }
    .td-badge.gold { border-color:rgba(230,184,92,0.55); color:#f5d07a; background:rgba(230,184,92,0.1); }
    .td-badge.atmos { border-color:rgba(255,255,255,0.3); color:#e5e7eb; background:rgba(255,255,255,0.06); }
    .td-btn { background:#fff; color:#000; border:none; border-radius:8px; padding:10px 20px; font-weight:800; font-size:0.84rem; cursor:pointer; display:inline-flex; align-items:center; gap:7px; }
    .td-btn:hover { background:#00ffff; }
    .td-btn-ghost { background:rgba(255,255,255,0.08); color:#fff; border:1px solid rgba(255,255,255,0.16); border-radius:8px; padding:10px 16px; font-weight:700; font-size:0.82rem; cursor:pointer; }
    .td-body { padding:20px 24px 26px; display:flex; flex-direction:column; gap:22px; }
    .td-row { display:grid; grid-template-columns:30px 44px 1fr 82px 92px 86px 50px; gap:10px; align-items:center; padding:8px 10px; border-radius:8px; cursor:pointer; transition:background 0.12s; }
    .td-row:hover { background:rgba(255,255,255,0.07); }
    .td-row.playing { background:rgba(0,255,255,0.09); }
    @media(max-width:780px){ .td-row { grid-template-columns:26px 40px 1fr 78px; } .td-hide-sm { display:none; } }
    .td-bar { background:#0c0c0c; border-top:1px solid rgba(255,255,255,0.1); padding:12px 22px; display:flex; align-items:center; justify-content:space-between; gap:14px; flex-wrap:wrap; }
    .td-wave-prog { flex:1; min-width:140px; max-width:340px; height:4px; background:#262626; border-radius:99px; overflow:hidden; }
    .td-wave-prog > div { height:100%; width:38%; background:#00ffff; }

    /* ===== DEEZER ===== */
    .dz-shell { background:#0f0d13; color:#fff; border-radius:16px; overflow:hidden; border:1px solid rgba(162,56,255,0.3); }
    .dz-nav { display:flex; justify-content:space-between; align-items:center; padding:12px 22px; background:#14111a; border-bottom:1px solid rgba(255,255,255,0.07); flex-wrap:wrap; gap:10px; }
    .dz-wordmark { font-family:'Outfit',sans-serif; font-weight:900; font-size:1.35rem; letter-spacing:-0.03em; display:inline-flex; align-items:center; gap:7px; }
    .dz-hero { padding:34px 26px 24px; background:radial-gradient(circle at 18% 20%, rgba(162,56,255,0.42), transparent 52%), linear-gradient(180deg, #241038 0%, #0f0d13 100%); display:flex; align-items:center; gap:22px; flex-wrap:wrap; }
    .dz-avatar { width:128px; height:128px; border-radius:999px; overflow:hidden; background:#261a36; display:flex; align-items:center; justify-content:center; font-size:2.8rem; font-weight:800; box-shadow:0 16px 38px rgba(162,56,255,0.35); border:2px solid rgba(162,56,255,0.5); flex-shrink:0; }
    .dz-avatar img { width:100%; height:100%; object-fit:cover; }
    .dz-flow-btn { background:linear-gradient(135deg,#a238ff,#ef5466); color:#fff; border:none; border-radius:999px; padding:11px 22px; font-weight:800; font-size:0.86rem; cursor:pointer; display:inline-flex; align-items:center; gap:8px; box-shadow:0 8px 24px rgba(162,56,255,0.4); }
    .dz-flow-btn:hover { filter:brightness(1.1); transform:translateY(-1px); }
    .dz-mood { background:rgba(255,255,255,0.07); border:1px solid rgba(255,255,255,0.1); color:#e5e7eb; padding:6px 13px; border-radius:999px; font-size:0.76rem; font-weight:700; cursor:pointer; }
    .dz-mood.active { background:#a238ff; border-color:#a238ff; color:#fff; }
    .dz-body { padding:18px 24px 26px; display:flex; flex-direction:column; gap:22px; }
    .dz-row { display:grid; grid-template-columns:28px 42px 1fr auto 32px 50px; gap:12px; align-items:center; padding:8px 10px; border-radius:8px; cursor:pointer; }
    .dz-row:hover { background:rgba(162,56,255,0.12); }
    .dz-row.playing { background:rgba(162,56,255,0.2); }
    .dz-alb-grid { display:grid; grid-template-columns:repeat(auto-fill, minmax(150px, 1fr)); gap:14px; }
    .dz-alb-card { background:#18141f; border-radius:10px; padding:12px; cursor:pointer; transition:0.15s; border:1px solid rgba(255,255,255,0.06); }
    .dz-alb-card:hover { background:#231d2e; border-color:rgba(162,56,255,0.45); }

    /* ===== SOUNDCLOUD ===== */
    .sc-shell { background:#111111; color:#fff; border-radius:16px; overflow:hidden; border:1px solid rgba(255,85,0,0.3); }
    .sc-nav { display:flex; justify-content:space-between; align-items:center; padding:10px 20px; background:#1c1c1c; border-bottom:1px solid #2a2a2a; flex-wrap:wrap; gap:10px; }
    .sc-hero { padding:26px; background:linear-gradient(115deg, #2d1b12 0%, #7c2d12 48%, #c2410c 100%); display:flex; align-items:center; gap:22px; flex-wrap:wrap; }
    .sc-avatar { width:126px; height:126px; border-radius:999px; overflow:hidden; background:#111; border:3px solid rgba(255,255,255,0.2); display:flex; align-items:center; justify-content:center; font-size:2.8rem; font-weight:800; flex-shrink:0; }
    .sc-avatar img { width:100%; height:100%; object-fit:cover; }
    .sc-tag { display:inline-block; background:rgba(0,0,0,0.82); color:#fff; padding:5px 12px; font-weight:800; font-size:1.55rem; font-family:'Outfit',sans-serif; margin-bottom:6px; }
    .sc-subtag { display:inline-block; background:rgba(0,0,0,0.72); color:#e5e7eb; padding:3px 10px; font-size:0.84rem; }
    .sc-pro { background:#ff5500; color:#fff; font-size:0.64rem; font-weight:900; padding:2px 6px; border-radius:4px; margin-left:8px; letter-spacing:0.06em; vertical-align:middle; }
    .sc-split { display:grid; grid-template-columns:1.85fr 1fr; gap:20px; padding:20px; align-items:start; }
    @media(max-width:900px){ .sc-split { grid-template-columns:1fr; } }
    .sc-track { background:#181818; border:1px solid #262626; border-radius:10px; padding:14px; display:flex; gap:14px; align-items:flex-start; }
    .sc-play { width:40px; height:40px; border-radius:999px; background:#ff5500; color:#fff; border:none; font-size:1rem; display:flex; align-items:center; justify-content:center; cursor:pointer; flex-shrink:0; }
    .sc-play:hover { background:#ff7733; }
    .sc-wave-wrap { position:relative; margin:10px 0 8px; }
    .sc-comments-strip { display:flex; gap:10px; flex-wrap:wrap; margin-top:6px; }
    .sc-cmt { background:#222; border-radius:999px; padding:3px 10px; font-size:0.72rem; color:#d1d5db; display:inline-flex; align-items:center; gap:5px; }
    .sc-cmt b { color:#ff7733; }
    .sc-stats-row { display:flex; gap:14px; font-size:0.74rem; color:#9ca3af; font-family:'JetBrains Mono',monospace; flex-wrap:wrap; }
    .sc-side-box { background:#181818; border:1px solid #262626; border-radius:10px; padding:16px; }

    /* ===== TWITCH ===== */
    .tw-shell { background:#0e0e10; color:#efeff1; border-radius:16px; overflow:hidden; border:1px solid rgba(145,70,255,0.35); }
    .tw-nav { display:flex; justify-content:space-between; align-items:center; padding:10px 18px; background:#18181b; border-bottom:1px solid #2d2d32; flex-wrap:wrap; gap:10px; }
    .tw-layout { display:grid; grid-template-columns:1.85fr 320px; min-height:460px; }
    @media(max-width:960px){ .tw-layout { grid-template-columns:1fr; } }
    .tw-stage-col { display:flex; flex-direction:column; }
    .tw-player { aspect-ratio:16/9; background:radial-gradient(circle at 50% 45%, rgba(145,70,255,0.32), #09090b 70%); position:relative; display:flex; flex-direction:column; align-items:center; justify-content:center; padding:22px; overflow:hidden; border-bottom:1px solid #26262c; }
    .tw-live-badge { position:absolute; top:14px; left:14px; background:#eb0400; color:#fff; font-weight:900; font-size:0.72rem; letter-spacing:0.08em; padding:3px 9px; border-radius:5px; display:inline-flex; align-items:center; gap:5px; }
    .tw-live-badge::before { content:''; width:7px; height:7px; border-radius:99px; background:#fff; animation:clPulse 1.2s infinite; }
    .tw-viewer-pill { position:absolute; bottom:14px; left:14px; background:rgba(0,0,0,0.72); color:#fff; font-size:0.76rem; font-weight:700; padding:4px 10px; border-radius:6px; font-family:'JetBrains Mono',monospace; }
    .tw-stage-ring { width:104px; height:104px; border-radius:999px; padding:4px; background:linear-gradient(135deg,#9146ff,#eb0400,#06b6d4); box-shadow:0 0 36px rgba(145,70,255,0.55); }
    .tw-stage-ring-inner { width:100%; height:100%; border-radius:999px; overflow:hidden; background:#18181b; display:flex; align-items:center; justify-content:center; font-size:2.4rem; font-weight:800; }
    .tw-stage-ring-inner img { width:100%; height:100%; object-fit:cover; }
    .tw-info { padding:14px 18px; display:flex; justify-content:space-between; align-items:flex-start; gap:14px; flex-wrap:wrap; border-bottom:1px solid #26262c; }
    .tw-btn { background:#9146ff; color:#fff; border:none; border-radius:7px; padding:8px 14px; font-weight:800; font-size:0.82rem; cursor:pointer; }
    .tw-btn:hover:not(:disabled) { background:#a970ff; }
    .tw-btn:disabled { opacity:0.45; cursor:not-allowed; }
    .tw-chat { background:#18181b; border-left:1px solid #2d2d32; display:flex; flex-direction:column; height:100%; max-height:600px; }
    .tw-chat-head { padding:10px 14px; font-weight:800; font-size:0.74rem; letter-spacing:0.08em; text-transform:uppercase; border-bottom:1px solid #2d2d32; display:flex; justify-content:space-between; align-items:center; }
    .tw-hype { padding:8px 12px; background:linear-gradient(90deg, rgba(145,70,255,0.22), rgba(235,4,0,0.14)); border-bottom:1px solid #2d2d32; font-size:0.72rem; }
    .tw-chat-msgs { flex:1; overflow-y:auto; padding:10px 12px; display:flex; flex-direction:column; gap:7px; font-size:0.8rem; }
    .tw-msg-badge { display:inline-block; font-size:0.58rem; font-weight:900; padding:1px 4px; border-radius:3px; margin-right:4px; vertical-align:middle; }
    .tw-chat-input { padding:10px; border-top:1px solid #2d2d32; display:flex; gap:6px; }
    .tw-vods { padding:16px 18px; background:#0e0e10; }
    .tw-vod-grid { display:grid; grid-template-columns:repeat(auto-fill, minmax(210px, 1fr)); gap:12px; margin-top:10px; }

    /* ===== TIKTOK ===== */
    .tt-shell { background:#000; color:#fff; border-radius:16px; overflow:hidden; border:1px solid rgba(37,244,238,0.25); }
    .tt-header { padding:26px; display:flex; align-items:center; gap:22px; flex-wrap:wrap; background:radial-gradient(circle at 80% 10%, rgba(254,44,85,0.2), transparent 45%), radial-gradient(circle at 12% 20%, rgba(37,244,238,0.16), transparent 45%), #0a0a0a; border-bottom:1px solid #1f1f23; }
    .tt-avatar { width:108px; height:108px; border-radius:999px; overflow:hidden; background:#18181b; border:2px solid #25f4ee; box-shadow:3px 0 0 #fe2c55, -3px 0 0 #25f4ee; display:flex; align-items:center; justify-content:center; font-size:2.4rem; font-weight:800; flex-shrink:0; }
    .tt-avatar img { width:100%; height:100%; object-fit:cover; }
    .tt-btn { background:#fe2c55; color:#fff; border:none; border-radius:8px; padding:9px 18px; font-weight:800; font-size:0.84rem; cursor:pointer; }
    .tt-btn:disabled { opacity:0.4; cursor:not-allowed; }
    .tt-stats { display:flex; gap:22px; margin:10px 0; font-size:0.9rem; flex-wrap:wrap; }
    .tt-sound-bar { margin:16px 22px 0; padding:12px 16px; background:#161823; border:1px solid rgba(255,255,255,0.08); border-radius:12px; display:flex; justify-content:space-between; align-items:center; gap:12px; flex-wrap:wrap; }
    .tt-grid { display:grid; grid-template-columns:repeat(auto-fill, minmax(168px, 1fr)); gap:8px; padding:16px 22px 24px; }
    .tt-vid { aspect-ratio:9/15; border-radius:10px; position:relative; overflow:hidden; padding:12px; display:flex; flex-direction:column; justify-content:space-between; border:1px solid rgba(255,255,255,0.08); }
    .tt-vid-views { font-family:'JetBrains Mono',monospace; font-size:0.78rem; font-weight:800; text-shadow:0 2px 6px rgba(0,0,0,0.85); }

    /* ===== INSTAGRAM ===== */
    .ig-shell { background:#000; color:#fff; border-radius:16px; overflow:hidden; border:1px solid #262626; }
    .ig-head { padding:26px; display:flex; align-items:center; gap:28px; flex-wrap:wrap; border-bottom:1px solid #262626; }
    .ig-ring { width:124px; height:124px; border-radius:999px; padding:4px; background:linear-gradient(45deg,#f09433,#e6683c,#dc2743,#cc2366,#bc1888); flex-shrink:0; }
    .ig-ring-in { width:100%; height:100%; border-radius:999px; overflow:hidden; background:#000; border:3px solid #000; display:flex; align-items:center; justify-content:center; font-size:2.6rem; font-weight:800; }
    .ig-ring-in img { width:100%; height:100%; object-fit:cover; }
    .ig-highlights { display:flex; gap:18px; overflow-x:auto; padding:16px 26px; border-bottom:1px solid #262626; }
    .ig-hl { display:flex; flex-direction:column; align-items:center; gap:6px; flex-shrink:0; font-size:0.72rem; color:#d1d5db; }
    .ig-hl-circ { width:62px; height:62px; border-radius:999px; border:1px solid #3f3f46; padding:3px; display:flex; align-items:center; justify-content:center; background:#121212; font-size:1.3rem; }
    .ig-tabs { display:flex; justify-content:center; gap:36px; border-bottom:1px solid #262626; }
    .ig-tab { background:none; border:none; border-top:2px solid transparent; color:#737373; padding:12px 6px; font-size:0.74rem; font-weight:800; letter-spacing:0.1em; text-transform:uppercase; cursor:pointer; }
    .ig-tab.active { color:#fff; border-top-color:#fff; }
    .ig-grid { display:grid; grid-template-columns:repeat(3, minmax(0,1fr)); gap:4px; padding:4px; }
    .ig-tile { aspect-ratio:1; position:relative; overflow:hidden; background:#121212; display:flex; align-items:center; justify-content:center; font-weight:800; }
    .ig-tile img { width:100%; height:100%; object-fit:cover; }
    .ig-tile-ov { position:absolute; inset:0; background:linear-gradient(to top, rgba(0,0,0,0.8) 0%, transparent 55%); display:flex; flex-direction:column; justify-content:flex-end; padding:10px; font-size:0.76rem; }

    /* ===== X (TWITTER) ===== */
    .x-shell { background:#000; color:#e7e9ea; border-radius:16px; overflow:hidden; border:1px solid #2f3336; }
    .x-grid { display:grid; grid-template-columns:1.65fr 1fr; }
    @media(max-width:900px){ .x-grid { grid-template-columns:1fr; } }
    .x-banner { height:128px; background:linear-gradient(120deg, #1d4ed8, #0f172a 55%, #ec4899); }
    .x-pfp { width:84px; height:84px; border-radius:999px; overflow:hidden; border:4px solid #000; margin-top:-42px; background:#16181c; display:flex; align-items:center; justify-content:center; font-size:2rem; font-weight:800; }
    .x-pfp img { width:100%; height:100%; object-fit:cover; }
    .x-composer { padding:14px 18px; border-top:1px solid #2f3336; border-bottom:1px solid #2f3336; display:flex; gap:12px; align-items:flex-start; }
    .x-composer textarea { background:transparent; border:none; color:#e7e9ea; font-size:0.98rem; resize:none; padding:4px 0; }
    .x-post-btn { background:#1d9bf0; color:#fff; border:none; border-radius:999px; padding:8px 18px; font-weight:800; font-size:0.84rem; cursor:pointer; }
    .x-post-btn:disabled { opacity:0.45; cursor:not-allowed; }
    .x-tweet { padding:14px 18px; border-bottom:1px solid #2f3336; display:flex; gap:12px; }
    .x-tweet:hover { background:rgba(255,255,255,0.025); }
    .x-actions { display:flex; gap:24px; margin-top:10px; color:#71767b; font-size:0.76rem; font-family:'JetBrains Mono',monospace; flex-wrap:wrap; }
    .x-act-btn { background:none; border:none; color:#71767b; cursor:pointer; font-size:0.76rem; font-family:'JetBrains Mono',monospace; padding:0; }
    .x-act-btn.liked { color:#f91880; }
    .x-side { border-left:1px solid #2f3336; padding:16px; display:flex; flex-direction:column; gap:14px; }
    .x-trend-box { background:#16181c; border-radius:16px; padding:14px 16px; }
    .x-trend { padding:10px 0; border-bottom:1px solid #2f3336; }
    .x-trend:last-child { border-bottom:none; }

    /* ===== DISCORD ===== */
    .dc-shell { background:#313338; color:#dbdee1; border-radius:16px; overflow:hidden; border:1px solid #1e1f22; display:grid; grid-template-columns:58px 200px 1fr 185px; min-height:470px; }
    @media(max-width:980px){ .dc-shell { grid-template-columns:160px 1fr; } .dc-rail,.dc-members { display:none; } }
    @media(max-width:640px){ .dc-shell { grid-template-columns:1fr; } .dc-channels { display:none; } }
    .dc-rail { background:#1e1f22; padding:12px 0; display:flex; flex-direction:column; align-items:center; gap:10px; }
    .dc-srv-ico { width:40px; height:40px; border-radius:14px; background:#5865f2; color:#fff; display:flex; align-items:center; justify-content:center; font-weight:900; font-size:1rem; overflow:hidden; }
    .dc-srv-ico img { width:100%; height:100%; object-fit:cover; }
    .dc-channels { background:#2b2d31; display:flex; flex-direction:column; }
    .dc-srv-head { padding:13px 14px; font-weight:800; font-size:0.9rem; color:#fff; border-bottom:1px solid #1e1f22; }
    .dc-ch { display:flex; align-items:center; gap:6px; width:calc(100% - 12px); margin:2px 6px; padding:7px 10px; border-radius:6px; border:none; background:transparent; color:#949ba4; font-size:0.84rem; font-weight:600; cursor:pointer; text-align:left; }
    .dc-ch:hover { background:#35373c; color:#dbdee1; }
    .dc-ch.active { background:#404249; color:#fff; }
    .dc-main { display:flex; flex-direction:column; background:#313338; min-width:0; }
    .dc-top { padding:12px 16px; border-bottom:1px solid #232428; display:flex; justify-content:space-between; align-items:center; gap:8px; }
    .dc-msgs { flex:1; overflow-y:auto; padding:14px 16px; display:flex; flex-direction:column; gap:14px; max-height:370px; }
    .dc-msg { display:flex; gap:12px; align-items:flex-start; }
    .dc-react { display:inline-flex; align-items:center; gap:4px; background:#2b2d31; border:1px solid #3f4147; border-radius:6px; padding:2px 7px; font-size:0.74rem; color:#dbdee1; cursor:pointer; margin-top:6px; margin-right:5px; }
    .dc-react.on { background:rgba(88,101,242,0.22); border-color:#5865f2; color:#fff; }
    .dc-input-bar { padding:12px 16px; display:flex; gap:8px; }
    .dc-input-bar input { background:#383a40; border:none; border-radius:8px; }
    .dc-members { background:#2b2d31; padding:14px 12px; border-left:1px solid #232428; font-size:0.8rem; display:flex; flex-direction:column; gap:10px; }

    /* ===== PATREON ===== */
    .pt-shell { background:#0d0d10; color:#fff; border-radius:16px; overflow:hidden; border:1px solid rgba(255,66,77,0.3); }
    .pt-banner { height:145px; background:linear-gradient(120deg, #ff424d 0%, #831843 55%, #0f172a 100%); display:flex; align-items:flex-end; padding:20px 24px; }
    .pt-tier-grid { display:grid; grid-template-columns:repeat(auto-fit, minmax(220px, 1fr)); gap:14px; }
    .pt-tier { background:#18181d; border:1px solid rgba(255,255,255,0.1); border-radius:14px; padding:18px; display:flex; flex-direction:column; justify-content:space-between; gap:12px; }
    .pt-tier.featured { border-color:#ff424d; background:linear-gradient(180deg, rgba(255,66,77,0.12), #18181d); }

    /* ===== YOUTUBE ===== */
    .yt-banner { height:130px; border-radius:14px; background:linear-gradient(115deg, #27272a, #991b1b 55%, #18181b); margin-bottom:14px; position:relative; overflow:hidden; }
    .yt-ch-head { display:flex; align-items:center; justify-content:space-between; gap:18px; flex-wrap:wrap; margin-bottom:16px; }
    .yt-tabs { display:flex; gap:18px; border-bottom:1px solid rgba(255,255,255,0.1); margin-bottom:16px; }
    .yt-tab { background:none; border:none; border-bottom:2px solid transparent; color:#aaa; font-weight:700; font-size:0.86rem; padding:10px 4px; cursor:pointer; }
    .yt-tab.active { color:#fff; border-bottom-color:#fff; }
    .yt-play-ov { width:52px; height:36px; border-radius:10px; background:rgba(255,0,0,0.92); color:#fff; display:flex; align-items:center; justify-content:center; font-size:1rem; box-shadow:0 6px 20px rgba(0,0,0,0.5); }

    /* ===== METACRITIC / RIAA / AWARDS / DIST ===== */
    .mc-score { width:62px; height:62px; border-radius:10px; display:flex; align-items:center; justify-content:center; font-family:'Outfit',sans-serif; font-weight:900; font-size:1.7rem; color:#09090d; flex-shrink:0; }
    .mc-score.green { background:#66cc33; }
    .mc-score.yellow { background:#ffcc33; }
    .mc-score.red { background:#ff3333; color:#fff; }
    .plaque-grid { display:grid; grid-template-columns:repeat(auto-fill, minmax(290px, 1fr)); gap:16px; }
    .plaque-frame { background:linear-gradient(145deg,#181512,#0c0a09); border:3px solid #3f382e; border-radius:12px; padding:18px; box-shadow:inset 0 0 24px rgba(0,0,0,0.8), 0 12px 26px rgba(0,0,0,0.45); display:flex; flex-direction:column; gap:12px; }
    .plaque-disc { width:64px; height:64px; border-radius:999px; flex-shrink:0; display:flex; align-items:center; justify-content:center; position:relative; box-shadow:0 4px 14px rgba(0,0,0,0.65); }
    .plaque-disc::after { content:''; width:18px; height:18px; border-radius:99px; background:#141210; border:2px solid rgba(255,255,255,0.25); }
    .plaque-disc.gold { background:conic-gradient(#d4a017,#f9e076,#b8860b,#f9e076,#d4a017); }
    .plaque-disc.platinum { background:conic-gradient(#94a3b8,#f8fafc,#64748b,#f1f5f9,#94a3b8); }
    .plaque-disc.diamond { background:conic-gradient(#38bdf8,#e0f2fe,#0284c7,#bae6fd,#38bdf8); }
    .plaque-disc.locked { background:#27272a; opacity:0.45; }
    .plaque-plate { background:linear-gradient(90deg,#2b2416,#3d311d,#2b2416); border:1px solid rgba(230,184,92,0.4); border-radius:6px; padding:8px 10px; font-size:0.74rem; color:#f3d284; text-align:center; }
    .riaa-tabs { display:flex; gap:6px; flex-wrap:wrap; margin:12px 0 16px; }
    .riaa-tab { border:1px solid var(--border); background:var(--surface-2); color:var(--text); border-radius:999px; padding:8px 13px; font-weight:750; cursor:pointer; }
    .riaa-tab.active { background:#d9a51b; color:#17120a; border-color:#f4d46c; }
    .riaa-bulkbar { display:flex; align-items:center; justify-content:space-between; gap:12px; flex-wrap:wrap; margin-bottom:12px; }
    .riaa-award-frame { position:relative; min-height:214px; padding:18px; display:flex; flex-direction:column; align-items:center; justify-content:space-between; gap:12px; overflow:hidden; text-align:center; color:#f6f3ec; background:linear-gradient(145deg,#26231e,#090a0c 58%,#22201b); border:5px solid #b8a77b; border-radius:5px; box-shadow:inset 0 0 0 2px #38342c,inset 0 0 22px #000,0 12px 24px #0008; }
    .riaa-award-frame::before { content:''; position:absolute; inset:7px; border:1px solid #c9bb94; pointer-events:none; }
    .riaa-award-record { width:76px; height:76px; flex:none; border-radius:50%; background:repeating-radial-gradient(circle at center,#171717 0 3px,#282828 4px 6px,#151515 7px 9px); border:3px solid #c5a748; box-shadow:0 4px 16px #000; position:relative; }
    .riaa-award-record::after { content:''; position:absolute; width:20px; height:20px; border-radius:50%; left:50%; top:50%; transform:translate(-50%,-50%); background:linear-gradient(135deg,#f5dc76,#8d6918); border:2px solid #f4edcf; }
    .riaa-award-nameplate { width:100%; padding:9px 8px; color:#2d2515; background:linear-gradient(90deg,#9b7c32,#f4df91,#aa8839); border:1px solid #faedba; font-family:Georgia,serif; font-size:.72rem; letter-spacing:.08em; text-transform:uppercase; box-shadow:0 2px 5px #0009; }
    .riaa-award-frame.spotify { border-color:#1ed760; background:linear-gradient(145deg,#0b2114,#050806 60%,#112417); }
    .riaa-award-frame.spotify::before { border-color:#55e887; }
    .riaa-award-frame.spotify .riaa-award-record { border-color:#1ed760; }
    .riaa-award-frame.spotify .riaa-award-record::after { background:linear-gradient(135deg,#1ed760,#087b36); }
    .riaa-award-frame.spotify .riaa-award-nameplate { background:linear-gradient(90deg,#0d7d3b,#8df2b2,#128342); color:#04180b; border-color:#b4ffd0; }
  `;
  document.head.appendChild(s);
})();

// ============================================================
// SMALL PERSISTENT UI STATE (SAFE WITH ALL OLD SAVES)
// ============================================================
function ensureSocialUI() {
  state.industry.socialUI ||= {
    tidalQual: 'MAX',
    dzMood: 'All Flow',
    dcChannel: 'announcements',
    dcMessages: {},
    dcReactions: {},
    twStreamType: 'Listening Party',
    twChat: [],
    twLiveTitle: '',
    ttFormat: 'Teaser Snippet',
    igTab: 'posts',
    xTab: 'posts',
    xLikes: {},
    ytTab: 'home',
    appsQuery: '',
    riaaTab: 'singles'
  };
  const ui = state.industry.socialUI;
  ui.dcMessages ||= {};
  ui.dcReactions ||= {};
  ui.twChat ||= [];
  ui.xLikes ||= {};
  return ui;
}

const _auOrigMigrate = migrateState;
migrateState = function(s) {
  s = _auOrigMigrate(s);
  s.industry.socialUI ||= {
    tidalQual: 'MAX', dzMood: 'All Flow', dcChannel: 'announcements', dcMessages: {}, dcReactions: {},
    twStreamType: 'Listening Party', twChat: [], twLiveTitle: '', ttFormat: 'Teaser Snippet',
    igTab: 'posts', xTab: 'posts', xLikes: {}, ytTab: 'home', appsQuery: ''
  };
  return s;
};

// Deterministic SVG waveform generator for SoundCloud
function scWaveformSvg(seedStr, progress = 0.34, width = 460, height = 54) {
  let h = 2166136261;
  for (let i = 0; i < seedStr.length; i++) {
    h ^= seedStr.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  const bars = 68;
  const barW = 4;
  const gap = (width - bars * barW) / (bars - 1);
  let rects = '';
  for (let i = 0; i < bars; i++) {
    h = Math.imul(h ^ (i * 2654435761), 1597334677) >>> 0;
    const norm = (h % 1000) / 1000;
    const env = Math.sin((i / bars) * Math.PI) * 0.45 + 0.55;
    const bh = Math.max(8, Math.round((norm * 0.72 + 0.28) * env * height));
    const y = Math.round((height - bh) * 0.68);
    const x = (i * (barW + gap)).toFixed(1);
    const fill = i / bars <= progress ? '#ff5500' : '#52525b';
    rects += `<rect x="${x}" y="${y}" width="${barW}" height="${bh}" rx="1.5" fill="${fill}"/>`;
  }
  return `<svg viewBox="0 0 ${width} ${height}" width="100%" height="${height}" preserveAspectRatio="none" style="display:block;">${rects}</svg>`;
}

function auHandle() {
  return '@' + state.artist.name.toLowerCase().replace(/[^a-z0-9]/g, '');
}

function auBackBar(label, extraHtml = '') {
  return `<div class="cl-back-bar">
    <button class="btn btn-ghost btn-sm" onclick="activeAppId=null; renderAll();">← Apps</button>
    <div style="display:flex; gap:8px; align-items:center; flex-wrap:wrap;">${extraHtml}<span class="muted" style="font-size:0.78rem;">${esc(label)}</span></div>
  </div>`;
}

// ============================================================
// INTERACTIVE APP ACTIONS
// ============================================================
function twSendChat() {
  const inp = document.getElementById('twChatBox');
  const text = (inp?.value || '').trim();
  if (!text) return;
  const ui = ensureSocialUI();
  ui.twChat.push({ user: state.artist.name, role: 'HOST', color: '#a970ff', text });
  ui.twChat = ui.twChat.slice(-26);
  saveCurrentSlot(); renderAll();
}

function twRunStream() {
  const ui = ensureSocialUI();
  const prevStreams = state.industry.community.twitchStreams || 0;
  postSocial('twitch');
  if ((state.industry.community.twitchStreams || 0) > prevStreams) {
    const trk = state.catalog.tracks[0];
    const hypeLines = [
      `OMGGG ${state.artist.name} IS LIVE ${ui.twStreamType.toUpperCase()}!!`,
      trk ? `PLAY "${trk.title.toUpperCase()}" RIGHT NOW 😭🔥` : `SO READY FOR THE DEBUT ERA!!`,
      `${state.artist.fandom} check-in!! drop your city!!`,
      `W stream W artist W vocals 👑`,
      `chat moving so fast nobody will see I bought 3 vinyls`
    ];
    const fans = [
      { u: 'vinylcollector', col: '#38bdf8', b: 'VIP' },
      { u: 'chartobsessed', col: '#f472b6', b: 'SUB' },
      { u: 'mod_alex', col: '#22c55e', b: 'MOD' },
      { u: 'pop_archivist', col: '#facc15', b: 'SUB' },
      { u: 'late_night_stan', col: '#fb923c', b: '' }
    ];
    hypeLines.forEach((txt, i) => {
      ui.twChat.push({ user: fans[i].u, role: fans[i].b, color: fans[i].col, text: txt });
    });
    ui.twChat = ui.twChat.slice(-26);
    saveCurrentSlot(); renderAll();
  }
}

function xPostCustomTweet() {
  const inp = document.getElementById('xComposeText');
  const txt = (inp?.value || '').trim();
  const cooled = state.industry.socialCooldowns.twitter >= state.meta.week;
  if (!txt && cooled) return showToast('Already got this week’s promo boost — write a message to tweet!');
  if (!cooled && (state.catalog.tracks.length > 0 || state.industry.activeTour || state.catalog.preSaves.length > 0)) {
    const before = state.industry.feed.length;
    postSocial('twitter');
    if (txt && state.industry.feed.length > before) {
      state.industry.feed.unshift({ handle: auHandle(), name: state.artist.name, text: txt, likes: Math.round(state.artist.fans * 0.12 + rand(90, 600)), date: state.meta.date, isYou: true });
      saveCurrentSlot(); renderAll();
    }
    return;
  }
  if (!txt) return showToast('Write a tweet first!');
  pushFeed(auHandle(), state.artist.name, txt, Math.round(state.artist.fans * 0.08 + rand(50, 320)));
  saveCurrentSlot(); renderAll();
  showToast('Posted to X!');
}

function xToggleLike(idx) {
  const ui = ensureSocialUI();
  ui.xLikes[idx] = !ui.xLikes[idx];
  saveCurrentSlot(); renderAll();
}

function dcSendMessage() {
  const inp = document.getElementById('dcMsgBox');
  const txt = (inp?.value || '').trim();
  if (!txt) return;
  const ui = ensureSocialUI();
  ui.dcMessages[ui.dcChannel] ||= [];
  ui.dcMessages[ui.dcChannel].push({ user: state.artist.name, role: 'OWNER', color: '#e6b85c', time: 'Just now', text: txt });
  ui.dcMessages[ui.dcChannel] = ui.dcMessages[ui.dcChannel].slice(-20);
  saveCurrentSlot(); renderAll();
}

function dcToggleReact(key) {
  const ui = ensureSocialUI();
  ui.dcReactions[key] = !ui.dcReactions[key];
  saveCurrentSlot(); renderAll();
}

function igPostCustom() {
  const cooled = state.industry.socialCooldowns.instagram >= state.meta.week;
  if (cooled) return showToast('Already posted on Instagram this week.');
  postSocial('instagram');
}

function ttPostClip() {
  const cooled = state.industry.socialCooldowns.tiktok >= state.meta.week;
  if (cooled) return showToast('Already posted on TikTok this week.');
  const ui = ensureSocialUI();
  const cap = (document.getElementById('ttCaptionInp')?.value || '').trim();
  const before = state.industry.tiktokClips.length;
  postSocial('tiktok');
  if (cap && state.industry.tiktokClips.length > before) {
    state.industry.tiktokClips[0].caption = `${cap} (${ui.ttFormat})`;
    saveCurrentSlot(); renderAll();
  }
}

// ============================================================
// ENHANCED APPS GRID (WITH SEARCH + LIVE BADGES)
// ============================================================
renderAppsGrid = function() {
  const ui = state ? ensureSocialUI() : { appsQuery: '' };
  const q = (ui.appsQuery || '').trim().toLowerCase();
  const shown = APPS_LIST.filter(a => {
    const catOk = appsFilter === 'all' || a.cat.toLowerCase() === appsFilter;
    const qOk = !q || a.name.toLowerCase().includes(q) || a.cat.toLowerCase().includes(q);
    return catOk && qOk;
  });
  const c = state.industry.labelContract;
  const badgeFor = (appId) => {
    if (appId === 'twitch') return `<span class="cl-app-badge live">LIVE</span>`;
    if (appId === 'tidal') return `<span class="cl-app-badge" style="background:#00ffff;color:#000;">MAX</span>`;
    if (appId === 'deezer') return `<span class="cl-app-badge" style="background:#a238ff;color:#fff;">FLOW</span>`;
    if (appId === 'spotify_artists' && state.catalog.preSaves.some(p => !p.editorialPitched)) return `<span class="cl-app-badge" style="background:#1ed760;color:#000;">PITCH</span>`;
    if (appId === 'wealth' && state.artist.cash >= 250000) return `<span class="cl-app-badge" style="background:#10b981;color:#041b11;">$$</span>`;
    if (appId === 'riaa') {
      const ready = state.catalog.tracks.some(t => RIAA_TIERS.some(r => !(t.certs||[]).includes(r.name) && getTrackRiaaUnits(t) >= r.units)) || state.catalog.albums.some(alb => RIAA_TIERS.some(r => !(alb.certs||[]).includes(r.name) && getRiaaAlbumUnits(alb) >= r.units)) || state.catalog.tracks.some(t => (Number(t.platforms?.spotify)||0) >= 1000000000 && !t.billionsClubCertified);
      if (ready) return `<span class="cl-app-badge">NEW</span>`;
    }
    return '';
  };

  return `
    <div class="card" style="background:linear-gradient(120deg, var(--surface) 40%, rgba(59,130,246,0.12));">
      <div class="card-hd" style="margin-bottom:12px;">
        <div>
          <div class="badge badge-blue" style="margin-bottom:6px;">EXECUTIVE SUITE</div>
          <h2>Music Industry Ecosystem & Apps</h2>
          <div class="muted" style="font-size:0.84rem;">Deal: <strong>${c ? esc(c.name) : 'Independent'}</strong> · Brands: <strong>${state.industry.brands.length}</strong> · Net Worth: <strong class="mono" style="color:var(--green);">${fmtCompact(getPlayerForbesBreakdown().total)}</strong></div>
        </div>
        <input class="cl-apps-search" placeholder="Search apps (Tidal, Deezer, Twitch...)" value="${esc(ui.appsQuery || '')}" oninput="ensureSocialUI().appsQuery=this.value; renderAll(); const el=document.querySelector('.cl-apps-search'); if(el){el.focus(); el.setSelectionRange(el.value.length, el.value.length);}" />
      </div>
      <div class="pill-tabs">${['all','analytics','streaming','social','charts','career'].map(f => `<button class="pill-tab ${appsFilter===f?'active':''}" onclick="appsFilter='${f}'; renderAll();">${f.toUpperCase()}</button>`).join('')}</div>
    </div>
    <div class="apps-grid">
      ${shown.map(app => `<button class="app-tile" onclick="activeAppId='${app.id}'; renderAll();">${badgeFor(app.id)}<div class="app-icon" style="background:${app.bg}; color:${app.fg};">${app.icon}</div><strong style="font-size:0.86rem;">${app.name}</strong><span class="muted" style="font-size:0.7rem;">${app.cat}</span></button>`).join('')}
    </div>
  `;
};

// ============================================================
// WRAP renderSingleApp WITH REALISTIC APP UIs
// ============================================================
// RIAA and Spotify recognition helpers.
function getRiaaAlbumUnits(album) {
  const reported = Number(album.totalUnits) || 0;
  const streamUnits = Math.floor((Number(album.totalStreams) || 0) / 1200);
  return Math.max(reported, streamUnits + (Number(album.totalPhysicalSales) || 0));
}

function certifyAlbum(albumId, tierId) {
  const album = state.catalog.albums.find(item => item.id === albumId);
  const tier = RIAA_TIERS.find(item => item.id === tierId);
  if (!album || !tier) return;
  album.certs ||= [];
  if (album.certs.includes(tier.name)) return showToast(`Already certified ${tier.name}.`);
  if (getRiaaAlbumUnits(album) < tier.units) return showToast(`Needs ${fmtCompact(tier.units)} album units.`);
  const cost = getRiaaCertificationCost(tier);
  if (state.artist.cash < cost) return showToast(`Need ${fmtMoney(cost)}.`);
  state.artist.cash -= cost;
  album.certs.push(tier.name);
  addCareerLog(`RIAA ${tier.name} Plaque`, `"${album.title}" certified for ${fmtMoney(cost)}.`);
  saveCurrentSlot(); renderAll();
  showToast(`${tier.icon} ${tier.name} plaque earned for "${album.title}"!`);
}

function certifyAllRiaa(kind) {
  const items = kind === 'albums' ? state.catalog.albums : state.catalog.tracks;
  const getUnits = kind === 'albums' ? getRiaaAlbumUnits : getTrackRiaaUnits;
  const pending = [];
  items.forEach(item => {
    item.certs ||= [];
    const units = getUnits(item);
    RIAA_TIERS.forEach(tier => {
      if (units >= tier.units && !item.certs.includes(tier.name)) pending.push({ item, tier, cost: getRiaaCertificationCost(tier) });
    });
  });
  if (!pending.length) return showToast(`No new eligible ${kind === 'albums' ? 'album' : 'single'} certifications.`);
  const total = pending.reduce((sum, entry) => sum + entry.cost, 0);
  if (state.artist.cash < total) return showToast(`Need ${fmtMoney(total)} to certify all ${pending.length} eligible plaques.`);
  state.artist.cash -= total;
  pending.forEach(({ item, tier }) => item.certs.push(tier.name));
  addCareerLog('RIAA Certifications', `Certified ${pending.length} new ${kind === 'albums' ? 'album' : 'single'} plaque(s) for ${fmtMoney(total)}.`);
  saveCurrentSlot(); renderAll();
  showToast(`Certified ${pending.length} new ${kind === 'albums' ? 'album' : 'single'} plaque(s)!`);
}

function claimSpotifyBillionsClub(trackId) {
  const track = state.catalog.tracks.find(item => item.id === trackId);
  if (!track || (Number(track.platforms?.spotify) || 0) < 1000000000) return;
  if (track.billionsClubCertified) return showToast('This track already has its Billions Club plaque.');
  track.billionsClubCertified = true;
  addCareerLog('Spotify Billions Club', `"${track.title}" entered the Billions Club with 1B Spotify streams.`);
  saveCurrentSlot(); renderAll();
  showToast(`"${track.title}" received its Spotify Billions Club plaque!`);
}

function claimAllSpotifyBillionsClub() {
  const eligible = state.catalog.tracks.filter(track => (Number(track.platforms?.spotify) || 0) >= 1000000000 && !track.billionsClubCertified);
  if (!eligible.length) return showToast('No new tracks are eligible for the Spotify Billions Club.');
  eligible.forEach(track => { track.billionsClubCertified = true; });
  addCareerLog('Spotify Billions Club', `${eligible.length} track(s) received Billions Club plaques.`);
  saveCurrentSlot(); renderAll();
  showToast(`${eligible.length} track(s) added to the Spotify Billions Club!`);
}

const _auOrigRenderSingleApp = renderSingleApp;
renderSingleApp = function(id) {
  const a = state.artist;
  const ui = ensureSocialUI();
  const topTracks = [...state.catalog.tracks].sort((x, y) => (y.totalStreams || 0) - (x.totalStreams || 0));
  const nowPlaying = state.catalog.tracks.find(t => t.id === playingTrackId) || topTracks[0] || null;
  const eqHtml = `<span class="cl-eq"><span></span><span></span><span></span></span>`;

  // ---------- 1. TIDAL ----------
  if (id === 'tidal') {
    const tTracks = [...state.catalog.tracks].sort((x, y) => (y.platforms.tidal || 0) - (x.platforms.tidal || 0));
    const totalTidal = tTracks.reduce((s, t) => s + (t.platforms.tidal || 0), 0);
    const totalEarn = totalTidal * PLATFORM_RATES.tidal;
    const qual = ui.tidalQual || 'MAX';
    return `${auBackBar('TIDAL')}
      <div class="td-shell">
        <div class="td-nav">
          <div class="td-logo"><span>◆◆<br/><span style="font-size:0.72em;letter-spacing:0;position:relative;top:-6px;">◆</span></span> TIDAL</div>
          <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
            <span style="font-size:0.72rem;color:#9ca3af;">STREAM QUALITY</span>
            <div class="td-qual-pills">
              ${['LOW','HIGH','MAX'].map(q => `<button class="td-qual-btn ${qual===q?'active':''}" onclick="ensureSocialUI().tidalQual='${q}';saveCurrentSlot();renderAll();">${q==='MAX'?'MAX FLAC':q}</button>`).join('')}
            </div>
          </div>
        </div>
        <div class="td-hero">
          <div style="display:flex;align-items:flex-end;gap:22px;flex-wrap:wrap;">
            <div class="td-avatar">${fbImg(a.photoUrl, a.name[0])}</div>
            <div>
              <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px;">
                <span class="td-badge">✓ ARTIST</span>
                <span class="td-badge gold">MAX · 24-BIT / 192 kHz</span>
                <span class="td-badge atmos">DOLBY ATMOS</span>
              </div>
              <h1 style="font-size:clamp(2rem,4vw,3rem);line-height:1;">${esc(a.name)}</h1>
              <div class="muted" style="font-size:0.84rem;margin-top:8px;">${esc(a.genre)} · <strong class="mono" style="color:#fff;">${fmtCompact(totalTidal)}</strong> Tidal plays · <strong class="mono" style="color:#00ffff;">${fmtMoney(totalEarn)}</strong> earned</div>
              <div style="display:flex;gap:10px;margin-top:14px;flex-wrap:wrap;">
                <button class="td-btn" onclick="playTrack('${tTracks[0]?.id || ''}','TIDAL')">▶ Play</button>
                <button class="td-btn-ghost" onclick="shuffleArtist('TIDAL')">🔀 Shuffle</button>
              </div>
            </div>
          </div>
          <div style="background:rgba(0,255,255,0.08);border:1px solid rgba(0,255,255,0.3);border-radius:12px;padding:12px 16px;text-align:right;" class="mono">
            <div style="font-size:0.65rem;color:#00ffff;font-weight:800;letter-spacing:0.08em;">HIGHEST DSP PAYOUT</div>
            <div style="font-size:1.25rem;font-weight:800;margin-top:2px;">$0.0110 / stream</div>
            <div style="font-size:0.7rem;color:#9ca3af;">3.2× Spotify rate</div>
          </div>
        </div>
        <div class="td-body">
          <div>
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
              <h3 style="font-size:1.05rem;">Top Tracks</h3>
              <span class="muted" style="font-size:0.74rem;">HiRes FLAC Catalog</span>
            </div>
            ${tTracks.length ? tTracks.slice(0, 10).map((t, i) => {
              const plays = t.platforms.tidal || 0;
              const isPl = playingTrackId === t.id;
              return `<div class="td-row ${isPl?'playing':''}" onclick="playTrack('${t.id}','TIDAL')">
                <span class="mono muted" style="text-align:center;">${isPl ? `<span style="color:#00ffff;">${eqHtml}</span>` : i + 1}</span>
                <div class="cover-art" style="width:42px;height:42px;border-radius:6px;background:${t.coverColor};">${fbImg(t.coverUrl, t.title[0])}</div>
                <div style="min-width:0;">
                  <div style="font-weight:700;color:${isPl?'#00ffff':'#fff'};white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${esc(t.title)}</div>
                  <div class="muted" style="font-size:0.72rem;">${t.featuredArtist ? `feat. ${esc(t.featuredArtist)}` : esc(t.albumTitle || 'Single')}</div>
                </div>
                <span class="td-hide-sm"><span class="td-badge ${i<2?'gold':''}">${i<2?'MAX':'FLAC'}</span></span>
                <span class="mono muted td-hide-sm" style="text-align:right;font-size:0.78rem;">${fmtCompact(plays)}</span>
                <span class="mono" style="text-align:right;font-size:0.78rem;color:#10b981;">${fmtMoney(plays * PLATFORM_RATES.tidal)}</span>
                <span class="mono muted td-hide-sm" style="text-align:right;font-size:0.76rem;">${fmtDur(t.duration)}</span>
              </div>`;
            }).join('') : `<p class="muted">No releases yet — record & drop music in Studio to stream on TIDAL.</p>`}
          </div>
          ${state.catalog.albums.length ? `
            <div>
              <h3 style="font-size:1.05rem;margin-bottom:10px;">Albums in Master Quality</h3>
              <div class="dz-alb-grid">${state.catalog.albums.slice(0, 6).map(alb => `
                <div class="dz-alb-card" style="background:#0d0d0d;border-color:rgba(255,255,255,0.09);" onclick="playAlbum('${alb.id}','TIDAL')">
                  <div class="sp-card-art" style="background:${alb.coverColor};">${fbImg(alb.coverUrl, alb.title[0])}</div>
                  <div style="font-weight:700;font-size:0.86rem;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${esc(alb.title)}</div>
                  <div style="display:flex;justify-content:space-between;align-items:center;margin-top:4px;">
                    <span class="muted" style="font-size:0.7rem;">${new Date(alb.releaseDate).getFullYear()}</span>
                    <span class="td-badge gold" style="font-size:0.56rem;">MAX</span>
                  </div>
                </div>`).join('')}
              </div>
            </div>` : ''}
        </div>
        ${nowPlaying ? `<div class="td-bar">
          <div style="display:flex;align-items:center;gap:12px;">
            <div class="cover-art" style="width:42px;height:42px;border-radius:6px;background:${nowPlaying.coverColor};">${fbImg(nowPlaying.coverUrl, nowPlaying.title[0])}</div>
            <div><strong style="font-size:0.86rem;">${esc(nowPlaying.title)}</strong><div class="muted" style="font-size:0.72rem;">${esc(a.name)} · <span style="color:#00ffff;font-weight:700;">${qual === 'MAX' ? 'MAX 24-bit/192kHz' : qual === 'HIGH' ? 'HIGH 16-bit/44.1kHz' : 'LOW 320kbps'}</span></div></div>
          </div>
          <div class="td-wave-prog"><div></div></div>
          <span class="mono muted" style="font-size:0.76rem;">1:12 / ${fmtDur(nowPlaying.duration)}</span>
        </div>` : ''}
      </div>`;
  }

  // ---------- 2. DEEZER ----------
  if (id === 'deezer') {
    const dTracks = [...state.catalog.tracks].sort((x, y) => (y.platforms.deezer || 0) - (x.platforms.deezer || 0));
    const totalDz = dTracks.reduce((s, t) => s + (t.platforms.deezer || 0), 0);
    const mood = ui.dzMood || 'All Flow';
    const topRegions = Object.entries(a.regions).sort((x, y) => y[1] - x[1]).slice(0, 4);
    return `${auBackBar('Deezer')}
      <div class="dz-shell">
        <div class="dz-nav">
          <div class="dz-wordmark"><span style="color:#a238ff;font-size:1.5rem;">💜</span> deezer</div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            ${['All Flow','Chill','Workout','Party','Focus'].map(m => `<button class="dz-mood ${mood===m?'active':''}" onclick="ensureSocialUI().dzMood='${m}';saveCurrentSlot();renderAll();">${m}</button>`).join('')}
          </div>
        </div>
        <div class="dz-hero">
          <div class="dz-avatar">${fbImg(a.photoUrl, a.name[0])}</div>
          <div style="flex:1;min-width:220px;">
            <div style="font-size:0.74rem;font-weight:800;color:#d8b4fe;letter-spacing:0.08em;margin-bottom:4px;">VERIFIED ARTIST · ${esc(a.genre.toUpperCase())}</div>
            <h1 style="font-size:clamp(2rem,4vw,3.1rem);line-height:1.02;">${esc(a.name)}</h1>
            <div class="muted" style="font-size:0.86rem;margin-top:8px;"><strong class="mono" style="color:#fff;">${fmtCompact(a.fans)}</strong> fans · <strong class="mono" style="color:#d8b4fe;">${fmtCompact(totalDz)}</strong> streams · <strong class="mono" style="color:#10b981;">${fmtMoney(totalDz * PLATFORM_RATES.deezer)}</strong> earned</div>
            <div style="display:flex;gap:10px;margin-top:16px;flex-wrap:wrap;align-items:center;">
              <button class="dz-flow-btn" onclick="shuffleArtist('Deezer Flow (${mood})')">▶ Play Flow (${esc(mood)})</button>
              <button class="btn btn-ghost btn-sm" style="border-radius:999px;border-color:rgba(162,56,255,0.5);" onclick="playTrack('${dTracks[0]?.id || ''}','Deezer')">Mix</button>
              <span class="badge" style="background:rgba(162,56,255,0.2);color:#e9d5ff;">HiFi FLAC · $0.0055/stream</span>
            </div>
          </div>
        </div>
        <div class="dz-body">
          <div class="sp-two">
            <div>
              <h3 style="margin-bottom:10px;">Top tracks</h3>
              ${dTracks.length ? dTracks.slice(0, 8).map((t, i) => {
                const isPl = playingTrackId === t.id;
                return `<div class="dz-row ${isPl?'playing':''}" onclick="playTrack('${t.id}','Deezer')">
                  <span class="mono muted">${isPl ? `<span style="color:#c084fc;">${eqHtml}</span>` : i + 1}</span>
                  <div class="cover-art" style="width:42px;height:42px;border-radius:6px;background:${t.coverColor};">${fbImg(t.coverUrl, t.title[0])}</div>
                  <div style="min-width:0;">
                    <div style="font-weight:700;color:${isPl?'#d8b4fe':'#fff'};white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${esc(t.title)}</div>
                    <div class="muted" style="font-size:0.72rem;">${t.featuredArtist ? `feat. ${esc(t.featuredArtist)}` : esc(t.albumTitle || 'Single')}</div>
                  </div>
                  <span class="mono muted" style="font-size:0.78rem;">${fmtCompact(t.platforms.deezer || 0)}</span>
                  <button class="sp-like ${t.liked?'liked':''}" style="${t.liked?'color:#a238ff;':''}" onclick="toggleLikeTrack('${t.id}',event)">${t.liked?'♥':'♡'}</button>
                  <span class="mono muted" style="font-size:0.76rem;text-align:right;">${fmtDur(t.duration)}</span>
                </div>`;
              }).join('') : `<p class="muted">No tracks on Deezer yet.</p>`}
            </div>
            <div style="background:#18141f;border:1px solid rgba(162,56,255,0.22);border-radius:12px;padding:16px;">
              <h3 style="font-size:0.98rem;margin-bottom:12px;">Deezer Audience Regions</h3>
              <div class="list-stack">
                ${topRegions.map(([reg, val]) => `<div><div style="display:flex;justify-content:space-between;font-size:0.78rem;"><span>${reg}</span><strong class="mono">${val}%</strong></div><div class="bar-bg"><div class="bar-fill" style="width:${val}%;background:linear-gradient(90deg,#a238ff,#ef5466);"></div></div></div>`).join('')}
              </div>
              <div style="margin-top:14px;padding-top:12px;border-top:1px solid rgba(255,255,255,0.08);font-size:0.76rem;" class="muted">Deezer is strongest in Europe & Latin America — touring those legs boosts Flow placement!</div>
            </div>
          </div>
          ${state.catalog.albums.length ? `
            <div>
              <h3 style="margin-bottom:10px;">Discography</h3>
              <div class="dz-alb-grid">${state.catalog.albums.slice(0, 6).map(alb => `
                <div class="dz-alb-card" onclick="playAlbum('${alb.id}','Deezer')">
                  <div class="sp-card-art" style="background:${alb.coverColor};">${fbImg(alb.coverUrl, alb.title[0])}</div>
                  <div style="font-weight:700;font-size:0.86rem;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${esc(alb.title)}</div>
                  <div class="muted" style="font-size:0.72rem;margin-top:3px;">${esc(alb.format || 'Album')} · ${new Date(alb.releaseDate).getFullYear()}</div>
                </div>`).join('')}
              </div>
            </div>` : ''}
        </div>
      </div>`;
  }

  // ---------- 3. SOUNDCLOUD ----------
  if (id === 'soundcloud') {
    const sTracks = [...state.catalog.tracks].sort((x, y) => (y.platforms.soundcloud || 0) - (x.platforms.soundcloud || 0));
    const totalSc = sTracks.reduce((s, t) => s + (t.platforms.soundcloud || 0), 0);
    const fanLines = ['this drop!! 🔥', 'found this at 3am 😭', 'underrated gem', 'instant repost', 'on repeat all week', '0:42 goes crazy'];
    return `${auBackBar('SoundCloud')}
      <div class="sc-shell">
        <div class="sc-nav">
          <div style="display:flex;align-items:center;gap:10px;font-weight:900;font-family:'Outfit',sans-serif;">
            <span style="background:#ff5500;color:#fff;padding:3px 9px;border-radius:6px;">☁</span> SOUNDCLOUD
          </div>
          <span class="mono muted" style="font-size:0.74rem;">Rate: <strong style="color:#ff7733;">$0.0022/stream</strong> · Total: <strong style="color:#fff;">${fmtCompact(totalSc)}</strong> plays</span>
        </div>
        <div class="sc-hero">
          <div class="sc-avatar">${fbImg(a.photoUrl, a.name[0])}</div>
          <div>
            <div><span class="sc-tag">${esc(a.name)}<span class="sc-pro">PRO UNLIMITED</span></span></div>
            <div><span class="sc-subtag">${esc(a.genre)} · ${esc(Object.entries(a.regions).sort((x,y)=>y[1]-x[1])[0][0])}</span></div>
          </div>
        </div>
        <div class="sc-split">
          <div class="list-stack">
            <div style="display:flex;justify-content:space-between;align-items:center;">
              <h3 style="font-size:1rem;">Uploads & Waveforms</h3>
              <button class="btn btn-sm" style="background:#ff5500;color:#fff;" onclick="setTab('studio')">+ Record Track</button>
            </div>
            ${sTracks.length ? sTracks.slice(0, 7).map((t, i) => {
              const plays = t.platforms.soundcloud || 0;
              const isPl = playingTrackId === t.id;
              const prog = isPl ? 0.58 : 0.24 + (i % 4) * 0.08;
              return `<div class="sc-track">
                <div class="cover-art" style="width:94px;height:94px;border-radius:6px;background:${t.coverColor};">${fbImg(t.coverUrl, t.title[0])}</div>
                <div style="flex:1;min-width:0;">
                  <div style="display:flex;align-items:center;gap:10px;justify-content:space-between;flex-wrap:wrap;">
                    <div style="display:flex;align-items:center;gap:10px;min-width:0;">
                      <button class="sc-play" onclick="playTrack('${t.id}','SoundCloud')">${isPl ? '⏸' : '▶'}</button>
                      <div style="min-width:0;">
                        <div class="muted" style="font-size:0.72rem;">${esc(a.name)}</div>
                        <div style="font-weight:700;font-size:0.96rem;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${esc(t.title)}</div>
                      </div>
                    </div>
                    <span class="badge" style="background:#27272a;color:#d1d5db;">#${esc(t.genre.replace(/[^a-z]/gi,''))}</span>
                  </div>
                  <div class="sc-wave-wrap" style="cursor:pointer;" onclick="playTrack('${t.id}','SoundCloud')">${scWaveformSvg(t.id, prog)}</div>
                  <div class="sc-stats-row">
                    <span>▶ ${fmtCompact(plays)}</span>
                    <span>♥ ${fmtCompact(Math.round(plays * 0.045))}</span>
                    <span>↻ ${fmtCompact(Math.round(plays * 0.012))}</span>
                    <span style="color:#10b981;">${fmtMoney(plays * PLATFORM_RATES.soundcloud)}</span>
                  </div>
                  <div class="sc-comments-strip">
                    <span class="sc-cmt"><b>@fan_${(i+2)*11}</b> ${fanLines[i % fanLines.length]}</span>
                    <span class="sc-cmt"><b>@beathead</b> ${fanLines[(i+3) % fanLines.length]}</span>
                  </div>
                </div>
              </div>`;
            }).join('') : `<div class="sc-side-box"><p class="muted">No SoundCloud uploads yet. Drop your debut single in Studio!</p></div>`}
          </div>
          <div style="display:flex;flex-direction:column;gap:14px;">
            <div class="sc-side-box">
              <div class="grid-3" style="gap:8px;text-align:center;">
                <div><div class="muted" style="font-size:0.68rem;">FOLLOWERS</div><strong class="mono" style="font-size:1.1rem;">${fmtCompact(a.fans * 0.42)}</strong></div>
                <div><div class="muted" style="font-size:0.68rem;">TRACKS</div><strong class="mono" style="font-size:1.1rem;">${sTracks.length}</strong></div>
                <div><div class="muted" style="font-size:0.68rem;">EARNED</div><strong class="mono" style="font-size:1.1rem;color:#10b981;">${fmtCompact(totalSc * PLATFORM_RATES.soundcloud)}</strong></div>
              </div>
            </div>
            <div class="sc-side-box">
              <div style="font-weight:700;font-size:0.84rem;margin-bottom:8px;">Top Supporters</div>
              <div class="list-stack" style="gap:6px;font-size:0.78rem;">
                ${['nova_archive','undergrd_plug','vinylhead99','late_drive_fm'].map((u, idx) => `<div style="display:flex;justify-content:space-between;"><span>@${u}</span><span class="mono muted">${(4 - idx) * 18} plays</span></div>`).join('')}
              </div>
            </div>
          </div>
        </div>
      </div>`;
  }

  // ---------- 4. TWITCH ----------
  if (id === 'twitch') {
    const cooled = state.industry.socialCooldowns.twitch >= state.meta.week;
    const liveViewers = Math.max(42, Math.round(a.fans * 0.028 + a.hype * 12 + (state.industry.community.twitchStreams || 0) * 18));
    const trk = state.catalog.tracks[0];
    const defaultMsgs = [
      { user: 'mod_alex', role: 'MOD', color: '#22c55e', text: `Welcome to ${a.name}'s stream! Drop a follow & keep chat hype!` },
      { user: 'melody_stan', role: 'SUB', color: '#f472b6', text: trk ? `still obsessed with "${trk.title}" tbh` : `ready for the debut single!!` },
      { user: 'vinylcollector', role: 'VIP', color: '#38bdf8', text: `just subscribed for 6 months! ${a.fandom} rise up 👑` },
      { user: 'beat_lab', role: '', color: '#fbbf24', text: `turn the vocals up a tiny bit!! sounds insane` }
    ];
    const chatMsgs = ui.twChat.length ? ui.twChat : defaultMsgs;
    const hypePct = Math.min(100, 28 + ((a.hype || 20) * 0.72));
    const streamTitle = ui.twLiveTitle || `${ui.twStreamType}: ${trk ? `Playing "${trk.title}" & chatting!` : 'Hanging out with ' + a.fandom + '!'}`;
    return `${auBackBar('Twitch')}
      <div class="tw-shell">
        <div class="tw-nav">
          <div style="display:flex;align-items:center;gap:12px;">
            <span style="font-family:'Outfit',sans-serif;font-weight:900;color:#a970ff;font-size:1.15rem;">twitch</span>
            <span class="muted" style="font-size:0.78rem;">Music · ${esc(a.genre)}</span>
          </div>
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
            <span class="badge" style="background:rgba(145,70,255,0.22);color:#d8b4fe;">${state.industry.community.twitchStreams || 0} Streams</span>
            <select style="width:auto;padding:5px 10px;font-size:0.76rem;" onchange="ensureSocialUI().twStreamType=this.value;saveCurrentSlot();renderAll();">
              ${['Listening Party','Studio Session','Acoustic Set','Fan Q&A'].map(t => `<option ${ui.twStreamType===t?'selected':''}>${t}</option>`).join('')}
            </select>
            <button class="tw-btn" ${cooled?'disabled':''} onclick="twRunStream()">${cooled?'Streamed This Week':'🔴 Go Live (8% En)'}</button>
          </div>
        </div>
        <div class="tw-layout">
          <div class="tw-stage-col">
            <div class="tw-player">
              <span class="tw-live-badge">${cooled ? 'LIVE · REPLAY' : 'LIVE'}</span>
              <div class="tw-stage-ring"><div class="tw-stage-ring-inner">${fbImg(a.photoUrl, a.name[0])}</div></div>
              <div style="margin-top:14px;display:flex;align-items:center;gap:8px;color:#d8b4fe;font-weight:800;font-size:0.86rem;">${eqHtml} ${esc(ui.twStreamType.toUpperCase())} · ${esc(a.name)}</div>
              <div class="muted" style="font-size:0.76rem;margin-top:4px;">${esc(a.fandom)} Watch Party & Exclusive Studio Feed</div>
              <span class="tw-viewer-pill">● ${fmtInt(liveViewers)} viewers</span>
            </div>
            <div class="tw-info">
              <div style="min-width:0;flex:1;">
                <h3 style="font-size:1.05rem;">${esc(streamTitle)}</h3>
                <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:6px;">
                  <span class="badge" style="background:#26262c;color:#adadb8;">${esc(a.genre)}</span>
                  <span class="badge" style="background:#26262c;color:#adadb8;">English</span>
                  <span class="badge" style="background:rgba(145,70,255,0.22);color:#d8b4fe;">${esc(a.fandom)}</span>
                </div>
              </div>
              <div class="mono" style="text-align:right;font-size:0.76rem;">
                <div style="color:#a970ff;font-weight:800;">Hype Train Lvl ${Math.max(1, Math.floor(hypePct / 20))}</div>
                <div class="muted">Est. payout: ${fmtMoney(Math.round(liveViewers * 0.08))}/stream</div>
              </div>
            </div>
            <div class="tw-vods">
              <strong style="font-size:0.86rem;">Recent Broadcasts (VODs)</strong>
              <div class="tw-vod-grid">
                ${(state.catalog.tracks.slice(0, 3).length ? state.catalog.tracks.slice(0, 3) : [{title:'Debut Era Preview',coverColor:'#9146ff',totalStreams:400}]).map((t, i) => `
                  <div style="background:#18181b;border-radius:8px;overflow:hidden;border:1px solid #26262c;">
                    <div style="aspect-ratio:16/9;background:linear-gradient(135deg,${t.coverColor || '#9146ff'},#0e0e10);position:relative;display:flex;align-items:center;justify-content:center;padding:10px;text-align:center;font-weight:800;font-size:0.84rem;">
                      ${esc(t.title)}
                      <span style="position:absolute;bottom:6px;left:6px;background:rgba(0,0,0,0.8);padding:2px 6px;border-radius:4px;font-size:0.66rem;" class="mono">${fmtCompact(liveViewers * (1 - i * 0.16))} views</span>
                      <span style="position:absolute;bottom:6px;right:6px;background:rgba(0,0,0,0.8);padding:2px 6px;border-radius:4px;font-size:0.66rem;" class="mono">1:2${i}:14</span>
                    </div>
                  </div>`).join('')}
              </div>
            </div>
          </div>
          <div class="tw-chat">
            <div class="tw-chat-head"><span>Stream Chat</span><span class="mono muted">${fmtCompact(liveViewers)}</span></div>
            <div class="tw-hype">
              <div style="display:flex;justify-content:space-between;font-weight:700;"><span>🚂 Hype Train</span><span class="mono">${Math.round(hypePct)}%</span></div>
              <div class="bar-bg" style="height:5px;margin-top:4px;"><div class="bar-fill" style="width:${hypePct}%;background:linear-gradient(90deg,#9146ff,#eb0400);"></div></div>
            </div>
            <div class="tw-chat-msgs">
              ${chatMsgs.map(m => `<div>${m.role ? `<span class="tw-msg-badge" style="background:${m.role==='HOST'?'#9146ff':m.role==='MOD'?'#16a34a':m.role==='VIP'?'#db2777':'#3b82f6'};color:#fff;">${esc(m.role)}</span>` : ''}<strong style="color:${esc(m.color || '#a970ff')};">${esc(m.user)}:</strong> ${esc(m.text)}</div>`).join('')}
            </div>
            <div class="tw-chat-input">
              <input id="twChatBox" placeholder="Send a message..." onkeydown="if(event.key==='Enter') twSendChat();" />
              <button class="tw-btn" style="padding:6px 12px;" onclick="twSendChat()">Chat</button>
            </div>
          </div>
        </div>
      </div>`;
  }

  // ---------- 5. TIKTOK ----------
  if (id === 'tiktok') {
    const cooled = state.industry.socialCooldowns.tiktok >= state.meta.week;
    const clips = state.industry.tiktokClips || [];
    const lead = state.catalog.tracks[0];
    const totalLikes = Math.round(a.fans * 14 + clips.reduce((s, c) => s + (c.likes || 0), 0));
    const displayClips = clips.length ? clips : topTracks.slice(0, 3).map((t, i) => ({ caption: `${t.title} (${i===0?'Teaser':'Audio Edit'})`, views: Math.round((t.totalStreams || 500) * 0.45), likes: Math.round((t.totalStreams || 500) * 0.08), color: t.coverColor }));
    return `${auBackBar('TikTok')}
      <div class="tt-shell">
        <div class="tt-header">
          <div class="tt-avatar">${fbImg(a.photoUrl, a.name[0])}</div>
          <div style="flex:1;min-width:220px;">
            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
              <h2 style="font-size:1.5rem;">${esc(auHandle())}</h2>
              <span class="badge" style="background:#20d5ec;color:#000;">✓</span>
            </div>
            <div class="muted" style="font-size:0.84rem;margin-top:2px;">${esc(a.name)} · Official ${esc(a.genre)} Artist</div>
            <div class="tt-stats mono">
              <span><strong>${fmtCompact(Math.max(12, Math.round(a.fans * 0.0005 + 48)))}</strong> <span class="muted">Following</span></span>
              <span><strong>${fmtCompact(a.fans * 1.25)}</strong> <span class="muted">Followers</span></span>
              <span><strong>${fmtCompact(totalLikes)}</strong> <span class="muted">Likes</span></span>
            </div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
              <select style="width:auto;padding:7px 10px;font-size:0.78rem;" onchange="ensureSocialUI().ttFormat=this.value;saveCurrentSlot();">
                ${['Teaser Snippet','Sped Up Edit','Studio BTS','Tour Moment'].map(f => `<option ${ui.ttFormat===f?'selected':''}>${f}</option>`).join('')}
              </select>
              <input id="ttCaptionInp" placeholder="Clip caption..." style="max-width:200px;padding:7px 11px;font-size:0.8rem;" />
              <button class="tt-btn" ${cooled?'disabled':''} onclick="ttPostClip()">${cooled?'Posted This Week':'+ Post Clip (8% En)'}</button>
            </div>
          </div>
        </div>
        ${lead ? `<div class="tt-sound-bar">
          <div><div style="font-size:0.68rem;color:#25f4ee;font-weight:800;letter-spacing:0.08em;">♪ ORIGINAL SOUND</div><strong>${esc(lead.title)} — ${esc(a.name)}</strong></div>
          <div class="mono" style="font-size:0.82rem;color:#fe2c55;font-weight:800;">${fmtCompact(Math.max(120, Math.round((lead.totalStreams || 1000) / 85)))} fan videos using sound</div>
        </div>` : ''}
        <div class="tt-grid">
          ${displayClips.slice(0, 9).map((c, i) => `
            <div class="tt-vid" style="background:linear-gradient(160deg,${c.color || COVER_COLORS[i % COVER_COLORS.length]} 0%,#09090b 85%);">
              <div style="display:flex;justify-content:space-between;align-items:center;">
                <span class="badge" style="background:rgba(0,0,0,0.65);font-size:0.6rem;">${i===0?'PINNED':'CLIP'}</span>
                <span style="font-size:0.78rem;">♥ ${fmtCompact(c.likes || 0)}</span>
              </div>
              <div>
                <div style="font-size:0.82rem;font-weight:700;margin-bottom:6px;text-shadow:0 2px 6px rgba(0,0,0,0.85);">${esc(c.caption || 'Era snippet')}</div>
                <div class="tt-vid-views">▷ ${fmtCompact(c.views || 0)}</div>
              </div>
            </div>`).join('')}
        </div>
      </div>`;
  }

  // ---------- 6. INSTAGRAM ----------
  if (id === 'instagram') {
    const cooled = state.industry.socialCooldowns.instagram >= state.meta.week;
    const gridItems = [
      ...state.catalog.albums.map(al => ({ title: al.title, coverUrl: al.coverUrl, color: al.coverColor, likes: Math.round((al.totalStreams || 500) * 0.14 + a.fans * 0.12), tag: 'ALBUM' })),
      ...topTracks.map(t => ({ title: t.title, coverUrl: t.coverUrl, color: t.coverColor, likes: Math.round((t.totalStreams || 400) * 0.11 + a.fans * 0.08), tag: t.hasMV ? 'REEL' : 'POST' }))
    ];
    return `${auBackBar('Instagram')}
      <div class="ig-shell">
        <div class="ig-head">
          <div class="ig-ring"><div class="ig-ring-in">${fbImg(a.photoUrl, a.name[0])}</div></div>
          <div style="flex:1;min-width:220px;">
            <div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap;margin-bottom:10px;">
              <h2 style="font-size:1.35rem;font-weight:600;">${esc(auHandle().slice(1))}</h2>
              <span class="badge badge-blue">✓</span>
              <button class="btn btn-sm" style="background:#0095f6;color:#fff;" ${cooled?'disabled':''} onclick="igPostCustom()">${cooled?'Posted':'+ Share Post (8% En)'}</button>
            </div>
            <div class="tt-stats mono" style="margin:8px 0;">
              <span><strong>${Math.max(3, gridItems.length)}</strong> posts</span>
              <span><strong>${fmtCompact(a.fans * 1.1)}</strong> followers</span>
              <span><strong>${Math.min(480, Math.round(62 + state.catalog.tracks.length * 4))}</strong> following</span>
            </div>
            <div style="font-size:0.84rem;line-height:1.45;">
              <strong>${esc(a.name)}</strong><br/>
              <span class="muted">${esc(state.meta.eraName)} · ${esc(a.genre)}</span><br/>
              <span style="color:#e0f1ff;">🔗 open.spotify.com/${esc(auHandle().slice(1))}</span>
            </div>
          </div>
        </div>
        <div class="ig-highlights">
          ${[['💿','Era'],['🎤','Tour'],['🎙️','Studio'],['🏆','Awards'],['📸','BTS'],['💌',a.fandom.slice(0,8)]].map(([ico, lbl]) => `<div class="ig-hl"><div class="ig-hl-circ">${ico}</div><span>${esc(lbl)}</span></div>`).join('')}
        </div>
        <div class="ig-tabs">
          ${[['posts','⊞ Posts'],['reels','🎬 Reels'],['tagged','🏷 Tagged']].map(([tid, nm]) => `<button class="ig-tab ${ui.igTab===tid?'active':''}" onclick="ensureSocialUI().igTab='${tid}';saveCurrentSlot();renderAll();">${nm}</button>`).join('')}
        </div>
        <div class="ig-grid">
          ${(gridItems.length ? gridItems.slice(0, 9) : [{title:state.meta.eraName, color:'#ec4899', likes:a.fans, tag:'ERA'}]).map(g => `
            <div class="ig-tile" style="background:linear-gradient(135deg,${g.color || '#ec4899'},#18181b);">
              ${g.coverUrl ? `<img src="${esc(g.coverUrl)}" onerror="this.remove()">` : `<span style="font-size:1.1rem;padding:12px;text-align:center;">${esc(g.title)}</span>`}
              <div class="ig-tile-ov">
                <div style="font-weight:700;">${esc(g.title)}</div>
                <div class="mono" style="font-size:0.7rem;color:#e5e7eb;">♥ ${fmtCompact(g.likes)} · ${g.tag}</div>
              </div>
            </div>`).join('')}
        </div>
      </div>`;
  }

  // ---------- 7. X (TWITTER) ----------
  if (id === 'twitter') {
    const cooled = state.industry.socialCooldowns.twitter >= state.meta.week;
    const h1 = state.industry.hot100[0];
    const bb1 = state.industry.bb200[0];
    const yourHot = state.industry.hot100.find(x => x.isPlayer);
    return `${auBackBar('X (Twitter)')}
      <div class="x-shell">
        <div class="x-grid">
          <div>
            <div class="x-banner"></div>
            <div style="padding:0 18px 14px;">
              <div style="display:flex;justify-content:space-between;align-items:flex-end;">
                <div class="x-pfp">${fbImg(a.photoUrl, a.name[0])}</div>
                <span class="badge" style="background:#16181c;border:1px solid #2f3336;color:#fff;margin-bottom:6px;">${cooled?'Promo Used':'Promo Ready'}</span>
              </div>
              <h2 style="margin-top:8px;font-size:1.3rem;">${esc(a.name)} <span class="badge badge-blue" style="font-size:0.65rem;">✓</span></h2>
              <div class="muted" style="font-size:0.84rem;">${esc(auHandle())} · ${esc(a.genre)} Artist</div>
              <div class="tt-stats mono" style="font-size:0.8rem;margin:8px 0 0;">
                <span><strong>${fmtCompact(Math.round(a.fans * 0.001 + 140))}</strong> <span class="muted">Following</span></span>
                <span><strong>${fmtCompact(a.fans * 0.9)}</strong> <span class="muted">Followers</span></span>
              </div>
            </div>
            <div class="x-composer">
              <div class="avatar" style="width:40px;height:40px;">${fbImg(a.photoUrl, a.name[0])}</div>
              <div style="flex:1;">
                <textarea id="xComposeText" rows="2" placeholder="What is happening?!"></textarea>
                <div style="display:flex;justify-content:space-between;align-items:center;margin-top:8px;">
                  <span class="muted" style="font-size:0.74rem;">${cooled ? 'Custom post (no energy)' : 'Boosts hype & pre-saves (8% En)'}</span>
                  <button class="x-post-btn" onclick="xPostCustomTweet()">Post</button>
                </div>
              </div>
            </div>
            <div>
              ${state.industry.feed.slice(0, 12).map((f, idx) => {
                const liked = !!ui.xLikes[idx];
                const likes = (f.likes || 0) + (liked ? 1 : 0);
                return `<div class="x-tweet">
                  <div class="avatar" style="width:40px;height:40px;background:${f.handle===auHandle()?'var(--accent)':'linear-gradient(135deg,#1d9bf0,#7c3aed)'};">${esc((f.name || 'X')[0])}</div>
                  <div style="flex:1;min-width:0;">
                    <div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap;">
                      <strong style="font-size:0.9rem;">${esc(f.name)}</strong>
                      <span class="badge badge-blue" style="padding:1px 4px;font-size:0.55rem;">✓</span>
                      <span class="muted" style="font-size:0.8rem;">${esc(f.handle)} · ${fmtDateStr(f.date).slice(5, 11)}</span>
                    </div>
                    <div style="margin-top:4px;font-size:0.92rem;line-height:1.45;">${esc(f.text)}</div>
                    <div class="x-actions">
                      <span>💬 ${fmtCompact(likes * 0.08)}</span>
                      <span>↻ ${fmtCompact(likes * 0.19)}</span>
                      <button class="x-act-btn ${liked?'liked':''}" onclick="xToggleLike(${idx})">${liked?'♥':'♡'} ${fmtCompact(likes)}</button>
                      <span>📊 ${fmtCompact(likes * 9.5)}</span>
                    </div>
                  </div>
                </div>`;
              }).join('')}
            </div>
          </div>
          <div class="x-side">
            <div class="x-trend-box">
              <h3 style="font-size:1.05rem;margin-bottom:6px;">What's happening</h3>
              ${yourHot ? `<div class="x-trend"><div class="muted" style="font-size:0.7rem;">Music · Trending</div><strong>#${esc(yourHot.title.replace(/\s+/g,''))}</strong><div class="muted" style="font-size:0.72rem;">Hot 100 #${yourHot.position} · ${fmtCompact(yourHot.pts * 140)} posts</div></div>` : ''}
              <div class="x-trend"><div class="muted" style="font-size:0.7rem;">Billboard Hot 100</div><strong>${esc(h1 ? h1.title : 'Pop Charts')}</strong><div class="muted" style="font-size:0.72rem;">#1 by ${esc(h1 ? h1.artist : 'Various')}</div></div>
              <div class="x-trend"><div class="muted" style="font-size:0.7rem;">Billboard 200</div><strong>${esc(bb1 ? bb1.title : 'Album Race')}</strong><div class="muted" style="font-size:0.72rem;">#1 Album · ${fmtCompact(bb1 ? bb1.units : 100000)} units</div></div>
              <div class="x-trend"><div class="muted" style="font-size:0.7rem;">Fandom · Live</div><strong>${esc(a.fandom)}</strong><div class="muted" style="font-size:0.72rem;">${fmtCompact(a.fans)} fans worldwide</div></div>
            </div>
          </div>
        </div>
      </div>`;
  }

  // ---------- 8. DISCORD ----------
  if (id === 'discord') {
    const cooled = state.industry.socialCooldowns.discord >= state.meta.week;
    const members = Math.max(a.fans ? Math.round(a.fans * 0.08) : 45, state.industry.community.discordMembers || 0);
    const ch = ui.dcChannel || 'announcements';
    const channels = [
      ['announcements','📢 announcements'],
      ['general-chat','💬 general-chat'],
      ['new-music','🎵 new-music'],
      ['tour-meetups','🎟️ tour-meetups'],
      ['vinyl-trades','💿 vinyl-trades']
    ];
    const seedByCh = {
      announcements: [
        { user: a.name, role: 'OWNER', color: '#e6b85c', time: 'Today', text: `Welcome to ${a.fandom} HQ! Stay tuned here for secret demo snippets & presale codes.` },
        { user: 'ModSarah', role: 'MOD', color: '#22d3ee', time: 'Today', text: `Drop your fav song from ${state.meta.eraName} in #new-music!` }
      ],
      'general-chat': [
        { user: 'skyline_fan', role: 'VIP', color: '#f472b6', time: '2m ago', text: `who else is streaming all night to push the Hot 100 debut?!` },
        { user: 'jules_music', role: 'FAN', color: '#4ade80', time: '1m ago', text: `playlist is looping nonstop rn 🔁` }
      ],
      'new-music': topTracks.length ? topTracks.slice(0, 2).map((t, i) => ({ user: i===0?'vinyl_stan':'chart_tracker', role: 'VIP', color: i===0?'#f472b6':'#60a5fa', time: 'Today', text: `"${t.title}" bridge actually gave me chills (${fmtCompact(t.totalStreams)} streams already!)` })) : [{ user: 'early_fan', role: 'FAN', color: '#4ade80', time: 'Today', text: `waiting patiently for the debut single 👀` }],
      'tour-meetups': [{ user: 'frontrow_kid', role: 'VIP', color: '#f472b6', time: 'Today', text: state.industry.activeTour ? `WHO IS GOING TO ${state.industry.activeTour.name.toUpperCase()}?!` : `manifesting a world tour announcement soon 🙏` }],
      'vinyl-trades': [{ user: 'disc_collector', role: 'FAN', color: '#4ade80', time: 'Today', text: `looking for a signed exclusive pressing from ${a.name}!!` }]
    };
    const msgs = [...(seedByCh[ch] || []), ...(ui.dcMessages[ch] || [])];
    return `${auBackBar('Discord')}
      <div class="dc-shell">
        <div class="dc-rail">
          <div class="dc-srv-ico">${fbImg(a.photoUrl, a.name[0])}</div>
          <div class="dc-srv-ico" style="background:#313338;border-radius:999px;font-size:0.85rem;">♪</div>
          <div class="dc-srv-ico" style="background:#313338;border-radius:999px;font-size:0.85rem;">+</div>
        </div>
        <div class="dc-channels">
          <div class="dc-srv-head">${esc(a.fandom)} HQ <span class="badge" style="background:#5865f2;color:#fff;font-size:0.55rem;padding:1px 5px;margin-left:4px;">LVL 3</span></div>
          <div style="padding:10px 8px 4px;font-size:0.66rem;font-weight:800;color:#949ba4;text-transform:uppercase;letter-spacing:0.06em;">Text Channels</div>
          ${channels.map(([cid, nm]) => `<button class="dc-ch ${ch===cid?'active':''}" onclick="ensureSocialUI().dcChannel='${cid}';saveCurrentSlot();renderAll();">${nm}</button>`).join('')}
          <div style="margin-top:auto;padding:12px;">
            <button class="btn btn-sm" style="width:100%;background:#5865f2;color:#fff;" ${cooled?'disabled':''} onclick="postSocial('discord')">${cooled?'Check-in Done':'Check In (8% En)'}</button>
          </div>
        </div>
        <div class="dc-main">
          <div class="dc-top">
            <strong># ${esc(ch)}</strong>
            <span class="mono muted" style="font-size:0.74rem;">${fmtInt(members)} members · <span style="color:#23a55a;">● ${fmtInt(Math.round(members * 0.24))} online</span></span>
          </div>
          <div class="dc-msgs">
            ${msgs.map((m, i) => {
              const rk = `${ch}_${i}`;
              const rOn = !!ui.dcReactions[rk];
              return `<div class="dc-msg">
                <div class="avatar" style="width:36px;height:36px;background:${m.color || '#5865f2'};font-size:0.82rem;">${esc((m.user||'F')[0])}</div>
                <div style="min-width:0;flex:1;">
                  <div><strong style="color:${esc(m.color || '#fff')};font-size:0.88rem;">${esc(m.user)}</strong> <span class="badge" style="font-size:0.56rem;padding:1px 5px;background:rgba(255,255,255,0.08);">${esc(m.role)}</span> <span class="muted" style="font-size:0.7rem;margin-left:4px;">${esc(m.time)}</span></div>
                  <div style="font-size:0.88rem;margin-top:2px;">${esc(m.text)}</div>
                  <div>
                    <button class="dc-react ${rOn?'on':''}" onclick="dcToggleReact('${rk}')">🔥 ${12 + i * 7 + (rOn ? 1 : 0)}</button>
                    <button class="dc-react" onclick="dcToggleReact('${rk}_h')">❤️ ${8 + i * 4 + (ui.dcReactions[rk+'_h'] ? 1 : 0)}</button>
                  </div>
                </div>
              </div>`;
            }).join('')}
          </div>
          <div class="dc-input-bar">
            <input id="dcMsgBox" placeholder="Message #${esc(ch)}" onkeydown="if(event.key==='Enter') dcSendMessage();" />
            <button class="btn btn-sm" style="background:#5865f2;color:#fff;" onclick="dcSendMessage()">Send</button>
          </div>
        </div>
        <div class="dc-members">
          <div style="font-size:0.66rem;font-weight:800;color:#949ba4;letter-spacing:0.06em;">OWNER — 1</div>
          <div style="color:#e6b85c;font-weight:700;">● ${esc(a.name)}</div>
          <div style="font-size:0.66rem;font-weight:800;color:#949ba4;letter-spacing:0.06em;margin-top:6px;">MODS — 2</div>
          <div style="color:#22d3ee;">● ModSarah</div>
          <div style="color:#22d3ee;">● ChartBot</div>
          <div style="font-size:0.66rem;font-weight:800;color:#949ba4;letter-spacing:0.06em;margin-top:6px;">${esc(a.fandom.toUpperCase())} — ${fmtCompact(members * 0.24)}</div>
          <div style="color:#f472b6;">● skyline_fan</div>
          <div style="color:#4ade80;">● jules_music</div>
          <div style="color:#4ade80;">● disc_collector</div>
        </div>
      </div>`;
  }

  // ---------- 9. PATREON ----------
  if (id === 'patreon') {
    const cooled = state.industry.socialCooldowns.patreon >= state.meta.week;
    const members = state.industry.community.patreonMembers || 0;
    const mrr = members * 5 * 4;
    const tiers = [
      { name: 'Inner Circle', price: 5, pct: 0.62, perks: ['Early song announcements', 'Member-only community poll', 'Digital lyric sheets'] },
      { name: 'Studio Pass', price: 15, pct: 0.28, feat: true, perks: ['Unreleased demo snippets', 'Tour pre-sale codes', 'Monthly Studio Q&A'] },
      { name: 'VIP Backstage', price: 50, pct: 0.10, perks: ['Signed annual vinyl mailer', 'Soundcheck invites', 'Name in album liner notes'] }
    ];
    return `${auBackBar('Patreon')}
      <div class="pt-shell">
        <div class="pt-banner">
          <div style="display:flex;align-items:center;gap:16px;flex-wrap:wrap;width:100%;justify-content:space-between;">
            <div style="display:flex;align-items:center;gap:16px;">
              <div class="avatar" style="width:74px;height:74px;border:3px solid #fff;font-size:1.8rem;">${fbImg(a.photoUrl, a.name[0])}</div>
              <div>
                <h2 style="font-size:1.55rem;">${esc(a.name)}</h2>
                <div style="font-size:0.84rem;opacity:0.9;">Creating unreleased demos, studio vlogs & exclusive ${esc(a.fandom)} drops</div>
              </div>
            </div>
            <button class="btn btn-sm" style="background:#fff;color:#0d0d10;" ${cooled?'disabled':''} onclick="postSocial('patreon')">${cooled?'Dropped This Week':'+ Exclusive Drop (8% En)'}</button>
          </div>
        </div>
        <div style="padding:20px;display:flex;flex-direction:column;gap:18px;">
          <div class="grid-3">
            <div class="kpi"><div class="lbl">Paid Members</div><div class="val mono">${fmtInt(members)}</div></div>
            <div class="kpi"><div class="lbl">Est. Monthly Income</div><div class="val mono" style="color:#ff424d;">${fmtMoney(mrr)}/mo</div></div>
            <div class="kpi"><div class="lbl">Active Tiers</div><div class="val mono">3 Tiers</div></div>
          </div>
          <div class="pt-tier-grid">
            ${tiers.map(t => `
              <div class="pt-tier ${t.feat?'featured':''}">
                <div>
                  ${t.feat ? `<span class="badge" style="background:#ff424d;color:#fff;margin-bottom:8px;">MOST POPULAR</span>` : ''}
                  <h3>${t.name}</h3>
                  <div class="mono" style="font-size:1.35rem;font-weight:800;margin:4px 0;">$${t.price}<span class="muted" style="font-size:0.8rem;">/month</span></div>
                  <div class="muted mono" style="font-size:0.74rem;margin-bottom:10px;">~${fmtInt(Math.round(members * t.pct))} members</div>
                  <ul style="margin-left:16px;font-size:0.8rem;color:#d1d5db;display:flex;flex-direction:column;gap:5px;">
                    ${t.perks.map(p => `<li>${p}</li>`).join('')}
                  </ul>
                </div>
              </div>`).join('')}
          </div>
        </div>
      </div>`;
  }

  // ---------- 10. YOUTUBE ----------
  if (id === 'youtube') {
    const subs = Math.round(a.fans * 1.4);
    const totalViews = state.industry.videos.reduce((s, v) => s + v.totalViews, 0) + state.catalog.tracks.reduce((s, t) => s + (t.platforms.youtube || 0), 0);
    const eligible = state.catalog.tracks.filter(t => !t.hasMV);
    const yTab = ui.ytTab || 'home';
    return `${auBackBar('YouTube', `<button class="btn btn-ghost btn-sm" onclick="openAppDirect('youtube_studio')">🎬 YouTube Studio</button>`)}
      <div class="yt-shell">
        <div class="yt-banner"></div>
        <div class="yt-ch-head">
          <div style="display:flex;align-items:center;gap:16px;">
            <div class="avatar" style="width:76px;height:76px;font-size:1.8rem;">${fbImg(a.photoUrl, a.name[0])}</div>
            <div>
              <h2 style="font-size:1.5rem;">${esc(a.name)} <span class="badge" style="background:#3f3f46;color:#fff;">♪</span></h2>
              <div class="muted mono" style="font-size:0.8rem;">${esc(auHandle())}VEVO · ${fmtCompact(subs)} subscribers · ${state.industry.videos.length} videos · ${fmtCompact(totalViews)} views</div>
            </div>
          </div>
          <button class="btn btn-sm" style="background:#fff;color:#0f0f0f;border-radius:999px;padding:9px 18px;" onclick="ensureSocialUI().ytTab='shoot';saveCurrentSlot();renderAll();">+ Shoot Music Video</button>
        </div>
        <div class="yt-tabs">
          ${[['home','Home'],['videos','Music Videos'],['shoot',`Shoot New MV (${eligible.length})`]].map(([k,nm]) => `<button class="yt-tab ${yTab===k?'active':''}" onclick="ensureSocialUI().ytTab='${k}';saveCurrentSlot();renderAll();">${nm}</button>`).join('')}
        </div>
        ${yTab === 'shoot' ? `
          <div class="list-stack">
            ${eligible.length ? eligible.map(t => `
              <div class="card" style="background:#181818;">
                <div class="card-hd" style="margin-bottom:10px;"><strong>${esc(t.title)}</strong><span class="badge badge-green">Q: ${t.quality}</span></div>
                <div class="grid-4">${MV_TIERS.map(m => `
                  <button class="opt-card" style="background:#202020;" onclick="shootMV('${t.id}','${m.id}')">
                    <strong style="font-size:0.84rem;">${m.name}</strong>
                    <div class="mono" style="color:var(--accent);font-size:0.8rem;margin:4px 0;">${fmtMoney(m.cost)}</div>
                    <div class="muted" style="font-size:0.72rem;">-${m.energy}% En · +${m.hype} Hype</div>
                  </button>`).join('')}
                </div>
              </div>`).join('') : `<p class="muted">All released songs already have official Music Videos! Record a new song in Studio.</p>`}
          </div>
        ` : `
          <div class="yt-grid">
            ${state.industry.videos.length ? state.industry.videos.map(v => {
              const trk = state.catalog.tracks.find(t => t.id === v.trackId);
              return `<div class="yt-card">
                <div class="yt-thumb" style="background:${trk?.coverUrl ? `linear-gradient(rgba(0,0,0,0.3),rgba(0,0,0,0.5)),url('${esc(trk.coverUrl)}') center/cover` : `linear-gradient(135deg,${trk?.coverColor || '#dc2626'},#18181b)`};">
                  <div class="yt-play-ov">▶</div>
                  <span class="yt-pill mono">${esc(v.duration || '3:15')}</span>
                  <span style="position:absolute;top:8px;left:8px;background:rgba(0,0,0,0.75);font-size:0.62rem;font-weight:800;padding:2px 6px;border-radius:4px;">VEVO</span>
                </div>
                <div style="padding:12px;">
                  <div style="font-weight:700;font-size:0.88rem;line-height:1.3;">${esc(v.title)}</div>
                  <div class="muted mono" style="font-size:0.74rem;margin-top:5px;">${fmtCompact(v.totalViews)} views · +${fmtCompact(v.dailyViews)}/day</div>
                  <div class="muted" style="font-size:0.7rem;margin-top:2px;">${esc(v.tier)} · Est. ${fmtMoney(v.totalViews * PLATFORM_RATES.youtube)}</div>
                </div>
              </div>`;
            }).join('') : `<div class="card" style="grid-column:1/-1;background:#181818;"><p class="muted">No official Music Videos yet — switch to the <strong>Shoot New MV</strong> tab to premiere your first VEVO video!</p></div>`}
          </div>
        `}
      </div>`;
  }

  // ---------- 11. METACRITIC / PITCHFORK ----------
  if (id === 'critics') {
    const reviews = state.industry.reviews || [];
    const avg = reviews.length ? Math.round(reviews.reduce((s, r) => s + r.score, 0) / reviews.length) : 0;
    const cls = (sc) => sc >= 75 ? 'green' : sc >= 50 ? 'yellow' : 'red';
    return `${auBackBar('Metacritic & Pitchfork')}
      <div class="card" style="background:linear-gradient(125deg,#111827,#0c1d13);border-color:rgba(102,204,51,0.35);">
        <div class="card-hd" style="margin-bottom:0;">
          <div>
            <div class="badge badge-green" style="margin-bottom:6px;">CRITICAL CONSENSUS</div>
            <h2>${esc(a.name)} · Metascore Archive</h2>
            <div class="muted" style="font-size:0.82rem;">${reviews.length} reviewed project(s) · Average reflects song quality, genre consistency & album cohesion.</div>
          </div>
          ${reviews.length ? `<div style="display:flex;align-items:center;gap:12px;"><div style="text-align:right;"><div class="muted" style="font-size:0.68rem;">CAREER AVG</div><strong style="font-size:0.86rem;">${avg>=80?'Universal Acclaim':avg>=65?'Generally Favorable':'Mixed'}</strong></div><div class="mc-score ${cls(avg)}">${avg}</div></div>` : ''}
        </div>
      </div>
      <div class="list-stack">
        ${reviews.length ? reviews.map(r => {
          const alb = state.catalog.albums.find(al => al.title === r.title);
          const usr = clamp((r.score / 10 + rand(-0.4, 0.7)).toFixed(1), 4.0, 9.8);
          return `<div class="card" style="display:flex;gap:18px;align-items:center;flex-wrap:wrap;">
            <div class="mc-score ${cls(r.score)}">${r.score}</div>
            <div style="flex:1;min-width:220px;">
              <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                <h3 style="font-size:1.15rem;">${esc(r.title)}</h3>
                ${r.score >= 85 ? `<span class="badge" style="background:#ef4444;color:#fff;">BEST NEW MUSIC</span>` : ''}
              </div>
              <div class="muted" style="font-size:0.82rem;margin-top:4px;">${esc(r.verdict)}</div>
              <div class="mono muted" style="font-size:0.74rem;margin-top:6px;">${esc(r.outlet || 'Metacritic')} · ${fmtDateStr(r.date).slice(5)}${alb ? ` · Cohesion ${alb.cohesionScore || 80}%` : ''}</div>
            </div>
            <div style="text-align:center;">
              <div class="muted" style="font-size:0.66rem;font-weight:700;">USER SCORE</div>
              <div style="width:48px;height:48px;border-radius:999px;background:#10b981;color:#041b11;display:flex;align-items:center;justify-content:center;font-weight:900;font-size:1rem;margin-top:4px;" class="mono">${usr}</div>
            </div>
          </div>`;
        }).join('') : `<div class="card"><p class="muted">Release an EP or Album in the Studio to earn Metacritic & Pitchfork reviews!</p></div>`}
      </div>`;
  }

  // ---------- 12. RIAA PLAQUE WALL ----------
  if (id === 'riaa') {
    const tab = ui.riaaTab || 'singles';
    const singles = [...state.catalog.tracks].sort((x, y) => (getTrackRiaaUnits(y) || 0) - (getTrackRiaaUnits(x) || 0));
    const albums = [...state.catalog.albums].sort((x, y) => getRiaaAlbumUnits(y) - getRiaaAlbumUnits(x));
    const clubTracks = singles.filter(t => (Number(t.platforms?.spotify) || 0) >= 1000000000 || t.billionsClubCertified)
      .sort((x, y) => (Number(y.platforms?.spotify) || 0) - (Number(x.platforms?.spotify) || 0));
    const totalRiaaPlaques = [...singles, ...albums].reduce((sum, item) => sum + (item.certs?.length || 0), 0);
    const eligibleSingles = singles.reduce((sum, t) => sum + RIAA_TIERS.filter(tier => getTrackRiaaUnits(t) >= tier.units && !(t.certs || []).includes(tier.name)).length, 0);
    const eligibleAlbums = albums.reduce((sum, alb) => sum + RIAA_TIERS.filter(tier => getRiaaAlbumUnits(alb) >= tier.units && !(alb.certs || []).includes(tier.name)).length, 0);
    const tabs = [['singles', 'Singles'], ['albums', 'Albums'], ['billions', 'Spotify Billions Club']];
    let content = '';

    if (tab === 'singles') {
      content = singles.length ? `
        <div class="riaa-bulkbar"><div class="muted">${eligibleSingles} new plaque(s) are eligible from your singles.</div><button class="btn" ${eligibleSingles ? '' : 'disabled'} onclick="certifyAllRiaa('singles')">Certify all eligible singles</button></div>
        <div class="plaque-grid">${singles.map(t => {
          const units = getTrackRiaaUnits(t), certs = t.certs || [];
          const highest = certs.includes('Diamond') ? 'diamond' : certs.includes('Platinum') ? 'platinum' : certs.includes('Gold') ? 'gold' : 'locked';
          const next = RIAA_TIERS.find(tier => !certs.includes(tier.name));
          const pct = next ? Math.min(100, Math.round(units / next.units * 100)) : 100;
          return `<div class="riaa-award-frame">
            <div class="riaa-award-record"></div>
            <div><strong>${esc(t.title)}</strong><div class="mono muted" style="font-size:.74rem;margin-top:3px;">${fmtCompact(units)} certified units · ${certs.join(' · ') || 'Not certified yet'}</div></div>
            <div class="riaa-award-nameplate">RIAA ${highest === 'locked' ? 'Certification Track' : highest} Award · Presented to ${esc(a.name)}</div>
            <div style="width:100%;font-size:.68rem;" class="muted">${next ? `${pct}% toward ${next.name} (${fmtCompact(next.units)} units)` : 'All RIAA tiers earned'}</div>
            <div class="grid-3" style="width:100%;gap:6px;">${RIAA_TIERS.map(tier => {const done=certs.includes(tier.name),ok=units>=tier.units,cost=getRiaaCertificationCost(tier);return `<button class="btn btn-sm ${done?'btn-ghost':''}" ${done||!ok||a.cash<cost?'disabled':''} onclick="certifyTrack('${t.id}','${tier.id}')">${done?'✓ ':''}${tier.name}</button>`;}).join('')}</div>
          </div>`;
        }).join('')}</div>` : '<div class="card"><p class="muted">Release singles to start earning RIAA certifications.</p></div>';
    } else if (tab === 'albums') {
      content = albums.length ? `
        <div class="riaa-bulkbar"><div class="muted">${eligibleAlbums} new plaque(s) are eligible from your albums.</div><button class="btn" ${eligibleAlbums ? '' : 'disabled'} onclick="certifyAllRiaa('albums')">Certify all eligible albums</button></div>
        <div class="plaque-grid">${albums.map(album => {
          const units=getRiaaAlbumUnits(album),certs=album.certs||[];
          const highest=certs.includes('Diamond')?'diamond':certs.includes('Platinum')?'platinum':certs.includes('Gold')?'gold':'locked';
          const next=RIAA_TIERS.find(tier=>!certs.includes(tier.name));
          const pct=next?Math.min(100,Math.round(units/next.units*100)):100;
          return `<div class="riaa-award-frame">
            <div class="riaa-award-record"></div>
            <div><strong>${esc(album.title)}</strong><div class="mono muted" style="font-size:.74rem;margin-top:3px;">${fmtCompact(units)} album units · ${certs.join(' · ')||'Not certified yet'}</div></div>
            <div class="riaa-award-nameplate">RIAA ${highest === 'locked' ? 'Certification Track' : highest} Album Award · Presented to ${esc(a.name)}</div>
            <div style="width:100%;font-size:.68rem;" class="muted">${next?`${pct}% toward ${next.name} (${fmtCompact(next.units)} units)`:'All RIAA tiers earned'}</div>
            <div class="grid-3" style="width:100%;gap:6px;">${RIAA_TIERS.map(tier=>{const done=certs.includes(tier.name),ok=units>=tier.units,cost=getRiaaCertificationCost(tier);return `<button class="btn btn-sm ${done?'btn-ghost':''}" ${done||!ok||a.cash<cost?'disabled':''} onclick="certifyAlbum('${album.id}','${tier.id}')">${done?'✓ ':''}${tier.name}</button>`;}).join('')}</div>
          </div>`;
        }).join('')}</div>` : '<div class="card"><p class="muted">Release an EP or album to start earning album certifications.</p></div>';
    } else {
      const eligibleClub = clubTracks.filter(t => !t.billionsClubCertified).length;
      content = clubTracks.length ? `
        <div class="riaa-bulkbar"><div class="muted">Tracks with at least 1 billion streams on Spotify: ${clubTracks.length}. ${eligibleClub} new plaque(s) ready to claim.</div><button class="btn" ${eligibleClub ? '' : 'disabled'} onclick="claimAllSpotifyBillionsClub()">Add all eligible to Billions Club</button></div>
        <div class="plaque-grid">${clubTracks.map(t => `<div class="riaa-award-frame spotify">
          <div class="riaa-award-record"></div>
          <div><div class="badge" style="background:#1ed760;color:#04180b;margin-bottom:7px;">SPOTIFY BILLIONS CLUB</div><strong>${esc(t.title)}</strong></div>
          <div class="riaa-award-nameplate">${fmtCompact(Number(t.platforms?.spotify)||0)} Spotify streams · ${esc(a.name)}</div>
          <div class="muted" style="font-size:.74rem;">${t.billionsClubCertified?'Official Billions Club plaque earned':'1B milestone reached'}</div>
          <button class="btn btn-sm" ${t.billionsClubCertified?'disabled':''} onclick="claimSpotifyBillionsClub('${t.id}')">${t.billionsClubCertified?'✓ Plaque earned':'Claim Billions Club plaque'}</button>
        </div>`).join('')}</div>` : '<div class="card"><p class="muted">A track appears here after it reaches 1 billion Spotify streams.</p></div>';
    }

    return `${auBackBar('RIAA Plaque Wall')}
      <div class="card" style="background:linear-gradient(125deg,#1c1917,#2d2210);border-color:rgba(217,165,27,.4);">
        <div class="card-hd" style="margin-bottom:0;">
          <div><div class="badge" style="background:#d9a51b;color:#17120a;margin-bottom:6px;">RIAA CERTIFIED</div><h2>Official Plaques & Certifications</h2><div class="muted" style="font-size:.82rem;">Singles and albums earn Gold, Platinum, and Diamond awards. Spotify Billions Club recognizes tracks passing 1 billion Spotify streams.</div></div>
          <div class="kpi" style="min-width:150px;"><div class="lbl">RIAA Plaques Earned</div><div class="val mono" style="color:#f5d07a;">${totalRiaaPlaques}</div></div>
        </div>
        <div class="riaa-tabs">${tabs.map(([key,label])=>`<button class="riaa-tab ${tab===key?'active':''}" onclick="ensureSocialUI().riaaTab='${key}';renderAll();">${label}${key==='billions'? ` · ${clubTracks.filter(t=>t.billionsClubCertified).length}` : ''}</button>`).join('')}</div>
      </div>
      ${content}`;
  }

  // ---------- 13. AWARDS / EGOT TRACKER ----------
  if (id === 'awards') {
    const won = state.industry.awardsWon || [];
    const has = (kw) => won.some(w => (w.show || '').toLowerCase().includes(kw));
    const egot = [
      ['E', 'Emmy', has('emmy')],
      ['G', 'Grammy', has('grammy')],
      ['O', 'Oscar', has('oscar') || has('academy')],
      ['T', 'Tony', false]
    ];
    return `${auBackBar('Awards & Trophy Cabinet')}
      <div class="card" style="background:linear-gradient(125deg,#1f1707,#101218);border-color:rgba(245,158,11,0.45);">
        <div class="card-hd" style="margin-bottom:14px;">
          <div><div class="badge badge-accent" style="margin-bottom:6px;">HALL OF FAME</div><h2>${esc(a.name)} · Trophy Cabinet</h2></div>
          <div class="kpi" style="min-width:140px;"><div class="lbl">Total Wins</div><div class="val mono" style="color:#fbbf24;">${won.length}</div></div>
        </div>
        <div class="grid-4" style="gap:10px;">
          ${egot.map(([ltr, nm, ok]) => `<div class="list-row" style="justify-content:center;flex-direction:column;gap:4px;border-color:${ok?'#f59e0b':'var(--border)'};background:${ok?'rgba(245,158,11,0.14)':'var(--surface-2)'};">
            <div style="font-size:1.55rem;font-weight:900;color:${ok?'#fbbf24':'var(--muted)'};font-family:'Outfit',sans-serif;">${ltr}</div>
            <div style="font-size:0.74rem;font-weight:700;">${nm} ${ok?'✓':''}</div>
          </div>`).join('')}
        </div>
      </div>
      <div class="card">
        <div class="card-hd"><h3>Award Wins (${won.length})</h3><button class="btn btn-ghost btn-sm" onclick="setTab('home')">Submit FYC on Home →</button></div>
        <div class="grid-2">
          ${won.length ? won.map(w => `<div class="list-row" style="border-color:rgba(245,158,11,0.3);background:rgba(245,158,11,0.06);">
            <div><strong style="font-size:0.94rem;">🏆 ${esc(w.show)}</strong><div class="muted" style="font-size:0.78rem;">"${esc(w.work)}"</div></div>
            <span class="badge badge-accent mono">${w.year}</span>
          </div>`).join('') : `<p class="muted">No trophies yet — release hit music or a Soundtrack OST and submit FYC from Home!</p>`}
        </div>
      </div>`;
  }

  // ---------- 14. DISTRIBUTION ----------
  if (id === 'distribution') {
    const rateRows = [
      ['Tidal HiFi', PLATFORM_RATES.tidal, '#00ffff'],
      ['Apple Music', PLATFORM_RATES.apple, '#fa243c'],
      ['Deezer', PLATFORM_RATES.deezer, '#a238ff'],
      ['Spotify', PLATFORM_RATES.spotify, '#1ed760'],
      ['Asian DSPs', PLATFORM_RATES.asia, '#f59e0b'],
      ['SoundCloud', PLATFORM_RATES.soundcloud, '#ff5500'],
      ['YouTube', PLATFORM_RATES.youtube, '#ff0000']
    ];
    return `${auBackBar('Distribution Hub')}
      <div class="card">
        <div class="card-hd"><h3>DSP Payout Rate Comparison</h3><span class="muted mono" style="font-size:0.76rem;">USD per stream</span></div>
        <div class="list-stack" style="gap:10px;">
          ${rateRows.map(([nm, rt, col]) => `<div>
            <div style="display:flex;justify-content:space-between;font-size:0.82rem;"><span>${nm}</span><strong class="mono">$${rt.toFixed(4)}</strong></div>
            <div class="bar-bg" style="height:8px;"><div class="bar-fill" style="width:${Math.round((rt / 0.011) * 100)}%;background:${col};"></div></div>
          </div>`).join('')}
        </div>
      </div>
      <div class="card">
        <div class="card-hd"><h3>Digital Distribution Push (${fmtMoney(DISTRIBUTION_PUSH_COST)} · +15% streams for ${DISTRIBUTION_PUSH_WEEKS}w)</h3></div>
        <div class="list-stack">
          ${topTracks.map(t => {
            const active = t.distributionWeeks > 0;
            return `<div class="list-row">
              <div style="flex:1;min-width:200px;">
                <strong>${esc(t.title)}</strong>
                <div class="muted mono" style="font-size:0.74rem;">${active ? `${t.distributionWeeks}/${DISTRIBUTION_PUSH_WEEKS}w active` : 'Standard distribution'} · ${fmtCompact(t.totalStreams)} streams</div>
                ${active ? `<div class="bar-bg" style="height:5px;max-width:260px;"><div class="bar-fill" style="width:${Math.round((t.distributionWeeks / DISTRIBUTION_PUSH_WEEKS) * 100)}%;background:#10b981;"></div></div>` : ''}
              </div>
              <button class="btn btn-sm" ${active || a.cash < DISTRIBUTION_PUSH_COST ? 'disabled' : ''} onclick="launchDistributionPush('${t.id}')">${active ? 'Active ✓' : `Boost (${fmtMoney(DISTRIBUTION_PUSH_COST)})`}</button>
            </div>`;
          }).join('') || '<p class="muted">Release music first.</p>'}
        </div>
      </div>`;
  }

  // ---------- 15. DRIVE SECURITY & DEEP WEB ----------
  if (id === 'security') {
    const s = state.industry.security;
    const dw = state.industry.deepWeb;
    const riskCol = dw.suspicion >= 60 ? '#ef4444' : dw.suspicion >= 30 ? '#f59e0b' : '#10b981';
    return `${auBackBar('Drive Security & Deep Web')}
      <div class="grid-2">
        <div class="card" style="background:linear-gradient(155deg,#0f172a,#111827);border-color:rgba(99,102,241,0.4);">
          <div class="card-hd"><div><span class="badge badge-blue">PROTECTED VAULT</span><h3 style="margin-top:6px;">🛡️ Studio Drive Security</h3></div><span class="mono muted">${state.catalog.unreleased.length} demos</span></div>
          <div class="list-stack">
            <div class="list-row"><div><strong>AES Encryption</strong><div class="muted" style="font-size:0.74rem;">Level ${s.encryption}/2</div></div><button class="btn btn-sm" ${s.encryption>=2?'disabled':''} onclick="upgradeSecurity('enc')">${s.encryption>=2?'Maxed':'Upgrade $5K'}</button></div>
            <div class="list-row"><div><strong>Hardware 2FA</strong><div class="muted" style="font-size:0.74rem;">Blocks phishing attacks</div></div><button class="btn btn-sm" ${s.twoFA?'disabled':''} onclick="upgradeSecurity('2fa')">${s.twoFA?'Active ✓':'Enable $2K'}</button></div>
            <div class="list-row"><div><strong>Air-Gapped Offline Vault</strong><div class="muted" style="font-size:0.74rem;">Prevents all unreleased leaks</div></div><button class="btn btn-sm" ${s.vault?'disabled':''} onclick="upgradeSecurity('vault')">${s.vault?'Protected ✓':'Buy $25K'}</button></div>
          </div>
          ${s.leakedTitles.length ? `<div class="warn-banner" style="margin-top:12px;">Leaked: ${s.leakedTitles.map(esc).join(', ')}</div>` : ''}
        </div>
        <div class="card" style="background:#050806;border-color:rgba(239,68,68,0.4);font-family:'JetBrains Mono',monospace;">
          <div class="card-hd"><div><span class="badge badge-red">DARK TERMINAL</span><h3 style="margin-top:6px;color:#fca5a5;">⚠ Deep Web Console</h3></div><span style="color:${riskCol};font-weight:800;">RISK ${dw.suspicion}%</span></div>
          <div class="bar-bg" style="height:8px;margin-bottom:14px;"><div class="bar-fill" style="width:${dw.suspicion}%;background:${riskCol};"></div></div>
          <div class="list-stack">
            <div class="list-row" style="background:#0b110d;border-color:rgba(239,68,68,0.2);"><div><strong style="color:#fff;">Stream Bot Farm</strong><div class="muted" style="font-size:0.72rem;">Active: ${fmtCompact(dw.bots)}/day</div></div><button class="btn btn-danger btn-sm" onclick="buyDeepWeb('bots')">$8K</button></div>
            <div class="list-row" style="background:#0b110d;border-color:rgba(239,68,68,0.2);"><div><strong style="color:#fff;">Shadow Payola</strong><div class="muted" style="font-size:0.72rem;">Level: ${dw.payola}</div></div><button class="btn btn-danger btn-sm" onclick="buyDeepWeb('payola')">$15K</button></div>
            ${(dw.bots || dw.payola) ? `<button class="btn btn-ghost btn-sm" style="width:100%;" onclick="stopDeepWeb()">Shutdown All Campaigns</button>` : ''}
            ${dw.totalPurged ? `<div style="font-size:0.72rem;color:#fca5a5;">Total purged in audits: ${fmtCompact(dw.totalPurged)}</div>` : ''}
          </div>
        </div>
      </div>`;
  }

  // ---------- 16. SPOTIFY POLISH (add Top Cities + animated EQ) ----------
  if (id === 'spotify') {
    let html = _auOrigRenderSingleApp(id);
    const cityMap = { 'North America':'Los Angeles, US', 'Europe':'London, UK', 'Latin America':'Mexico City, MX', 'Asia':'Tokyo, JP', 'Oceania':'Sydney, AU' };
    const topCities = Object.entries(a.regions).sort((x, y) => y[1] - x[1]).slice(0, 4).map(([reg, val]) => {
      return `<div style="display:flex;justify-content:space-between;font-size:0.78rem;margin-top:6px;"><span>${cityMap[reg] || reg}</span><strong class="mono">${fmtCompact(a.monthlyListeners * (val / 320))}</strong></div>`;
    }).join('');
    html = html.replace(
      'monthly listeners · ',
      `monthly listeners · `
    );
    html = html.replace(
      '<div class="sp-about">',
      `<div class="sp-about"><div style="font-size:0.72rem;color:#1ed760;font-weight:800;margin-bottom:4px;">WHERE PEOPLE LISTEN</div>${topCities}<hr style="border:none;border-top:1px solid rgba(255,255,255,0.08);margin:10px 0;"/>`
    );
    if (nowPlaying) {
      html = html.replace(
        `<div class="sp-bar">`,
        `<div class="sp-bar"><div style="color:#1ed760;">${eqHtml}</div>`
      );
    }
    return html;
  }

  // Fallback for everything else (Wikipedia, Management, Wealth Hub, CEO Label, Forbes, Brands, Merch, Touring, Labels, Artist Analytics, Wrapped)
  return _auOrigRenderSingleApp(id);
};
// ============================================================
// TIDAL ARTIST HOME & SOUNDCLOUD FOR ARTISTS
// Paste at the very bottom of apps-ui.js
// ============================================================

// 1. Register both artist apps right next to their parent DSPs
(function registerDspArtistApps() {
  if (typeof APPS_LIST === 'undefined') return;
  if (!APPS_LIST.some(a => a.id === 'tidal_artists')) {
    const idx = APPS_LIST.findIndex(a => a.id === 'tidal');
    const app = { id: 'tidal_artists', name: 'TIDAL Artist Home', cat: 'Analytics', icon: '💠', bg: 'linear-gradient(135deg,#000000,#083344)', fg: '#00ffff' };
    if (idx >= 0) APPS_LIST.splice(idx + 1, 0, app);
    else APPS_LIST.push(app);
  }
  if (!APPS_LIST.some(a => a.id === 'soundcloud_artists')) {
    const idx = APPS_LIST.findIndex(a => a.id === 'soundcloud');
    const app = { id: 'soundcloud_artists', name: 'SC for Artists', cat: 'Analytics', icon: '📊', bg: 'linear-gradient(135deg,#1c1917,#c2410c)', fg: '#ff7733' };
    if (idx >= 0) APPS_LIST.splice(idx + 1, 0, app);
    else APPS_LIST.push(app);
  }
})();

// 2. Theme polish styles for both artist portals
(function injectDspArtistCss() {
  if (document.getElementById('cl-dsp-artist-css')) return;
  const s = document.createElement('style');
  s.id = 'cl-dsp-artist-css';
  s.textContent = `
    .da-controls { display:flex; align-items:center; gap:10px; flex-wrap:wrap; }
    .da-select { width:auto; min-width:155px; padding:8px 12px; border-radius:8px; font-weight:700; font-size:0.82rem; cursor:pointer; }
    .td-shell .da-select { background:#111; color:#fff; border:1px solid rgba(0,255,255,0.4); }
    .td-shell .da-select:focus { border-color:#00ffff; }
    .sc-shell .da-select { background:#1c1c1c; color:#fff; border:1px solid rgba(255,85,0,0.45); }
    .sc-shell .da-select:focus { border-color:#ff5500; }
    .da-card { border-radius:12px; padding:18px; border:1px solid rgba(255,255,255,0.09); }
    .td-shell .da-card { background:#0b0b0b; border-color:rgba(255,255,255,0.1); }
    .sc-shell .da-card { background:#181818; border-color:#2a2a2a; }
    .da-fine { font-size:0.71rem; color:#8b95a5; margin-top:8px; font-style:italic; line-height:1.4; }
    .da-table-row { display:grid; grid-template-columns:1.4fr 1fr 0.9fr 0.9fr; gap:10px; align-items:center; padding:9px 10px; border-radius:8px; cursor:pointer; font-size:0.82rem; border-bottom:1px solid rgba(255,255,255,0.05); }
    .da-table-row:hover { background:rgba(255,255,255,0.05); }
    .td-shell .da-table-row.active { background:rgba(0,255,255,0.1); border-color:rgba(0,255,255,0.28); }
    .sc-shell .da-table-row.active { background:rgba(255,85,0,0.12); border-color:rgba(255,85,0,0.35); }
    .da-track-row { display:grid; grid-template-columns:36px 1fr 100px 105px 105px; gap:10px; align-items:center; padding:9px 10px; border-radius:8px; border-bottom:1px solid rgba(255,255,255,0.05); font-size:0.82rem; }
    @media(max-width:680px){ .da-track-row { grid-template-columns:36px 1fr 90px; } .da-hide-sm { display:none; } .da-table-row { grid-template-columns:1.2fr 1fr 0.9fr; } }
  `;
  document.head.appendChild(s);
})();

// 3. Persistent per-DSP earnings ledger (weeks, months, years, all-time)
function ensureDspLedger(s) {
  if (!s) return null;
  s.industry.dspLedger ||= {};
  const led = s.industry.dspLedger;
  ['tidal', 'soundcloud'].forEach(p => {
    led[p] ||= { weeks: {}, months: {}, years: {}, totals: { streams: 0, gross: 0, net: 0 } };
    const b = led[p];
    b.weeks ||= {}; b.months ||= {}; b.years ||= {};
    b.totals ||= { streams: 0, gross: 0, net: 0 };
  });
  return led;
}

function getDspTrackCut(trk) {
  const ownLblName = state.industry.ownedLabel ? state.industry.ownedLabel.name : null;
  const isOwnLbl = ownLblName && trk.releasedUnder === ownLblName;
  let cut = trk.mastersSold ? 0.15 : (trk.ownsMasters || isOwnLbl) ? 1.0 : ((trk.contractSplit || (state.industry.labelContract ? state.industry.labelContract.split : 65)) / 100);
  if (trk.featureSplit) cut *= Math.max(0.5, 1 - trk.featureSplit / 100);
  return cut;
}

function fmtMoneyExact(n) {
  const v = Number(n || 0);
  if (Math.abs(v) < 100) return (v < 0 ? '-$' : '$') + Math.abs(v).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  return fmtMoney(v);
}

function getDspMonthLabel(ym) {
  const [y, m] = String(ym).split('-').map(Number);
  if (!y || !m) return ym;
  return new Date(y, m - 1, 1).toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
}

function syncLegacyDspBaseline(platform) {
  const led = ensureDspLedger(state);
  const b = led[platform];
  const rate = PLATFORM_RATES[platform];
  const liveStreams = state.catalog.tracks.reduce((sum, t) => sum + (t.platforms?.[platform] || 0), 0);
  const liveGross = liveStreams * rate;
  const liveNet = state.catalog.tracks.reduce((sum, t) => sum + (t.platforms?.[platform] || 0) * rate * getDspTrackCut(t), 0);

  // If this save had streams before the ledger existed, credit the difference into totals
  if (liveStreams > (b.totals.streams || 0)) {
    b.priorStreams = (b.priorStreams || 0) + (liveStreams - b.totals.streams);
    b.priorGross = (b.priorGross || 0) + (liveGross - b.totals.gross);
    b.priorNet = (b.priorNet || 0) + Math.max(0, liveNet - b.totals.net);
    b.totals.streams = liveStreams;
    b.totals.gross = liveGross;
    b.totals.net = Math.max(b.totals.net, liveNet);
  }
}

function getDspViewState() {
  const ui = ensureSocialUI();
  ui.dspView ||= {
    tidal: { range: 'all', period: '' },
    soundcloud: { range: 'all', period: '' }
  };
  return ui.dspView;
}

const _dspOrigMigrate = migrateState;
migrateState = function(s) {
  s = _dspOrigMigrate(s);
  ensureDspLedger(s);
  return s;
};

// Track exact daily streams + gross/net dollars per platform
const _dspOrigStepOneDay = stepOneDay;
stepOneDay = function() {
  if (!state) return _dspOrigStepOneDay();
  const nextD = new Date(state.meta.date);
  nextD.setDate(nextD.getDate() + 1);
  const wkNum = state.meta.week;
  const wkKey = 'W' + String(wkNum).padStart(4, '0');
  const moKey = `${nextD.getFullYear()}-${String(nextD.getMonth() + 1).padStart(2, '0')}`;
  const yrKey = String(nextD.getFullYear());
  const wkLabel = `Week ${wkNum} (${nextD.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })})`;
  const moLabel = getDspMonthLabel(moKey);

  const before = {};
  state.catalog.tracks.forEach(t => {
    before[t.id] = {
      tidal: t.platforms?.tidal || 0,
      soundcloud: t.platforms?.soundcloud || 0,
      cut: getDspTrackCut(t)
    };
  });

  const res = _dspOrigStepOneDay();

  const led = ensureDspLedger(state);
  ['tidal', 'soundcloud'].forEach(p => {
    const rate = PLATFORM_RATES[p];
    let addStreams = 0, addGross = 0, addNet = 0;
    state.catalog.tracks.forEach(t => {
      const prev = before[t.id];
      const cur = t.platforms?.[p] || 0;
      const diff = Math.max(0, cur - (prev ? prev.tidal : 0));
      const dStr = p === 'tidal' ? Math.max(0, cur - (prev ? prev.tidal : 0)) : Math.max(0, cur - (prev ? prev.soundcloud : 0));
      if (dStr > 0) {
        const g = dStr * rate;
        addStreams += dStr;
        addGross += g;
        addNet += g * (prev ? prev.cut : getDspTrackCut(t));
      }
    });

    if (addStreams > 0) {
      const b = led[p];
      b.totals.streams += addStreams;
      b.totals.gross += addGross;
      b.totals.net += addNet;

      const addRec = (bucket, key, label) => {
        bucket[key] ||= { key, label, streams: 0, gross: 0, net: 0 };
        bucket[key].streams += addStreams;
        bucket[key].gross += addGross;
        bucket[key].net += addNet;
      };
      addRec(b.weeks, wkKey, wkLabel);
      addRec(b.months, moKey, moLabel);
      addRec(b.years, yrKey, yrKey);
    }
  });

  return res;
};

// 4. Shared earnings dashboard renderer (styled per platform theme)
function renderDspArtistEarningsSection(platform) {
  syncLegacyDspBaseline(platform);
  const b = ensureDspLedger(state)[platform];
  const view = getDspViewState()[platform];
  const rate = PLATFORM_RATES[platform];
  const isTidal = platform === 'tidal';
  const accent = isTidal ? '#00ffff' : '#ff7733';
  const barBg = isTidal ? 'linear-gradient(90deg,#06b6d4,#00ffff)' : 'linear-gradient(90deg,#ea580c,#ff7733)';
  const dspName = isTidal ? 'TIDAL' : 'SoundCloud';

  const range = view.range || 'all';
  let bucket = null;
  let rangeNoun = 'Period';
  if (range === 'week') { bucket = b.weeks; rangeNoun = 'Week'; }
  else if (range === 'month') { bucket = b.months; rangeNoun = 'Month'; }
  else if (range === 'year') { bucket = b.years; rangeNoun = 'Year'; }

  const entries = bucket
    ? Object.values(bucket).sort((x, y) => String(y.key).localeCompare(String(x.key)))
    : [];

  let activeRec;
  let activeTitle = 'All Time';
  if (range === 'all') {
    activeRec = { streams: b.totals.streams || 0, gross: b.totals.gross || 0, net: b.totals.net || 0 };
  } else if (entries.length) {
    const found = entries.find(e => e.key === view.period) || entries[0];
    view.period = found.key;
    activeRec = found;
    activeTitle = found.label;
  } else {
    activeRec = { streams: 0, gross: 0, net: 0 };
    activeTitle = `No ${rangeNoun.toLowerCase()}ly data logged yet`;
  }

  const maxNet = entries.length ? Math.max(1, ...entries.map(e => e.net)) : 1;
  const tracks = [...state.catalog.tracks].sort((x, y) => (y.platforms?.[platform] || 0) - (x.platforms?.[platform] || 0));
  const totalTrackStreams = Math.max(1, tracks.reduce((s, t) => s + (t.platforms?.[platform] || 0), 0));

  return `
    <div class="da-card">
      <div class="card-hd" style="margin-bottom:14px;">
        <div>
          <div style="font-size:0.7rem;font-weight:800;letter-spacing:0.1em;color:${accent};text-transform:uppercase;">STREAMING REVENUE</div>
          <h3 style="margin-top:2px;">${dspName} Earnings · ${esc(activeTitle)}</h3>
        </div>
        <div class="da-controls">
          <select class="da-select" onchange="getDspViewState()['${platform}'].range=this.value; getDspViewState()['${platform}'].period=''; saveCurrentSlot(); renderAll();">
            <option value="all" ${range==='all'?'selected':''}>All Time</option>
            <option value="week" ${range==='week'?'selected':''}>Every Week</option>
            <option value="month" ${range==='month'?'selected':''}>Every Month</option>
            <option value="year" ${range==='year'?'selected':''}>Every Year</option>
          </select>
          ${range !== 'all' && entries.length ? `
            <select class="da-select" onchange="getDspViewState()['${platform}'].period=this.value; saveCurrentSlot(); renderAll();">
              ${entries.map(e => `<option value="${esc(e.key)}" ${view.period===e.key?'selected':''}>${esc(e.label)} — ${fmtMoneyExact(e.net)}</option>`).join('')}
            </select>
          ` : ''}
        </div>
      </div>

      <div class="grid-3" style="gap:12px;">
        <div class="kpi" style="background:rgba(255,255,255,0.03);border-color:${isTidal?'rgba(0,255,255,0.28)':'rgba(255,85,0,0.32)'};">
          <div class="lbl">${range === 'all' ? 'All-Time' : rangeNoun} Earnings (Artist Share)</div>
          <div class="val mono" style="color:${accent};font-size:1.65rem;">${fmtMoneyExact(activeRec.net)}</div>
          <div class="sub mono">Gross before splits: ${fmtMoneyExact(activeRec.gross)}</div>
        </div>
        <div class="kpi" style="background:rgba(255,255,255,0.03);">
          <div class="lbl">${range === 'all' ? 'All-Time' : rangeNoun} Streams</div>
          <div class="val mono">${fmtInt(activeRec.streams)}</div>
          <div class="sub">${dspName} verified plays</div>
        </div>
        <div class="kpi" style="background:rgba(255,255,255,0.03);">
          <div class="lbl">Effective Payout Rate</div>
          <div class="val mono" style="color:#10b981;">$${activeRec.streams > 0 ? (activeRec.net / activeRec.streams).toFixed(4) : rate.toFixed(4)}</div>
          <div class="sub">After label & feature splits</div>
        </div>
      </div>

      <div class="da-fine">
        * ${dspName} pays <strong>$${rate.toFixed(4)} per stream</strong> (gross rate before label contract splits, featured artist splits, and recoupment balances).${range !== 'all' && b.priorStreams ? ' Pre-update catalog streams are included inside All Time.' : ''}
      </div>
    </div>

    ${range !== 'all' ? `
      <div class="da-card">
        <div class="card-hd" style="margin-bottom:10px;">
          <h3>Every ${rangeNoun} Breakdown (${entries.length})</h3>
          <span class="muted" style="font-size:0.74rem;">Click any row to inspect</span>
        </div>
        ${entries.length ? `
          <div class="da-table-row" style="cursor:default;font-size:0.68rem;font-weight:800;color:#8a93a8;text-transform:uppercase;letter-spacing:0.06em;">
            <div>${rangeNoun}</div>
            <div>Earnings Share</div>
            <div style="text-align:right;">Streams</div>
            <div class="da-hide-sm" style="text-align:right;">Made</div>
          </div>
          <div style="max-height:290px;overflow-y:auto;">
            ${entries.map(e => `
              <div class="da-table-row ${view.period===e.key?'active':''}" onclick="getDspViewState()['${platform}'].period='${esc(e.key)}';saveCurrentSlot();renderAll();">
                <div style="font-weight:700;">${esc(e.label)}</div>
                <div><div class="bar-bg" style="margin:0;height:6px;"><div class="bar-fill" style="width:${Math.max(4, Math.round((e.net / maxNet) * 100))}%;background:${barBg};"></div></div></div>
                <div class="mono muted" style="text-align:right;">${fmtCompact(e.streams)}</div>
                <div class="mono da-hide-sm" style="text-align:right;font-weight:800;color:${accent};">${fmtMoneyExact(e.net)}</div>
              </div>
            `).join('')}
          </div>
        ` : `<p class="muted" style="font-size:0.84rem;">Advance a day or week to start logging ${rangeNoun.toLowerCase()}ly ${dspName} earnings!</p>`}
      </div>
    ` : ''}

    <div class="da-card">
      <div class="card-hd" style="margin-bottom:10px;">
        <h3>All-Time Revenue by Track</h3>
        <span class="muted mono" style="font-size:0.74rem;">${tracks.length} releases</span>
      </div>
      ${tracks.length ? `
        <div class="da-track-row" style="font-size:0.66rem;font-weight:800;color:#8a93a8;text-transform:uppercase;letter-spacing:0.06em;">
          <div></div><div>Track</div><div class="da-hide-sm" style="text-align:right;">Streams</div><div class="da-hide-sm" style="text-align:right;">Gross</div><div style="text-align:right;">You Made</div>
        </div>
        <div style="max-height:310px;overflow-y:auto;">
          ${tracks.map(t => {
            const st = t.platforms?.[platform] || 0;
            const gr = st * rate;
            const nt = gr * getDspTrackCut(t);
            const pct = Math.round((st / totalTrackStreams) * 100);
            return `<div class="da-track-row">
              <div class="cover-art" style="width:36px;height:36px;border-radius:6px;background:${t.coverColor};">${fbImg(t.coverUrl, t.title[0])}</div>
              <div style="min-width:0;">
                <div style="font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${esc(t.title)}</div>
                <div class="muted" style="font-size:0.7rem;">${pct}% of ${dspName} catalog ${isTidal ? '· MAX FLAC' : '· Fan-Powered'}</div>
              </div>
              <div class="mono muted da-hide-sm" style="text-align:right;">${fmtCompact(st)}</div>
              <div class="mono muted da-hide-sm" style="text-align:right;">${fmtMoneyExact(gr)}</div>
              <div class="mono" style="text-align:right;font-weight:800;color:${accent};">${fmtMoneyExact(nt)}</div>
            </div>`;
          }).join('')}
        </div>
      ` : `<p class="muted" style="font-size:0.84rem;">No ${dspName} streams yet — release a track in the Studio first!</p>`}
    </div>
  `;
}

// 5. Wire up both pages + add quick-jump buttons inside TIDAL & SoundCloud
const _dspOrigRenderSingleApp = renderSingleApp;
renderSingleApp = function(id) {
  const a = state.artist;

  if (id === 'tidal_artists') {
    const followers = Math.round(a.fans * 0.24);
    const totalTidal = state.catalog.tracks.reduce((s, t) => s + (t.platforms?.tidal || 0), 0);
    return `${auBackBar('TIDAL Artist Home', `<button class="btn btn-ghost btn-sm" onclick="openAppDirect('tidal')">Open TIDAL →</button>`)}
      <div class="td-shell">
        <div class="td-nav">
          <div class="td-logo"><span>◆◆<br/><span style="font-size:0.72em;letter-spacing:0;position:relative;top:-6px;">◆</span></span> TIDAL <span class="td-badge" style="margin-left:6px;">ARTIST HOME</span></div>
          <span class="mono" style="font-size:0.74rem;color:#00ffff;">HiRes Royalties · Live</span>
        </div>
        <div class="td-hero" style="padding:28px 24px;">
          <div style="display:flex;align-items:center;gap:18px;flex-wrap:wrap;">
            <div class="td-avatar" style="width:92px;height:92px;">${fbImg(a.photoUrl, a.name[0])}</div>
            <div>
              <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:6px;">
                <span class="td-badge">✓ VERIFIED ARTIST</span>
                <span class="td-badge gold">MAX · 24-BIT / 192 kHz</span>
              </div>
              <h2 style="font-size:1.85rem;line-height:1.05;">${esc(a.name)}</h2>
              <div class="muted" style="font-size:0.82rem;margin-top:6px;"><strong class="mono" style="color:#fff;">${fmtCompact(followers)}</strong> TIDAL followers · <strong class="mono" style="color:#00ffff;">${fmtCompact(totalTidal)}</strong> lifetime streams</div>
            </div>
          </div>
        </div>
        <div class="td-body">
          ${renderDspArtistEarningsSection('tidal')}
        </div>
      </div>`;
  }

  if (id === 'soundcloud_artists') {
    const followers = Math.round(a.fans * 0.42);
    const totalSc = state.catalog.tracks.reduce((s, t) => s + (t.platforms?.soundcloud || 0), 0);
    return `${auBackBar('SoundCloud for Artists', `<button class="btn btn-ghost btn-sm" onclick="openAppDirect('soundcloud')">Open SoundCloud →</button>`)}
      <div class="sc-shell">
        <div class="sc-nav">
          <div style="display:flex;align-items:center;gap:10px;font-weight:900;font-family:'Outfit',sans-serif;">
            <span style="background:#ff5500;color:#fff;padding:3px 9px;border-radius:6px;">☁</span> SOUNDCLOUD <span class="sc-pro" style="margin-left:2px;">FOR ARTISTS</span>
          </div>
          <span class="mono" style="font-size:0.74rem;color:#ff7733;">Fan-Powered Royalties · Live</span>
        </div>
        <div class="sc-hero" style="padding:22px 24px;">
          <div class="sc-avatar" style="width:90px;height:90px;">${fbImg(a.photoUrl, a.name[0])}</div>
          <div>
            <div><span class="sc-tag" style="font-size:1.35rem;">${esc(a.name)}<span class="sc-pro">PRO UNLIMITED</span></span></div>
            <div><span class="sc-subtag"><strong class="mono">${fmtCompact(followers)}</strong> followers · <strong class="mono">${fmtCompact(totalSc)}</strong> lifetime plays · Monetization Active</span></div>
          </div>
        </div>
        <div style="padding:20px;display:flex;flex-direction:column;gap:18px;">
          ${renderDspArtistEarningsSection('soundcloud')}
        </div>
      </div>`;
  }

  // Add quick-jump buttons inside the main TIDAL & SoundCloud pages
  let html = _dspOrigRenderSingleApp(id);
  if (id === 'tidal') {
    html = html.replace(
      `<button class="td-btn-ghost" onclick="shuffleArtist('TIDAL')">🔀 Shuffle</button>`,
      `<button class="td-btn-ghost" onclick="shuffleArtist('TIDAL')">🔀 Shuffle</button><button class="td-btn-ghost" style="border-color:rgba(0,255,255,0.45);color:#00ffff;" onclick="openAppDirect('tidal_artists')">💠 Artist Home</button>`
    );
  } else if (id === 'soundcloud') {
    html = html.replace(
      `<button class="btn btn-sm" style="background:#ff5500;color:#fff;" onclick="setTab('studio')">+ Record Track</button>`,
      `<div style="display:flex;gap:8px;flex-wrap:wrap;"><button class="btn btn-ghost btn-sm" style="border-color:rgba(255,85,0,0.5);color:#ff7733;" onclick="openAppDirect('soundcloud_artists')">📊 SC for Artists</button><button class="btn btn-sm" style="background:#ff5500;color:#fff;" onclick="setTab('studio')">+ Record Track</button></div>`
    );
  }
  return html;
};
