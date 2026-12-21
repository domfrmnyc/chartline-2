// ============================================================
// CHARTLINE — BONUS: MULTIPLE CAREER PATHS (career-paths.js)
// Choose & merge: The Superstar · The Record Executive ·
// The Mogul · The Producer (includes live Beat Market selling
// beats to the real-world artists from ai-world.js!).
// Runs cleanly on CLBus. Load AFTER legal.js.
// ============================================================

(function injectCpCss() {
  if (document.getElementById('cl-cp-css')) return;
  const s = document.createElement('style');
  s.id = 'cl-cp-css';
  s.textContent = `
    .cpth-grid { display:grid; grid-template-columns:repeat(auto-fill,minmax(260px,1fr)); gap:14px; }
    .cpth-card { background:var(--surface-2); border:2px solid var(--border); border-radius:16px; padding:18px; display:flex; flex-direction:column; justify-content:space-between; gap:12px; transition:0.14s; }
    .cpth-card.active { border-color:var(--accent); background:linear-gradient(155deg,rgba(230,184,92,0.14),var(--surface-2)); }
    .cpth-card.mastered { border-color:#10b981; }
  `;
  document.head.appendChild(s);
})();

const CAREER_PATHS = [
  { id:'superstar', name:'The Superstar',       icon:'🌟', perk:'Weekly +2,500 fans & +2 Hype', desc:'Release albums, top charts, tour arenas & win major awards.' },
  { id:'executive', name:'The Record Executive',icon:'🏛️', perk:'Weekly +$12K label dividend', desc:'Run your CEO label, sign real-world artists & beat major labels.' },
  { id:'mogul',     name:'The Mogul',           icon:'👑', perk:'Weekly +$18K empire yield',   desc:'Build your conglomerate, buy assets & become a Forbes billionaire.' },
  { id:'producer',  name:'The Producer',        icon:'🎚️', perk:'Sell beats to real artists',  desc:'Craft hits for major stars, earn points & build a publishing empire.' }
];

function ensurePathState(s) {
  if (!s) return;
  s.industry.careerPath ||= {
    active: 'superstar',
    beats: [],          // [{ id, title, buyer, genre, upfront, wkRoyalty, weeksLeft, earned }]
    totalBeatRev: 0
  };
  s.industry.careerPath.beats ||= [];
}

function getPathProgress(id) {
  const s = state;
  if (id === 'superstar') {
    const h1 = s.catalog.tracks.filter(t => t.peakHot100 === 1).length;
    return clamp(Math.round((s.artist.popularity * 0.55) + (h1 * 12) + (s.industry.pastTours.length * 8)), 0, 100);
  }
  if (id === 'executive') {
    const lbl = s.industry.ownedLabel;
    const mgmt = s.industry.execTeam?.company;
    return clamp((lbl ? 45 + (lbl.roster?.length || 0) * 15 : 0) + (mgmt ? 25 + (mgmt.clients?.length || 0) * 10 : 0), 0, 100);
  }
  if (id === 'mogul') {
    const corp = s.industry.conglomerate;
    const nw = typeof getPlayerForbesBreakdown === 'function' ? getPlayerForbesBreakdown().total : s.artist.cash;
    return clamp(Math.round((corp ? 35 + (corp.acquisitions?.length || 0) * 12 : 0) + Math.min(65, nw / 5000000)), 0, 100);
  }
  const beats = s.industry.careerPath?.beats?.length || 0;
  const pub = s.industry.publishing?.length || 0;
  return clamp(Math.round(beats * 18 + pub * 12 + (s.catalog.unreleased.length * 4) + (s.artist.skills.songwriting * 0.3)), 0, 100);
}

function setCareerPath(id) {
  ensurePathState(state);
  state.industry.careerPath.active = id;
  const def = CAREER_PATHS.find(x => x.id === id);
  saveCurrentSlot(); renderAll();
  showToast(`🧭 Active Career Path set to "${def.name}"!`);
}

function cpSellBeat() {
  ensurePathState(state);
  const buyerId = document.getElementById('cpBeatBuyer')?.value;
  const title = (document.getElementById('cpBeatTitle')?.value || '').trim();
  if (!title) return showToast('Enter a beat / track name.');
  if (state.meta.difficulty !== 'Sandbox' && state.artist.energy < 10) return showToast('Need 10% energy.');
  const real = CLBus.getRealArtists().find(a => a.id === buyerId) || CLBus.getRealArtists()[0];
  if (!real) return showToast('Real-world artists roster not found.');

  if (state.meta.difficulty !== 'Sandbox') state.artist.energy -= 10;
  const qual = clamp(Math.round(state.artist.skills.songwriting * 0.6 + 38 + rand(-6, 12)), 45, 99);
  const pathBonus = state.industry.careerPath.active === 'producer' ? 1.3 : 1.0;
  const upfront = Math.round((18000 + real.pop * 420) * (qual / 80) * pathBonus);
  const wkRoyalty = Math.round((2200 + real.pop * 58) * (qual / 80) * pathBonus);

  state.artist.cash += upfront;
  state.artist.prestige = clamp(state.artist.prestige + 2, 0, 100);
  state.industry.careerPath.totalBeatRev += upfront;
  state.industry.careerPath.beats.unshift({
    id: uid('beat_'), title, buyer: real.name, genre: real.genre,
    upfront, wkRoyalty, weeksLeft: 20, earned: upfront, date: state.meta.date
  });
  addCareerLog(`Produced Beat: ${title}`, `Sold to ${real.name} for ${fmtMoney(upfront)} + ${fmtMoney(wkRoyalty)}/wk points!`);
  saveCurrentSlot(); renderAll();
  showToast(`🎚️ Sold "${title}" to ${real.name} for ${fmtMoney(upfront)} + producer royalties!`);
}

