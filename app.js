/* داشبورد المحاسب — Accountant Dashboard. All client-side. */
(function(){
'use strict';

/* ================= i18n ================= */
const STR={
ar:{appname:'داشبورد المحاسب',tagline:'حوّل ميزان المراجعة لداشبورد في ثوانٍ',langBtn:'English',
upload_title:'ارفع ملفك',upload_hint:'ملف Excel أو CSV فيه ميزان مراجعة (حساب/مدين/دائن أو رصيد) أو قيود يومية (تاريخ/حساب/مدين/دائن). الملف بيتقرأ في متصفحك فقط — لا يُرفع أي شيء لأي سيرفر.',
drop_text:'اسحب الملف هنا أو اضغط للاختيار',demo_btn:'جرّب ببيانات تجريبية',sample_xlsx:'حمّل نموذج Excel',sample_csv:'حمّل نموذج CSV',
map_title:'تعيين الأعمدة',map_go:'اعرض الداشبورد',
col_account:'عمود الحساب',col_code:'عمود الكود (اختياري)',col_debit:'عمود مدين',col_credit:'عمود دائن',col_balance:'عمود الرصيد (اختياري)',col_date:'عمود التاريخ (اختياري)',none:'— لا يوجد —',
mode_tb:'تم التعرف على الملف كـ: ميزان مراجعة',mode_j:'تم التعرف على الملف كـ: قيود يومية',
kpi_rev:'إجمالي الإيرادات',kpi_exp:'إجمالي المصروفات',kpi_net:'صافي الربح',kpi_cash:'النقدية والبنك',
ratios_title:'النسب المالية',r_current:'نسبة التداول',r_margin:'هامش صافي الربح',r_debt:'نسبة المديونية',r_roa:'العائد على الأصول',
ratios_note_full:'',ratios_note_partial:'بعض النسب غير متاحة لأن الملف لا يحتوي حسابات أصول/التزامات كافية.',
ch_rev_exp:'الإيرادات مقابل المصروفات',ch_exp_split:'توزيع المصروفات',ch_trend:'الاتجاه الشهري',
table_title:'تفاصيل الحسابات',th_account:'الحساب',th_type:'النوع',th_debit:'مدين',th_credit:'دائن',th_net:'الصافي',
reset_btn:'↩ ارفع ملفًا آخر',footer:'يعمل بالكامل داخل متصفحك — بياناتك لا تغادر جهازك.',
t_revenue:'إيرادات',t_expense:'مصروفات',t_asset:'أصول',t_cash:'نقدية',t_liab:'التزامات',t_equity:'حقوق ملكية',t_other:'أخرى',
err_read:'تعذّر قراءة الملف — تأكد أنه Excel أو CSV صالح.',err_cols:'لم نعثر على عمود الحساب ولا عمودي مدين/دائن — عيّن الأعمدة يدويًا.',
rev:'الإيرادات',exp:'المصروفات',net:'صافي الربح',other:'أخرى',month:'الشهر'},
en:{appname:'Accountant Dashboard',tagline:'Turn a trial balance into a dashboard in seconds',langBtn:'عربي',
upload_title:'Upload your file',upload_hint:'An Excel or CSV file with a trial balance (account/debit/credit or balance) or journal entries (date/account/debit/credit). The file is read in your browser only — nothing is uploaded anywhere.',
drop_text:'Drag your file here or tap to choose',demo_btn:'Try demo data',sample_xlsx:'Download sample Excel',sample_csv:'Download sample CSV',
map_title:'Column mapping',map_go:'Show dashboard',
col_account:'Account column',col_code:'Code column (optional)',col_debit:'Debit column',col_credit:'Credit column',col_balance:'Balance column (optional)',col_date:'Date column (optional)',none:'— none —',
mode_tb:'File detected as: trial balance',mode_j:'File detected as: journal entries',
kpi_rev:'Total revenue',kpi_exp:'Total expenses',kpi_net:'Net profit',kpi_cash:'Cash & bank',
ratios_title:'Financial ratios',r_current:'Current ratio',r_margin:'Net profit margin',r_debt:'Debt ratio',r_roa:'Return on assets',
ratios_note_full:'',ratios_note_partial:'Some ratios are unavailable because the file lacks enough asset/liability accounts.',
ch_rev_exp:'Revenue vs expenses',ch_exp_split:'Expense breakdown',ch_trend:'Monthly trend',
table_title:'Account details',th_account:'Account',th_type:'Type',th_debit:'Debit',th_credit:'Credit',th_net:'Net',
reset_btn:'↩ Upload another file',footer:'Runs entirely in your browser — your data never leaves your device.',
t_revenue:'Revenue',t_expense:'Expense',t_asset:'Asset',t_cash:'Cash',t_liab:'Liability',t_equity:'Equity',t_other:'Other',
err_read:'Could not read the file — make sure it is a valid Excel or CSV.',err_cols:'No account or debit/credit columns found — map the columns manually.',
rev:'Revenue',exp:'Expenses',net:'Net profit',other:'Other',month:'Month'}};

/* ================= pure logic (testable) ================= */
const AR_D={'٠':0,'١':1,'٢':2,'٣':3,'٤':4,'٥':5,'٦':6,'٧':7,'٨':8,'٩':9,'٫':'.'};
function toNum(v){
  if(v==null||v==='')return 0;
  if(typeof v==='number')return v;
  let s=String(v).trim().replace(/[٠-٩٫]/g,ch=>AR_D[ch]);
  let neg=false;
  if(/^\(.*\)$/.test(s)){neg=true;s=s.slice(1,-1);}
  s=s.replace(/[,،\s]/g,'').replace(/[^0-9.\-]/g,'');
  if(s===''||s==='-')return 0;
  const n=parseFloat(s);
  return isNaN(n)?0:(neg?-n:n);
}
function norm(s){return String(s||'').trim().toLowerCase().replace(/[أإآ]/g,'ا').replace(/ة/g,'ه').replace(/[\s_\-]+/g,' ');}

const KW={
revenue:['ايراد','مبيع','دخل','revenue','sales','income','turnover'],
expense:['مصروف','مصاريف','تكلف','راتب','رواتب','مرتب','ايجار','كهربا','مياه','اتصالات','صيانه','وقود','بنزين','اعلان','تسويق','نقل','مستلزمات','طباعه','قرطاسيه','expense','cost','salar','rent','utilit','market','wage','fuel','maintenance','supplies'],
cash:['نقديه','صندوق','بنك','خزينه','شيكات تحت التحصيل','cash','bank','petty'],
receivable:['مدينون','عملاء','ذمم مدينه','ذمم','receiv','customer','debtor'],
inventory:['مخزون','بضاعه','inventory','stock'],
fixed:['اصول ثابته','معدات','سيارات','مباني','مبني','اثاث','اجهزه','اراضي','fixed','equipment','vehicle','furniture','building','land','machin'],
liability:['دائنون','موردون','قرض','قروض','التزام','مستحقات','اوراق دفع','ضريبه مستحقه','payable','loan','liabilit','supplier','creditor','accrued','vat payable'],
equity:['راس المال','راسمال','احتياطي','ارباح مرحله','capital','equity','reserve','retained','drawings','مسحوبات']};

function classify(name,code){
  const n=norm(name);
  for(const k of KW.revenue)if(n.includes(k))return'revenue';
  for(const k of KW.expense)if(n.includes(k))return'expense';
  for(const k of KW.liability)if(n.includes(k))return'liability';
  for(const k of KW.equity)if(n.includes(k))return'equity';
  for(const k of KW.fixed)if(n.includes(k))return'fixed';
  for(const k of KW.receivable)if(n.includes(k))return'receivable';
  for(const k of KW.inventory)if(n.includes(k))return'inventory';
  for(const k of KW.cash)if(n.includes(k))return'cash';
  const c=String(code||'').trim();
  if(/^4/.test(c))return'revenue';
  if(/^[56]/.test(c))return'expense';
  if(/^1/.test(c))return'asset';
  if(/^2/.test(c))return'liability';
  if(/^3/.test(c))return'equity';
  return'other';
}

function detectCols(headers){
  const H=headers.map(h=>({h:String(h==null?'':h).trim(),n:norm(h)}));
  const find=(pats)=>{
    for(const p of pats){const i=H.findIndex(x=>x.n===p);if(i>=0)return i;}
    for(const p of pats){const i=H.findIndex(x=>x.n.includes(p));if(i>=0)return i;}
    return -1;
  };
  return{
    account:find(['اسم الحساب','الحساب','البيان','account name','account','description']),
    code:find(['الكود','رقم الحساب','كود','code','acc no','account no','رقم']),
    debit:find(['مدين','debit','مدين محلي']),
    credit:find(['دائن','credit','دائن محلي']),
    balance:find(['الرصيد','balance','صافي','net']),
    date:find(['التاريخ','تاريخ','date'])
  };
}

function parseRows(rows,cols){
  // rows: array of arrays (first row = headers, already removed)
  const out=[];
  for(const r of rows){
    const name=cols.account>=0?String(r[cols.account]==null?'':r[cols.account]).trim():'';
    if(!name)continue;
    const code=cols.code>=0?String(r[cols.code]==null?'':r[cols.code]).trim():'';
    const debit=cols.debit>=0?toNum(r[cols.debit]):0;
    const credit=cols.credit>=0?toNum(r[cols.credit]):0;
    let bal=cols.balance>=0?toNum(r[cols.balance]):null;
    let date=null;
    if(cols.date>=0&&r[cols.date]!=null&&r[cols.date]!==''){
      const d=r[cols.date];
      if(d instanceof Date)date=d;
      else if(typeof d==='number'&&d>20000&&d<80000)date=new Date(Math.round((d-25569)*86400*1000));
      else{const p=new Date(String(d).replace(/[٠-٩]/g,ch=>AR_D[ch]));if(!isNaN(p))date=p;}
    }
    out.push({name,code,debit,credit,balance:bal,date,type:classify(name,code)});
  }
  return out;
}

function aggregate(parsed){
  // roll up per account name
  const map={};
  for(const p of parsed){
    if(!map[p.name])map[p.name]={name:p.name,code:p.code,type:p.type,debit:0,credit:0,balance:null};
    map[p.name].debit+=p.debit;map[p.name].credit+=p.credit;
    if(p.balance!=null)map[p.name].balance=p.balance;
  }
  return Object.values(map).map(a=>{
    // net: from balance column when debit/credit carry no movement, else debit-credit
    const net=(a.balance!=null&&Math.abs(a.debit-a.credit)<0.0001)?a.balance:a.debit-a.credit;
    return{...a,net};
  });
}

function monthKey(d){return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0');}

function compute(accounts){
  let revenue=0,expense=0,cash=0,curAssets=0,fixedAssets=0,liab=0,equity=0;
  const expByAcc={};
  for(const a of accounts){
    const creditBal=a.credit-a.debit, debitBal=a.debit-a.credit;
    switch(a.type){
      case'revenue':revenue+=creditBal;break;
      case'expense':expense+=debitBal;if(debitBal>0)expByAcc[a.name]=debitBal;break;
      case'cash':cash+=debitBal;curAssets+=debitBal;break;
      case'receivable':case'inventory':curAssets+=debitBal;break;
      case'fixed':fixedAssets+=debitBal;break;
      case'asset':curAssets+=debitBal;break;
      case'liability':liab+=creditBal;break;
      case'equity':equity+=creditBal;break;
    }
  }
  const assets=curAssets+fixedAssets;
  const net=revenue-expense;
  return{revenue,expense,net,cash,curAssets,fixedAssets,assets,liab,equity,
    current:liab>0?curAssets/liab:null,
    margin:revenue>0?net/revenue:null,
    debt:assets>0?liab/assets:null,
    roa:assets>0?net/assets:null,
    expByAcc};
}

function monthly(parsed){
  const m={};
  for(const p of parsed){
    if(!p.date)continue;
    const k=monthKey(p.date);
    if(!m[k])m[k]={revenue:0,expense:0};
    if(p.type==='revenue')m[k].revenue+=p.credit-p.debit;
    else if(p.type==='expense'||p.type==='expense_or_revenue')m[k].expense+=p.debit-p.credit;
  }
  const keys=Object.keys(m).sort();
  return keys.length>=2?keys.map(k=>({k,...m[k]})):null;
}

function fmt(n,dig){if(n==null)return'—';return n.toLocaleString('en-US',{maximumFractionDigits:dig==null?2:dig});}

/* demo data: journal with dates over 6 months */
function demoData(){
  const acc=[
    ['1010','النقدية بالصندوق','asset'],['1020','البنك - الحساب الجاري','asset'],
    ['1100','العملاء (مدينون)','asset'],['1200','المخزون','asset'],
    ['1500','معدات وأجهزة','fixed'],['2000','الموردون (دائنون)','liab'],
    ['2100','قرض بنكي قصير الأجل','liab'],['3000','رأس المال','equity'],
    ['4000','إيرادات المبيعات','rev'],['4010','إيرادات خدمات','rev'],
    ['5000','تكلفة البضاعة المباعة','exp'],['5010','رواتب وأجور','exp'],
    ['5020','إيجار المقر','exp'],['5030','كهرباء ومياه','exp'],
    ['5040','مصاريف تسويق وإعلان','exp'],['5050','مصاريف نقل ومواصلات','exp']];
  const rows=[['التاريخ','رقم الحساب','اسم الحساب','مدين','دائن']];
  const rnd=(a,b)=>Math.round(a+Math.random()*(b-a));
  const months=['2026-06','2026-07','2026-08','2026-09','2026-10','2026-11'];
  months.forEach((m,mi)=>{
    const sales=rnd(60000,95000)+mi*3000, serv=rnd(8000,20000);
    rows.push([m+'-05','4000','إيرادات المبيعات',0,sales]);
    rows.push([m+'-05','1020','البنك - الحساب الجاري',sales+serv,0]);
    rows.push([m+'-06','4010','إيرادات خدمات',0,serv]);
    rows.push([m+'-07','5000','تكلفة البضاعة المباعة',Math.round(sales*0.55),0]);
    rows.push([m+'-07','1200','المخزون',0,Math.round(sales*0.55)]);
    rows.push([m+'-25','5010','رواتب وأجور',rnd(18000,24000),0]);
    rows.push([m+'-25','1020','البنك - الحساب الجاري',0,rnd(18000,24000)]);
    rows.push([m+'-01','5020','إيجار المقر',6000,0]);
    rows.push([m+'-03','5030','كهرباء ومياه',rnd(900,1800),0]);
    rows.push([m+'-10','5040','مصاريف تسويق وإعلان',rnd(2000,6000),0]);
    rows.push([m+'-12','5050','مصاريف نقل ومواصلات',rnd(1200,3000),0]);
  });
  rows.push(['2026-06-01','1010','النقدية بالصندوق',15000,0]);
  rows.push(['2026-06-01','1100','العملاء (مدينون)',22000,0]);
  rows.push(['2026-06-01','1500','معدات وأجهزة',48000,0]);
  rows.push(['2026-06-01','2000','الموردون (دائنون)',0,30000]);
  rows.push(['2026-06-01','2100','قرض بنكي قصير الأجل',0,25000]);
  rows.push(['2026-06-01','3000','رأس المال',0,120000]);
  return rows;
}

globalThis.DASH={STR,toNum,norm,classify,detectCols,parseRows,aggregate,compute,monthly,demoData,fmt,monthKey};

/* ================= UI ================= */
if(typeof document==='undefined')return;
const $=s=>document.querySelector(s);
let LANG=localStorage.getItem('dash-lang')||'ar';
let headers=[],rows=[],cols=null,charts=[];
const t=k=>STR[LANG][k];

function applyLang(){
  document.documentElement.lang=LANG;
  document.documentElement.dir=LANG==='ar'?'rtl':'ltr';
  document.querySelectorAll('[data-t]').forEach(e=>{const k=e.dataset.t;if(STR[LANG][k]!=null)e.textContent=STR[LANG][k];});
  $('#langBtn').textContent=t('langBtn');
  if(cols)renderAll();
}
$('#langBtn').onclick=()=>{LANG=LANG==='ar'?'en':'ar';localStorage.setItem('dash-lang',LANG);applyLang();};

function readFile(file){
  const rd=new FileReader();
  rd.onload=e=>{
    try{
      const wb=XLSX.read(new Uint8Array(e.target.result),{type:'array',cellDates:true});
      const ws=wb.Sheets[wb.SheetNames[0]];
      const aoa=XLSX.utils.sheet_to_json(ws,{header:1,defval:''});
      loadAOA(aoa);
    }catch(err){alert(t('err_read'));}
  };
  rd.readAsArrayBuffer(file);
}

function loadAOA(aoa){
  aoa=aoa.filter(r=>r.some(c=>String(c).trim()!==''));
  if(aoa.length<2){alert(t('err_read'));return;}
  headers=aoa[0];rows=aoa.slice(1);
  cols=detectCols(headers);
  if(cols.account<0||(cols.debit<0&&cols.credit<0&&cols.balance<0)){showMapping(true);}
  else showMapping(false);
}

function showMapping(forced){
  const card=$('#mapCard');card.style.display='';
  const hasDate=cols.date>=0;
  $('#mapMode').textContent=hasDate?t('mode_j'):t('mode_tb');
  const opts=(sel)=>headers.map((h,i)=>'<option value="'+i+'"'+(i===sel?' selected':'')+'>'+String(h).replace(/</g,'&lt;')+'</option>').join('');
  const fields=[['account',t('col_account'),false],['code',t('col_code'),true],['debit',t('col_debit'),false],['credit',t('col_credit'),false],['balance',t('col_balance'),true],['date',t('col_date'),true]];
  $('#mapGrid').innerHTML=fields.map(([k,label,opt])=>
    '<div><label>'+label+'</label><select data-col="'+k+'">'+(opt?'<option value="-1">'+t('none')+'</option>':'')+opts(cols[k])+'</select></div>').join('');
  $('#mapGo').onclick=()=>{
    document.querySelectorAll('[data-col]').forEach(s=>{cols[s.dataset.col]=parseInt(s.value,10);});
    if(cols.account<0||(cols.debit<0&&cols.credit<0&&cols.balance<0)){alert(t('err_cols'));return;}
    renderAll();
  };
  if(!forced)renderAll();
  else card.scrollIntoView({behavior:'smooth'});
}

function typeLabel(ty){return {revenue:t('t_revenue'),expense:t('t_expense'),cash:t('t_cash'),receivable:t('t_asset'),inventory:t('t_asset'),fixed:t('t_asset'),asset:t('t_asset'),liability:t('t_liab'),equity:t('t_equity'),other:t('t_other'),expense_or_revenue:t('t_other')}[ty]||ty;}

function renderAll(){
  $('#mapCard').style.display='none';
  $('#upCard').style.display='none';
  $('#dash').style.display='';
  const parsed=parseRows(rows,cols);
  const accounts=aggregate(parsed);
  const c=compute(accounts);
  const trend=monthly(parsed);

  $('#kpis').innerHTML=[
    ['kpi_rev',c.revenue,'teal'],['kpi_exp',c.expense,'bad'],
    ['kpi_net',c.net,c.net>=0?'good':'bad'],['kpi_cash',c.cash,'gold']
  ].map(([k,v,cls])=>'<div class="kpi '+cls+'"><div class="lbl">'+t(k)+'</div><div class="val">'+fmt(v,0)+'</div></div>').join('');

  const partial=c.current==null||c.debt==null;
  $('#ratios').innerHTML=[
    ['r_current',c.current==null?null:c.current.toFixed(2)],
    ['r_margin',c.margin==null?null:(c.margin*100).toFixed(1)+'%'],
    ['r_debt',c.debt==null?null:(c.debt*100).toFixed(1)+'%'],
    ['r_roa',c.roa==null?null:(c.roa*100).toFixed(1)+'%']
  ].map(([k,v])=>'<div class="ratio"><span>'+t(k)+'</span><b>'+(v==null?'—':v)+'</b></div>').join('');
  $('#ratiosNote').textContent=partial?t('ratios_note_partial'):'';

  charts.forEach(ch=>ch.destroy());charts=[];
  Chart.defaults.color='#93a8bb';Chart.defaults.font.family="'Segoe UI',Tahoma,Arial";
  charts.push(new Chart($('#ch1'),{type:'bar',data:{labels:[t('rev'),t('exp'),t('net')],datasets:[{data:[c.revenue,c.expense,c.net],backgroundColor:['#2dd4bf','#f87171','#f0b429'],borderRadius:8}]},options:{plugins:{legend:{display:false}}}}));
  const exp=Object.entries(c.expByAcc).sort((a,b)=>b[1]-a[1]);
  const top=exp.slice(0,6),rest=exp.slice(6).reduce((s,e)=>s+e[1],0);
  const labels=top.map(e=>e[0]).concat(rest>0?[t('other')]:[]),vals=top.map(e=>e[1]).concat(rest>0?[rest]:[]);
  charts.push(new Chart($('#ch2'),{type:'doughnut',data:{labels,datasets:[{data:vals,backgroundColor:['#f0b429','#2dd4bf','#60a5fa','#f87171','#a78bfa','#34d399','#64748b']}]},options:{plugins:{legend:{position:LANG==='ar'?'right':'left'}}}}));
  if(trend){
    $('#ch3card').style.display='';
    charts.push(new Chart($('#ch3'),{type:'line',data:{labels:trend.map(x=>x.k),datasets:[
      {label:t('rev'),data:trend.map(x=>x.revenue),borderColor:'#2dd4bf',backgroundColor:'rgba(45,212,191,.15)',fill:true,tension:.3},
      {label:t('exp'),data:trend.map(x=>x.expense),borderColor:'#f87171',backgroundColor:'rgba(248,113,113,.1)',fill:true,tension:.3}]},options:{plugins:{legend:{position:'top'}}}}));
  }else $('#ch3card').style.display='none';

  const sorted=accounts.slice().sort((a,b)=>Math.abs(b.net)-Math.abs(a.net));
  $('#tbl').innerHTML='<thead><tr><th>'+t('th_account')+'</th><th>'+t('th_type')+'</th><th>'+t('th_debit')+'</th><th>'+t('th_credit')+'</th><th>'+t('th_net')+'</th></tr></thead><tbody>'+
    sorted.slice(0,150).map(a=>'<tr><td>'+a.name.replace(/</g,'&lt;')+'</td><td><span class="chip">'+typeLabel(a.type)+'</span></td><td>'+fmt(a.debit)+'</td><td>'+fmt(a.credit)+'</td><td><b>'+fmt(a.net)+'</b></td></tr>').join('')+'</tbody>';
}

/* events */
const drop=$('#drop'),file=$('#file');
drop.onclick=()=>file.click();
file.onchange=()=>{if(file.files[0])readFile(file.files[0]);};
['dragover','dragenter'].forEach(ev=>drop.addEventListener(ev,e=>{e.preventDefault();drop.classList.add('over');}));
['dragleave','drop'].forEach(ev=>drop.addEventListener(ev,e=>{e.preventDefault();drop.classList.remove('over');}));
drop.addEventListener('drop',e=>{const f=e.dataTransfer.files[0];if(f)readFile(f);});
$('#demoBtn').onclick=()=>{const aoa=demoData();headers=aoa[0];rows=aoa.slice(1);cols=detectCols(headers);renderAll();};
$('#resetBtn').onclick=()=>{$('#dash').style.display='none';$('#upCard').style.display='';file.value='';};
function download(name,content,mime){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([content],{type:mime}));a.download=name;a.click();}
$('#sampleCsv').onclick=()=>{
  const aoa=demoData();
  download('trial-sample.csv','\ufeff'+aoa.map(r=>r.join(',')).join('\n'),'text/csv');
};
$('#sampleXlsx').onclick=()=>{
  const aoa=demoData();
  const ws=XLSX.utils.aoa_to_sheet(aoa);ws['!cols']=[{wch:12},{wch:10},{wch:26},{wch:12},{wch:12}];
  const wb=XLSX.utils.book_new();XLSX.utils.book_append_sheet(wb,ws,'Journal');
  XLSX.writeFile(wb,'trial-sample.xlsx');
};

applyLang();
})();
