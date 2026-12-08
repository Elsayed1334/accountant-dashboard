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

Object.assign(STR.ar,{tpl_try:'جرّب بيانات تجريبية حسب النشاط:',
tpl_trading:'🏪 تجاري',tpl_services:'💼 خدمي',tpl_contracting:'🏗️ مقاولات',tpl_industrial:'🏭 صناعي',tpl_restaurant:'🍽️ مطاعم',tpl_clinic:'🩺 عيادات',
alerts_title:'🔔 تنبيهات ذكية',alerts_none:'✅ لا توجد مؤشرات خطر — الوضع المالي يبدو سليمًا.',
al_debt:'نسبة المديونية مرتفعة ({v}%) — الالتزامات تتجاوز حد الأمان (65%).',al_liquidity:'نسبة التداول أقل من 1 ({v}) — الأصول المتداولة لا تغطي الالتزامات.',al_cash:'النقدية منخفضة — لا تكفي شهرًا واحدًا من المصروفات.',al_loss:'صافي خسارة للفترة ({v}) — المصروفات تتجاوز الإيرادات.',al_recv:'المدينون مرتفعون ({v}% من الإيرادات) — راجع سياسة التحصيل.',
checks_title:'فحص أخطاء الميزان',chk_ok:'سليم',chk_warn:'تنبيه',
chk_balanced:'✅ الميزان متوازن: إجمالي المدين = إجمالي الدائن ({v})',chk_unbalanced:'❌ الميزان غير متوازن: مدين {d} ≠ دائن {c} — الفرق {v}',
chk_unclass:'⚠️ {n} حساب غير مصنّف: {v} — صنّفها لتحصل على قوائم ونسب دقيقة.',chk_unclass_ok:'✅ كل الحسابات مصنّفة',
chk_neg:'⚠️ {n} حساب برصيد عكسي (اتجاه غير معتاد لطبيعته): {v}',chk_neg_ok:'✅ لا توجد أرصدة عكسية',
chk_zero:'ℹ️ {n} حساب برصيد صفر: {v}',chk_zero_ok:'✅ لا توجد حسابات صفرية',
chk_big:'⚠️ تركّز مرتفع: حساب «{v}» يمثل أكثر من 60% من {side}',chk_big_ok:'✅ لا يوجد تركّز مرتفع في حساب واحد',
reports_title:'القوائم المالية',is_title:'قائمة الدخل',bs_title:'الميزانية العمومية',pdf_btn:'🖨 حفظ التقرير PDF',total:'الإجمالي',net_is:'صافي الربح / (الخسارة)',
assets:'الأصول',assets_cur:'الأصول المتداولة',assets_fix:'الأصول الثابتة',liabs:'الالتزامات',eq:'حقوق الملكية',net_period:'أرباح الفترة',total_assets:'إجمالي الأصول',total_le:'إجمالي الالتزامات وحقوق الملكية',bs_gap:'فرق الترحيل (حسابات غير مصنفة أو أرصدة افتتاحية)',
cmp_title:'مقارنة بين فترتين',cmp_hint:'ارفع ملف فترة أخرى (شهر أو سنة سابقة) لعرض الفروقات ونسب التغير.',cmp_btn:'ارفع ملف الفترة الأخرى',
cmp_item:'البند',cmp_cur:'الفترة الحالية',cmp_prev:'الفترة الأخرى',cmp_diff:'الفرق',cmp_pct:'التغير %',
aging_title:'تحليل أعمار الذمم',aging_hint:'ملف فيه: اسم العميل أو المورد، المبلغ، وتاريخ الاستحقاق أو عدد أيام التأخير.',aging_btn:'ارفع كشف الذمم',aging_demo:'جرّب نموذج ذمم',
b0:'0–30 يوم',b1:'31–60 يوم',b2:'61–90 يوم',b3:'أكثر من 90 يوم',aging_total:'إجمالي الذمم',aging_empty:'لم نتمكن من قراءة الذمم — تأكد من الأعمدة (اسم/مبلغ/تاريخ أو أيام).',col_party:'الطرف',col_amount:'المبلغ',col_due:'الاستحقاق',col_days:'الأيام'});
Object.assign(STR.en,{tpl_try:'Try demo data by activity:',
tpl_trading:'🏪 Trading',tpl_services:'💼 Services',tpl_contracting:'🏗️ Contracting',tpl_industrial:'🏭 Industrial',tpl_restaurant:'🍽️ Restaurant',tpl_clinic:'🩺 Clinic',
alerts_title:'🔔 Smart alerts',alerts_none:'✅ No risk indicators — the position looks healthy.',
al_debt:'Debt ratio is high ({v}%) — liabilities exceed the 65% safety line.',al_liquidity:'Current ratio below 1 ({v}) — current assets do not cover liabilities.',al_cash:'Cash is low — less than one month of expenses.',al_loss:'Net loss for the period ({v}) — expenses exceed revenue.',al_recv:'Receivables are high ({v}% of revenue) — review collection.',
checks_title:'Trial balance checks',chk_ok:'OK',chk_warn:'Warning',
chk_balanced:'✅ Balanced: total debit = total credit ({v})',chk_unbalanced:'❌ Out of balance: debit {d} ≠ credit {c} — difference {v}',
chk_unclass:'⚠️ {n} unclassified accounts: {v} — classify them for accurate statements.',chk_unclass_ok:'✅ All accounts classified',
chk_neg:'⚠️ {n} accounts with reverse-side balances: {v}',chk_neg_ok:'✅ No reverse balances',
chk_zero:'ℹ️ {n} zero-balance accounts: {v}',chk_zero_ok:'✅ No zero balances',
chk_big:'⚠️ High concentration: "{v}" is over 60% of {side}',chk_big_ok:'✅ No single-account concentration',
reports_title:'Financial statements',is_title:'Income statement',bs_title:'Balance sheet',pdf_btn:'🖨 Save report PDF',total:'Total',net_is:'Net profit / (loss)',
assets:'Assets',assets_cur:'Current assets',assets_fix:'Fixed assets',liabs:'Liabilities',eq:'Equity',net_period:'Period earnings',total_assets:'Total assets',total_le:'Total liabilities and equity',bs_gap:'Balancing figure (unclassified or opening balances)',
cmp_title:'Period comparison',cmp_hint:'Upload another period file (previous month or year) to see differences and % change.',cmp_btn:'Upload the other period file',
cmp_item:'Item',cmp_cur:'Current period',cmp_prev:'Other period',cmp_diff:'Difference',cmp_pct:'Change %',
aging_title:'Receivables aging',aging_hint:'A file with: customer or supplier name, amount, and due date or days overdue.',aging_btn:'Upload aging file',aging_demo:'Try sample aging',
b0:'0–30 days',b1:'31–60 days',b2:'61–90 days',b3:'Over 90 days',aging_total:'Total receivables',aging_empty:'Could not read the aging file — check columns (name/amount/date or days).',col_party:'Party',col_amount:'Amount',col_due:'Due',col_days:'Days'});

