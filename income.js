// Income dashboard and recap helpers. Values mirror the game's simulated cash flow.
const INCOME_SOURCE_LABELS = [
  ['streaming', 'Streaming royalties'], ['videos', 'Video / platform revenue'],
  ['digitalSales', 'Digital track sales'], ['albumSales', 'Album sales'],
  ['merchandise', 'Merchandise profit'], ['touring', 'Touring'],
  ['label', 'Label income'], ['brandDeals', 'Brand deals'],
  ['ownBrands', 'Owned brands'], ['community', 'Fan subscriptions'],
  ['investments', 'Dividends & investment royalties'], ['platform', 'Streaming platform profit']
];
const INCOME_EXPENSE_LABELS = [
  ['management', 'Management fees'], ['certifications', 'Certification costs'], ['tourOverhead', 'Tour overhead'], ['assetUpkeep', 'Investment asset upkeep']
];

function incomeRowsForRecap(recap) {
  const b = recap.incomeBreakdown || {
    streaming: recap.streamRev || 0, videos: recap.ytRev || 0,
    digitalSales: recap.digitalSalesRev || Math.max(0, (recap.salesRev || 0) - (recap.albumSalesRev || 0) - (recap.merchRev || 0) - (recap.communityRev || 0)),
    albumSales: recap.albumSalesRev || 0, merchandise: recap.merchRev || 0,
    touring: recap.tourRev || 0, label: recap.labelNet || 0, brandDeals: recap.brandRev || 0,
    ownBrands: recap.ownBrandRev || 0, community: recap.communityRev || 0, investments: recap.investmentRev || 0, platform: recap.platformRev || 0
  };
  return INCOME_SOURCE_LABELS.map(([key, label]) => [label, Math.round(Number(b[key]) || 0)]).filter(([, value]) => value !== 0);
}

function incomeExpenseRowsForRecap(recap) {
  const e = recap.incomeBreakdown?.expenses || {};
  return INCOME_EXPENSE_LABELS.map(([key, label]) => [label, Math.round(Number(e[key] ?? recap[{management:'managerCosts', certifications:'certificationCosts', tourOverhead:'tourOverhead'}[key]]) || 0)]).filter(([, value]) => value > 0);
}

let incomePeriod = 'week';
function setIncomePeriod(period) {
  if (!['week', 'month', 'year'].includes(period)) return;
  incomePeriod = period;
  renderAll();
}

function currentWeekIncomeBreakdown() {
  const w = weekAcc || {};
  return {
    streaming: w.streamRev || 0, videos: w.ytRev || 0, digitalSales: w.digitalSalesRev || 0,
    albumSales: w.albumSalesRev || 0, merchandise: w.merchRev || 0, touring: w.tourRev || 0,
    label: w.labelNet || 0, brandDeals: w.brandRev || 0, ownBrands: w.ownBrandRev || 0,
    community: w.communityRev || 0,
    investments: w.investmentRev || 0,
    platform: w.platformRev || 0,
    expenses: { management: w.managerCosts || 0, certifications: w.certificationCosts || 0, tourOverhead: w.tourOverhead || 0, assetUpkeep: w.assetUpkeep || 0 }
  };
}

