const $=id=>document.getElementById(id);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const jaMarkup=$('site').innerHTML;
const STORE='reo-preferred-language';
const X='https://x.com/reo_fxEA';
const TELEGRAM='https://t.me/reo_fxea';
const TELEGRAM_NAME='Reo JAPAN';
const TELEGRAM_HANDLE='@reo_fxea';
const ASH_LIVE_URL='https://real-trade.tech/accounts/84968';
const ASH_LIVE_LABEL={
 ja:'リアル口座の運用実績を見る',
 en:'View live trading performance',
 zh:'查看真实账户交易业绩',
 th:'ดูผลการเทรดบัญชีจริง',
 es:'Ver resultados de la cuenta real',
 pt:'Ver resultados da conta real',
 ar:'عرض نتائج التداول على الحساب الحقيقي',
 id:'Lihat hasil trading akun riil',
 vi:'Xem kết quả giao dịch tài khoản thật',
 tr:'Gerçek hesap işlem performansını görüntüle',
 ru:'Посмотреть результаты реального счёта',
 fr:'Consulter les résultats du compte réel'
};
const OVERSEAS_CONTACT={
 ...MORE_CONTACT,
 en:['International customers must contact Reo JAPAN via Telegram.','If you are in Thailand or a Chinese-speaking user and can use LINE, you may contact us via LINE instead.','Contact via Telegram','LINE (if available)'],
 zh:['海外用户请务必通过 Telegram 联系 Reo JAPAN。','泰国用户或会使用 LINE 的中文用户也可以通过 LINE 联系我们。','通过 Telegram 联系','LINE（可使用者）'],
 th:['ลูกค้าต่างประเทศต้องติดต่อ Reo JAPAN ผ่าน Telegram','ผู้ใช้ในประเทศไทยหรือผู้ใช้ภาษาจีนที่สามารถใช้ LINE ได้ สามารถติดต่อผ่าน LINE แทนได้','ติดต่อผ่าน Telegram','LINE (หากใช้งานได้)'],
 es:['Los clientes internacionales deben contactar a Reo JAPAN por Telegram.','Si estás en Tailandia o eres usuario de habla china y puedes usar LINE, también puedes contactarnos por LINE.','Contactar por Telegram','LINE (si está disponible)'],
 pt:['Clientes internacionais devem entrar em contato com Reo JAPAN pelo Telegram.','Se você estiver na Tailândia ou for um usuário de língua chinesa e puder usar o LINE, também poderá nos contatar pelo LINE.','Contato pelo Telegram','LINE (se disponível)'],
 ar:['يجب على العملاء الدوليين التواصل مع Reo JAPAN عبر Telegram.','يمكن للمستخدمين في تايلاند أو الناطقين بالصينية ممن يستطيعون استخدام LINE التواصل معنا عبر LINE بدلاً من ذلك.','التواصل عبر Telegram','LINE (إن كان متاحاً)']
};
const tc=i=>OVERSEAS_CONTACT[lang]?.[i]||'';
const BROKERS=['HFM','XS','Titan FX'];
let lang='ja',channel='すべて',limit=9,localeProducts=[],detailId=null;
const abroad=()=>lang!=='ja';
const t=k=>UI[lang][k]||UI.ja[k]||k;
const e=k=>EXTRA[lang][k]||EXTRA.ja[k]||k;
const meta=x=>META[lang]?.[x]||x;
const logo=()=>'<a class="logo" href="#top" aria-label="REO Trading Lab"><div class="logo-mark"><span></span><span></span><span></span></div><div>REO<span class="logo-sub"> TRADING LAB</span></div></a>';
const link=(href,label,cls='button secondary')=>'<a class="'+cls+'" href="'+esc(href)+'" target="_blank" rel="noopener noreferrer">'+esc(label)+'</a>';
const call=(label=t('contact'),cls='button primary')=>link(abroad()?TELEGRAM:LINE,label,cls);
const telegramApply=()=>t('apply')+' · Telegram';
const contactPolicy=(showUrls=false)=>'<div class="intl-contact-policy"><p><strong>'+esc(tc(0))+'</strong></p><p>'+esc(tc(1))+'</p>'+(showUrls?'<p class="contact-address" dir="ltr">'+esc(TELEGRAM_NAME)+' · '+link(TELEGRAM,TELEGRAM_HANDLE,'')+'<br>'+link(TELEGRAM,TELEGRAM,'')+'<br>LINE: '+link(LINE,LINE,'')+'</p>':'')+'</div>';
const detailButton=(id,label=t('productDetails'),cls='button primary')=>'<button type="button" class="'+cls+'" data-detail="'+id+'">'+esc(label)+'</button>';
const chLabel=c=>({すべて:t('all'),IB:t('ib'),海外IB:t('global'),ゴゴジャン:t('gogo'),お問い合わせ:t('inquiry'),過去の提供商品:t('archive'),メンバーシップ:'メンバーシップ',note個別:'note個別購入'}[c]||c);
const isArchive=p=>p.channels.includes('過去の提供商品');
const overseasOnly=p=>p.kind==='EA'&&p.channels.includes('メンバーシップ');
function languageBand(){return '<section class="language-band" aria-label="'+esc(t('langLabel'))+'"><div class="container"><div class="language-heading"><strong>'+esc(t('langLabel'))+'</strong><span>LANGUAGE</span></div><div class="language-grid">'+LANGS.map(([code,flag,label])=>'<button class="language-tile'+(code===lang?' selected':'')+'" data-lang="'+code+'" aria-pressed="'+(code===lang)+'" lang="'+code+'" dir="ltr"><span class="flag" aria-hidden="true">'+flag+'</span><span>'+esc(label)+'</span></button>').join('')+'</div></div></section>'}
function spotlight(){return '<section class="spotlight"><div class="container spotlight-grid"><div class="spotlight-art">'+cover(localeProducts.find(p=>p.id==='bulletgold'))+'</div><div class="spotlight-content"><p class="eyebrow">'+esc(t('featuredTitle'))+'</p><h2>BulletGold</h2><p>'+esc(t('bulletIntro'))+'</p><div class="spotlight-spec">'+['bulletFeature1','bulletFeature2','bulletFeature3','bulletFeature4'].map(k=>'<span>'+esc(t(k))+'</span>').join('')+'</div><div class="inline-actions">'+detailButton('bulletgold',t('productDetails'))+(abroad()?call(telegramApply(),'button ghost'):link('https://reofx526-eng.github.io/bulletgold/',t('launch'),'button ghost'))+'</div><p class="footnote">'+esc(t('bulletRisk'))+'</p></div></div></section>'}
function transform(p){
 if(!abroad())return p;
 const d=PRODUCT_I18N[lang][p.id],archive=isArchive(p),eaOnly=overseasOnly(p);
 let channels=[];
 if(archive)channels=['過去の提供商品'];
 else{
  if(p.channels.includes('IB'))channels.push('IB');
  if(eaOnly)channels.push('海外IB');
  if(p.channels.includes('ゴゴジャン'))channels.push('ゴゴジャン');
  if(!channels.length)channels.push('お問い合わせ');
 }
 const conditions=archive?t('archiveConditions'):eaOnly?t('ibOnly')+(channels.includes('ゴゴジャン')?' '+t('gogoConditions'):''):channels.includes('IB')?t('existingIB'):channels.includes('ゴゴジャン')?t('gogoConditions'):t('inquiryConditions');
 const links=[];
 if(channels.includes('IB')||channels.includes('海外IB'))links.push([telegramApply(),TELEGRAM]);
 else links.push([tc(2),TELEGRAM]);
 const gg=p.links.find(l=>l[1].includes('gogojungle.co.jp'));
 if(gg)links.push([e('gogoLink'),gg[1]]);
 links.push([tc(3),LINE]);
 return {...p,name:INTL_NAMES[p.id]||p.name,kana:'',kind:meta(p.kind),kindId:p.kind,market:meta(p.market),platform:meta(p.platform),channels,style:d.style,short:d.short,detail:d.detail,conditions,risk:RISKS[lang][RISK_TYPE[p.id]||'general'],links};
}
const recText=i=>RECOMMEND_I18N[lang]?.[i]||'';
function livePolicy(){const p=LIVE_POLICY[lang];return p?'<div class="live-policy"><strong>'+esc(p[0])+'</strong><p>'+esc(p[1])+'</p></div>':''}
function trialMessage(){return '<div class="trial-callout"><strong>'+esc(recText(2))+'</strong><p>'+esc(recText(3))+'</p></div>'+livePolicy()}
function recommendations(){
 return '<section class="section container recommendation-section" id="recommended"><div class="section-heading"><div><h2>'+esc(recText(0))+'</h2><p>'+esc(recText(1))+'</p></div></div>'+trialMessage()+'<div class="recommend-grid">'+RECOMMENDED_IDS.map((id,i)=>{
 const p=localeProducts.find(p=>p.id===id);
 return '<article class="product-card recommend-card">'+cover(p)+'<div class="card-content"><div class="tags">'+tags(p)+'</div><h3 dir="auto">'+esc(p.name)+'</h3><p class="recommend-style">'+esc(recText(i+4))+'</p><p class="desc">'+esc(p.short)+'</p><div class="meta"><span>MT5</span><span>XAUUSD</span></div><a class="button primary guide-link" data-detail="'+id+'" href="?lang='+lang+'&amp;product='+id+'">'+esc(recText(7))+'</a></div></article>';
 }).join('')+'</div></section>'
}
function guideMetric(value){return Object.entries(GUIDE_METRIC_TERMS[lang]||{}).reduce((str,[from,to])=>str.replaceAll(from,to),value)}
function backtestEvidence(id){
 const d=BT_REPORTS[id], l=BT_LABELS[lang]; if(!d||!l)return '';
 const cols=d.columns.map(c=>'<th scope="col">'+esc(c)+'</th>').join('');
 const table='<div class="table-wrap bt-table" dir="ltr"><table><thead><tr><th scope="col">Metric (JPY where applicable)</th>'+cols+'</tr></thead><tbody>'+d.rows.map(row=>'<tr><th scope="row">'+esc(row[0])+'</th>'+row.slice(1).map(v=>'<td>'+esc(v)+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>';
 const images=d.figures.map(([file,title])=>'<figure class="bt-figure" dir="ltr"><figcaption>'+esc(title)+'</figcaption><a class="bt-image-link" href="./'+esc(file)+'" target="_blank" rel="noopener noreferrer"><img src="./'+esc(file)+'" loading="lazy" decoding="async" alt="'+esc(title)+'"></a><a class="bt-open" href="./'+esc(file)+'" target="_blank" rel="noopener noreferrer">'+esc(l[2])+' ↗</a></figure>').join('');
 return '<section class="guide-section bt-section" id="backtest-report"><h3>'+esc(l[0])+'</h3><p>'+esc(l[1])+'</p><p class="bt-setup" dir="ltr" lang="en">'+esc(d.setup)+'</p>'+table+'<p dir="ltr" lang="en" class="bt-notes">'+esc(d.notes)+'</p><p class="guide-qualification">'+esc(l[3])+'</p><div class="bt-figures">'+images+'</div><p class="bt-source" dir="ltr">Source: <a href="'+esc(d.source)+'" target="_blank" rel="noopener noreferrer">'+esc(d.source)+'</a></p></section>';
}
function longGuide(p){
 const l=GUIDE_LABELS[lang],sections=GUIDE_COPY[lang]?.[p.id];
 if(!abroad()||!RECOMMENDED_IDS.includes(p.id)||!l||!sections)return '';
 const rows=GUIDE_RECORDS[p.id]||[];
 const note=GUIDE_FOOTER[lang]?.[p.id==='tickscalper'?0:p.id==='bulletgold'?1:2]||'';
 const table='<div class="guide-records table-wrap"><table><thead><tr><th>'+esc(l[5])+'</th><th>'+esc(l[6])+'</th><th>'+esc(l[7])+'</th><th>'+esc(l[8])+'</th></tr></thead><tbody>'+rows.map(([type,period,setup,value,metrics])=>'<tr><th><span class="guide-record-type">'+esc(type===14||type===15?l[17]+' · '+l[type]:l[type])+'</span><span>'+esc(guideMetric(period))+'</span></th><td>'+esc(guideMetric(setup))+'</td><td class="guide-result">'+esc(guideMetric(value))+'</td><td>'+esc(guideMetric(metrics))+'</td></tr>').join('')+'</tbody></table></div>';
 const evidence=p.id==='tickscalper'?link('https://www.myfxbook.com/members/reofx529/tickscalper/12142667',l[12],'button secondary')+link('https://www.youtube.com/watch?v=WlEW1jNvNIs',l[13],'button secondary'):p.id==='ash'?link(ASH_LIVE_URL,ASH_LIVE_LABEL[lang],'button secondary')+link('https://youtu.be/2Vyj46voX3M',l[13],'button secondary'):'';
 return '<article class="long-guide">'+trialMessage()+'<div class="guide-actions"><a class="button primary" href="'+TELEGRAM+'" target="_blank" rel="noopener noreferrer">'+esc(telegramApply())+'</a></div><section class="guide-section"><h3>'+esc(l[1])+'</h3><p>'+esc(sections[0])+'</p></section><section class="guide-section"><h3>'+esc(l[2])+'</h3><p>'+esc(sections[1])+'</p></section><section class="guide-section"><h3>'+esc(l[4])+'</h3>'+table+'<p class="guide-qualification">'+esc(note)+'</p><p class="guide-qualification">'+esc(l[9])+'</p>'+(evidence?'<div class="inline-actions guide-actions">'+evidence+'</div>':'')+'</section>'+backtestEvidence(p.id)+'<section class="guide-section"><h3>'+esc(l[3])+'</h3><p>'+esc(sections[2])+'</p></section><p class="guide-sources">'+esc(l[10])+': '+esc(GUIDE_SOURCES[p.id])+'</p></article>'
}
function partnerBanner(){
 const a=PARTNER_COPY[lang];if(!abroad()||!a)return '';
 return '<section class="container partner-banner" id="partners"><div class="partner-banner-inner"><div><p class="eyebrow">REO JAPAN · SUB-IB PARTNER</p><h2>'+esc(a.hero)+'</h2><p>'+esc(a.intro)+'</p></div><div class="partner-cta"><p>'+esc(a.lang)+'</p><a class="button primary" id="openPartner" href="?lang='+lang+'&amp;partner=1">'+esc(a.cta)+'</a></div></div></section>'
}
function openPartnerPage(){
 if(!abroad())return;
 const a=PARTNER_COPY[lang],dlg=$('details');detailId=null;
 const url=new URL(location.href);url.searchParams.delete('product');url.searchParams.set('lang',lang);url.searchParams.set('partner','1');history.replaceState(null,'',url);dlg.classList.add('expanded-guide');
 $('detailContent').innerHTML='<div class="partner-hero"><p class="eyebrow">REO JAPAN · SUB-IB PARTNER</p><h2>'+esc(a.title)+'</h2><p>'+esc(a.lead)+'</p>'+link(TELEGRAM,a.button,'button primary')+'</div><div class="detail-body partner-body"><section class="guide-section"><h3>'+esc(a.offer)+'</h3><p>'+esc(a.offerBody)+'</p><div class="partner-products">'+RECOMMENDED_IDS.map(id=>'<button type="button" class="record record-button" data-detail="'+id+'">'+esc(localeProducts.find(p=>p.id===id).name)+'</button>').join('')+'</div><h3>'+esc(a.brokers)+'</h3><div class="broker-list" dir="ltr">'+BROKERS.map(x=>'<span>'+x+'</span>').join('')+'</div></section><section class="guide-section"><h3>'+esc(a.role)+'</h3><p>'+esc(a.roleBody)+'</p></section><section class="guide-section"><h3>'+esc(a.stepsTitle)+'</h3><ol class="partner-steps">'+a.steps.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ol><p class="guide-qualification">'+esc(a.rules)+'</p></section>'+livePolicy()+contactPolicy(true)+'<div class="inline-actions">'+link(TELEGRAM,a.button,'button primary')+link(LINE,tc(3),'button ghost')+'</div></div>';
 if(!dlg.open)dlg.showModal();dlg.scrollTop=0;document.body.classList.add('modal-open');
}
function internationalShell(){
 const nav='<nav aria-label="'+esc(t('menu'))+'" id="nav"><a href="#products">'+esc(t('navProducts'))+'</a><a href="#membership">'+esc(t('navOffer'))+'</a><a href="#compare">'+esc(t('navCompare'))+'</a><a href="#records">'+esc(t('navRecords'))+'</a><a href="#partners">'+esc(PARTNER_COPY[lang].nav)+'</a></nav>';
 const header='<header class="header"><div class="container header-inner">'+logo()+nav+link(TELEGRAM,'Telegram','header-cta')+'<button class="menu" type="button" aria-controls="nav" aria-expanded="false" aria-label="'+esc(t('menu'))+'"><i></i><i></i></button></div></header>';
 const hero='<section class="hero"><div class="hero-image"></div><div class="container hero-inner"><div class="hero-content"><p class="eyebrow"><span class="gold-dot"></span> REO TRADING LAB</p><h1>'+esc(t('hero1'))+'<br><span>'+esc(t('hero2'))+'</span></h1><p class="hero-desc">'+esc(t('heroDesc'))+'</p><div class="hero-actions"><a class="button primary" href="#recommended">'+esc(recText(0))+'</a><a class="button ghost" href="#membership">'+esc(t('offerCta'))+'</a></div></div></div></section>';
 const entry=(c,icon,title,desc)=>'<button type="button" class="entry" data-filter="'+c+'"><span class="entry-icon">'+icon+'</span><span><b>'+esc(title)+'</b><small>'+esc(desc)+'</small></span></button>';
 const entryBand='<section class="entry-band"><div class="container entry-grid">'+entry('IB','IB',t('ibTitle'),t('ibDesc'))+entry('海外IB','IB',t('globalTitle'),t('globalDesc'))+entry('ゴゴジャン','G',t('gogoTitle'),t('gogoDesc'))+'</div></section>';
 const h=(title,desc='')=>'<div class="section-heading"><div><h2>'+esc(title)+'</h2>'+(desc?'<p>'+esc(desc)+'</p>':'')+'</div></div>';
 const cats=['すべて','IB','海外IB','ゴゴジャン','お問い合わせ','過去の提供商品'];
 const kinds=['すべて','EA','インジケーター','分析ツール','コピーツール','開発教材'];
 const products='<section class="section container" id="products">'+h(t('productsTitle'),t('productsDesc'))+'<div class="filter-area"><div class="tabs" id="channelTabs" aria-label="'+esc(t('channel'))+'">'+cats.map(c=>'<button class="tab" data-channel="'+c+'">'+esc(chLabel(c))+'</button>').join('')+'</div><div class="toolbar"><label class="search"><span aria-hidden="true">⌕</span><input id="query" type="search" placeholder="'+esc(t('search'))+'" aria-label="'+esc(t('search'))+'"></label><label class="select-wrapper"><span>'+esc(t('kind'))+'</span><select id="kind" aria-label="'+esc(t('kind'))+'">'+kinds.map(k=>'<option value="'+k+'">'+esc(k==='すべて'?t('all'):meta(k))+'</option>').join('')+'</select></label><div id="resultCount" aria-live="polite"></div></div></div><div class="product-grid" id="productGrid"></div><div class="load-more-wrap" id="loadMoreWrap" hidden><button type="button" class="button secondary" id="loadMore">'+esc(t('more'))+'</button></div><div id="empty" hidden>'+esc(t('empty'))+' <button class="button secondary" id="reset">'+esc(t('reset'))+'</button></div><p class="footnote">'+esc(t('productNote'))+'</p></section>';
 const steps=[1,2,3].map(i=>'<div><span class="step-num">'+i+'</span><h3>'+esc(t('step'+i))+'</h3><p>'+esc(t('step'+i+'Desc')+(i===1?' '+tc(0):''))+'</p></div>').join('');
 const offer='<section class="member-section" id="membership"><div class="container member-grid"><div class="member-main"><p class="eyebrow">'+esc(e('noMember'))+'</p><h2>'+esc(t('offerTitle'))+'</h2><p>'+esc(t('offerDesc'))+'</p><div class="broker-panel"><h3>'+esc(e('brokers'))+'</h3><div class="broker-list" dir="ltr">'+BROKERS.map(x=>'<span>'+x+'</span>').join('')+'</div><p>'+esc(e('brokerNote'))+'</p></div><p class="eligibility">'+esc(t('eligible'))+'</p>'+trialMessage()+contactPolicy(true)+'<div class="inline-actions">'+call(telegramApply())+link(LINE,tc(3),'button ghost')+'<button class="button ghost" data-filter="海外IB">'+esc(e('intlEA'))+'</button></div></div><div class="member-benefits steps">'+steps+'</div></div></section>';
 const compare='<section class="section container" id="compare">'+h(t('compareTitle'),t('compareDesc'))+'<div class="compare-controls">'+[1,2,3].map(i=>'<label>'+esc(t('item'+i))+'<select id="c'+i+'"></select></label>').join('')+'</div><div class="table-wrap"><table id="compareTable"></table></div><p class="footnote">'+esc(t('compareNote'))+'</p></section>';
 const records='<section class="section records-section" id="records"><div class="container">'+h(t('recordsTitle'),t('recordsDesc'))+'<div class="record-grid">'+['bulletgold','ash','tickscalper','reotra'].map(id=>{const p=localeProducts.find(x=>x.id===id);if(id==='ash')return '<article class="record"><span class="small-label">'+esc(t('backtest'))+'</span><h3>'+esc(p.name)+'</h3><p>'+esc(p.short)+'</p>'+detailButton(id,t('recordsBtn'),'button secondary')+link(ASH_LIVE_URL,ASH_LIVE_LABEL[lang],'button secondary')+'</article>';return '<button type="button" class="record record-button" data-detail="'+id+'"><span class="small-label">'+esc(t('backtest'))+'</span><h3>'+esc(p.name)+'</h3><p>'+esc(p.short)+'</p><span class="text-link">'+esc(t('recordsBtn'))+'</span></button>'}).join('')+'</div><p class="footnote">'+esc(e('recordsSummary'))+'</p></div></section>';
 const faq='<section class="section container" id="guide">'+h(t('guideTitle'))+'<div class="faq">'+[1,2,3,4,5].map(i=>'<details><summary>'+esc(t('faq'+i))+'</summary><p>'+esc(t('ans'+i)+(i===3?' '+e('brokerNote'):''))+'</p></details>').join('')+'<details><summary>'+esc(LIVE_POLICY[lang][2])+'</summary><p>'+esc(LIVE_POLICY[lang][1])+'</p></details></div></section>';
 const manuals='<section class="manual-section"><div class="container manual-inner"><h2>'+esc(e('manualTitle'))+'</h2><p>'+esc(e('manualIntro'))+'</p><div class="manual-grid"><div><span class="manual-icon" aria-hidden="true">PDF</span><p>'+esc(e('manualPdf'))+'</p></div><div><span class="manual-icon" aria-hidden="true">AI</span><p>'+esc(e('manualParams'))+'</p></div></div><p class="footnote">'+esc(e('manualCheck'))+'</p></div></section>';
 const contact='<section class="contact"><div class="container contact-inner"><div><h2>'+esc(t('contactTitle'))+'</h2><p>'+esc(t('contactDesc'))+'</p>'+contactPolicy(true)+'</div><div class="inline-actions">'+call(tc(2))+link(LINE,tc(3),'button ghost')+'</div></div></section>';
 const footer='<footer><div class="container"><div class="footer-main"><div>'+logo()+'<p>EA · Indicators · Trading tools</p></div><div class="footer-links">'+link(TELEGRAM,'Telegram · '+TELEGRAM_HANDLE,'')+link('https://www.gogojungle.co.jp/users/677082','GogoJungle','')+link(LINE,tc(3),'')+'</div></div><div class="risk"><strong>'+esc(t('riskTitle'))+'</strong><p>'+esc(t('riskBody'))+'</p><p>'+esc(t('updated'))+'</p></div><div class="copyright">© REO Trading Lab</div></div></footer>';
 return header+'<main id="top">'+languageBand()+hero+recommendations()+partnerBanner()+entryBand+products+offer+compare+records+faq+manuals+contact+'</main>'+footer+'<dialog id="details" aria-label="'+esc(t('details'))+'"><button class="close" id="close" aria-label="'+esc(t('close'))+'">×</button><div id="detailContent"></div></dialog>';
}
const BANNERS = {
  tickscalper: [1,0,'TickScalper','ゴールド専用 スキャルピングEA'],
  bulletgold: [1,1,'BulletGold','ゴールド専用 短期売買EA'],
  reotra: [1,2,'Reotora AI','AI搭載・非ナンピンEA'],
  ash: [1,3,'AI Scalper|Hedge','AI搭載 ヘッジ型EA'],
  asg: [1,4,'AI Scalper|GOLD','ゴールド専用インジケーター'],
  aegis: [1,5,'AEGIS','AI環境認識・微裁量EA'],
  yomitore: [1,6,'よみトレ','AI相場分析ツール'],
  mtw: [1,7,'Million|Trader Watch','トレーダー監視・コピーシステム'],
  revy: [1,8,'Revy','ゴールド トレンドフォローEA'],
  trendshift: [2,0,'AI_TrendShift','トレンドフォロー 支援ツール'],
  entry: [2,1,'Entry Bands|+ Entry Gauge|+ Signalマトリックス','裁量トレード 環境認識ツール'],
  rcisign: [2,2,'RCI Sign','MT4 サインインジケーター'],
  fibovwap: [2,3,'FiboVWAP','レジサポ・VWAP分析'],
  tickspike: [2,4,'TickSpike','価格差・時間差 分析ツール'],
  latency: [2,5,'レイテンシー|アービトラージ','取引所価格差 インジケーター'],
  line: [2,6,'MT5|ラインツール','チャート分析用インジケーター'],
  ml: [2,7,'AI機械学習EA','機械学習型 自動売買'],
  reogold: [2,8,'レオゴールド','EAソースコード'],
  rw: [1,4,'RW.Signal','裁量トレード用サインツール'],
  multi: [1,0,'MULTI TRADER','複数通貨向け 自動売買EA'],
  genius: [1,5,'GeniusTRADER','FX自動売買EA'],
  zerity: [2,1,'ZERITY-SIGNAL','裁量トレード用サインツール'],
  rts: [2,2,'RTS・RS2','裁量売買サインツール'],
  'zerity-ea': [2,7,'Zerity','オリジナル自動売買EA'],
  tfield: [1,8,'T-field','トレンドフォローEA']
};
function tags(p){return p.channels.map(c=>'<span class="tag '+(c==='IB'||c==='海外IB'?'is-ib':c==='メンバーシップ'?'is-member':c==='ゴゴジャン'?'is-gogo':'')+'">'+esc(chLabel(c))+'</span>').join('')}
function cover(p,large=false){
 const [sheet,index,originalTitle,originalLabel]=BANNERS[p.id]||[1,0,p.name,p.kind];
 const name=abroad()?(INTL_NAMES[p.id]||originalTitle):originalTitle;
 const label=abroad()?p.style:originalLabel;
 const pos=(index%3)*50+'% '+Math.floor(index/3)*50+'%';
 const long=name.length>20||name.split('|').length>2||p.id==='latency';
 return '<div class="cover product-banner '+esc(p.color)+(large?' detail-cover':'')+(long?' banner-long':'')+'" aria-hidden="true"><div class="banner-art" style="background-image:url(./product-art-'+sheet+'.png);background-position:'+pos+'"></div><div class="banner-shade"></div><div class="banner-copy"><div class="banner-wordmark" dir="ltr"><i></i> REO TRADING LAB</div><div class="banner-name" dir="auto">'+name.split('|').map(esc).join('<br>')+'</div><div class="banner-label" dir="auto">'+esc(label)+'</div></div>'+(isArchive(p)?'<span class="banner-archive">'+esc(t('archive'))+'</span>':'')+'</div>';
}
function card(p){return '<article class="product-card">'+cover(p)+'<div class="card-content"><div class="tags">'+tags(p)+'</div><h3 dir="auto">'+esc(p.name)+'</h3>'+(p.kana?'<p class="product-kana">'+esc(p.kana)+'</p>':'')+'<p class="desc">'+esc(p.short)+'</p><div class="meta"><span>'+esc(p.kind)+'</span><span>'+esc(p.market)+'</span><span>'+esc(p.platform)+'</span></div>'+detailButton(p.id,t('productDetails'),'detail-btn')+'</div></article>'}
function render(){
 const q=$('query').value.trim().toLowerCase(),kind=$('kind').value;
 const ps=localeProducts.filter(p=>(channel==='すべて'||p.channels.includes(channel)||(abroad()&&channel==='IB'&&p.channels.includes('海外IB')))&&(kind==='すべて'||(p.kindId||p.kind)===kind)&&(!q||[p.name,p.kana,p.kind,p.market,p.platform,p.style,p.short,p.detail,...p.channels,...p.channels.map(chLabel)].join(' ').toLowerCase().includes(q)));
 $('productGrid').innerHTML=ps.slice(0,limit).map(card).join('');
 $('resultCount').textContent=ps.length+(lang==='ja'||lang==='zh'?'':' ')+t('result');
 $('loadMoreWrap').hidden=ps.length<=limit;$('empty').hidden=ps.length>0;
 document.querySelectorAll('.tab').forEach(x=>{x.classList.toggle('active',x.dataset.channel===channel);x.setAttribute('aria-pressed',String(x.dataset.channel===channel))});
}
function filter(c,scroll=false){channel=c;limit=9;$('query').value='';$('kind').value='すべて';render();if(scroll)document.querySelector('#products').scrollIntoView({behavior:'smooth',block:'start'})}
function details(id){
 const p=localeProducts.find(p=>p.id===id);if(!p)return;
 detailId=id;
 const dlg=$('details');dlg.classList.toggle('expanded-guide',abroad()&&RECOMMENDED_IDS.includes(id));
 if(abroad()){const url=new URL(location.href);url.searchParams.set('lang',lang);url.searchParams.delete('partner');url.searchParams.set('product',id);history.replaceState(null,'',url)}
 const info=((abroad()&&(p.channels.includes('IB')||p.channels.includes('海外IB')))?'<div class="detail-brokers"><strong>'+esc(e('brokers'))+'</strong><div class="broker-list" dir="ltr">'+BROKERS.map(x=>'<span>'+x+'</span>').join('')+'</div><p>'+esc(e('brokerNote'))+'</p></div>':'');
 $('detailContent').innerHTML=cover(p,true)+'<div class="detail-body"><div class="tags">'+tags(p)+'</div><h2 dir="auto">'+esc(p.name)+'</h2>'+(p.kana?'<p class="product-kana">'+esc(p.kana)+'</p>':'')+'<p class="lead">'+esc(p.short)+'</p>'+(p.id==='ash'?'<div class="inline-actions ash-live-record">'+link(ASH_LIVE_URL,ASH_LIVE_LABEL[lang],'button secondary')+'</div>':'')+'<div class="detail-spec">'+[['type','kind'],['market','market'],['platform','platform']].map(([k,field])=>'<div><small>'+esc(t(k))+'</small><b>'+esc(p[field])+'</b></div>').join('')+'</div><h3>'+esc(t('features'))+'</h3>'+((abroad()&&RECOMMENDED_IDS.includes(p.id))?longGuide(p):'<p>'+esc(p.detail)+'</p>'+(abroad()&&p.kindId==='EA'&&!isArchive(p)?trialMessage():''))+'<h3>'+esc(t('conditions'))+'</h3><p>'+esc(p.conditions)+'</p>'+info+'<h3>'+esc(t('risk'))+'</h3><p class="detail-risk">'+esc(p.risk)+'</p>'+(abroad()?contactPolicy(false):'')+'<div class="detail-links">'+p.links.map((l,i)=>link(l[1],l[0],'button '+(i===0?'primary':'secondary'))).join('')+'</div>'+(!isArchive(p)?'<button class="text-link compare-add" data-compare="'+p.id+'">'+esc(t('addCompare'))+'</button>':'')+'</div>';
 if(!dlg.open)dlg.showModal();dlg.scrollTop=0;document.body.classList.add('modal-open');
}
function clearProductURL(){const url=new URL(location.href);if(url.searchParams.has('product')||url.searchParams.has('partner')){url.searchParams.delete('product');url.searchParams.delete('partner');history.replaceState(null,'',url)}}
function closeDetails(){if($('details')?.open)$('details').close();detailId=null;clearProductURL();document.body.classList.remove('modal-open')}
function compare(){
 const ids=['c1','c2','c3'].map(id=>$(id).value).filter(Boolean),p=[...new Set(ids)].map(id=>localeProducts.find(v=>v.id===id)).filter(Boolean);
 const rows=[['type','kind'],['market','market'],['platform','platform'],['style','style'],['channel','channels'],['risk','risk']];
 $('compareTable').innerHTML='<thead><tr><th>'+esc(t('compareItem'))+'</th>'+p.map(x=>'<th><button class="table-name" data-detail="'+x.id+'">'+esc(x.name)+'</button></th>').join('')+'</tr></thead><tbody>'+rows.map(([k,f])=>'<tr><th>'+esc(t(k))+'</th>'+p.map(x=>'<td>'+esc(Array.isArray(x[f])?x[f].map(chLabel).join(' / '):x[f])+'</td>').join('')+'</tr>').join('')+'</tbody>';
}
function setLanguage(code,{persist=true}={}){
 if(!LANGS.some(x=>x[0]===code))code='ja';
 const oldDetail=detailId;closeDetails();lang=code;channel='すべて';limit=9;
 document.documentElement.lang=lang==='zh'?'zh-Hans':lang;document.documentElement.dir=lang==='ar'?'rtl':'ltr';
 document.title='REO Trading Lab | '+(lang==='ja'?'EA・インジケーター・トレードツール':t('productsTitle'));
 if(persist){try{localStorage.setItem(STORE,lang)}catch{};const url=new URL(location.href);url.searchParams.set('lang',lang);history.replaceState(null,'',url)}
 localeProducts=PRODUCTS.map(transform);
 $('site').innerHTML=abroad()?internationalShell():jaMarkup;
 if(!abroad()){const hero=document.querySelector('.hero');hero.insertAdjacentHTML('beforebegin',languageBand());hero.insertAdjacentHTML('afterend',spotlight())}
 const opts=localeProducts.filter(p=>!isArchive(p)).map(p=>'<option value="'+p.id+'">'+esc(p.name)+'</option>').join('');
 ['c1','c2','c3'].forEach((id,i)=>{$(id).innerHTML=(i===2?'<option value="">'+esc(t('none'))+'</option>':'')+opts;$(id).value=(abroad()?RECOMMENDED_IDS:['tickscalper','bulletgold','ash'])[i]});
 $('details').addEventListener('close',()=>{document.body.classList.remove('modal-open');detailId=null;clearProductURL()});
 render();compare();
 if(oldDetail)details(oldDetail);
}
document.addEventListener('click',ev=>{
 const target=ev.target.closest('[data-lang],[data-channel],[data-filter],[data-detail],[data-compare],#loadMore,#reset,#close,#openPartner,.menu,#nav a');
 if(!target){if(ev.target===$('details'))closeDetails();return}
 if(target.dataset.lang){setLanguage(target.dataset.lang);document.querySelector('.language-band').scrollIntoView({block:'start'});return}
 if(target.dataset.channel)filter(target.dataset.channel);
 if(target.dataset.filter)filter(target.dataset.filter,true);
 if(target.dataset.detail){ev.preventDefault();details(target.dataset.detail)}
 if(target.dataset.compare){$('c1').value=target.dataset.compare;compare();closeDetails();document.querySelector('#compare').scrollIntoView({behavior:'smooth'})}
 if(target.id==='loadMore'){limit+=9;render()}
 if(target.id==='reset')filter('すべて');
 if(target.id==='openPartner'){ev.preventDefault();openPartnerPage()}
 if(target.id==='close')closeDetails();
 if(target.classList.contains('menu')){const expanded=target.getAttribute('aria-expanded')==='true';target.setAttribute('aria-expanded',String(!expanded));$('nav').classList.toggle('open',!expanded)}
 if(target.matches('#nav a')){document.querySelector('.menu').setAttribute('aria-expanded','false');$('nav').classList.remove('open')}
});
document.addEventListener('input',ev=>{if(ev.target.id==='query'){limit=9;render()}});
document.addEventListener('change',ev=>{if(ev.target.id==='kind'){limit=9;render()}if(['c1','c2','c3'].includes(ev.target.id))compare()});
let initial='ja';try{initial=new URLSearchParams(location.search).get('lang')||localStorage.getItem(STORE)||'ja'}catch{}
const initialParams=new URLSearchParams(location.search),initialProduct=initialParams.get('product'),initialPartner=initialParams.get('partner');
setLanguage(initial,{persist:false});
if(initialProduct&&abroad())details(initialProduct);else if(initialPartner==='1'&&abroad())openPartnerPage();