Object.assign(STR.ar,{xls_btn:'⬇ تصدير القوائم Excel',
vat_title:'🧾 حاسبة ضريبة القيمة المضافة (15%)',vat_manual:'حساب سريع',vat_amount:'المبلغ',vat_ex:'المبلغ قبل الضريبة',vat_in:'المبلغ شامل الضريبة',
vat_out:'ضريبة المخرجات (على الإيرادات)',vat_inp:'ضريبة المدخلات (على المصروفات القابلة)',vat_due:'صافي الضريبة المستحقة',vat_net:'الصافي',vat_tax:'الضريبة',vat_total:'الإجمالي',vat_est:'تقدير من البيانات المحملة — الإيرادات خاضعة بالكامل 15% والمصروفات التشغيلية قابلة للاسترداد',
zk_title:'🕌 تقدير وعاء الزكاة (شركات)',zk_base:'وعاء الزكاة التقديري',zk_due:'الزكاة المستحقة (2.5%)',zk_note:'تقدير مبسط للوعاء بالطريقة غير المباشرة — الوعاء الفعلي يعتمد على القوائم النظامية وقواعد هيئة الزكاة والضريبة والجمارك.',
zk_eq:'حقوق الملكية وأرباح الفترة',zk_liab:'يُضاف: الالتزامات',zk_less:'يُخصم: الأصول الثابتة',zk_min:'الوعاء لا يقل عن صافي ربح الفترة',
je_title:'📝 قيود اليومية ودفتر الأستاذ',je_date:'التاريخ',je_acc:'الحساب',je_debit:'مدين',je_credit:'دائن',je_desc:'البيان (اختياري)',je_add:'➕ أضف القيد',je_post:'ترحيل للميزان وتحديث الداشبورد',je_clear:'مسح القيود',
gl_title:'دفتر الأستاذ (حسب الحساب)',je_err:'أدخل الحساب ومبلغًا في مدين أو دائن',je_posted:'تم ترحيل {n} قيد — الداشبورد محدّث',je_none:'لا توجد قيود بعد',gl_bal:'الرصيد',th_desc:'البيان',th_date:'التاريخ',
be_title:'⚖️ نقطة التعادل',be_price:'سعر بيع الوحدة',be_vc:'التكلفة المتغيرة للوحدة',be_fixed:'التكاليف الثابتة (للفترة)',
be_units:'نقطة التعادل: {u} وحدة',be_rev:'إيراد التعادل: {r}',be_err:'السعر يجب أن يتجاوز التكلفة المتغيرة',be_cm:'هامش المساهمة للوحدة: {v}',
cf_title:'💸 توقع التدفق النقدي (3 شهور)',cf_open:'النقدية الافتتاحية',cf_avg:'متوسط صافي التدفق الشهري',cf_proj:'الرصيد المتوقع',cf_note:'تقدير مبسط: متوسط صافي التدفق الشهري من البيانات المحملة يُسقط على الشهور القادمة.',cf_m:'شهر'});
Object.assign(STR.en,{xls_btn:'⬇ Export statements Excel',
vat_title:'🧾 VAT calculator (15%)',vat_manual:'Quick calc',vat_amount:'Amount',vat_ex:'Amount before VAT',vat_in:'Amount incl. VAT',
vat_out:'Output VAT (on revenue)',vat_inp:'Input VAT (on recoverable expenses)',vat_due:'Net VAT due',vat_net:'Net',vat_tax:'VAT',vat_total:'Total',vat_est:'Estimated from loaded data — revenue fully taxed at 15%, operating expenses recoverable',
zk_title:'🕌 Zakat base estimate (companies)',zk_base:'Estimated zakat base',zk_due:'Zakat due (2.5%)',zk_note:'Simplified indirect-method estimate — the actual base follows statutory accounts and ZATCA rules.',
zk_eq:'Equity and period earnings',zk_liab:'Add: liabilities',zk_less:'Less: fixed assets',zk_min:'Base is floored at period net profit',
je_title:'📝 Journal entries and general ledger',je_date:'Date',je_acc:'Account',je_debit:'Debit',je_credit:'Credit',je_desc:'Memo (optional)',je_add:'➕ Add entry',je_post:'Post to TB and refresh dashboard',je_clear:'Clear entries',
gl_title:'General ledger (per account)',je_err:'Enter an account and an amount on one side',je_posted:'Posted {n} entries — dashboard updated',je_none:'No entries yet',gl_bal:'Balance',th_desc:'Memo',th_date:'Date',
be_title:'⚖️ Break-even point',be_price:'Unit sale price',be_vc:'Unit variable cost',be_fixed:'Fixed costs (period)',
be_units:'Break-even: {u} units',be_rev:'Break-even revenue: {r}',be_err:'Price must exceed variable cost',be_cm:'Contribution margin per unit: {v}',
cf_title:'💸 Cash-flow forecast (3 months)',cf_open:'Opening cash',cf_avg:'Average monthly net flow',cf_proj:'Projected balance',cf_note:'Simple estimate: average monthly net flow from loaded data projected forward.',cf_m:'Month'});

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
liability:['دفعات مقدمه','دفعه مقدمه','دائنون','موردون','قرض','قروض','التزام','مستحقات','اوراق دفع','ضريبه مستحقه','payable','loan','liabilit','supplier','creditor','accrued','vat payable'],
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

