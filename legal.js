// ============================================================
// CHARTLINE — PHASE 8: LEGAL DISPUTES & CONTROVERSIES (legal.js)
// Contract disputes, copyright/sample lawsuits (linked to CLPub),
// royalty disagreements, defamation cases, investigations & leaks.
// Entertainment Lawyer & Publicist ratings (CLExec) directly
// shift win odds, settlement cuts & PR defense!
// Runs cleanly on CLBus. Load AFTER hollywood.js.
// ============================================================

(function injectLegalCss() {
  if (document.getElementById('cl-leg-css')) return;
  const s = document.createElement('style');
  s.id = 'cl-leg-css';
  s.textContent = `
    .lg-hero { background:linear-gradient(125deg,#1f0d10 0%,#0f172a 60%,rgba(59,130,246,0.16) 100%); border:1px solid rgba(239,68,68,0.45); border-radius:16px; padding:22px; }
    .lg-case { background:#151218; border:1px solid rgba(239,68,68,0.5); border-radius:14px; padding:18px; display:flex; flex-direction:column; gap:12px; }
  `;
  document.head.appendChild(s);
})();

function ensureLegalState(s) {
  if (!s) return;
  s.industry.legal ||= {
    activeCases: [],   // [{ id, kind, title, opponent, claimAmt, dueWeek, desc }]
    history: [],       // [{ title, opponent, outcome, paid, date }]
    wins: 0, losses: 0, settled: 0, totalPaid: 0, totalRecovered: 0,
    lastAuditWeek: -20
  };
}

function legGetShields() {
  const ex = (typeof window.CLExec === 'object' && window.CLExec.getBonuses) ? window.CLExec.getBonuses() : { lawyer: 0, publicist: 0 };
  return {
    lawyerPct: Math.round((ex.lawyer || 0) * 100),
    pubPct: Math.round((ex.publicist || 0) * 100),
    settlementMult: clamp(1 - (ex.lawyer || 0) * 0.45, 0.52, 1),
    winBonus: (ex.lawyer || 0) * 0.34
  };
}

function legSpawnCase(kind, title, opponent, claimAmt, desc) {
  ensureLegalState(state);
  if (state.industry.legal.activeCases.length >= 4) return;
  const c = { id: uid('case_'), kind, title, opponent, claimAmt: Math.round(claimAmt), dueWeek: state.meta.week + 4, desc };
  state.industry.legal.activeCases.unshift(c);
  addCareerLog(`Legal Notice: ${title}`, `Filed by ${opponent} (${fmtMoney(c.claimAmt)} claim).`);
  if (typeof addMail === 'function') {
    addMail({ cat: 'security', sender: 'Legal Summons Desk', subject: `⚖️ LEGAL NOTICE: ${title}`, body: `${desc}\n\nClaim amount: ${fmtMoney(c.claimAmt)}.\nRespond in Apps → Legal & PR before Week ${c.dueWeek} to avoid a default judgment!`, relatedApp: 'legal_desk' });
  }
}

function legResolve(caseId, action) {
  const lg = state.industry.legal;
  const idx = lg.activeCases.findIndex(c => c.id === caseId);
  if (idx < 0) return;
  const c = lg.activeCases[idx];
  const sh = legGetShields();

  if (action === 'settle') {
    const cost = Math.round(c.claimAmt * 0.52 * sh.settlementMult);
    if (state.artist.cash < cost) return showToast(`Need ${fmtMoney(cost)} to settle.`);
    state.artist.cash -= cost;
    lg.totalPaid += cost;
    lg.settled += 1;
    state.artist.reputation = clamp(state.artist.reputation - 2, 0, 100);
    lg.history.unshift({ title: c.title, opponent: c.opponent, outcome: 'Settled', paid: cost, date: state.meta.date });
    lg.activeCases.splice(idx, 1);
    showToast(`🤝 Settled "${c.title}" for ${fmtMoney(cost)} (Lawyer cut applied!).`);
  } else if (action === 'fight' || action === 'counsel') {
    const extraFee = action === 'counsel' ? 35000 : 0;
    if (state.artist.cash < extraFee) return showToast(`Need ${fmtMoney(extraFee)} outside counsel retainer.`);
    state.artist.cash -= extraFee;
    const winOdds = clamp(0.42 + sh.winBonus + (action === 'counsel' ? 0.22 : 0), 0.35, 0.92);
    if (Math.random() < winOdds) {
      lg.wins += 1;
      state.artist.reputation = clamp(state.artist.reputation + 6, 0, 100);
      state.artist.prestige = clamp(state.artist.prestige + 4, 0, 100);
      lg.history.unshift({ title: c.title, opponent: c.opponent, outcome: 'Won in Court', paid: extraFee, date: state.meta.date });
      showToast(`⚖️ VICTORY! Dismissed "${c.title}"! +6 Rep & +4 Prestige!`);
    } else {
      const dmg = Math.round(c.claimAmt * 0.95) + extraFee;
      state.artist.cash -= Math.round(c.claimAmt * 0.95);
      lg.totalPaid += dmg;
      lg.losses += 1;
      state.artist.reputation = clamp(state.artist.reputation - 8, 0, 100);
      lg.history.unshift({ title: c.title, opponent: c.opponent, outcome: 'Lost Judgment', paid: dmg, date: state.meta.date });
      showToast(`❌ Lost "${c.title}" — paid ${fmtMoney(dmg)} in damages.`);
    }
    lg.activeCases.splice(idx, 1);
  } else if (action === 'pr') {
    const repGain = Math.round(4 + sh.pubPct * 0.08);
    state.artist.reputation = clamp(state.artist.reputation + repGain, 0, 100);
    state.artist.hype = clamp(state.artist.hype + 12, 0, 100);
    c.claimAmt = Math.round(c.claimAmt * 0.88);
    showToast(`📣 PR Counter-Offensive launched! +${repGain} Rep, +12 Hype, claim dropped 12%!`);
  }
  saveCurrentSlot(); renderAll();
}

