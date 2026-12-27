// CHARTLINE — Discography Bank account, repayment history, and activity feed.
(function installDiscographyBank() {
  const APP_ID = 'discography_bank';
  const BANKS = [
    {id:'community',name:'Chartline Community',tier:'Everyday banking',minNetWorth:0,minPopularity:0,minFans:0,aprDiscount:0,savingsRate:.005,tourCashback:0,tagline:'Open to every artist'},
    {id:'goldline',name:'Goldline Artist Bank',tier:'Career banking',minNetWorth:1000000,minPopularity:20,minFans:100000,aprDiscount:.0025,savingsRate:.01,tourCashback:.005,tagline:'For artists building a serious business'},
    {id:'sterling',name:'Sterling Private Client',tier:'Private banking',minNetWorth:25000000,minPopularity:50,minFans:5000000,aprDiscount:.005,savingsRate:.0175,tourCashback:.01,tagline:'Private service for established stars'},
    {id:'meridian',name:'Meridian Reserve',tier:'Ultra-private banking',minNetWorth:250000000,minPopularity:75,minFans:25000000,aprDiscount:.01,savingsRate:.025,tourCashback:.015,tagline:'Invitation-level service for global icons'}
  ];
  const OFFERS = [
    { id:'starter', name:'Starter Loan', principal:5000, apr:.05, weeks:52, minScore:0 },
    { id:'studio', name:'Studio Loan', principal:25000, apr:.05, weeks:104, minScore:600 },
    { id:'career', name:'Career Loan', principal:100000, apr:.065, weeks:156, minScore:660 },
    { id:'tour', name:'Tour Financing', principal:500000, apr:.085, weeks:104, minScore:700 },
    { id:'major', name:'Major Artist Line', principal:2000000, apr:.05, weeks:208, minScore:760 }
  ];
  const INCOME = [
    ['streaming','Streaming royalties'],['videos','Video / platform revenue'],
    ['digitalSales','Digital track sales'],['albumSales','Album sales'],
    ['merchandise','Merchandise profit'],['touring','Touring'],
    ['label','Label income'],['brandDeals','Brand deals'],
    ['ownBrands','Owned brands'],['community','Fan subscriptions'],
    ['investments','Dividends & investments'],['platform','Owned streaming platform']
  ];
  const EXPENSES = [
    ['management','Management fees'],['certifications','Certifications'],
    ['tourOverhead','Tour costs'],['assetUpkeep','Investment upkeep']
  ];
  if (!APPS_LIST.some(app => app.id === APP_ID)) {
    APPS_LIST.push({id:APP_ID,name:'Banking',cat:'Career',icon:'▣',bg:'linear-gradient(135deg,#172b48,#54208c)',fg:'#fff'});
  }

  const style=document.createElement('style');
  style.textContent=`
    .db-page{color:#f6f5fb;background:#0e1017;border:1px solid #292c38;border-radius:22px;padding:22px;max-width:1180px;margin:0 auto}
    .db-head{display:flex;justify-content:space-between;align-items:center;gap:12px;margin-bottom:15px}
    .db-eyebrow{color:#a6b5d6;font-size:.68rem;font-weight:800;letter-spacing:.13em}
    .db-head h2{margin:5px 0;font-size:1.5rem}.db-head p{margin:0;color:#9da4b2;font-size:.82rem}
    .db-periods{display:flex;gap:6px}.db-periods button{border:1px solid #343847;background:#191c26;color:#dce0eb;border-radius:999px;padding:7px 12px;cursor:pointer}
    .db-periods button.active{background:#d450a6;border-color:#d450a6;color:#200d1d}
    .db-hero{position:relative;overflow:hidden;background:linear-gradient(115deg,#132440 0%,#25204d 55%,#471165 100%);border:1px solid #36466b;border-radius:20px;padding:22px;margin-bottom:13px}
    .db-hero:after{content:'';position:absolute;width:240px;height:240px;right:-80px;top:-120px;border-radius:50%;background:#a64fe5;opacity:.14;filter:blur(2px)}
    .db-account{display:flex;justify-content:space-between;gap:10px;color:#bac6df;font-size:.73rem;font-weight:700;letter-spacing:.04em}
    .db-balance-label{color:#c4cbe0;margin-top:24px;font-size:.75rem}.db-balance{font-size:clamp(2.3rem,6vw,3.7rem);font-weight:850;letter-spacing:-.06em;margin:2px 0 14px}
    .db-flow{display:flex;gap:24px;flex-wrap:wrap}.db-flow div{display:grid;gap:2px}.db-flow span{font-size:.7rem;color:#c2c7d6}.db-flow strong{font-size:1rem}.db-in{color:#48dc91}.db-out{color:#ff777d}
    .db-top-grid{display:grid;grid-template-columns:1fr 1.25fr;gap:12px;margin-bottom:13px}
    .db-bank-heading{display:flex;justify-content:space-between;align-items:flex-start;gap:10px;margin-bottom:11px}.db-bank-heading h3{margin:0}.db-bank-heading p{margin:4px 0 0;color:#969ead;font-size:.68rem}.db-bank-heading>span{color:#bcc4d6;font-size:.68rem;text-align:right}
    .db-bank-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}.db-bank-choice{background:#1c202b;border:1px solid #303542;border-radius:12px;padding:12px;min-width:0}.db-bank-choice.current{border-color:#9463d8;background:#211d2e}.db-bank-choice-top{display:flex;justify-content:space-between;gap:8px;align-items:flex-start}.db-bank-tier{font-size:.58rem;letter-spacing:.08em;color:#aab5cc;text-transform:uppercase;font-weight:800}.db-bank-choice h4{margin:4px 0;font-size:.82rem}.db-bank-mark{font-size:.56rem;font-weight:850;color:#b2bdd2;white-space:nowrap}.db-bank-choice p{font-size:.67rem;color:#9fa6b5;margin:3px 0 8px}.db-bank-choice small{display:block;min-height:30px;color:#c3c8d5;font-size:.61rem;line-height:1.4}.db-bank-benefit{color:#6edca4;font-size:.63rem;margin:8px 0}.db-bank-choice button{width:100%;border:1px solid #454b5b;border-radius:8px;background:#282c38;color:#f5f5fa;padding:8px 9px;font-weight:750;font-size:.67rem;cursor:pointer}.db-bank-choice.current button{border-color:#7752ac;background:#382b4e}.db-bank-choice button:disabled{opacity:.65;cursor:default}
    .db-card{background:#171a22;border:1px solid #2d303b;border-radius:16px;padding:16px;min-width:0}
    .db-card h3{font-size:.9rem;margin:0 0 11px}.db-score-wrap{display:flex;align-items:center;gap:14px}
    .db-score{width:82px;height:82px;border-radius:50%;display:grid;place-content:center;text-align:center;border:8px solid #31c974;flex:0 0 auto}
    .db-score strong{font-size:1.25rem;line-height:1.1}.db-score span{font-size:.6rem;color:#46dc89}
    .db-score-copy{font-size:.74rem;line-height:1.45;color:#a8adba}.db-score-copy b{display:block;color:#f4f3fa;font-size:.9rem;margin-bottom:3px}
    .db-debt-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}
    .db-debt{background:#1d202a;border-radius:11px;padding:11px}.db-debt span{display:block;color:#9da4b2;font-size:.68rem}.db-debt strong{display:block;margin-top:5px;font-size:.95rem}.db-debt-action{display:flex;align-items:center;justify-content:space-between;gap:9px}.db-debt-action button{border:1px solid #5b486d;border-radius:8px;background:#292330;color:#e9c9ff;padding:7px 9px;font-weight:750;font-size:.64rem;cursor:pointer;white-space:nowrap}.db-debt-action>div:last-child{display:flex;gap:5px;flex-wrap:wrap;justify-content:flex-end}.db-bank-heading .db-autopay,.db-savings-controls button{border:1px solid #454b5b;border-radius:8px;background:#242a38;color:#f6f5fb;padding:8px 11px;font-size:.67rem;font-weight:750;cursor:pointer}.db-savings-head{display:flex;align-items:center;justify-content:space-between;gap:12px}.db-savings-head h3{margin:0}.db-savings-head p{margin:5px 0 0;color:#9da4b2;font-size:.68rem}.db-savings-head strong{font-size:1.2rem;color:#6edca4}.db-savings-controls{display:flex;gap:7px;margin-top:12px;flex-wrap:wrap}.db-savings-controls input{flex:1;min-width:130px;border:1px solid #383d4a;border-radius:8px;background:#10131a;color:#fff;padding:8px 10px}
    .db-loans{display:grid;gap:8px;margin-bottom:13px}
    .db-loan{display:flex;justify-content:space-between;align-items:center;gap:12px;background:#171a22;border:1px solid #2d303b;border-radius:13px;padding:12px 14px}
    .db-loan strong{display:block;font-size:.8rem}.db-loan small{display:block;color:#a4a9b5;font-size:.68rem;margin-top:4px}
    .db-loan button{border:1px solid #444957;border-radius:9px;background:#20232d;color:#f6f5fb;padding:8px 13px;font-weight:750;cursor:pointer}
    .db-loan button:hover{border-color:#a74fe0}.db-loan button:disabled{opacity:.45;cursor:not-allowed}
    .db-activity{margin-top:6px}.db-txn{display:grid;grid-template-columns:38px minmax(0,1fr) auto;align-items:center;gap:10px;padding:11px 0;border-bottom:1px solid #292d37}
    .db-txn:last-child{border-bottom:0}.db-txn-icon{width:34px;height:34px;border-radius:11px;display:grid;place-items:center;background:#222633;color:#a8b9ed;font-weight:800}
    .db-txn-name{font-size:.75rem;font-weight:700}.db-txn-date{font-size:.63rem;color:#9299a8;margin-top:3px}.db-txn-amount{font-size:.76rem;font-weight:800;white-space:nowrap}
    .db-empty{color:#9da4b2;font-size:.75rem;padding:12px 0}.db-foot{color:#858c9b;font-size:.64rem;line-height:1.45;margin:10px 0 0}
    @media(max-width:720px){.db-page{padding:13px}.db-head{align-items:flex-start;flex-direction:column}.db-bank-grid{grid-template-columns:1fr}.db-bank-heading{display:block}.db-bank-heading>span{display:block;text-align:left;margin-top:8px}.db-top-grid{grid-template-columns:1fr}.db-loan{align-items:flex-start}.db-loan button{padding:7px 10px}.db-flow{gap:15px}}
  `;
  document.head.appendChild(style);

  const money=n=>fmtMoney(Math.round(Number(n)||0));
  const fmtDate=value=>{try{return fmtDateStr(value)}catch{return String(value||'')}}; 
  function ensureBank(s) {
    const bank=s.industry.discographyBank ||= {};
    bank.loans ||= [];
    bank.transactions ||= [];
    bank.savingsBalance=Number.isFinite(bank.savingsBalance)?Math.max(0,bank.savingsBalance):0;
    bank.autoPay=bank.autoPay!==false;
    bank.joinedWeek=Number.isFinite(bank.joinedWeek)?bank.joinedWeek:(s.meta.week||0);
    bank.creditScore=Number.isFinite(bank.creditScore)?Math.max(300,Math.min(850,bank.creditScore)):700;
    if(!BANKS.some(item=>item.id===bank.selectedBank))bank.selectedBank='community';
    if(!bank.historySeeded) {
      (s.industry.incomeHistory||[]).slice(-8).forEach(record=>appendRecapTransactions(bank,record));
      bank.historySeeded=true;
    }
    return bank;
  }
  function addTxn(bank,entry) {
    bank.transactions.unshift({id:'db_'+Date.now().toString(36)+'_'+Math.random().toString(36).slice(2,7),...entry});
    if(bank.transactions.length>120)bank.transactions.length=120;
  }
  function appendRecapTransactions(bank,recap) {
    const breakdown=recap?.incomeBreakdown||{};
    const date=recap?.date||state.meta.date;
    const week=recap?.week||state.meta.week;
    INCOME.forEach(([key,label])=>{
      const amount=Math.round(Number(breakdown[key])||0);
      if(amount>0)addTxn(bank,{week,date,label,amount,type:'income'});
    });
    EXPENSES.forEach(([key,label])=>{
      const amount=Math.round(Number(breakdown.expenses?.[key])||0);
      if(amount>0)addTxn(bank,{week,date,label,amount:-amount,type:'expense'});
    });
    const gross=INCOME.reduce((sum,[key])=>sum+(Number(breakdown[key])||0),0);
    const costs=EXPENSES.reduce((sum,[key])=>sum+(Number(breakdown.expenses?.[key])||0),0);
    const actual=Number(recap?.cashChange);
    if(Number.isFinite(actual)) {
      const other=Math.round(actual-(gross-costs));
      if(other)addTxn(bank,{week,date,label:'Other account activity',amount:other,type:other>0?'income':'expense'});
    }
  }
  function estimatedNetWorth() {
    let worth=0;
    try { worth=Number(getPlayerForbesBreakdown()?.total)||0; } catch {}
    const properties=state.industry.realEstate?.ownedHomes||[];
    const savings=Number(state.industry.discographyBank?.savingsBalance)||0;
    return Math.max(0,Math.round(worth+savings+properties.reduce((sum,home)=>sum+Math.max(0,(Number(home.marketValue)||Number(home.price)||0)-(Number(home.mortgageBalance)||0)),0)));
  }
  function bankEligible(bank) {
    const netWorth=estimatedNetWorth();
    return netWorth>=bank.minNetWorth&&(Number(state.artist.popularity)||0)>=bank.minPopularity&&(Number(state.artist.fans)||0)>=bank.minFans;
  }
  function bankRequirementText(bank) {
    if(bank.id==='community')return 'No entry requirements';
    return [
      'Net worth '+money(bank.minNetWorth)+'+',
      'Popularity '+bank.minPopularity+'+',
      money(bank.minFans)+' fans+'
    ].join(' · ');
  }
  function chooseBank(id) {
    const bank=ensureBank(state),choice=BANKS.find(item=>item.id===id);
    if(!choice)return;
    if(!bankEligible(choice))return showToast('You do not meet this bank’s entry requirements yet.');
    bank.selectedBank=id;
    bank.joinedWeek=state.meta.week||0;
    addTxn(bank,{week:state.meta.week,date:state.meta.date,label:'Opened account · '+choice.name,amount:0,type:'account'});
    saveCurrentSlot();renderAll();showToast('Banking with '+choice.name+'.');
  }
  function paymentFor(principal,apr,weeks) {
    const rate=apr/52;
    return Math.ceil(rate?principal*rate/(1-Math.pow(1+rate,-weeks)):principal/weeks);
  }
  function debtTotal(bank) {
    const loans=bank.loans.reduce((sum,loan)=>sum+Math.max(0,Number(loan.balance)||0),0);
    const mortgages=(state.industry.realEstate?.ownedHomes||[]).reduce((sum,home)=>sum+Math.max(0,Number(home.mortgageBalance)||0),0);
    return loans+mortgages;
  }
  function applyBankLoan(id) {
    const bank=ensureBank(state),offer=OFFERS.find(item=>item.id===id);
    if(!offer)return;
    if(bank.creditScore<offer.minScore)return showToast('Your current credit score does not qualify for this loan.');
    const count=bank.loans.length;
    const maxActive=bank.creditScore>=760?5:bank.creditScore>=700?3:2;
    if(count>=maxActive)return showToast('Pay down an active loan before opening another line.');
    const selected=BANKS.find(item=>item.id===bank.selectedBank)||BANKS[0];
    const loyaltyDiscount=Math.min(.005,Math.floor(Math.max(0,(state.meta.week||0)-(bank.joinedWeek||0))/52)*.0025);
    const apr=Math.max(.025,offer.apr-selected.aprDiscount-loyaltyDiscount);
    const payment=paymentFor(offer.principal,apr,offer.weeks);
    bank.loans.push({id:offer.id+'_'+Date.now().toString(36),name:offer.name,original:offer.principal,balance:offer.principal,apr,totalWeeks:offer.weeks,weeksLeft:offer.weeks,weeklyPayment:payment,dueAmount:0,missedWeeks:0});
    state.artist.cash+=offer.principal;
    bank.creditScore=Math.min(850,bank.creditScore+2);
    addTxn(bank,{week:state.meta.week,date:state.meta.date,label:offer.name+' proceeds · '+selected.name,amount:offer.principal,type:'income'});
    saveCurrentSlot();renderAll();showToast(money(offer.principal)+' deposited into '+selected.name+'.');
  }
  function payOffBankLoan(loanId) {
    const bank=ensureBank(state);
    const loan=bank.loans.find(item=>item.id===loanId);
    if(!loan)return showToast('That loan is no longer active.');
    const balance=Math.max(0,Number(loan.balance)||0);
    const accruedPeriods=loan.dueAmount>0?Math.max(1,Number(loan.missedWeeks)||0):Math.max(0,Number(loan.missedWeeks)||0);
    const payoff=Math.ceil(balance+balance*(Number(loan.apr)||0)/52*accruedPeriods);
    if(!payoff)return showToast('This loan is already paid off.');
    if(state.artist.cash<payoff)return showToast('You need '+money(payoff)+' available to pay this loan off early.');
    state.artist.cash-=payoff;
    bank.loans=bank.loans.filter(item=>item.id!==loanId);
    bank.creditScore=Math.min(850,bank.creditScore+30);
    addTxn(bank,{week:state.meta.week,date:state.meta.date,label:'Early loan payoff · '+loan.name,amount:-payoff,type:'expense'});
    saveCurrentSlot();renderAll();showToast(loan.name+' paid off early. Credit score increased by 30.');
  }
  function depositBankSavings() {
    const bank=ensureBank(state),field=document.getElementById('db-savings-amount'),amount=Math.floor(Number(field?.value)||0);
    if(amount<=0)return showToast('Enter an amount to deposit.');
    if(amount>state.artist.cash)return showToast('There is not enough in checking for that deposit.');
    state.artist.cash-=amount;bank.savingsBalance+=amount;
    addTxn(bank,{week:state.meta.week,date:state.meta.date,label:'Savings deposit',amount:-amount,type:'expense'});
    saveCurrentSlot();renderAll();
  }
  function withdrawBankSavings() {
    const bank=ensureBank(state),field=document.getElementById('db-savings-amount'),amount=Math.floor(Number(field?.value)||0);
    if(amount<=0)return showToast('Enter an amount to withdraw.');
    if(amount>bank.savingsBalance)return showToast('That is more than your savings balance.');
    bank.savingsBalance-=amount;state.artist.cash+=amount;
    addTxn(bank,{week:state.meta.week,date:state.meta.date,label:'Savings withdrawal',amount,type:'income'});
    saveCurrentSlot();renderAll();
  }
  function toggleBankAutoPay() {
    const bank=ensureBank(state);bank.autoPay=!bank.autoPay;
    saveCurrentSlot();renderAll();showToast(bank.autoPay?'Automatic loan payments are on.':'Automatic loan payments are off.');
  }
  function payBankInstallment(loanId) {
    const bank=ensureBank(state),loan=bank.loans.find(item=>item.id===loanId);
    if(!loan||!(Number(loan.dueAmount)>0))return showToast('There is no payment due for that loan.');
    const balance=Math.max(0,Number(loan.balance)||0);
    const interest=balance*(Number(loan.apr)||0)/52*Math.max(1,Number(loan.missedWeeks)||1);
    const due=Math.min(Math.ceil(loan.dueAmount),Math.ceil(balance+interest));
    if(state.artist.cash<due)return showToast('You need '+money(due)+' available for this payment.');
    state.artist.cash-=due;
    loan.balance=Math.max(0,Math.round(balance-Math.max(0,due-interest)));
    const installments=Math.max(1,Math.ceil((Number(loan.dueAmount)||0)/Math.max(1,Number(loan.weeklyPayment)||1)));
    loan.dueAmount=0;loan.missedWeeks=0;loan.weeksLeft=Math.max(0,(Number(loan.weeksLeft)||1)-installments);
    bank.creditScore=Math.min(850,bank.creditScore+4);
    addTxn(bank,{week:state.meta.week,date:state.meta.date,label:loan.name+' scheduled payment',amount:-due,type:'expense'});
    if(loan.balance<=0)bank.loans=bank.loans.filter(item=>item.id!==loanId);
    saveCurrentSlot();renderAll();showToast('Loan payment made. Credit score increased by 4.');
  }
  function downloadBankStatement() {
    const bank=ensureBank(state),period=incomePeriod||'week',now=new Date(state.meta.date);
    const rows=bank.transactions.filter(tx=>{const d=new Date(tx.date);if(!Number.isFinite(d.getTime()))return false;if(period==='year')return d.getFullYear()===now.getFullYear();if(period==='month')return d.getFullYear()===now.getFullYear()&&d.getMonth()===now.getMonth();return Number(tx.week)===Number(state.meta.week);});
    const quote=v=>'"'+String(v??'').replace(/"/g,'""')+'"';
    const csv=['Date,Week,Description,Amount',...rows.map(tx=>[quote(tx.date),Number(tx.week)||0,quote(tx.label),Number(tx.amount)||0].join(','))].join('\n');
    const url=URL.createObjectURL(new Blob([csv],{type:'text/csv;charset=utf-8'})),link=document.createElement('a');
    link.href=url;link.download='chartline-bank-statement-'+period+'.csv';document.body.appendChild(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);
  }
  function settleBankWeek(s,recap) {
    const bank=ensureBank(s);
    if(recap)appendRecapTransactions(bank,recap);
    bank.loans=bank.loans.filter(loan=>Number(loan.balance)>0&&Number(loan.weeksLeft)>0);
    bank.loans.forEach(loan=>{
      loan.dueAmount=Number(loan.dueAmount)||0;
      const balance=Math.max(0,Number(loan.balance)||0);
      const interest=balance*(Number(loan.apr)||0)/52*Math.max(1,(Number(loan.missedWeeks)||0)+1);
      const due=Math.min((Number(loan.weeklyPayment)||0)+loan.dueAmount,balance+interest);
      if(bank.autoPay&&s.artist.cash>=due&&due>0) {
        s.artist.cash-=due;
        loan.balance=Math.max(0,Math.round(Number(loan.balance)-Math.max(0,due-interest)));
        loan.weeksLeft=Math.max(0,(Number(loan.weeksLeft)||1)-1);
        loan.dueAmount=0;loan.missedWeeks=0;
        bank.creditScore=Math.min(850,bank.creditScore+1);
        addTxn(bank,{week:s.meta.week,date:s.meta.date,label:loan.name+' payment',amount:-due,type:'expense'});
      } else if(bank.autoPay&&due>0) {
        loan.dueAmount=Math.max(0,(Number(loan.dueAmount)||0)+(Number(loan.weeklyPayment)||0));
        loan.missedWeeks=(Number(loan.missedWeeks)||0)+1;
        bank.creditScore=Math.max(300,bank.creditScore-25);
        addTxn(bank,{week:s.meta.week,date:s.meta.date,label:loan.name+' missed payment',amount:0,type:'late'});
      } else if(!bank.autoPay) {
        const hadDue=loan.dueAmount>0;
        loan.dueAmount=Math.min(Number(loan.balance)||0,loan.dueAmount+(Number(loan.weeklyPayment)||0));
        if(hadDue){loan.missedWeeks=(Number(loan.missedWeeks)||0)+1;bank.creditScore=Math.max(300,bank.creditScore-25);}
        addTxn(bank,{week:s.meta.week,date:s.meta.date,label:loan.name+' payment due',amount:0,type:'late'});
      }
    });
    const selected=BANKS.find(item=>item.id===bank.selectedBank)||BANKS[0];
    bank.savingsBalance=Math.max(0,Number(bank.savingsBalance)||0);
    const savingsInterest=Math.floor(bank.savingsBalance*(selected.savingsRate||0)/52);
    if(savingsInterest>0){bank.savingsBalance+=savingsInterest;addTxn(bank,{week:s.meta.week,date:s.meta.date,label:selected.name+' savings interest',amount:savingsInterest,type:'income'});}
    const tourCost=Math.max(0,Number(recap?.incomeBreakdown?.expenses?.tourOverhead)||0);
    const cashback=Math.floor(tourCost*(selected.tourCashback||0));
    if(cashback>0){s.artist.cash+=cashback;addTxn(bank,{week:s.meta.week,date:s.meta.date,label:selected.name+' tour cash back',amount:cashback,type:'income'});}
    saveCurrentSlot();
  }
  function renderBank() {
    const bank=ensureBank(state);
    const period=incomePeriod||'week';
    const totals=getIncomePeriodTotals(period);
    const periodLabel=period==='year'?'year':period==='month'?'month':'week';
    const income=totals.gross||0;
    const cashChange=Number.isFinite(totals.cashChange)?Number(totals.cashChange):null;
    const outgoing=cashChange===null?Number(totals.expenseTotal||0):Math.max(0,Number(totals.gross||0)-cashChange);
    const debt=debtTotal(bank);
    const selectedBank=BANKS.find(item=>item.id===bank.selectedBank)||BANKS[0];
    const netWorth=estimatedNetWorth();
    const loyaltyWeeks=Math.max(0,(state.meta.week||0)-(bank.joinedWeek||0));
    const loyaltyDiscount=Math.min(.005,Math.floor(loyaltyWeeks/52)*.0025);
    const effectiveAprDiscount=Math.min(.02,selectedBank.aprDiscount+loyaltyDiscount);
    const scoreLabel=bank.creditScore>=800?'Excellent':bank.creditScore>=740?'Very good':bank.creditScore>=670?'Good':bank.creditScore>=580?'Fair':'Needs work';
    const scoreColor=bank.creditScore>=740?'#31c974':bank.creditScore>=670?'#e8ca63':'#ff777d';
    const txns=bank.transactions.slice(0,14).map(tx=>{
      const positive=tx.amount>0,late=tx.type==='late';
      return `<div class="db-txn"><div class="db-txn-icon">${late?'!':positive?'↗':'↘'}</div><div><div class="db-txn-name">${esc(tx.label)}</div><div class="db-txn-date">${esc(fmtDate(tx.date))} · Week ${Number(tx.week)||0}</div></div><strong class="db-txn-amount" style="color:${late?'#ff777d':positive?'#48dc91':'#ff9295'}">${late?'Late':positive?'+':'−'}${late?'':money(Math.abs(tx.amount))}</strong></div>`;
    }).join('');
    const scorePercent=Math.max(0,Math.min(100,(bank.creditScore-300)/550*100));
    const offers=OFFERS.map(offer=>{
      const apr=Math.max(.025,offer.apr-effectiveAprDiscount),payment=paymentFor(offer.principal,apr,offer.weeks);
      const eligible=bank.creditScore>=offer.minScore&&bank.loans.length<(bank.creditScore>=760?5:bank.creditScore>=700?3:2);
      return `<article class="db-loan"><div><strong>${esc(offer.name)} · ${money(offer.principal)}</strong><small>${(apr*100).toFixed(1)}% APR · ${Math.round(offer.weeks/52*10)/10} years · ${money(payment)}/week · estimated interest ${money(payment*offer.weeks-offer.principal)}</small></div><button onclick="discographyBankApply('${offer.id}')" ${eligible?'':'disabled'}>${eligible?'Apply':bank.creditScore<offer.minScore?'Score required':'Limit reached'}</button></article>`;
    }).join('');
    const activeLoans=bank.loans.map(loan=>`<div class="db-debt db-debt-action"><div><span>${esc(loan.name)} · ${Math.max(0,Number(loan.weeksLeft)||0)} weeks left${loan.dueAmount>0?' · '+money(loan.dueAmount)+' due':''}</span><strong>${money(loan.balance)} remaining</strong></div><div><button onclick="discographyBankPayOff('${loan.id}')">Pay off early</button>${loan.dueAmount>0?`<button onclick="discographyBankPayInstallment('${loan.id}')">Pay due</button>`:''}</div></div>`).join('');
    const bankCards=BANKS.map(item=>{const eligible=bankEligible(item),active=item.id===selectedBank.id;return `<article class="db-bank-choice ${active?'current':''}"><div class="db-bank-choice-top"><div><span class="db-bank-tier">${esc(item.tier)}</span><h4>${esc(item.name)}</h4></div><span class="db-bank-mark">${active?'ACTIVE':eligible?'ELIGIBLE':'LOCKED'}</span></div><p>${esc(item.tagline)}</p><small>${esc(bankRequirementText(item))}</small><div class="db-bank-benefit">${((item.aprDiscount+loyaltyDiscount)*100).toFixed(2)+'% lower loan APR · '+((item.tourCashback||0)*100).toFixed(2)+'% tour cash back · '+((item.savingsRate||0)*100).toFixed(2)+'% savings APR'}</div><button ${active||!eligible?'disabled':''} onclick="discographyBankChoose('${item.id}')">${active?'Banking here':eligible?'Choose this bank':'Requirements not met'}</button></article>`}).join('');
    const periods=['week','month','year'].map(p=>`<button class="${period===p?'active':''}" onclick="setIncomePeriod('${p}')">${p[0].toUpperCase()+p.slice(1)}</button>`).join('');
    return `<section class="db-page">
      <header class="db-head"><div><span class="db-eyebrow">CAREER FINANCES · BANKING</span><h2>Banking</h2><p>Account activity, credit, and financing for your career.</p></div><div class="db-periods">${periods}</div></header>
      <section class="db-hero"><div class="db-account"><span>${esc(selectedBank.name.toUpperCase())} · CHECKING</span><span>•••• 1000</span></div><div class="db-balance-label">Available balance</div><div class="db-balance">${money(state.artist.cash)}</div><div class="db-flow"><div><span>In ${periodLabel}</span><strong class="db-in">+${money(income)}</strong></div><div><span>Out ${periodLabel}</span><strong class="db-out">−${money(outgoing)}</strong></div><div><span>Total debt</span><strong>${money(debt)}</strong></div></div></section>
      <div class="db-top-grid"><section class="db-card"><div class="db-score-wrap"><div class="db-score" style="border-color:${scoreColor}"><strong>${bank.creditScore}</strong><span>${scoreLabel}</span></div><div class="db-score-copy"><b>Credit score</b>On-time loan payments build your score. Missed payments lower it and limit future offers.</div></div><div style="height:5px;background:#292d37;border-radius:9px;margin-top:13px"><i style="display:block;height:100%;width:${scorePercent}%;background:${scoreColor};border-radius:9px"></i></div></section><section class="db-card"><h3>Open credit</h3><div class="db-debt-grid">${activeLoans||'<div class="db-debt"><span>Active loans</span><strong>None</strong></div>'}<div class="db-debt"><span>Property mortgages</span><strong>${money(debt-(bank.loans.reduce((sum,loan)=>sum+(Number(loan.balance)||0),0)))}</strong></div></div></section></div>
      <section class="db-card" style="margin-bottom:13px"><div class="db-bank-heading"><div><h3>Choose your bank</h3><p>Eligibility uses estimated net worth, popularity, and fan count from this save.</p></div><span>Estimated net worth · ${money(netWorth)}</span></div><div class="db-bank-grid">${bankCards}</div></section>
      <section class="db-card db-savings" style="margin-bottom:13px"><div class="db-savings-head"><div><h3>Savings</h3><p>Earn ${((selectedBank.savingsRate||0)*100).toFixed(2)}% interest per game week.</p></div><strong>${money(bank.savingsBalance)}</strong></div><div class="db-savings-controls"><input id="db-savings-amount" type="number" min="1" step="100" placeholder="Amount"><button onclick="discographyBankDepositSavings()">Deposit</button><button onclick="discographyBankWithdrawSavings()">Withdraw</button></div></section>
      <section class="db-card" style="margin-bottom:13px"><div class="db-bank-heading"><div><h3>Financing offers · ${esc(selectedBank.name)}</h3><p>Auto-pay ${bank.autoPay?"is on":"is off"}. Turn it off to pay installments manually.</p></div><button class="db-autopay" onclick="discographyBankToggleAutoPay()">${bank.autoPay?"Turn auto-pay off":"Turn auto-pay on"}</button></div><div class="db-loans">${offers}</div><p class="db-foot">Loans deposit into your game cash balance. Weekly payments are deducted automatically when you advance the game; missed payments reduce your in-game credit score.</p></section>
      <section class="db-card db-activity"><div class="db-bank-heading"><div><h3>Recent transactions</h3><p>Download a statement for the selected period.</p></div><button class="db-autopay" onclick="discographyBankDownload()">Download statement</button></div>${txns||'<div class="db-empty">Your transaction activity will appear here as weekly income and expenses are recorded.</div>'}<p class="db-foot">Income and tracked costs are grouped by source from weekly recaps. Other account activity includes cash changes the game does not assign to an income category.</p></section>
    </section>`;
  }
  window.discographyBankApply=applyBankLoan;
  window.discographyBankChoose=chooseBank;
  window.discographyBankPayOff=payOffBankLoan;
  window.discographyBankPayInstallment=payBankInstallment;
  window.discographyBankDepositSavings=depositBankSavings;
  window.discographyBankWithdrawSavings=withdrawBankSavings;
  window.discographyBankToggleAutoPay=toggleBankAutoPay;
  window.discographyBankDownload=downloadBankStatement;
  CLBus.onMigrate(ensureBank);
  CLBus.onWeek(settleBankWeek);
  CLBus.registerApp({id:APP_ID,name:'Banking',cat:'Career',icon:'▣',bg:'linear-gradient(135deg,#172b48,#54208c)',fg:'#fff'},renderBank);
})();