/* demo data: journal with dates over 6 months, per activity template */
const TPLS={
trading:{key:'tpl_trading',accounts:[
  ['1010','النقدية بالصندوق','asset'],['1020','البنك - الحساب الجاري','asset'],
  ['1100','العملاء (مدينون)','asset'],['1200','المخزون','asset'],
  ['1500','معدات وأجهزة','fixed'],['2000','الموردون (دائنون)','liab'],
  ['2100','قرض بنكي قصير الأجل','liab'],['3000','رأس المال','equity'],
  ['4000','إيرادات المبيعات','rev'],['4010','إيرادات خدمات','rev'],
  ['5000','تكلفة البضاعة المباعة','exp'],['5010','رواتب وأجور','exp'],
  ['5020','إيجار المقر','exp'],['5030','كهرباء ومياه','exp'],
  ['5040','مصاريف تسويق وإعلان','exp'],['5050','مصاريف نقل ومواصلات','exp']]},
services:{key:'tpl_services',accounts:[
  ['1010','النقدية بالصندوق','asset'],['1020','البنك - الحساب الجاري','asset'],
  ['1100','العملاء (مدينون)','asset'],['1500','أجهزة كمبيوتر ومعدات','fixed'],
  ['2000','الموردون (دائنون)','liab'],['3000','رأس المال','equity'],
  ['4000','إيرادات خدمات واستشارات','rev'],['4010','إيرادات عقود صيانة','rev'],
  ['5010','رواتب وأجور','exp'],['5020','إيجار المكتب','exp'],
  ['5030','اشتراكات برامج وأدوات','exp'],['5040','مصاريف تسويق','exp'],['5050','مصاريف سفر وانتقالات','exp']]},
contracting:{key:'tpl_contracting',accounts:[
  ['1010','النقدية بالصندوق','asset'],['1020','البنك - الحساب الجاري','asset'],
  ['1100','العملاء - مستخلصات','asset'],['1200','مواد خام بالموقع','asset'],
  ['1500','معدات وآليات','fixed'],['2000','المقاولون والموردون','liab'],
  ['2200','دفعات مقدمة من العملاء','liab'],['3000','رأس المال','equity'],
  ['4000','إيرادات مشاريع (مستخلصات)','rev'],
  ['5000','تكلفة مواد المشاريع','exp'],['5010','أجور عمالة المشاريع','exp'],
  ['5020','إيجار معدات','exp'],['5030','مصاريف نقل ومحروقات','exp'],['5040','مصاريف إدارية','exp']]},
industrial:{key:'tpl_industrial',accounts:[
  ['1010','النقدية بالصندوق','asset'],['1020','البنك - الحساب الجاري','asset'],
  ['1100','العملاء (مدينون)','asset'],['1200','مخزون مواد خام','asset'],
  ['1210','مخزون إنتاج تام','asset'],['1500','آلات وخطوط إنتاج','fixed'],
  ['2000','الموردون (دائنون)','liab'],['2100','قرض تمويل معدات','liab'],['3000','رأس المال','equity'],
  ['4000','إيرادات مبيعات المنتجات','rev'],
  ['5000','تكلفة مواد خام مستخدمة','exp'],['5010','أجور عمال الإنتاج','exp'],
  ['5020','صيانة الآلات','exp'],['5030','كهرباء وطاقة المصنع','exp'],['5040','مصاريف إدارية وتسويق','exp']]},
restaurant:{key:'tpl_restaurant',accounts:[
  ['1010','النقدية بالصندوق','asset'],['1020','البنك - الحساب الجاري','asset'],
  ['1200','مخزون مواد غذائية','asset'],['1500','تجهيزات المطبخ والفرع','fixed'],
  ['2000','موردو الأغذية (دائنون)','liab'],['2300','مستحقات تطبيقات التوصيل','liab'],['3000','رأس المال','equity'],
  ['4000','مبيعات المطعم','rev'],['4010','مبيعات تطبيقات التوصيل','rev'],
  ['5000','تكلفة المواد الغذائية','exp'],['5010','رواتب العمالة','exp'],
  ['5020','إيجار الفرع','exp'],['5030','عمولات تطبيقات التوصيل','exp'],['5040','غاز وكهرباء ومياه','exp']]},
clinic:{key:'tpl_clinic',accounts:[
  ['1010','النقدية بالصندوق','asset'],['1020','البنك - الحساب الجاري','asset'],
  ['1100','شركات التأمين (مدينون)','asset'],['1200','مخزون أدوية ومستلزمات','asset'],
  ['1500','أجهزة طبية','fixed'],['2000','موردو المستلزمات (دائنون)','liab'],['3000','رأس المال','equity'],
  ['4000','إيرادات كشف وخدمات طبية','rev'],['4010','إيرادات تحاليل وأشعة','rev'],
  ['5000','تكلفة أدوية ومستلزمات','exp'],['5010','رواتب الأطباء والتمريض','exp'],
  ['5020','إيجار العيادة','exp'],['5030','مصاريف نظافة وتعقيم','exp'],['5040','مصاريف إدارية','exp']]}};

