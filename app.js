const $=id=>document.getElementById(id);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const jaMarkup=$('site').innerHTML;
const STORE='reo-preferred-language';
const X='https://x.com/reo_fxEA';
const TELEGRAM='https://t.me/reo_fxea';
const TELEGRAM_NAME='Reo JAPAN';
const TELEGRAM_HANDLE='@reo_fxea';
const OVERSEAS_CONTACT={
 en:['International customers must contact Reo JAPAN via Telegram.','If you are in Thailand or a Chinese-speaking user and can use LINE, you may contact us via LINE instead.','Contact via Telegram','LINE (if available)'],
 zh:['海外用户请务必通过 Telegram 联系 Reo JAPAN。','泰国用户或会使用 LINE 的中文用户也可以通过 LINE 联系我们。','通过 Telegram 联系','LINE（可使用者）'],
 th:['ลูกค้าต่างประเทศต้องติดต่อ Reo JAPAN ผ่าน Telegram','ผู้ใช้ในประเทศไทยหรือผู้ใช้ภาษาจีนที่สามารถใช้ LINE ได้ สามารถติดต่อผ่าน LINE แทนได้','ติดต่อผ่าน Telegram','LINE (หากใช้งานได้)'],
 es:['Los clientes internacionales deben contactar a Reo JAPAN por Telegram.','Si estás en Tailandia o eres usuario de habla china y puedes usar LINE, también puedes contactarnos por LINE.','Contactar por Telegram','LINE (si está disponible)'],
 pt:['Clientes internacionais devem entrar em contato com Reo JAPAN pelo Telegram.','Se você estiver na Tailândia ou for um usuário de língua chinesa e puder usar o LINE, também poderá nos contatar pelo LINE.','Contato pelo Telegram','LINE (se disponível)'],
 ar:['يجب على العملاء الدوليين التواصل مع Reo JAPAN عبر Telegram.','يمكن للمستخدمين في تايلاند أو الناطقين بالصينية ممن يستطيعون استخدام LINE التواصل معنا عبر LINE بدلاً من ذلك.','التواصل عبر Telegram','LINE (إن كان متاحاً)']
};
const tc=i=>OVERSEAS_CONTACT[lang]?.[i]||'';
const BROKERS=['XM','HFM','XS','Titan FX'];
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
function internationalShell(){
 const nav='<nav aria-label="'+esc(t('menu'))+'" id="nav"><a href="#products">'+esc(t('navProducts'))+'</a><a href="#membership">'+esc(t('navOffer'))+'</a><a href="#compare">'+esc(t('navCompare'))+'</a><a href="#records">'+esc(t('navRecords'))+'</a></nav>';
 const header='<header class="header"><div class="container header-inner">'+logo()+nav+link(TELEGRAM,'Telegram','header-cta')+'<button class="menu" type="button" aria-controls="nav" aria-expanded="false" aria-label="'+esc(t('menu'))+'"><i></i><i></i></button></div></header>';
 const hero='<section class="hero"><div class="hero-image"></div><div class="container hero-inner"><div class="hero-content"><p class="eyebrow"><span class="gold-dot"></span> REO TRADING LAB</p><h1>'+esc(t('hero1'))+'<br><span>'+esc(t('hero2'))+'</span></h1><p class="hero-desc">'+esc(t('heroDesc'))+'</p><div class="hero-actions"><a class="button primary" href="#products">'+esc(t('browse'))+'</a><a class="button ghost" href="#membership">'+esc(t('offerCta'))+'</a></div></div></div></section>';
 const entry=(c,icon,title,desc)=>'<button type="button" class="entry" data-filter="'+c+'"><span class="entry-icon">'+icon+'</span><span><b>'+esc(title)+'</b><small>'+esc(desc)+'</small></span></button>';
 const entryBand='<section class="entry-band"><div class="container entry-grid">'+entry('IB','IB',t('ibTitle'),t('ibDesc'))+entry('海外IB','IB',t('globalTitle'),t('globalDesc'))+entry('ゴゴジャン','G',t('gogoTitle'),t('gogoDesc'))+'</div></section>';
 const h=(title,desc='')=>'<div class="section-heading"><div><h2>'+esc(title)+'</h2>'+(desc?'<p>'+esc(desc)+'</p>':'')+'</div></div>';
 const cats=['すべて','IB','海外IB','ゴゴジャン','お問い合わせ','過去の提供商品'];
 const kinds=['すべて','EA','インジケーター','分析ツール','コピーツール','開発教材'];
 const products='<section class="section container" id="products">'+h(t('productsTitle'),t('productsDesc'))+'<div class="filter-area"><div class="tabs" id="channelTabs" aria-label="'+esc(t('channel'))+'">'+cats.map(c=>'<button class="tab" data-channel="'+c+'">'+esc(chLabel(c))+'</button>').join('')+'</div><div class="toolbar"><label class="search"><span aria-hidden="true">⌕</span><input id="query" type="search" placeholder="'+esc(t('search'))+'" aria-label="'+esc(t('search'))+'"></label><label class="select-wrapper"><span>'+esc(t('kind'))+'</span><select id="kind" aria-label="'+esc(t('kind'))+'">'+kinds.map(k=>'<option value="'+k+'">'+esc(k==='すべて'?t('all'):meta(k))+'</option>').join('')+'</select></label><div id="resultCount" aria-live="polite"></div></div></div><div class="product-grid" id="productGrid"></div><div class="load-more-wrap" id="loadMoreWrap" hidden><button type="button" class="button secondary" id="loadMore">'+esc(t('more'))+'</button></div><div id="empty" hidden>'+esc(t('empty'))+' <button class="button secondary" id="reset">'+esc(t('reset'))+'</button></div><p class="footnote">'+esc(t('productNote'))+'</p></section>';
 const steps=[1,2,3].map(i=>'<div><span class="step-num">'+i+'</span><h3>'+esc(t('step'+i))+'</h3><p>'+esc(t('step'+i+'Desc')+(i===1?' '+tc(0):''))+'</p></div>').join('');
 const offer='<section class="member-section" id="membership"><div class="container member-grid"><div class="member-main"><p class="eyebrow">'+esc(e('noMember'))+'</p><h2>'+esc(t('offerTitle'))+'</h2><p>'+esc(t('offerDesc'))+'</p><div class="broker-panel"><h3>'+esc(e('brokers'))+'</h3><div class="broker-list" dir="ltr">'+BROKERS.map(x=>'<span>'+x+'</span>').join('')+'</div><p>'+esc(e('brokerNote'))+'</p></div><p class="eligibility">'+esc(t('eligible'))+'</p>'+contactPolicy(true)+'<div class="inline-actions">'+call(telegramApply())+link(LINE,tc(3),'button ghost')+'<button class="button ghost" data-filter="海外IB">'+esc(e('intlEA'))+'</button></div></div><div class="member-benefits steps">'+steps+'</div></div></section>';
 const compare='<section class="section container" id="compare">'+h(t('compareTitle'),t('compareDesc'))+'<div class="compare-controls">'+[1,2,3].map(i=>'<label>'+esc(t('item'+i))+'<select id="c'+i+'"></select></label>').join('')+'</div><div class="table-wrap"><table id="compareTable"></table></div><p class="footnote">'+esc(t('compareNote'))+'</p></section>';
 const records='<section class="section records-section" id="records"><div class="container">'+h(t('recordsTitle'),t('recordsDesc'))+'<div class="record-grid">'+['bulletgold','reotra','tickscalper'].map(id=>{const p=localeProducts.find(x=>x.id===id);return '<button type="button" class="record record-button" data-detail="'+id+'"><span class="small-label">'+esc(id==='tickscalper'?t('live'):t('backtest'))+'</span><h3>'+esc(p.name)+'</h3><p>'+esc(p.short)+'</p><span class="text-link">'+esc(t('recordsBtn'))+'</span></button>'}).join('')+'</div><p class="footnote">'+esc(e('recordsSummary'))+'</p></div></section>';
 const faq='<section class="section container" id="guide">'+h(t('guideTitle'))+'<div class="faq">'+[1,2,3,4,5].map(i=>'<details><summary>'+esc(t('faq'+i))+'</summary><p>'+esc(t('ans'+i)+(i===3?' '+e('brokerNote'):''))+'</p></details>').join('')+'</div></section>';
 const manuals='<section class="manual-section"><div class="container manual-inner"><h2>'+esc(e('manualTitle'))+'</h2><p>'+esc(e('manualIntro'))+'</p><div class="manual-grid"><div><span class="manual-icon" aria-hidden="true">PDF</span><p>'+esc(e('manualPdf'))+'</p></div><div><span class="manual-icon" aria-hidden="true">AI</span><p>'+esc(e('manualParams'))+'</p></div></div><p class="footnote">'+esc(e('manualCheck'))+'</p></div></section>';
 const contact='<section class="contact"><div class="container contact-inner"><div><h2>'+esc(t('contactTitle'))+'</h2><p>'+esc(t('contactDesc'))+'</p>'+contactPolicy(true)+'</div><div class="inline-actions">'+call(tc(2))+link(LINE,tc(3),'button ghost')+'</div></div></section>';
 const footer='<footer><div class="container"><div class="footer-main"><div>'+logo()+'<p>EA · Indicators · Trading tools</p></div><div class="footer-links">'+link(TELEGRAM,'Telegram · '+TELEGRAM_HANDLE,'')+link('https://www.gogojungle.co.jp/users/677082','GogoJungle','')+link(LINE,tc(3),'')+'</div></div><div class="risk"><strong>'+esc(t('riskTitle'))+'</strong><p>'+esc(t('riskBody'))+'</p><p>'+esc(t('updated'))+'</p></div><div class="copyright">© REO Trading Lab</div></div></footer>';
 return header+'<main id="top">'+languageBand()+hero+spotlight()+entryBand+products+offer+compare+records+faq+manuals+contact+'</main>'+footer+'<dialog id="details" aria-label="'+esc(t('details'))+'"><button class="close" id="close" aria-label="'+esc(t('close'))+'">×</button><div id="detailContent"></div></dialog>';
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
 const info=((abroad()&&(p.channels.includes('IB')||p.channels.includes('海外IB')))?'<div class="detail-brokers"><strong>'+esc(e('brokers'))+'</strong><div class="broker-list" dir="ltr">'+BROKERS.map(x=>'<span>'+x+'</span>').join('')+'</div><p>'+esc(e('brokerNote'))+'</p></div>':'');
 $('detailContent').innerHTML=cover(p,true)+'<div class="detail-body"><div class="tags">'+tags(p)+'</div><h2 dir="auto">'+esc(p.name)+'</h2>'+(p.kana?'<p class="product-kana">'+esc(p.kana)+'</p>':'')+'<p class="lead">'+esc(p.short)+'</p><div class="detail-spec">'+[['type','kind'],['market','market'],['platform','platform']].map(([k,field])=>'<div><small>'+esc(t(k))+'</small><b>'+esc(p[field])+'</b></div>').join('')+'</div><h3>'+esc(t('features'))+'</h3><p>'+esc(p.detail)+'</p><h3>'+esc(t('conditions'))+'</h3><p>'+esc(p.conditions)+'</p>'+info+'<h3>'+esc(t('risk'))+'</h3><p class="detail-risk">'+esc(p.risk)+'</p>'+(abroad()?contactPolicy(false):'')+'<div class="detail-links">'+p.links.map((l,i)=>link(l[1],l[0],'button '+(i===0?'primary':'secondary'))).join('')+'</div>'+(!isArchive(p)?'<button class="text-link compare-add" data-compare="'+p.id+'">'+esc(t('addCompare'))+'</button>':'')+'</div>';
 if(!$('details').open)$('details').showModal();document.body.classList.add('modal-open');
}
function closeDetails(){if($('details')?.open)$('details').close();detailId=null;document.body.classList.remove('modal-open')}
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
 ['c1','c2','c3'].forEach((id,i)=>{$(id).innerHTML=(i===2?'<option value="">'+esc(t('none'))+'</option>':'')+opts;$(id).value=['tickscalper','bulletgold','ash'][i]});
 $('details').addEventListener('close',()=>{document.body.classList.remove('modal-open');detailId=null});
 render();compare();
 if(oldDetail)details(oldDetail);
}
document.addEventListener('click',ev=>{
 const target=ev.target.closest('[data-lang],[data-channel],[data-filter],[data-detail],[data-compare],#loadMore,#reset,#close,.menu,#nav a');
 if(!target){if(ev.target===$('details'))closeDetails();return}
 if(target.dataset.lang){setLanguage(target.dataset.lang);document.querySelector('.language-band').scrollIntoView({block:'start'});return}
 if(target.dataset.channel)filter(target.dataset.channel);
 if(target.dataset.filter)filter(target.dataset.filter,true);
 if(target.dataset.detail)details(target.dataset.detail);
 if(target.dataset.compare){$('c1').value=target.dataset.compare;compare();closeDetails();document.querySelector('#compare').scrollIntoView({behavior:'smooth'})}
 if(target.id==='loadMore'){limit+=9;render()}
 if(target.id==='reset')filter('すべて');
 if(target.id==='close')closeDetails();
 if(target.classList.contains('menu')){const expanded=target.getAttribute('aria-expanded')==='true';target.setAttribute('aria-expanded',String(!expanded));$('nav').classList.toggle('open',!expanded)}
 if(target.matches('#nav a')){document.querySelector('.menu').setAttribute('aria-expanded','false');$('nav').classList.remove('open')}
});
document.addEventListener('input',ev=>{if(ev.target.id==='query'){limit=9;render()}});
document.addEventListener('change',ev=>{if(ev.target.id==='kind'){limit=9;render()}if(['c1','c2','c3'].includes(ev.target.id))compare()});
let initial='ja';try{initial=new URLSearchParams(location.search).get('lang')||localStorage.getItem(STORE)||'ja'}catch{}
setLanguage(initial,{persist:false});
