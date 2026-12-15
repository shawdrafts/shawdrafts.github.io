(function(){
var q=new URLSearchParams(location.search);
var slug=q.get('service')||'logo-design', n=Math.max(1,Math.min(5,parseInt(q.get('sample')||'1',10)));
var arr=(window.SD_SAMPLES||{})[slug]||[];
var a=arr[n-1]||arr[0]; if(!a){document.getElementById('demo-root').innerHTML='<p>Sample not found. <a href="/samples/">Browse samples</a></p>';return;}
var svc=a.service, cat=a.category;
document.title=a.title+' — Live Sample | ShawDrafts';var cl=document.createElement('link');cl.rel='canonical';cl.href=location.origin+'/samples/'+slug+'/';document.head.appendChild(cl);
var seed=slug+n;
var img=function(w,h,s){return 'https://picsum.photos/seed/'+seed+(s||'')+'/'+w+'/'+h;};
var brand=(a.client||'Brand').split('—').pop().split('-').pop().trim()||'Brand';
var initials=brand.split(/\s+/).map(function(w){return w[0]}).join('').slice(0,2).toUpperCase()||'SD';
var palettes=[['#0E9F6E','#0B3D2A','#FAF6EF','#E85D3F'],['#E85D3F','#3A1408','#FFF7ED','#2563EB'],['#2563EB','#0F1F4B','#EEF4FF','#F59E0B'],['#8B5CF6','#2A1052','#F5F0FF','#0E9F6E'],['#0F766E','#042F2E','#ECFDF5','#E85D3F']];
var P=palettes[(n-1)%5];
function esc(s){return String(s||'').replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
var products=[['Everyday Essential',29],['Signature Piece',49],['Premium Edition',89],['Classic Favourite',39],['Limited Collection',119],['Starter Kit',24]];
var demo='';
if(cat==='Stores'||cat==='Websites'){
 demo='<div class="demo-site" style="--acc:'+P[0]+';--dark:'+P[1]+';--bg:'+P[2]+'">'+
 '<div class="demo-topbar">Free delivery over $50 · Easy returns · Secure checkout</div>'+
 '<header class="demo-header"><div class="demo-logo"><span>'+initials+'</span>'+esc(brand)+'</div><nav class="demo-nav">'+
 ['Home','Products','About','Contact','Cart'].map(function(t,i){return '<button data-tab="'+t+'" class="'+(i===0?'on':'')+'">'+t+(t==='Cart'?' (<b id="cart-count">0</b>)':'')+'</button>'}).join('')+
 '</nav></header>'+
 '<section class="demo-panel" data-panel="Home"><div class="demo-hero"><div><div class="kicker">'+esc(cat)+' Sample</div><h2>'+esc(a.headline)+'</h2><p>'+esc(a.excerpt)+'</p><button class="demo-btn" data-goto="Products">Shop the collection</button> <button class="demo-btn ghost" data-goto="About">Our story</button></div><img loading="lazy" src="'+img(900,700,'hero')+'" alt=""></div>'+
 '<div class="demo-strip"><span>✓ Secure checkout</span><span>✓ Fast dispatch</span><span>✓ Easy returns</span><span>✓ Human support</span></div></section>'+
 '<section class="demo-panel" data-panel="Products" hidden><h3>What we keep in stock</h3><div class="chips">'+['All','Featured','New','Sale'].map(function(c,i){return '<button class="chip'+(i===0?' on':'')+'" data-chip="'+c+'">'+c+'</button>'}).join('')+'</div><div class="product-grid">'+
 products.map(function(p,i){return '<div class="product" data-tag="'+['Featured','New','Sale'][i%3]+'"><img loading="lazy" src="'+img(600,450,'p'+i)+'" alt=""><div class="p-cat">'+['Featured','New','Sale'][i%3]+'</div><h4>'+p[0]+'</h4><div class="price">$'+p[1]+'.00 '+(i%3===2?'<s>$'+(p[1]+20)+'.00</s>':'')+'</div><button class="demo-btn small add-cart">Add to cart</button></div>'}).join('')+
 '</div></section>'+
 '<section class="demo-panel" data-panel="About" hidden><h3>About '+esc(brand)+'</h3><img class="wide" src="'+img(1200,500,'about')+'" alt=""><p>'+esc(a.details)+'</p></section>'+
 '<section class="demo-panel" data-panel="Contact" hidden><h3>Contact us</h3><p>Questions about an order, sizing or delivery? Message us and a human replies.</p><input placeholder="Your email"><textarea placeholder="How can we help?"></textarea><button class="demo-btn" id="contact-send">Send message</button></section>'+
 '<section class="demo-panel" data-panel="Cart" hidden><h3>Your cart</h3><div id="cart-items"><p>Your cart is empty. Add something from Products.</p></div><button class="demo-btn" id="checkout-btn">Checkout</button></section>'+
 '<footer class="demo-footer"><b>'+esc(brand)+'</b><span>Home · Products · About · Contact</span><span>© 2026 '+esc(brand)+' — concept sample by ShawDrafts</span></footer></div>';
}else if(cat==='Design'){
 demo='<div class="brand-board" style="--acc:'+P[0]+';--dark:'+P[1]+';--bg:'+P[2]+'">'+
 '<div class="bb-main"><div class="logo-mark">'+initials+'</div><h2>'+esc(brand)+'</h2><p>'+esc(a.headline)+'</p><div class="swatches">'+P.map(function(c){return '<button class="sw" style="background:'+c+'" data-copy="'+c+'" title="Copy '+c+'"><span>'+c+'</span></button>'}).join('')+'</div></div>'+
 '<div class="bb-grid"><div class="poster"><img loading="lazy" src="'+img(700,900,'poster')+'" alt=""><div class="poster-text"><b>'+esc(a.headline)+'</b><span>'+esc(brand)+'</span></div></div>'+
 '<div class="bb-side"><div class="biz-card"><div class="logo-mark small">'+initials+'</div><b>'+esc(brand)+'</b><span>'+esc(svc)+'</span><span>hello@'+slug+'.com</span></div>'+
 '<div class="social-post"><img loading="lazy" src="'+img(700,700,'post')+'" alt=""><b>'+esc(a.title)+'</b><p>'+esc(a.excerpt)+'</p></div></div></div></div>';
}else if(cat==='Writing'){
 demo='<div class="reader"><div class="reader-progress"><span id="read-bar"></span></div><div class="kicker">'+esc(svc)+' · '+esc(a.client)+'</div><h2>'+esc(a.headline)+'</h2><div class="byline">By ShawDrafts · Concept sample · 4 min read</div><img class="wide" src="'+img(1200,600,'article')+'" alt="">'+
 '<div class="toc"><b>In this piece</b><a href="#sec1">The opening</a><a href="#sec2">Why it works</a><a href="#sec3">The takeaway</a></div>'+
 '<h3 id="sec1">The opening</h3><p class="lead">'+esc(a.excerpt)+'</p><h3 id="sec2">Why it works</h3><p>'+esc(a.details)+'</p><h3 id="sec3">The takeaway</h3><p>Good writing earns the next click: a clear promise, proof in plain language, and one obvious next step for the reader.</p>'+
 '<button class="demo-btn" onclick="window.print()">Save / print this sample</button></div>';
}else if(cat==='Marketing'){
 var bars=[42,58,51,72,66,88];
 demo='<div class="dash" style="--acc:'+P[0]+'"><div class="dash-head"><b>'+esc(brand)+' — Campaign Dashboard</b><span>Concept sample</span></div><h2>'+esc(a.headline)+'</h2>'+
 '<div class="dash-cards">'+[['Reach','12,480'],['Clicks','936'],['Leads','74'],['Cost / lead','$8.20']].map(function(c){return '<div><span>'+c[0]+'</span><b>'+c[1]+'</b></div>'}).join('')+'</div>'+
 '<div class="chart">'+bars.map(function(b,i){return '<div class="bar-wrap"><div class="bar" style="height:'+b+'%"></div><span>W'+(i+1)+'</span></div>'}).join('')+'</div>'+
 '<p>'+esc(a.excerpt)+'</p><h3>Action checklist</h3>'+['Fix tracking before spending','Match ad copy to landing page','Review search terms weekly','Scale winners slowly'].map(function(t){return '<label class="check"><input type="checkbox"> '+t+'</label>'}).join('')+'</div>';
}else{
 var rows=[['Ayesha Khan','Lahore','12,500','Paid'],['Bilal Ahmed','Karachi','8,200','Paid'],['Chen Wei','Singapore','21,000','Pending'],['Sara Iqbal','Dubai','15,750','Paid'],['Omar Farouk','Cairo','9,400','Pending']];
 demo='<div class="sandbox" style="--acc:'+P[0]+'"><div class="dash-head"><b>'+esc(brand)+' — Data Workspace</b><span>Concept sample</span></div><h2>'+esc(a.headline)+'</h2><p>'+esc(a.excerpt)+'</p>'+
 '<input id="tbl-search" placeholder="Search the table…"><table id="data-table"><thead><tr><th data-sort="0">Name ↕</th><th data-sort="1">City ↕</th><th data-sort="2">Amount ↕</th><th>Status</th></tr></thead><tbody>'+
 rows.map(function(r){return '<tr><td>'+r[0]+'</td><td>'+r[1]+'</td><td>'+r[2]+'</td><td><span class="pill">'+r[3]+'</span></td></tr>'}).join('')+'</tbody></table>'+
 '<pre class="code"># ShawDrafts automation concept\nclean_data("input.csv")  # dedupe, trim, fix formats\nsave_report("output.xlsx")</pre>'+
 '<button class="demo-btn" id="copy-code">Copy snippet</button></div>';
}
var wa='https://wa.me/923284411298?text='+encodeURIComponent('Hi ShawDrafts! I opened your live sample "'+a.title+'" ('+svc+') and want one like this for my brand.');
var prev=n>1?'<a class="btn btn-outline" href="/demo/?service='+slug+'&sample='+(n-1)+'">← Previous sample</a>':'';
var next=n<5?'<a class="btn btn-outline" href="/demo/?service='+slug+'&sample='+(n+1)+'">Next sample →</a>':'';
document.getElementById('demo-root').innerHTML=
'<div class="context-bar"><a href="/samples/'+slug+'/">← All '+esc(svc)+' samples</a><span>Live concept sample '+n+' of 5 · '+esc(cat)+'</span><a href="/services/">All services</a></div>'+
'<h1 class="section-title" style="margin-top:1.2rem">'+esc(a.title)+'</h1><p style="color:var(--dim)">'+esc(a.client)+' · Click everything below — navigation, products, buttons and tabs all work.</p>'+
'<div class="device-frame"><div class="browser-bar"><span></span><span></span><span></span><div class="url-bar">shawdrafts.github.io/demo/'+slug+'/'+n+'</div></div>'+demo+'</div>'+
'<section class="specs"><h2>Full Details — Header, Pages, Footer & Functions</h2>'+
'<div class="meta-grid"><div><b>Header</b>Brand mark, clear navigation and one primary action, visible on every view.</div><div><b>Pages / sections</b>'+(cat==='Stores'||cat==='Websites'?'Home, Products, About, Contact and Cart — all clickable above.':'Main visual, supporting sections and call to action, arranged for scanning.')+'</div><div><b>Footer</b>Brand, quick links and trust information closing every view.</div><div><b>Functions</b>Working buttons, tabs/filters and feedback on every action — try them.</div></div>'+
'<h3>Design & structure explained</h3><p>'+esc(a.details)+'</p>'+
'<div class="meta-grid"><div><b>Best for</b>'+esc(a.best_for)+'</div><div><b>You receive</b>'+esc(a.deliverable)+'</div><div><b>Service</b>'+esc(svc)+'</div></div>'+
'<p class="creator-note">Note from the creator: this is a conceptual sample built to demonstrate my approach to '+esc(svc)+'. The brand is fictional and no real customer data was used.</p>'+
'<p style="margin-top:1.4rem"><a class="btn" href="'+wa+'" target="_blank" rel="noopener">I want one like this</a> '+prev+' '+next+'</p></section>';
// interactions
var cart=0;
document.querySelectorAll('.demo-nav button').forEach(function(b){b.onclick=function(){show(b.dataset.tab)}});
document.querySelectorAll('[data-goto]').forEach(function(b){b.onclick=function(){show(b.dataset.goto)}});
function show(tab){document.querySelectorAll('.demo-panel').forEach(function(p){p.hidden=p.dataset.panel!==tab});
 document.querySelectorAll('.demo-nav button').forEach(function(b){b.classList.toggle('on',b.dataset.tab===tab)});}
document.querySelectorAll('.add-cart').forEach(function(b){b.onclick=function(){cart++;var c=document.getElementById('cart-count');if(c)c.textContent=cart;
 var name=b.parentNode.querySelector('h4').textContent,price=b.parentNode.querySelector('.price').textContent;
 var box=document.getElementById('cart-items');if(cart===1)box.innerHTML='';box.innerHTML+='<p>✓ '+name+' — '+price+'</p>';
 b.textContent='Added ✓';setTimeout(function(){b.textContent='Add to cart'},1200);}});
document.querySelectorAll('.chip').forEach(function(ch){ch.onclick=function(){document.querySelectorAll('.chip').forEach(function(x){x.classList.remove('on')});ch.classList.add('on');
 document.querySelectorAll('.product').forEach(function(p){p.style.display=(ch.dataset.chip==='All'||p.dataset.tag===ch.dataset.chip)?'':'none'});}});
var cs=document.getElementById('contact-send');if(cs)cs.onclick=function(){cs.textContent='Message sent ✓ (demo)'};
var co=document.getElementById('checkout-btn');if(co)co.onclick=function(){co.textContent=cart?'Demo checkout — your real store would take payment here':'Add a product first'};
document.querySelectorAll('[data-copy]').forEach(function(b){b.onclick=function(){navigator.clipboard&&navigator.clipboard.writeText(b.dataset.copy);b.querySelector('span').textContent='Copied!'}});
var ts=document.getElementById('tbl-search');if(ts)ts.addEventListener('input',function(){var v=this.value.toLowerCase();
 document.querySelectorAll('#data-table tbody tr').forEach(function(r){r.style.display=r.textContent.toLowerCase().indexOf(v)>-1?'':'none'})});
document.querySelectorAll('#data-table th[data-sort]').forEach(function(th){th.onclick=function(){var i=+th.dataset.sort,tb=document.querySelector('#data-table tbody');
 var rows=[].slice.call(tb.rows).sort(function(x,y){return x.cells[i].textContent.localeCompare(y.cells[i].textContent,undefined,{numeric:true})});
 rows.forEach(function(r){tb.appendChild(r)});}});
var cc=document.getElementById('copy-code');if(cc)cc.onclick=function(){navigator.clipboard&&navigator.clipboard.writeText(document.querySelector('.code').textContent);cc.textContent='Copied!'};
window.addEventListener('scroll',function(){var bar=document.getElementById('read-bar');if(!bar)return;
 var h=document.documentElement;bar.style.width=(h.scrollTop/(h.scrollHeight-h.clientHeight)*100)+'%';},{passive:true});
})();