function demoData(tpl){
  const T=TPLS[tpl]||TPLS.trading;
  const acc=T.accounts;
  const revAccs=acc.filter(a=>a[2]==='rev').map(a=>[a[0],a[1]]);
  const expAccs=acc.filter(a=>a[2]==='exp').map(a=>[a[0],a[1]]);
  const rows=[['التاريخ','رقم الحساب','اسم الحساب','مدين','دائن']];
  const rnd=(a,b)=>Math.round(a+Math.random()*(b-a));
  const months=['2026-06','2026-07','2026-08','2026-09','2026-10','2026-11'];
  months.forEach((m,mi)=>{
    let totalRev=0;
    revAccs.forEach(([code,name],ri)=>{
      const amt=rnd(ri?5000:60000,ri?20000:95000)+mi*3000; totalRev+=amt;
      rows.push([m+'-0'+(5+ri),code,name,0,amt]);
    });
    rows.push([m+'-05','1020','البنك - الحساب الجاري',totalRev,0]);
    expAccs.forEach(([code,name],ei)=>{
      const base=ei===0?Math.round(totalRev*0.5):rnd(2000,15000);
      rows.push([m+'-'+(10+ei),code,name,base,0]);
      rows.push([m+'-'+(10+ei),'1020','البنك - الحساب الجاري',0,base]);
    });
    const inv=acc.find(a=>a[1].includes('مخزون'));
    if(inv)rows.push([m+'-20',inv[0],inv[1],0,Math.round(totalRev*0.4)]);
  });
  acc.forEach(([code,name,ty])=>{
    if(ty==='asset'||ty==='fixed')rows.push(['2026-06-01',code,name,rnd(15000,60000),0]);
    else if(ty==='liab')rows.push(['2026-06-01',code,name,0,rnd(20000,40000)]);
    else if(ty==='equity')rows.push(['2026-06-01',code,name,0,rnd(100000,160000)]);
  });
  /* balance the demo TB: plug the difference into the equity account */
  let sd=0,sc=0;
  rows.slice(1).forEach(r=>{sd+=r[3];sc+=r[4];});
  const eqAcc=acc.find(a=>a[2]==='equity');
  if(sd>sc){const i=rows.findIndex(r=>r[1]===eqAcc[0]&&r[4]>0);rows[i][4]+=sd-sc;}
  else if(sc>sd){const i=rows.findIndex(r=>r[1]==='1020');rows[i][3]+=sc-sd;}
  return rows;
}

/* aging demo */
function agingDemo(){
  const today=new Date();
  const d=days=>{const x=new Date(today);x.setDate(x.getDate()-days);return x.toISOString().slice(0,10);};
  return [['العميل','المبلغ','تاريخ الاستحقاق'],
    ['شركة الأفق للتجارة',42000,d(15)],['مؤسسة النخبة',18500,d(45)],
    ['شركة المدار القابضة',67000,d(75)],['مؤسسة الريان',9000,d(10)],
    ['شركة السلام للمقاولات',53000,d(120)],['مكتب المستقبل',12500,d(30)],
    ['شركة أجيال',31000,d(200)],['مؤسسة الرحاب',7700,d(5)]];
}

/* statements */
function buildIS(accounts){
  const revs=accounts.filter(a=>a.type==='revenue').map(a=>({name:a.name,v:a.credit-a.debit})).filter(x=>Math.abs(x.v)>0.0001);
  const exps=accounts.filter(a=>a.type==='expense').map(a=>({name:a.name,v:a.debit-a.credit})).filter(x=>Math.abs(x.v)>0.0001);
  const tr=revs.reduce((s,x)=>s+x.v,0), te=exps.reduce((s,x)=>s+x.v,0);
  return{revs,exps,tr,te,net:tr-te};
}
function buildBS(accounts,net){
  const cur=accounts.filter(a=>['cash','receivable','inventory','asset'].includes(a.type)).map(a=>({name:a.name,v:a.debit-a.credit})).filter(x=>Math.abs(x.v)>0.0001);
  const fix=accounts.filter(a=>a.type==='fixed').map(a=>({name:a.name,v:a.debit-a.credit})).filter(x=>Math.abs(x.v)>0.0001);
  const liab=accounts.filter(a=>a.type==='liability').map(a=>({name:a.name,v:a.credit-a.debit})).filter(x=>Math.abs(x.v)>0.0001);
  const eq=accounts.filter(a=>a.type==='equity').map(a=>({name:a.name,v:a.credit-a.debit})).filter(x=>Math.abs(x.v)>0.0001);
  const tc=cur.reduce((s,x)=>s+x.v,0), tf=fix.reduce((s,x)=>s+x.v,0);
  const tl=liab.reduce((s,x)=>s+x.v,0), teq=eq.reduce((s,x)=>s+x.v,0);
  return{cur,fix,liab,eq,tc,tf,ta:tc+tf,tl,teq:teq+net,gap:(tc+tf)-(tl+teq+net)};
}
function runChecks(parsed,accounts,is){
  const out=[];
  const td=parsed.reduce((s,p)=>s+p.debit,0), tc=parsed.reduce((s,p)=>s+p.credit,0);
  out.push({ok:Math.abs(td-tc)<1,key:Math.abs(td-tc)<1?'chk_balanced':'chk_unbalanced',v:fmt(Math.abs(td-tc)),d:fmt(td),c:fmt(tc)});
  const un=accounts.filter(a=>a.type==='other');
  out.push({ok:!un.length,key:un.length?'chk_unclass':'chk_unclass_ok',n:un.length,v:un.slice(0,5).map(a=>a.name).join('، ')});
  const neg=accounts.filter(a=>{
    const net=a.debit-a.credit;
    return(['revenue','liability','equity'].includes(a.type)&&net>0.01)||(['expense','cash','receivable','inventory','fixed','asset'].includes(a.type)&&net<-0.01);
  });
  out.push({ok:!neg.length,key:neg.length?'chk_neg':'chk_neg_ok',n:neg.length,v:neg.slice(0,5).map(a=>a.name).join('، ')});
  const zero=accounts.filter(a=>Math.abs(a.debit-a.credit)<0.01&&(a.debit>0||a.credit>0));
  out.push({ok:!zero.length,key:zero.length?'chk_zero':'chk_zero_ok',n:zero.length,v:zero.slice(0,4).map(a=>a.name).join('، ')});
  let big=null;
  if(is.tr>0){const m=is.revs.reduce((a,b)=>a.v>b.v?a:b,{v:0});if(m.v/is.tr>0.6)big={v:m.name,side:'revenue'};}
  if(!big&&is.te>0){const m=is.exps.reduce((a,b)=>a.v>b.v?a:b,{v:0});if(m.v/is.te>0.6)big={v:m.name,side:'expense'};}
  out.push({ok:!big,key:big?'chk_big':'chk_big_ok',v:big?big.v:'',side:big?big.side:''});
  return out;
}
function runAlerts(c,accounts){
  const out=[];
  if(c.debt!=null&&c.debt>0.65)out.push({k:'al_debt',v:(c.debt*100).toFixed(0)});
  if(c.current!=null&&c.current<1)out.push({k:'al_liquidity',v:c.current.toFixed(2)});
  const months=6;
  if(c.cash>0&&c.expense>0&&c.cash<c.expense/months)out.push({k:'al_cash',v:''});
  if(c.net<0)out.push({k:'al_loss',v:fmt(c.net,0)});
  const recv=accounts.filter(a=>a.type==='receivable').reduce((s,a)=>s+a.debit-a.credit,0);
  if(c.revenue>0&&recv/c.revenue>0.4)out.push({k:'al_recv',v:(recv/c.revenue*100).toFixed(0)});
  return out;
}
function agingBuckets(rows){
  // rows: parsed objects {party, amount, days}
  const b=[[0,0],[0,0],[0,0],[0,0]]; // [count, amount]
  let tot=0;
  const detail=[];
  for(const r of rows){
    const bi=r.days<=30?0:r.days<=60?1:r.days<=90?2:3;
    b[bi][0]++;b[bi][1]+=r.amount;tot+=r.amount;
    detail.push(r);
  }
  return{b,tot,detail};
}
globalThis.DASH={STR,toNum,norm,classify,detectCols,parseRows,aggregate,compute,monthly,demoData,agingDemo,buildIS,buildBS,runChecks,runAlerts,agingBuckets,TPLS,fmt,monthKey};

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
  buildTPLs();if(cols)renderAll();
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

  const is=buildIS(accounts), bs=buildBS(accounts,is.net);
  renderAlerts(c,accounts);
  renderChecks(parsed,accounts,is);
  renderReports(is,bs);
  renderTools(c,is,bs,accounts,parsed);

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