function cpTickWeekly(s) {
  ensurePathState(s);
  const cp = s.industry.careerPath;
  const active = cp.active;

  // Active Path Perk
  if (active === 'superstar') {
    s.artist.fans += 2500;
    s.artist.hype = clamp(s.artist.hype + 2, 10, 100);
  } else if (active === 'executive' && s.industry.ownedLabel) {
    s.artist.cash += 12000;
  } else if (active === 'mogul' && (s.industry.conglomerate || s.industry.brands.length)) {
    s.artist.cash += 18000;
  }

  // Producer Beat Royalties
  let bRev = 0;
  cp.beats.forEach(b => {
    if (b.weeksLeft > 0) {
      const pay = Math.round(b.wkRoyalty * Math.pow(0.95, 20 - b.weeksLeft));
      b.earned += pay; bRev += pay; b.weeksLeft -= 1;
    }
  });
  if (bRev > 0) {
    s.artist.cash += bRev;
    cp.totalBeatRev += bRev;
  }
}

function renderCareerPathsApp() {
  ensurePathState(state);
  const cp = state.industry.careerPath;
  const mastered = CAREER_PATHS.filter(p => getPathProgress(p.id) >= 100).length;
  const titleBadge = mastered >= 4 ? 'ULTIMATE INDUSTRY TITAN (4/4)' : mastered >= 2 ? `HYBRID ICON (${mastered}/4)` : `${mastered}/4 Mastered`;
  const realBuyers = CLBus.getRealArtists().slice(0, 20);

  return `${CLBus.backBar('Career Paths')}
    <div class="card" style="background:linear-gradient(125deg,#1e1b4b,#0f172a 60%,rgba(230,184,92,0.16));border-color:rgba(139,92,246,0.45);">
      <div class="card-hd" style="margin-bottom:0;">
        <div>
          <div class="badge badge-accent" style="margin-bottom:6px;">${titleBadge}</div>
          <h2>🧭 Career Paths & Producer Beat Market</h2>
          <div class="muted" style="font-size:0.82rem;">Switch active focus anytime — master 2+ paths to unlock Hybrid Icon / Industry Titan status!</div>
        </div>
      </div>
    </div>

    <div class="cpth-grid">
      ${CAREER_PATHS.map(p => {
        const pct = getPathProgress(p.id);
        const isAct = cp.active === p.id;
        return `<div class="cpth-card ${isAct?'active':''} ${pct>=100?'mastered':''}">
          <div>
            <div style="display:flex;justify-content:space-between;align-items:center;">
              <strong style="font-size:1.02rem;">${p.icon} ${p.name}</strong>
              <span class="badge ${pct>=100?'badge-green':isAct?'badge-accent':''}">${pct>=100?'MASTERED':isAct?'ACTIVE':`${pct}%`}</span>
            </div>
            <p class="muted" style="font-size:0.78rem;margin:6px 0;">${p.desc}</p>
            <div class="mono" style="font-size:0.72rem;color:var(--accent);margin-bottom:8px;">Perk: ${p.perk}</div>
            <div class="bar-bg" style="height:6px;"><div class="bar-fill" style="width:${pct}%;background:${pct>=100?'#10b981':'var(--accent)'};"></div></div>
          </div>
          <button class="btn btn-sm ${isAct?'btn-ghost':''}" ${isAct?'disabled':''} onclick="setCareerPath('${p.id}')">${isAct?'Active Focus':'Switch Path'}</button>
        </div>`;
      }).join('')}
    </div>

    <div class="card" style="border-color:rgba(139,92,246,0.4);">
      <div class="card-hd"><h3>🎚️ Producer Beat Market (Sell to Real Artists)</h3><span class="mono" style="color:var(--green);">Earned: ${fmtMoney(cp.totalBeatRev)}</span></div>
      <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-bottom:14px;">
        <input id="cpBeatTitle" placeholder="Beat title (e.g., Midnight 808)" style="flex:1;min-width:190px;" />
        <select id="cpBeatBuyer" style="width:auto;min-width:190px;">${realBuyers.map(r => `<option value="${r.id}">${esc(r.name)} (${esc(r.genre)})</option>`).join('')}</select>
        <button class="btn btn-sm" onclick="cpSellBeat()">Produce & Sell (-10% En)</button>
      </div>
      <div class="list-stack">${cp.beats.map(b => `<div class="list-row">
        <div><strong>"${esc(b.title)}"</strong> — produced for <strong>${esc(b.buyer)}</strong><div class="muted mono" style="font-size:0.72rem;">${b.weeksLeft}w producer points left</div></div>
        <strong class="mono" style="color:var(--green);">${fmtMoney(b.earned)}</strong>
      </div>`).join('') || '<p class="muted">No produced beats sold yet — sell your first beat to a real-world star above!</p>'}</div>
    </div>`;
}

CLBus.onMigrate(ensurePathState);
CLBus.onWeek(cpTickWeekly);
CLBus.registerApp({
  id: 'career_paths', name: 'Career Path', cat: 'Career', icon: '🧭',
  bg: 'linear-gradient(135deg,#312e81,#e6b85c)', fg: '#ffffff', afterId: 'forbes'
}, renderCareerPathsApp);