function legAuditLabel() {
  ensureLegalState(state);
  const lg = state.industry.legal;
  if (state.meta.week - (lg.lastAuditWeek || -20) < 12) return showToast('Already ran a royalty audit recently (12w cooldown).');
  if (state.artist.cash < 15000) return showToast('Need $15,000 forensic accounting fee.');
  state.artist.cash -= 15000;
  lg.lastAuditWeek = state.meta.week;
  const sh = legGetShields();
  const recovered = Math.round(rand(22000, 145000) * (1 + sh.lawyerPct / 140));
  state.artist.cash += recovered;
  lg.totalRecovered += recovered;
  addCareerLog('Forensic Royalty Audit', `Recovered ${fmtMoney(recovered)} in unpaid royalties!`);
  saveCurrentSlot(); renderAll();
  showToast(`🔎 Audit succeeded! Recovered ${fmtMoney(recovered)}!`);
}

function legTickWeekly(s) {
  ensureLegalState(s);
  const lg = s.industry.legal;

  // Enforce overdue default judgments!
  lg.activeCases = lg.activeCases.filter(c => {
    if (s.meta.week > c.dueWeek) {
      s.artist.cash -= c.claimAmt;
      lg.totalPaid += c.claimAmt;
      lg.losses += 1;
      s.artist.reputation = clamp(s.artist.reputation - 10, 0, 100);
      lg.history.unshift({ title: c.title, opponent: c.opponent, outcome: 'Default Judgment', paid: c.claimAmt, date: s.meta.date });
      addCareerLog(`Default Judgment: ${c.title}`, `Missed deadline! Lost ${fmtMoney(c.claimAmt)}.`);
      return false;
    }
    return true;
  });

  // Trigger real gameplay-linked disputes
  if (lg.activeCases.length < 2 && s.artist.popularity >= 18) {
    const uncleared = (typeof window.CLPub === 'object' && window.CLPub.getUnclearedSamples) ? window.CLPub.getUnclearedSamples() : [];
    const real = CLBus.getRealArtists();
    const pickRival = real.length ? real[Math.floor(Math.random() * real.length)].name : 'Drake';

    if (uncleared.length > 0 && Math.random() < 0.14) {
      const u = uncleared[0];
      legSpawnCase('Sample Lawsuit', `Copyright Claim: "${u.trackTitle}"`, 'Legacy Rights Estate', 85000 + s.artist.popularity * 2500, `Uncleared sample "${u.sampleName}" triggered a federal copyright lawsuit.`);
    } else if (s.industry.beef?.active && s.industry.beef.active.heat >= 70 && Math.random() < 0.12) {
      legSpawnCase('Defamation Suit', `Defamation Claim vs ${s.industry.beef.active.rival}`, s.industry.beef.active.rival, 120000 + s.artist.popularity * 3000, 'Escalating feud statements drew a formal cease-and-desist lawsuit.');
    } else if ((s.industry.deepWeb?.suspicion || 0) >= 45 && Math.random() < 0.15) {
      legSpawnCase('Investigation', 'Streaming Manipulation Inquiry', 'Industry Fraud Board', 95000 + s.artist.popularity * 1800, 'Abnormal bot/payola activity triggered an official investigation.');
    } else if (s.industry.labelContract && Math.random() < 0.03) {
      legSpawnCase('Contract Dispute', `Audit Dispute: ${s.industry.labelContract.name}`, s.industry.labelContract.name, 65000 + s.artist.popularity * 1200, 'Disagreement over advance recoupment & marketing deductions.');
    } else if (Math.random() < 0.025) {
      legSpawnCase('Royalty Claim', 'Producer Split Dispute', pickRival, 55000 + s.artist.popularity * 1400, `${pickRival}'s legal team claims co-writing credit on a recent single.`);
    }
  }
}