function esc(x){return String(x).replace(/</g,'&lt;');}
function renderAlerts(c,accounts){
  const al=runAlerts(c,accounts);
  $('#alerts').innerHTML='<div class="card" style="padding:12px 16px"><h3 style="margin-top:0">'+t('alerts_title')+'</h3>'+
    (al.length?al.map(a=>'<div class="alert">⚠️ '+t(a.k).replace('{v}',a.v)+'</div>').join(''):'<div class="muted">'+t('alerts_none')+'</div>')+'</div>';
}
function renderChecks(parsed,accounts,is){
  $('#checks').innerHTML=runChecks(parsed,accounts,is).map(ch=>{
    let txt=t(ch.key).replace('{v}',ch.v||'').replace('{n}',ch.n||'').replace('{d}',ch.d||'').replace('{c}',ch.c||'').replace('{side}',ch.side==='revenue'?t('rev'):t('exp'));
    return '<div class="chk '+(ch.ok?'ok':'warn')+'">'+esc(txt)+'</div>';
  }).join('');
}
function stmtTable(title,rows,totLabel,totV,cls){
  let h='<h4>'+title+'</h4><table class="stmt">';
  rows.forEach(r=>{h+='<tr><td>'+esc(r.name)+'</td><td class="num">'+fmt(r.v)+'</td></tr>';});
  h+='<tr class="tot '+cls+'"><td>'+totLabel+'</td><td class="num">'+fmt(totV)+'</td></tr></table>';
  return h;
}
function renderReports(is,bs){
  let h='<div class="stmts">';
  h+='<div>'+stmtTable('📈 '+t('is_title'),is.revs.map(r=>({name:r.name,v:r.v})),t('total'),is.tr,'');
  h+=stmtTable('',is.exps,t('total'),is.te,'');
  h+='<div class="netline '+(is.net>=0?'good':'bad')+'">'+t('net_is')+': <b>'+fmt(is.net)+'</b></div></div>';
  h+='<div>'+stmtTable('⚖️ '+t('bs_title')+' — '+t('assets_cur'),bs.cur,t('total'),bs.tc,'');
  h+=stmtTable(t('assets_fix'),bs.fix,t('total'),bs.tf,'');
  h+=stmtTable(t('liabs'),bs.liab,t('total'),bs.tl,'');
  h+=stmtTable(t('eq'),bs.eq.concat([{name:t('net_period'),v:is.net}]),t('total'),bs.teq,'');
  h+='<div class="netline">'+t('total_assets')+': <b>'+fmt(bs.ta)+'</b> — '+t('total_le')+': <b>'+fmt(bs.tl+bs.teq)+'</b></div></div>';
  h+='</div>';
  $('#reportArea').innerHTML=h;
}
function printReport(){
  const w=window.open('','_blank');
  if(!w)return;
  const dir=LANG==='ar'?'rtl':'ltr';
  w.document.write('<html dir="'+dir+'"><head><meta charset="utf-8"><title>'+esc(t('reports_title'))+'</title><style>body{font-family:Tahoma,Arial;margin:28px;color:#123}table{width:100%;border-collapse:collapse;margin:8px 0 18px}td,th{border:1px solid #ccd;padding:7px 10px;font-size:13px}.num{text-align:left;direction:ltr}tr.tot td{font-weight:800;background:#f2f6fa}h4{margin:14px 0 4px}.netline{font-size:16px;margin:10px 0}.good{color:#16a34a}.bad{color:#dc2626}</style></head><body><h2>'+esc(t('appname'))+'</h2><h3>'+esc(t('reports_title'))+'</h3>'+$('#reportArea').innerHTML+'<p style="color:#789;font-size:12px">'+esc(t('footer'))+'</p><scr'+'ipt>window.onload=()=>setTimeout(()=>window.print(),300)</scr'+'ipt></body></html>');
  w.document.close();
}
$('#pdfBtn').onclick=printReport;

