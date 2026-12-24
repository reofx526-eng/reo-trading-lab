const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let channel='すべて', limit=9;
const tags=p=>p.channels.map(c=>'<span class="tag '+(c==='IB'?'is-ib':c==='メンバーシップ'?'is-member':c==='ゴゴジャン'?'is-gogo':'')+'">'+esc(c)+'</span>').join('');
// Each product has a coordinated banner; the artwork is illustrative, not performance data.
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
function cover(p,large=false){
  const [sheet,index,title,label] = BANNERS[p.id] || [1,0,p.name,p.kind];
  const pos = (index%3)*50+'% '+Math.floor(index/3)*50+'%';
  const titleHtml=title.split('|').map(esc).join('<br>');
  const long=(title.length>20||title.split('|').length>2||p.id==='latency')?' banner-long':'';
  return '<div class="cover product-banner '+esc(p.color)+(large?' detail-cover':'')+long+'" aria-hidden="true">'+
    '<div class="banner-art" style="background-image:url(./product-art-'+sheet+'.png);background-position:'+pos+'"></div>'+
    '<div class="banner-shade"></div><div class="banner-copy">'+
    '<div class="banner-wordmark"><i></i> REO TRADING LAB</div>'+
    '<div class="banner-name">'+titleHtml+'</div><div class="banner-label">'+esc(label)+'</div></div>'+
    (p.channels.includes('過去の提供商品')?'<span class="banner-archive">ARCHIVE</span>':'')+
    '</div>';
}
function card(p){return '<article class="product-card">'+cover(p)+'<div class="card-content"><div class="tags">'+tags(p)+'</div><h3>'+esc(p.name)+'</h3><p class="product-kana">'+esc(p.kana)+'</p><p class="desc">'+esc(p.short)+'</p><div class="meta"><span>'+esc(p.kind)+'</span><span>'+esc(p.market)+'</span><span>'+esc(p.platform)+'</span></div><button class="detail-btn" data-detail="'+p.id+'">商品詳細を見る</button></div></article>'}
function render(){const q=$('query').value.trim().toLowerCase(),kind=$('kind').value;const ps=PRODUCTS.filter(p=>(channel==='すべて'||p.channels.includes(channel))&&(kind==='すべて'||p.kind===kind)&&(!q||[p.name,p.kana,p.kind,p.market,p.platform,p.style,p.short,...p.channels].join(' ').toLowerCase().includes(q)));$('productGrid').innerHTML=ps.slice(0,limit).map(card).join('');$('resultCount').textContent=ps.length+'件の商品';$('loadMoreWrap').hidden=ps.length<=limit;$('empty').hidden=ps.length>0;document.querySelectorAll('.tab').forEach(t=>{t.classList.toggle('active',t.dataset.channel===channel);t.setAttribute('aria-pressed',String(t.dataset.channel===channel))});}
function filter(c,scroll=false){channel=c;limit=9;$('query').value='';$('kind').value='すべて';render();if(scroll)document.querySelector('#products').scrollIntoView({behavior:'smooth',block:'start'})}
function details(id){const p=PRODUCTS.find(p=>p.id===id);if(!p)return;$('detailContent').innerHTML=cover(p,true)+'<div class="detail-body"><div class="tags">'+tags(p)+'</div><h2>'+esc(p.name)+'</h2><p class="product-kana">'+esc(p.kana)+'</p><p class="lead">'+esc(p.short)+'</p><div class="detail-spec"><div><small>種類</small><b>'+esc(p.kind)+'</b></div><div><small>対応市場</small><b>'+esc(p.market)+'</b></div><div><small>環境</small><b>'+esc(p.platform)+'</b></div></div><h3>商品の特徴</h3><p>'+esc(p.detail)+'</p><h3>提供・利用条件</h3><p>'+esc(p.conditions)+'</p><h3>運用上の注意</h3><p class="detail-risk">'+esc(p.risk)+'</p><div class="detail-links">'+p.links.map((l,i)=>'<a class="button '+(i===0?'primary':'secondary')+'" href="'+esc(l[1])+'" target="_blank" rel="noopener">'+esc(l[0])+'</a>').join('')+'</div><button class="text-link compare-add" data-compare="'+p.id+'">この商品を比較する</button></div>';$('details').showModal();document.body.classList.add('modal-open')}
function closeDetails(){$('details').close();document.body.classList.remove('modal-open')}
function compare(){const ids=['c1','c2','c3'].map(id=>$(id).value).filter(Boolean);const unique=[...new Set(ids)];const p=unique.map(id=>PRODUCTS.find(i=>i.id===id)).filter(Boolean);const rows=[['商品タイプ','kind'],['対象市場','market'],['対応環境','platform'],['運用スタイル','style'],['提供方法','channels'],['主な運用上の注意','risk']];$('compareTable').innerHTML='<thead><tr><th>比較項目</th>'+p.map(x=>'<th><button class="table-name" data-detail="'+x.id+'">'+esc(x.name)+'</button></th>').join('')+'</tr></thead><tbody>'+rows.map(r=>'<tr><th>'+r[0]+'</th>'+p.map(x=>'<td>'+esc(Array.isArray(x[r[1]])?x[r[1]].join(' / '):x[r[1]])+'</td>').join('')+'</tr>').join('')+'</tbody>'}
document.addEventListener('click',e=>{const t=e.target.closest('[data-channel],[data-filter],[data-detail],[data-compare]');if(!t)return;if(t.dataset.channel)filter(t.dataset.channel);if(t.dataset.filter)filter(t.dataset.filter,true);if(t.dataset.detail)details(t.dataset.detail);if(t.dataset.compare){$('c1').value=t.dataset.compare;compare();closeDetails();document.querySelector('#compare').scrollIntoView({behavior:'smooth'})}});
$('query').addEventListener('input',()=>{limit=9;render()});$('kind').addEventListener('change',()=>{limit=9;render()});$('loadMore').addEventListener('click',()=>{limit+=9;render()});$('reset').addEventListener('click',()=>filter('すべて'));$('close').addEventListener('click',closeDetails);$('details').addEventListener('click',e=>{if(e.target===$('details'))closeDetails()});$('details').addEventListener('close',()=>document.body.classList.remove('modal-open'));
const opts=PRODUCTS.filter(p=>!p.channels.includes('過去の提供商品')).map(p=>'<option value="'+p.id+'">'+esc(p.name)+'</option>').join('');
['c1','c2','c3'].forEach((id,i)=>{$(id).innerHTML=(i===2?'<option value="">比較しない</option>':'')+opts;$(id).value=['tickscalper','bulletgold','ash'][i];$(id).addEventListener('change',compare)});
const menu=document.querySelector('.menu');menu.addEventListener('click',()=>{const expanded=menu.getAttribute('aria-expanded')==='true';menu.setAttribute('aria-expanded',String(!expanded));$('nav').classList.toggle('open',!expanded)});$('nav').addEventListener('click',e=>{if(e.target.tagName==='A'){menu.setAttribute('aria-expanded','false');$('nav').classList.remove('open')}});
render();compare();