function renderLegalApp() {
  ensureLegalState(state);
  const lg = state.industry.legal;
  const sh = legGetShields();
  const unclearedCount = (typeof window.CLPub === 'object' && window.CLPub.getUnclearedSamples) ? window.CLPub.getUnclearedSamples().length : 0;

  return `${CLBus.backBar('Legal & Controversies')}
    <div class="lg-hero">
      <div class="card-hd" style="margin-bottom:10px;">
        <div>
          <div class="badge badge-red" style="margin-bottom:6px;">PHASE 8 · LEGAL & PR</div>
          <h2>⚖️ Lawsuits, Disputes & Legal Defense</h2>
          <div class="muted" style="font-size:0.82rem;">Hire an Entertainment Lawyer & Publicist inside <strong>Exec Team</strong> to raise win odds & slash settlements!</div>
        </div>
        <button class="btn btn-sm" onclick="legAuditLabel()">🔎 Forensic Royalty Audit ($15K)</button>
      </div>
      <div class="grid-4">
        <div class="kpi"><div class="lbl">Active Cases</div><div class="val mono" style="color:${lg.activeCases.length?'var(--red)':'var(--green)'};">${lg.activeCases.length}</div></div>
        <div class="kpi"><div class="lbl">Lawyer Defense</div><div class="val mono">${sh.lawyerPct}%</div><div class="sub">From Exec Team</div></div>
        <div class="kpi"><div class="lbl">Publicist Shield</div><div class="val mono">${sh.pubPct}%</div><div class="sub">Softens PR damage</div></div>
        <div class="kpi"><div class="lbl">Uncleared Samples</div><div class="val mono" style="color:${unclearedCount?'#fbbf24':'var(--green)'};">${unclearedCount}</div><div class="sub">Copyright risk</div></div>
      </div>
    </div>

    <div class="list-stack">
      ${lg.activeCases.length ? lg.activeCases.map(c => {
        const settleCost = Math.round(c.claimAmt * 0.52 * sh.settlementMult);
        return `<div class="lg-case">
          <div style="display:flex;justify-content:space-between;align-items:flex-start;flex-wrap:wrap;gap:10px;">
            <div>
              <span class="badge badge-red">${esc(c.kind)}</span>
              <h3 style="margin-top:6px;">${esc(c.title)}</h3>
              <div class="muted" style="font-size:0.8rem;">Plaintiff: <strong>${esc(c.opponent)}</strong> · Due Week ${c.dueWeek} (${Math.max(0, c.dueWeek - state.meta.week)}w left)</div>
            </div>
            <div style="text-align:right;"><div class="muted" style="font-size:0.66rem;">CLAIM</div><strong class="mono" style="color:#fca5a5;font-size:1.2rem;">${fmtMoney(c.claimAmt)}</strong></div>
          </div>
          <p style="font-size:0.84rem;color:#e5e7eb;">${esc(c.desc)}</p>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button class="btn btn-sm" onclick="legResolve('${c.id}','fight')">⚖️ Fight in Court</button>
            <button class="btn btn-ghost btn-sm" onclick="legResolve('${c.id}','counsel')">Hire Counsel ($35K · +22%)</button>
            <button class="btn btn-ghost btn-sm" onclick="legResolve('${c.id}','settle')">Settle (${fmtMoney(settleCost)})</button>
            <button class="btn btn-danger btn-sm" onclick="legResolve('${c.id}','pr')">📣 PR Counter-Strike</button>
          </div>
        </div>`;
      }).join('') : `<div class="card"><p class="muted">✅ Clean legal record! No active lawsuits or investigations.</p></div>`}
    </div>

    <div class="card">
      <div class="card-hd"><h3>Case Archive (W: ${lg.wins} · L: ${lg.losses} · Settled: ${lg.settled})</h3><span class="mono muted" style="font-size:0.78rem;">Recovered: <strong style="color:var(--green);">${fmtMoney(lg.totalRecovered)}</strong></span></div>
      <div class="list-stack">${lg.history.map(h => `<div class="list-row"><div><strong>${esc(h.title)}</strong> <span class="muted">vs ${esc(h.opponent)}</span></div><span class="badge ${h.outcome.includes('Won')?'badge-green':'badge-red'}">${esc(h.outcome)} (${fmtMoney(h.paid)})</span></div>`).join('') || '<p class="muted">No resolved cases yet.</p>'}</div>
    </div>`;
}

CLBus.onMigrate(ensureLegalState);
CLBus.onWeek(legTickWeekly);
CLBus.registerApp({
  id: 'legal_desk', name: 'Legal & PR', cat: 'Career', icon: '⚖️',
  bg: 'linear-gradient(135deg,#1e293b,#ef4444)', fg: '#ffffff', afterId: 'security'
}, renderLegalApp);