/* period comparison */
function readAOAFile(file,cb){
  const rd=new FileReader();
  rd.onload=e=>{
    try{
      const wb=XLSX.read(new Uint8Array(e.target.result),{type:'array',cellDates:true});
      const ws=wb.Sheets[wb.SheetNames[0]];
      cb(XLSX.utils.sheet_to_json(ws,{header:1,defval:''}).filter(r=>r.some(c=>String(c).trim()!=='')));
    }catch(err){alert(t('err_read'));}
  };
  rd.readAsArrayBuffer(file);
}
$('#cmpBtn').onclick=()=>$('#cmpFile').click();
$('#cmpFile').onchange=e=>{
  const f=e.target.files[0];if(!f)return;
  readAOAFile(f,aoa=>{
    if(aoa.length<2){alert(t('err_read'));return;}
    const c2=detectCols(aoa[0]);
    if(c2.account<0||(c2.debit<0&&c2.credit<0&&c2.balance<0)){alert(t('err_cols'));return;}
    const other=compute(aggregate(parseRows(aoa.slice(1),c2)));
    const cur=compute(aggregate(parseRows(rows,cols)));
    const items=[['kpi_rev','revenue'],['kpi_exp','expense'],['kpi_net','net'],['kpi_cash','cash']];
    let h='<table id="cmpTbl"><thead><tr><th>'+t('cmp_item')+'</th><th>'+t('cmp_cur')+'</th><th>'+t('cmp_prev')+'</th><th>'+t('cmp_diff')+'</th><th>'+t('cmp_pct')+'</th></tr></thead><tbody>';
    items.forEach(([k,f])=>{
      const a=cur[f],b=other[f],d=a-b;
      const pct=b!==0?((d/Math.abs(b))*100).toFixed(1)+'%':'—';
      h+='<tr><td>'+t(k)+'</td><td class="num">'+fmt(a,0)+'</td><td class="num">'+fmt(b,0)+'</td><td class="num"><b>'+fmt(d,0)+'</b></td><td class="num">'+pct+'</td></tr>';
    });
    $('#cmpArea').innerHTML=h+'</tbody></table>';
  });
};

/* aging */
function parseAging(aoa){
  const H=aoa[0].map(h=>norm(h));
  const fi=(pats)=>{for(const p of pats){const i=H.findIndex(x=>x.includes(p));if(i>=0)return i;}return -1;};
  const cP=fi(['عميل','مورد','الاسم','البيان','customer','supplier','name','party']);
  const cA=fi(['المبلغ','الرصيد','مدين','amount','balance','value']);
  const cD=fi(['الاستحقاق','التاريخ','تاريخ','due','date']);
  const cY=fi(['ايام','الايام','days']);
  if(cP<0||cA<0||(cD<0&&cY<0))return null;
  const today=new Date();
  const out=[];
  for(const r of aoa.slice(1)){
    const party=String(r[cP]||'').trim();const amount=toNum(r[cA]);
    if(!party||!amount)continue;
    let days=0;
    if(cY>=0&&String(r[cY]).trim()!=='')days=toNum(r[cY]);
    else{let d=r[cD];if(typeof d==='number'&&d>20000&&d<80000)d=new Date(Math.round((d-25569)*86400*1000));else if(!(d instanceof Date))d=new Date(String(d).replace(/[٠-٩]/g,ch=>AR_D[ch]));if(isNaN(d))continue;days=Math.max(0,Math.round((today-d)/86400000));}
    out.push({party,amount,days});
  }
  return out.length?out:null;
}
function showAging(list){
  const g=agingBuckets(list);
  const labels=[t('b0'),t('b1'),t('b2'),t('b3')];
  let h='<table class="stmt aging"><thead><tr><th>'+t('col_party')+'</th><th>'+t('col_amount')+'</th><th>'+t('col_days')+'</th></tr></thead><tbody>';
  g.detail.sort((a,b)=>b.days-a.days).forEach(r=>{h+='<tr><td>'+esc(r.party)+'</td><td class="num">'+fmt(r.amount,0)+'</td><td class="num">'+r.days+'</td></tr>';});
  h+='</tbody></table><div class="buckets">'+g.b.map((b,i)=>'<div class="bucket b'+i+'"><div class="lbl">'+labels[i]+'</div><div class="val">'+fmt(b[1],0)+'</div><small>'+b[0]+' ×</small></div>').join('')+'</div>';
  h+='<div class="netline">'+t('aging_total')+': <b>'+fmt(g.tot,0)+'</b></div>';
  $('#agingArea').innerHTML=h;
}
$('#agingBtn').onclick=()=>$('#agingFile').click();
$('#agingFile').onchange=e=>{
  const f=e.target.files[0];if(!f)return;
  readAOAFile(f,aoa=>{const p=parseAging(aoa);if(!p){alert(t('aging_empty'));return;}showAging(p);});
};
$('#agingDemo').onclick=()=>{const p=parseAging(agingDemo());if(p)showAging(p);};

/* ===== round-2 tools ===== */
let JE=[];
try{JE=JSON.parse(localStorage.getItem('dash-je')||'[]');}catch(e){JE=[];}
function saveJE(){localStorage.setItem('dash-je',JSON.stringify(JE));}