function getIncomePeriodTotals(period) {
  const currentDate = new Date(state.meta.date);
  const currentMonth = `${currentDate.getFullYear()}-${String(currentDate.getMonth() + 1).padStart(2, '0')}`;
  const records = state.industry.incomeHistory || [];
  const totals = Object.fromEntries(INCOME_SOURCE_LABELS.map(([key]) => [key, 0]));
  const expenses = Object.fromEntries(INCOME_EXPENSE_LABELS.map(([key]) => [key, 0]));
  const belongs = dateStr => {
    const d = new Date(dateStr);
    if (!Number.isFinite(d.getTime())) return false;
    if (period === 'year') return d.getFullYear() === currentDate.getFullYear();
    if (period === 'month') return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}` === currentMonth;
    return false;
  };
  const periodRecords = period !== 'week' ? records.filter(r => belongs(r.date)) : [];
  periodRecords.forEach(r => {
    const b = r.incomeBreakdown || {};
    INCOME_SOURCE_LABELS.forEach(([key]) => totals[key] += Number(b[key]) || 0);
    INCOME_EXPENSE_LABELS.forEach(([key]) => expenses[key] += Number(b.expenses?.[key]) || 0);
  });
  const live = currentWeekIncomeBreakdown();
  INCOME_SOURCE_LABELS.forEach(([key]) => totals[key] += Number(live[key]) || 0);
  INCOME_EXPENSE_LABELS.forEach(([key]) => expenses[key] += Number(live.expenses[key]) || 0);
  const gross = Object.values(totals).reduce((a, n) => a + n, 0);
  const expenseTotal = Object.values(expenses).reduce((a, n) => a + n, 0);
  const firstCashRecord = periodRecords.find(r => Number.isFinite(r.cashStart));
  const liveCashStart = Number.isFinite(weekAcc?.cashStart) ? weekAcc.cashStart : null;
  const cashStart = period === 'week' ? liveCashStart : firstCashRecord ? firstCashRecord.cashStart : (periodRecords.length ? null : liveCashStart);
  const cashEnd = Math.round(Number(state.artist.cash) || 0);
  return { totals, expenses, gross, expenseTotal, net: gross - expenseTotal, cashStart, cashEnd, cashChange: cashStart === null ? null : cashEnd - cashStart };
}

function renderIncomeDashboard() {
  const totals = getIncomePeriodTotals(incomePeriod);
  const periodName = incomePeriod === 'week' ? 'This week so far' : incomePeriod === 'month' ? 'This month' : 'This year';
  const patreonMembers = Number(state.industry.community?.patreonMembers) || 0;
  const fanClub = state.industry.fanSim?.club;
  const patreonMonthlyRunRate = patreonMembers * 5;
  const fanClubMonthlyRunRate = fanClub ? (Number(fanClub.members) || 0) * (Number(fanClub.price) || 0) : 0;
  const subscriptionsMonthlyRunRate = patreonMonthlyRunRate + fanClubMonthlyRunRate;
  const periodButtons = ['week', 'month', 'year'].map(p => `<button class="income-period-btn ${incomePeriod === p ? 'selected' : ''}" onclick="setIncomePeriod('${p}')">${p[0].toUpperCase() + p.slice(1)}</button>`).join('');
  const sourceRows = INCOME_SOURCE_LABELS.map(([key, label]) => `<div class="income-row"><span>${label}</span><strong class="mono">${fmtMoney(totals.totals[key])}</strong></div>`).join('');
  const expenseRows = INCOME_EXPENSE_LABELS.map(([key, label]) => `<div class="income-row"><span>${label}</span><strong class="mono expense">−${fmtMoney(totals.expenses[key])}</strong></div>`).join('');
  return `<section class="income-page">
    <div class="income-hero"><div><span class="income-kicker">CAREER FINANCES</span><h2>Income</h2><p>See how each part of your music career contributes to your earnings.</p></div><span class="income-hero-mark">↗</span></div>
    <div class="income-period-switch" aria-label="Income period">${periodButtons}</div>
    <div class="income-summary-grid">
      <article><span>Gross income</span><strong>${fmtMoney(totals.gross)}</strong><small>${periodName}</small></article>
      <article><span>Tracked costs</span><strong>${fmtMoney(totals.expenseTotal)}</strong><small>Management, certifications and touring</small></article>
      <article><span>Net career earnings</span><strong class="${totals.net < 0 ? 'expense' : ''}">${fmtMoney(totals.net)}</strong><small>Income minus tracked costs</small></article>
    </div>
    <div class="income-run-rate"><strong>Fan subscriptions monthly run-rate: ${fmtMoney(subscriptionsMonthlyRunRate)}/mo</strong><span>Patreon: ${fmtMoney(patreonMonthlyRunRate)}/mo ($5 per member, paid monthly) · Fanbase club: ${fmtMoney(fanClubMonthlyRunRate)}/mo. This estimates a full month using today’s paid members; the Fan subscriptions row shows payouts earned during the selected period.</span></div>
    <div class="income-columns"><section class="income-panel"><div class="income-panel-head"><h3>Income by source</h3><span>Gross</span></div>${sourceRows}</section>
      <section class="income-panel"><div class="income-panel-head"><h3>Tracked costs</h3><span>Expenses</span></div>${expenseRows}<p class="income-note">Only costs currently tracked by the game are shown here.</p></section></div>
    <p class="income-footnote">These are simulated game figures, not tax records. Monthly and yearly totals use completed weekly recaps whose closing date falls in the selected period, plus this week so far.</p>
  </section>`;
}