function renderTools(c,is,bs,accounts,parsed){
  /* VAT estimate */
  const payrollKW=['راتب','رواتب','مرتب','salar'];
  const recover=is.exps.filter(x=>!payrollKW.some(k=>norm(x.name).includes(k))).reduce((s,x)=>s+x.v,0);
  const vOut=is.tr*0.15, vIn=recover*0.15, vDue=vOut-vIn;
  $('#vatArea').innerHTML='<table class="stmt"><tr><td>'+t('vat_out')+'</td><td class="num">'+fmt(vOut)+'</td></tr>'+
    '<tr><td>'+t('vat_inp')+'</td><td class="num">'+fmt(vIn)+'</td></tr>'+
    '<tr class="tot"><td>'+t('vat_due')+'</td><td class="num"><b>'+fmt(vDue)+'</b></td></tr></table>'+
    '<p class="muted">'+t('vat_est')+'</p>';
  /* Zakat */
  const zb=Math.max(bs.teq+bs.tl-bs.tf, is.net>0?is.net:0);
  $('#zkArea').innerHTML='<table class="stmt">'+
    '<tr><td>'+t('zk_eq')+'</td><td class="num">'+fmt(bs.teq)+'</td></tr>'+
    '<tr><td>'+t('zk_liab')+'</td><td class="num">'+fmt(bs.tl)+'</td></tr>'+
    '<tr><td>'+t('zk_less')+'</td><td class="num">('+fmt(bs.tf)+')</td></tr>'+
    '<tr class="tot"><td>'+t('zk_base')+'</td><td class="num"><b>'+fmt(zb)+'</b></td></tr>'+
    '<tr class="tot"><td>'+t('zk_due')+'</td><td class="num"><b>'+fmt(zb*0.025)+'</b></td></tr></table>'+
    '<p class="muted">'+t('zk_min')+'</p>';
  /* break-even defaults */
  if(!$('#beFixed').value){
    const big=is.exps.reduce((a,b)=>a.v>b.v?a:b,{v:0});
    $('#beFixed').value=Math.round(is.te-big.v)||50000;
  }
  calcBE();
  /* cash forecast */
  const trend=monthly(parsed);
  const avg=trend?trend.reduce((s,m)=>s+m.revenue-m.expense,0)/trend.length:is.net;
  let h='<table class="stmt"><tr><td>'+t('cf_open')+'</td><td class="num">'+fmt(c.cash,0)+'</td></tr>'+
    '<tr><td>'+t('cf_avg')+'</td><td class="num">'+fmt(avg,0)+'</td></tr>';
  const mNames=[];{const d=new Date();for(let i=1;i<=3;i++){const x=new Date(d.getFullYear(),d.getMonth()+i,1);mNames.push(x.toISOString().slice(0,7));}}
  mNames.forEach((m,i)=>{h+='<tr><td>'+t('cf_m')+' '+m+'</td><td class="num"><b>'+fmt(c.cash+avg*(i+1),0)+'</b></td></tr>';});
  $('#cfArea').innerHTML=h+'</table>';
  /* journal UI state */
  $('#accList').innerHTML=accounts.map(a=>'<option value="'+esc(a.name)+'">').join('');
  renderJE();
}
function calcBE(){
  const p=+$('#bePrice').value||0, v=+$('#beVC').value||0, f=+$('#beFixed').value||0;
  const cm=p-v;
  $('#beOut').innerHTML=cm<=0?('<span class="bad">'+t('be_err')+'</span>'):
    t('be_cm').replace('{v}',fmt(cm))+'<br>'+t('be_units').replace('{u}','<b>'+fmt(Math.ceil(f/cm),0)+'</b>')+'<br>'+t('be_rev').replace('{r}','<b>'+fmt(Math.ceil(f/cm)*p,0)+'</b>');
}
['bePrice','beVC','beFixed'].forEach(id=>$('#'+id).addEventListener('input',calcBE));
function calcVAT(){
  const a=+$('#vatAmt').value||0, mode=$('#vatMode').value;
  let net,vat,tot;
  if(mode==='ex'){net=a;vat=a*0.15;tot=a*1.15;}else{tot=a;net=a/1.15;vat=tot-net;}
  $('#vatOut').innerHTML=t('vat_net')+': <b>'+fmt(net)+'</b> — '+t('vat_tax')+': <b>'+fmt(vat)+'</b> — '+t('vat_total')+': <b>'+fmt(tot)+'</b>';
}
['vatAmt','vatMode'].forEach(id=>$('#'+id).addEventListener('input',calcVAT));

function renderJE(){
  if(!JE.length){$('#jeList').innerHTML='<p class="muted">'+t('je_none')+'</p>';$('#glArea').innerHTML='';return;}
  let h='<table class="stmt"><thead><tr><th>'+t('th_date')+'</th><th>'+t('je_acc')+'</th><th>'+t('th_desc')+'</th><th>'+t('th_debit')+'</th><th>'+t('th_credit')+'</th></tr></thead><tbody>';
  JE.forEach((e,i)=>{h+='<tr><td>'+esc(e.date)+'</td><td>'+esc(e.acc)+'</td><td>'+esc(e.desc||'')+'</td><td class="num">'+fmt(e.dr)+'</td><td class="num">'+fmt(e.cr)+'</td></tr>';});
  $('#jeList').innerHTML=h+'</tbody></table>';
  const by={};
  JE.forEach(e=>{(by[e.acc]=by[e.acc]||[]).push(e);});
  $('#glArea').innerHTML=Object.keys(by).map(acc=>{
    let bal=0,rows=by[acc].map(e=>{bal+=e.dr-e.cr;return '<tr><td>'+esc(e.date)+'</td><td>'+esc(e.desc||'')+'</td><td class="num">'+fmt(e.dr)+'</td><td class="num">'+fmt(e.cr)+'</td><td class="num"><b>'+fmt(bal)+'</b></td></tr>';}).join('');
    return '<h4>'+esc(acc)+'</h4><table class="stmt"><thead><tr><th>'+t('th_date')+'</th><th>'+t('th_desc')+'</th><th>'+t('th_debit')+'</th><th>'+t('th_credit')+'</th><th>'+t('gl_bal')+'</th></tr></thead><tbody>'+rows+'</tbody></table>';
  }).join('');
}
$('#jeDate').value=new Date().toISOString().slice(0,10);
$('#jeAdd').onclick=()=>{
  const acc=$('#jeAcc').value.trim(),dr=+$('#jeDr').value||0,cr=+$('#jeCr').value||0;
  if(!acc||(dr<=0&&cr<=0)){alert(t('je_err'));return;}
  JE.push({date:$('#jeDate').value,acc,dr,cr,desc:$('#jeDesc').value.trim()});
  saveJE();$('#jeDr').value='';$('#jeCr').value='';$('#jeDesc').value='';renderJE();
};
$('#jeClear').onclick=()=>{JE=[];saveJE();renderJE();};
$('#jePost').onclick=()=>{
  if(!JE.length){alert(t('je_none'));return;}
  JE.forEach(e=>{
    const r=headers.map(()=> '');
    if(cols.account>=0)r[cols.account]=e.acc;
    if(cols.date>=0)r[cols.date]=e.date;
    if(cols.debit>=0)r[cols.debit]=e.dr;
    if(cols.credit>=0)r[cols.credit]=e.cr;
    rows.push(r);
  });
  const n=JE.length;JE=[];saveJE();renderAll();
  alert(t('je_posted').replace('{n}',n));
};

/* Excel export of statements */
$('#xlsBtn').onclick=()=>{
  const parsed=parseRows(rows,cols),accounts=aggregate(parsed);
  const is=buildIS(accounts),bs=buildBS(accounts,is.net),c=compute(accounts);
  const wb=XLSX.utils.book_new();
  const sheet=(name,aoa,widths)=>{const ws=XLSX.utils.aoa_to_sheet(aoa);ws['!cols']=widths.map(w=>({wch:w}));XLSX.utils.book_append_sheet(wb,ws,name);};
  const isAoa=[[t('is_title')],[],[t('rev')],...is.revs.map(r=>[r.name,r.v]),[t('total'),is.tr],[],[t('exp')],...is.exps.map(r=>[r.name,r.v]),[t('total'),is.te],[],[t('net_is'),is.net]];
  sheet(LANG==='ar'?'قائمة الدخل':'Income Statement',isAoa,[34,16]);
  const bsAoa=[[t('bs_title')],[],[t('assets_cur')],...bs.cur.map(r=>[r.name,r.v]),[t('total'),bs.tc],[],[t('assets_fix')],...bs.fix.map(r=>[r.name,r.v]),[t('total'),bs.tf],[],[t('liabs')],...bs.liab.map(r=>[r.name,r.v]),[t('total'),bs.tl],[],[t('eq')],...bs.eq.map(r=>[r.name,r.v]),[t('net_period'),is.net],[t('total'),bs.teq],[],[t('total_assets'),bs.ta],[t('total_le'),bs.tl+bs.teq]];
  sheet(LANG==='ar'?'الميزانية':'Balance Sheet',bsAoa,[34,16]);
  sheet(LANG==='ar'?'تفاصيل الحسابات':'Accounts',[[t('th_account'),t('th_type'),t('th_debit'),t('th_credit'),t('th_net')],...accounts.map(a=>[a.name,typeLabel(a.type),a.debit,a.credit,a.net])],[30,14,14,14,14]);
  sheet(LANG==='ar'?'النسب':'Ratios',[[t('ratios_title')],[t('r_current'),c.current],[t('r_margin'),c.margin],[t('r_debt'),c.debt],[t('r_roa'),c.roa]],[26,12]);
  if(JE.length)sheet(LANG==='ar'?'القيود':'Journal',[[t('th_date'),t('th_account'),t('th_desc'),t('th_debit'),t('th_credit')],...JE.map(e=>[e.date,e.acc,e.desc||'',e.dr,e.cr])],[12,26,24,12,12]);
  XLSX.writeFile(wb,'statements.xlsx');
};

/* events */
const drop=$('#drop'),file=$('#file');
drop.onclick=()=>file.click();
file.onchange=()=>{if(file.files[0])readFile(file.files[0]);};
['dragover','dragenter'].forEach(ev=>drop.addEventListener(ev,e=>{e.preventDefault();drop.classList.add('over');}));
['dragleave','drop'].forEach(ev=>drop.addEventListener(ev,e=>{e.preventDefault();drop.classList.remove('over');}));
drop.addEventListener('drop',e=>{const f=e.dataTransfer.files[0];if(f)readFile(f);});
let currentTPL='trading';
function buildTPLs(){
  $('#tplRow').innerHTML='<small class="muted" style="display:block;margin-bottom:6px">'+t('tpl_try')+'</small>'+
    Object.keys(TPLS).map(k=>'<button class="btn gold sm tplb" data-tpl="'+k+'">'+t(TPLS[k].key)+'</button>').join('');
  document.querySelectorAll('.tplb').forEach(b=>b.onclick=()=>{
    currentTPL=b.dataset.tpl;
    const aoa=demoData(currentTPL);headers=aoa[0];rows=aoa.slice(1);cols=detectCols(headers);renderAll();
  });
}
buildTPLs();
$('#resetBtn').onclick=()=>{$('#dash').style.display='none';$('#upCard').style.display='';file.value='';};
function download(name,content,mime){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([content],{type:mime}));a.download=name;a.click();}
$('#sampleCsv').onclick=()=>{
  const aoa=demoData(currentTPL);
  download('trial-'+currentTPL+'.csv','\ufeff'+aoa.map(r=>r.join(',')).join('\n'),'text/csv');
};
$('#sampleXlsx').onclick=()=>{
  const aoa=demoData(currentTPL);
  const ws=XLSX.utils.aoa_to_sheet(aoa);ws['!cols']=[{wch:12},{wch:10},{wch:26},{wch:12},{wch:12}];
  const wb=XLSX.utils.book_new();XLSX.utils.book_append_sheet(wb,ws,'Journal');
  XLSX.writeFile(wb,'trial-'+currentTPL+'.xlsx');
};

calcVAT();
applyLang();
})();
