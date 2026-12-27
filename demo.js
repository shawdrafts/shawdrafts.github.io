(function(){
var q=new URLSearchParams(location.search);
var slug=q.get('service')||'logo-design', n=Math.max(1,Math.min(5,parseInt(q.get('sample')||'1',10)));
var arr=(window.SD_SAMPLES||{})[slug]||[];
var a=arr[n-1]||arr[0]; if(!a){document.getElementById('demo-root').innerHTML='<p>Sample not found. <a href="/samples/">Browse samples</a></p>';return;}
var svc=a.service, cat=a.category;
document.title=a.title+' — Live Sample | ShawDrafts';var cl=document.createElement('link');cl.rel='canonical';cl.href=location.origin+'/samples/'+slug+'/';document.head.appendChild(cl);
var seed=slug+n;
var img=function(w,h,s){return 'https://picsum.photos/seed/'+seed+(s||'')+'/'+w+'/'+h;};
var brand=(a.client||'Brand'); var qm=brand.match(/'([^']+)'/); if(qm)brand=qm[1]; else brand=brand.replace(/^[^:]{2,30}:\s*/,'').replace(/['\"]/g,'').trim(); if(brand.length>42)brand=brand.split(/[—,-]/)[0].trim(); brand=brand||'Brand';
var initials=brand.split(/\s+/).map(function(w){return w[0]}).join('').slice(0,2).toUpperCase()||'SD';
var palettes=[['#0E9F6E','#0B3D2A','#FAF6EF','#E85D3F'],['#E85D3F','#3A1408','#FFF7ED','#2563EB'],['#2563EB','#0F1F4B','#EEF4FF','#F59E0B'],['#8B5CF6','#2A1052','#F5F0FF','#0E9F6E'],['#0F766E','#042F2E','#ECFDF5','#E85D3F']];
var P=palettes[(n-1)%5];
function esc(s){return String(s||'').replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
var products=[['Everyday Essential',29],['Signature Piece',49],['Premium Edition',89],['Classic Favourite',39],['Limited Collection',119],['Starter Kit',24]];
var aiMap={'resume-cv-writing':'ai-cv','youtube-banner-art':'ai-banner','logo-design':'ai-logo','youtube-thumbnails':'ai-thumbnail','business-card-design':'ai-card','instagram-post-design':'ai-post','shopify-store-setup':'ai-store','certificate-design':'ai-certificate','poster-design':'ai-poster','business-website-build':'ai-website','instagram-carousels':'ai-carousel','full-brand-kit':'ai-brandkit','price-lists-menus':'ai-menu','event-invitations':'ai-invitation','e-book-cover-design':'ai-ebook','presentation-slide-decks':'ai-presentation','infographic-design':'ai-infographic','flyer-brochure-design':'ai-flyer','canva-template-packs':'ai-canva','seo-blog-writing':'ai-blog','landing-page-build':'ai-landing','wordpress-site-setup':'ai-wordpress','google-ads-setup':'ai-googleads','hubspot-email-setup':'ai-email','product-listing-upload':'ai-product','portfolio-site-creation':'ai-portfolio','social-content-calendar':'ai-calendar','csv-data-cleaning':'ai-data','ad-copywriting':'ai-adcopy','short-form-video-scripts':'ai-videoscript','seo-mini-audit':'ai-seoaudit','about-page-writing':'ai-about','keyword-research':'ai-keyword','meta-ads-setup':'ai-metaads','tiktok-content-planning':'ai-tiktok','google-business-profile-help':'ai-gbp','product-descriptions':'ai-proddesc','faq-page-creation':'ai-faq','social-media-captions':'ai-captions','profile-optimisation':'ai-profile','store-design-polish':'ai-storepolish','blog-site-build':'ai-blogsite','spreadsheet-automation':'ai-sheet','content-strategy-roadmap':'ai-roadmap','collection-organisation':'ai-collection','discount-announcement-setup':'ai-discount','domain-hosting-guidance':'ai-domain','website-redesign-polish':'ai-redesign','seo-meta-setup':'ai-seometa','basic-speed-polish':'ai-speed','redirect-404-fixes':'ai-404','store-seo-basics':'ai-storeseo','basic-automation-scripts':'ai-automation','email-sequence-drafting':'ai-emailseq','email-subject-lines':'ai-subject','file-organising-scripts':'ai-files','google-ads-audit':'ai-adsaudit','landing-page-copy':'ai-landingcopy','pdf-text-extraction':'ai-pdf','web-scraping-public-data':'ai-scraping'};
var aiExtra={'about-page-writing':[2,3,4,5],'ad-copywriting':[2,3,4,5],'basic-automation-scripts':[2,3,4,5],'basic-speed-polish':[2,3,4,5],'blog-site-build':[2,3,4,5],'business-card-design':[2,3,4,5],'business-website-build':[2,3,4,5],'canva-template-packs':[2,3,4,5],'certificate-design':[2,3,4,5],'collection-organisation':[2,3,4,5],'content-strategy-roadmap':[2,3,4,5],'csv-data-cleaning':[2,3,4,5],'discount-announcement-setup':[2,3,4,5],'domain-hosting-guidance':[2,3,4,5],'e-book-cover-design':[2,3,4,5],'email-sequence-drafting':[2,3,4,5],'email-subject-lines':[2,3,4,5],'event-invitations':[2,3,4,5],'faq-page-creation':[2,3,4,5],'file-organising-scripts':[2,3,4,5],'flyer-brochure-design':[2,3,4,5],'full-brand-kit':[2,3,4,5],'google-ads-audit':[2,3,4,5],'google-ads-setup':[2,3,4,5],'google-business-profile-help':[2,3,4,5],'hubspot-email-setup':[2,3,4,5],'infographic-design':[2,3,4,5],'instagram-carousels':[2,3,4,5],'instagram-post-design':[2,3,4,5],'keyword-research':[2,3,4,5],'landing-page-build':[2,3,4,5],'landing-page-copy':[2,3,4,5],'logo-design':[2,3,4,5],'meta-ads-setup':[2,3,4,5],'pdf-text-extraction':[2,3,4,5],'portfolio-site-creation':[2,3,4,5],'poster-design':[2,3,4,5],'presentation-slide-decks':[2,3,4,5],'price-lists-menus':[2,3,4,5],'product-descriptions':[2,3,4,5],'product-listing-upload':[2,3,4,5],'profile-optimisation':[2,3,4,5],'redirect-404-fixes':[2,3,4,5],'resume-cv-writing':[2,3,4,5],'seo-blog-writing':[2,3,4,5],'seo-meta-setup':[2,3,4,5],'seo-mini-audit':[2,3,4,5],'shopify-store-setup':[2,3,4,5],'short-form-video-scripts':[2,3,4,5],'social-content-calendar':[2,3,4,5],'social-media-captions':[2,3,4,5],'spreadsheet-automation':[2,3,4,5],'store-design-polish':[2,3,4,5],'store-seo-basics':[2,3,4,5],'tiktok-content-planning':[2,3,4,5],'web-scraping-public-data':[2,3,4,5],'website-redesign-polish':[2,3,4,5],'wordpress-site-setup':[2,3,4,5],'youtube-banner-art':[2,3,4,5],'youtube-thumbnails':[2,3,4,5]};
var aiName=(n===1&&aiMap[slug])?aiMap[slug]:(((aiExtra[slug]||[]).indexOf(n)>-1&&aiMap[slug])?aiMap[slug]+'-'+n:null);
var aiHero=aiName?'<img class="ai-sample" loading="lazy" src="/images/'+aiName+'.webp" alt="'+esc(svc)+' sample '+n+': '+esc(a.title)+'">':'';
var demo='';
var isShop=/shopify|store-design|product-listing|collection/.test(slug);
if((cat==='Stores'||cat==='Websites')&&isShop){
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
}else if(cat==='Stores'||cat==='Websites'){
 var wh2='';
 if(slug.indexOf('blog')>-1){wh2='<div class="blog-grid">'+[1,2,3].map(function(i){return '<article><img loading="lazy" src="'+img(600,400,'bl'+i)+'" alt=""><b>'+esc(a.headline)+'</b><span>Guide · 4 min read</span></article>'}).join('')+'</div>';}
 else if(slug.indexOf('portfolio')>-1){wh2='<div class="blog-grid">'+['Project One','Project Two','Project Three'].map(function(s,i){return '<article><img loading="lazy" src="'+img(600,450,'pf'+i)+'" alt=""><b>'+s+'</b><span>Case study</span></article>'}).join('')+'</div>';}
 else if(slug.indexOf('speed')>-1){wh2='<div class="score-mock"><b>94</b><span>Performance score</span><p>Load time 1.8s · Images optimised · Cache on</p></div>';}
 else if(slug.indexOf('seo-meta')>-1||slug.indexOf('store-seo')>-1){wh2='<div class="serp-mock"><span>'+slug+'.com</span><h3>'+esc(a.headline)+'</h3><p>'+esc(a.excerpt)+'</p></div>';}
 else if(slug.indexOf('redirect')>-1){wh2='<div class="kw-table"><div><b>Old URL</b><b>→</b><b>New URL</b></div><div><span>/old-page</span><span>301</span><span>/new-page</span></div><div><span>/gone</span><span>301</span><span>/collections/all</span></div></div>';}
 else if(slug.indexOf('discount')>-1){wh2='<div class="discount-mock"><span>Limited offer</span><h3>'+esc(a.headline)+'</h3><b>Code: WELCOME10</b></div>';}
 else if(slug.indexOf('domain')>-1){wh2='<div class="roadmap"><div>1. Choose domain name</div><div>2. Connect hosting</div><div>3. SSL + email setup</div></div>';}
 else if(slug.indexOf('redesign')>-1){wh2='<div class="card-pair"><div class="gbp-mock"><b>Before</b><p>Cluttered, slow, unclear offer.</p></div><div class="gbp-mock"><b>After</b><p>'+esc(a.headline)+'</p></div></div>';}
 else{wh2='<div class="landing-mock"><span>'+esc(brand)+'</span><h3>'+esc(a.headline)+'</h3><p>'+esc(a.excerpt)+'</p><button class="demo-btn">Contact us</button></div>';}
 demo='<div class="demo-site" style="--acc:'+P[0]+';--dark:'+P[1]+'"><header class="demo-header"><div class="demo-logo"><span>'+initials+'</span>'+esc(brand)+'</div></header><section style="padding:1.4rem"><div class="kicker">'+esc(svc)+' Sample</div><h2>'+esc(a.headline)+'</h2>'+wh2+'<p>'+esc(a.details)+'</p></section><footer class="demo-footer"><b>'+esc(brand)+'</b><span>© 2026 — concept sample by ShawDrafts</span></footer></div>';
}else if(cat==='Design'){
 var hero='';
 var cap=function(t){return '<p class="demo-cap">'+t+'</p>'};
 if(slug.indexOf('banner')>-1){hero='<div class="yt-banner"><img loading="lazy" src="'+img(1600,900,'banner')+'" alt=""><div class="yt-safe"><div class="logo-mark small">'+initials+'</div><b>'+esc(brand)+'</b><span>'+esc(a.headline)+'</span><em>SUBSCRIBE · New videos every week</em></div></div>'+cap('YouTube channel banner — 2560×1440, text kept inside the TV/mobile safe area (dashed guide in real file).');}
 else if(slug.indexOf('thumbnail')>-1){hero='<div class="yt-thumb"><img loading="lazy" src="'+img(1280,720,'thumb')+'" alt=""><b>'+esc(a.headline)+'</b><span>'+esc(brand)+'</span></div>'+cap('YouTube thumbnail — 1280×720, 3-word readable headline at mobile size.');}
 else if(slug.indexOf('business-card')>-1){hero='<div class="card-pair"><div class="biz-card big" style="background:'+P[1]+';color:#fff"><div class="logo-mark small">'+initials+'</div><b>'+esc(brand)+'</b><span>'+esc(a.headline)+'</span></div><div class="biz-card big"><b>'+esc(brand)+'</b><span>'+esc(svc)+'</span><span>hello@'+slug+'.com</span><span>+92 300 0000000</span></div></div>'+cap('Business card front and back — 3.5×2 in, print-ready with bleed.');}
 else if(slug.indexOf('certificate')>-1){hero='<div class="cert-mock"><div class="cert-seal">'+initials+'</div><span>Certificate of Completion</span><p>This acknowledges that</p><h3>'+esc(brand)+'</h3><p>has successfully completed</p><b>'+esc(a.headline)+'</b><div class="cert-row"><span>Issue date<br>2026</span><span class="cert-sign">ShawDrafts</span><span>Certificate ID<br>SAMPLE-00'+n+'</span></div></div>'+cap('Certificate — A4 landscape, recipient name, course, seal, signature and ID, like a real issued certificate.');}
 else if(slug.indexOf('instagram')>-1||slug.indexOf('carousel')>-1){hero='<div class="ig-post"><img loading="lazy" src="'+img(900,900,'ig')+'" alt=""><div><b>'+esc(a.headline)+'</b><span>'+esc(brand)+' · swipe →</span></div></div>'+cap('Instagram post/carousel — 1080×1080, hook on slide one.');}
 else if(slug.indexOf('logo')>-1){hero='<div class="logo-vars"><div class="logo-mark xl">'+initials+'</div><div class="logo-var dark"><div class="logo-mark small">'+initials+'</div><b>'+esc(brand)+'</b></div><div class="logo-var"><div class="logo-mark small mono">'+initials+'</div><b>'+esc(brand)+'</b></div></div>'+cap('Logo suite — primary, dark and mono variations.');}
 else if(slug.indexOf('menu')>-1||slug.indexOf('price')>-1){hero='<div class="menu-mock"><h3>'+esc(brand)+'</h3>'+[['Signature Item','$12'],['House Special','$9'],['Classic Choice','$7'],['Sweet Finish','$5']].map(function(r){return '<div><span>'+r[0]+'</span><i></i><b>'+r[1]+'</b></div>'}).join('')+'</div>'+cap('Menu / price list — readable hierarchy, prices aligned.');}
 else if(slug.indexOf('presentation')>-1){hero='<div class="slide-mock"><span>'+esc(svc)+'</span><h3>'+esc(a.headline)+'</h3><p>'+esc(a.excerpt)+'</p><b>'+esc(brand)+'</b></div>'+cap('Presentation title slide — 16:9, one idea per slide.');}
 else if(slug.indexOf('infographic')>-1){hero='<div class="info-mock"><h3>'+esc(a.headline)+'</h3>'+[['Step one',82],['Step two',64],['Step three',45]].map(function(r){return '<label>'+r[0]+'</label><div class="info-bar"><i style="width:'+r[1]+'%"></i></div>'}).join('')+'</div>'+cap('Infographic — data turned into scannable visual steps.');}
 else if(slug.indexOf('invitation')>-1){hero='<div class="invite-mock"><span>You are invited</span><h3>'+esc(a.headline)+'</h3><p>'+esc(brand)+'</p><em>Save the date</em></div>'+cap('Event invitation — print and WhatsApp sizes included.');}
 else if(slug.indexOf('e-book')>-1){hero='<div class="ebook-mock"><img loading="lazy" src="'+img(700,1000,'ebook')+'" alt=""><div><span>'+esc(svc)+'</span><b>'+esc(a.headline)+'</b><em>'+esc(brand)+'</em></div></div>'+cap('E-book cover — portrait, title readable as a thumbnail.');}
 else if(slug.indexOf('canva')>-1){hero='<div class="canva-grid">'+[1,2,3,4].map(function(n){return '<div class="ig-mini"><img loading="lazy" src="'+img(500,500,'cv'+n)+'" alt=""><b>'+esc([a.headline,'3 Tips You Need','Special Offer','Quote of the Day'][n-1])+'</b><span>Template '+n+'</span></div>'}).join('')+'</div>'+cap('Canva template pack — matching editable post templates.');}
 else if(slug.indexOf('brand-kit')>-1){hero='<div class="logo-vars"><div class="logo-mark xl">'+initials+'</div><b>'+esc(brand)+'</b><div class="swatches">'+P.map(function(c){return '<button class="sw" style="background:'+c+'" data-copy="'+c+'"><span>'+c+'</span></button>'}).join('')+'</div></div>'+cap('Full brand kit — logo, colours, fonts and templates.');}
 else{hero='<div class="poster wide"><img loading="lazy" src="'+img(900,1200,'poster')+'" alt=""><div class="poster-text"><b>'+esc(a.headline)+'</b><span>'+esc(brand)+'</span></div></div>'+cap(esc(svc)+' — main visual concept.');}
 demo='<div class="brand-board" style="--acc:'+P[0]+';--dark:'+P[1]+';--bg:'+P[2]+'">'+hero+
 '<div class="bb-main"><div class="logo-mark">'+initials+'</div><h2>'+esc(brand)+'</h2><p>'+esc(a.headline)+'</p><div class="swatches">'+P.map(function(c){return '<button class="sw" style="background:'+c+'" data-copy="'+c+'" title="Copy '+c+'"><span>'+c+'</span></button>'}).join('')+'</div></div></div>';

}else if(cat==='Writing'){
 var wh='';
 if(slug.indexOf('resume')>-1){wh='<div class="cv-mock"><aside><div class="logo-mark small">'+initials+'</div><b>'+esc(brand)+'</b><span>Skills</span><i>Communication</i><i>Problem solving</i><i>Teamwork</i></aside><div><h3>'+esc(a.headline)+'</h3><span class="cv-sec">Experience</span><p>'+esc(a.excerpt)+'</p><span class="cv-sec">Education</span><p>Qualification · Year</p><span class="cv-sec">Achievements</span><p>Measurable result, stated honestly.</p></div></div>';}
 else if(slug.indexOf('email-sequence')>-1){wh='<div class="inbox-mock">'+[['Day 1','Welcome — start here'],['Day 3','The mistake most people make'],['Day 5','Your next step']].map(function(r){return '<div><b>'+esc(brand)+'</b><span>'+r[0]+'</span><p>'+r[1]+'</p></div>'}).join('')+'</div>';}
 else if(slug.indexOf('subject')>-1){wh='<div class="inbox-mock">'+[a.headline,'Quick question, '+brand+'?','Your checklist is inside'].map(function(s){return '<div><b>'+esc(brand)+'</b><p><strong>'+esc(s)+'</strong></p></div>'}).join('')+'</div>';}
 else if(slug.indexOf('caption')>-1){wh='<div class="ig-post"><img loading="lazy" src="'+img(900,900,'cap')+'" alt=""><div><b>'+esc(brand)+'</b><span>'+esc(a.headline)+' #smallbusiness #marketing</span></div></div>';}
 else if(slug.indexOf('product-desc')>-1){wh='<div class="product-page"><img loading="lazy" src="'+img(800,800,'prod')+'" alt=""><div><h3>'+esc(a.headline)+'</h3><b class="price">$29.00</b><p>'+esc(a.excerpt)+'</p><button class="demo-btn">Add to cart</button></div></div>';}
 else if(slug.indexOf('faq')>-1){wh='<div class="faq-mock">'+[['How long does it take?','Clear timeline before we start.'],['What do you need from me?','Your goals, brand and access.'],['How do revisions work?','Included rounds, stated upfront.']].map(function(r){return '<details><summary>'+r[0]+'</summary><p>'+r[1]+'</p></details>'}).join('')+'</div>';}
 else if(slug.indexOf('ad-copy')>-1){wh='<div class="ad-mock"><span>Sponsored</span><b>'+esc(brand)+'</b><h3>'+esc(a.headline)+'</h3><p>'+esc(a.excerpt)+'</p><button class="demo-btn">Learn more</button></div>';}
 else if(slug.indexOf('video-script')>-1){wh='<div class="phone-mock"><b>0:00 Hook</b><p>'+esc(a.headline)+'</p><b>0:05 Value</b><p>'+esc(a.excerpt)+'</p><b>0:25 CTA</b><p>Follow for part two.</p></div>';}
 else if(slug.indexOf('landing')>-1||slug.indexOf('about')>-1){wh='<div class="landing-mock"><span>'+esc(brand)+'</span><h3>'+esc(a.headline)+'</h3><p>'+esc(a.excerpt)+'</p><button class="demo-btn">Get started</button></div>';}
 demo=aiHero?aiHero:wh+'<div class="reader"><div class="reader-progress"><span id="read-bar"></span></div><div class="kicker">'+esc(svc)+' · '+esc(a.client)+'</div><h2>'+esc(a.headline)+'</h2><div class="byline">By ShawDrafts · Concept sample · 4 min read</div><img class="wide" src="'+img(1200,600,'article')+'" alt="">'+
 '<div class="toc"><b>In this piece</b><a href="#sec1">The opening</a><a href="#sec2">Why it works</a><a href="#sec3">The takeaway</a></div>'+
 '<h3 id="sec1">The opening</h3><p class="lead">'+esc(a.excerpt)+'</p><h3 id="sec2">Why it works</h3><p>'+esc(a.details)+'</p><h3 id="sec3">The takeaway</h3><p>Good writing earns the next click: a clear promise, proof in plain language, and one obvious next step for the reader.</p>'+
 '<button class="demo-btn" onclick="window.print()">Save / print this sample</button></div>';
}else if(cat==='Marketing'){
 var mh='';
 if(slug.indexOf('keyword')>-1){mh='<div class="kw-table"><div><b>Keyword</b><b>Intent</b><b>Difficulty</b></div>'+[['best option near me','Buy','Medium'],['how to choose','Learn','Low'],['price guide 2026','Compare','Medium']].map(function(r){return '<div><span>'+r[0]+'</span><span>'+r[1]+'</span><span>'+r[2]+'</span></div>'}).join('')+'</div>';}
 else if(slug.indexOf('calendar')>-1){mh='<div class="cal-grid">'+['Mon','Tue','Wed','Thu','Fri','Sat','Sun'].map(function(d,i){return '<div><b>'+d+'</b><span>'+['Reel','Carousel','Story','Live','Post','UGC','Rest'][i]+'</span></div>'}).join('')+'</div>';}
 else if(slug.indexOf('business-profile')>-1){mh='<div class="gbp-mock"><img loading="lazy" src="'+img(900,500,'gbp')+'" alt=""><h3>'+esc(brand)+'</h3><span>★★★★★ · Open now</span><p>'+esc(a.headline)+'</p><button class="demo-btn small">Call</button> <button class="demo-btn small">Directions</button></div>';}
 else if(slug.indexOf('tiktok')>-1){mh='<div class="phone-mock tall"><img loading="lazy" src="'+img(600,1000,'tt')+'" alt=""><b>'+esc(a.headline)+'</b><span>@'+slug+'</span></div>';}
 else if(slug.indexOf('profile')>-1){mh='<div class="profile-mock"><div class="logo-mark">'+initials+'</div><h3>'+esc(brand)+'</h3><p>'+esc(a.headline)+'</p><span>Posts · Followers · Following</span></div>';}
 else if(slug.indexOf('seo-mini')>-1){mh='<div class="score-mock"><b>72</b><span>SEO health score</span><p>Titles ✓ · Speed ⚠ · Internal links ⚠</p></div>';}
 else if(slug.indexOf('ads')>-1){mh='<div class="ad-mock"><span>Ad preview</span><b>'+esc(brand)+'</b><h3>'+esc(a.headline)+'</h3><p>'+esc(a.excerpt)+'</p><button class="demo-btn">Shop now</button></div>';}
 else if(slug.indexOf('hubspot')>-1){mh='<div class="inbox-mock"><div><b>'+esc(brand)+'</b><p><strong>'+esc(a.headline)+'</strong></p><p>'+esc(a.excerpt)+'</p></div></div>';}
 else if(slug.indexOf('roadmap')>-1||slug.indexOf('strategy')>-1){mh='<div class="roadmap">'+['Month 1: Foundation','Month 2: Content engine','Month 3: Optimise winners'].map(function(s){return '<div>'+s+'</div>'}).join('')+'</div>';}
 var bars=[42,58,51,72,66,88];
 demo=mh+'<div class="dash" style="--acc:'+P[0]+'"><div class="dash-head"><b>'+esc(brand)+' — Campaign Dashboard</b><span>Concept sample</span></div><h2>'+esc(a.headline)+'</h2>'+
 '<div class="dash-cards">'+[['Reach','12,480'],['Clicks','936'],['Leads','74'],['Cost / lead','$8.20']].map(function(c){return '<div><span>'+c[0]+'</span><b>'+c[1]+'</b></div>'}).join('')+'</div>'+
 '<div class="chart">'+bars.map(function(b,i){return '<div class="bar-wrap"><div class="bar" style="height:'+b+'%"></div><span>W'+(i+1)+'</span></div>'}).join('')+'</div>'+
 '<p>'+esc(a.excerpt)+'</p><h3>Action checklist</h3>'+['Fix tracking before spending','Match ad copy to landing page','Review search terms weekly','Scale winners slowly'].map(function(t){return '<label class="check"><input type="checkbox"> '+t+'</label>'}).join('')+'</div>';
}else{
 var th='';
 if(slug.indexOf('spreadsheet')>-1||slug.indexOf('csv')>-1){th='<div class="sheet-mock">'+[['Name','City','Amount'],['Ayesha','Lahore','12,500'],['Bilal','Karachi','8,200'],['Sara','Dubai','15,750']].map(function(r,i){return '<div class="'+(i===0?'head':'')+'">'+r.map(function(c){return '<span>'+c+'</span>'}).join('')+'</div>'}).join('')+'</div>';}
 else if(slug.indexOf('pdf')>-1){th='<div class="doc-flow"><div>PDF document</div><span>→ extract →</span><div>Clean table / Excel</div></div>';}
 else if(slug.indexOf('scraping')>-1){th='<div class="doc-flow"><div>Public web pages</div><span>→ collect →</span><div>Structured CSV</div></div>';}
 else if(slug.indexOf('file')>-1){th='<div class="folder-mock">'+['Invoices/2026','Photos/Products','Contracts/Signed'].map(function(s){return '<div>📁 '+s+'</div>'}).join('')+'</div>';}
 else{th='<div class="doc-flow"><div>Input files</div><span>→ script →</span><div>Clean output</div></div>';}
 var rows=[['Ayesha Khan','Lahore','12,500','Paid'],['Bilal Ahmed','Karachi','8,200','Paid'],['Chen Wei','Singapore','21,000','Pending'],['Sara Iqbal','Dubai','15,750','Paid'],['Omar Farouk','Cairo','9,400','Pending']];
 demo=th+'<div class="sandbox" style="--acc:'+P[0]+'"><div class="dash-head"><b>'+esc(brand)+' — Data Workspace</b><span>Concept sample</span></div><h2>'+esc(a.headline)+'</h2><p>'+esc(a.excerpt)+'</p>'+
 '<input id="tbl-search" placeholder="Search the table…"><table id="data-table"><thead><tr><th data-sort="0">Name ↕</th><th data-sort="1">City ↕</th><th data-sort="2">Amount ↕</th><th>Status</th></tr></thead><tbody>'+
 rows.map(function(r){return '<tr><td>'+r[0]+'</td><td>'+r[1]+'</td><td>'+r[2]+'</td><td><span class="pill">'+r[3]+'</span></td></tr>'}).join('')+'</tbody></table>'+
 '<pre class="code"># ShawDrafts automation concept\nclean_data("input.csv")  # dedupe, trim, fix formats\nsave_report("output.xlsx")</pre>'+
 '<button class="demo-btn" id="copy-code">Copy snippet</button></div>';
}
if(aiHero)demo=aiHero;
var wa='https://wa.me/923284411298?text='+encodeURIComponent('Hi ShawDrafts! I opened your live sample "'+a.title+'" ('+svc+') and want one like this for my brand.');
var prev=n>1?'<a class="btn btn-outline" href="/demo/?service='+slug+'&sample='+(n-1)+'">← Previous sample</a>':'';
var next=n<5?'<a class="btn btn-outline" href="/demo/?service='+slug+'&sample='+(n+1)+'">Next sample →</a>':'';
document.getElementById('demo-root').innerHTML=
'<div class="context-bar"><a href="/samples/'+slug+'/">← All '+esc(svc)+' samples</a><span>Live concept sample '+n+' of 5 · '+esc(cat)+'</span><a href="/services/">All services</a></div>'+
'<h1 class="section-title" style="margin-top:1.2rem">'+esc(a.title)+'</h1><p style="color:var(--dim)">'+esc(a.client)+' · Click everything below — navigation, products, buttons and tabs all work.</p>'+
((cat==='Websites'||cat==='Stores')?'<div class="device-frame"><div class="browser-bar"><span></span><span></span><span></span><div class="url-bar">'+slug+'.com</div></div>'+demo+'</div>':'<div class="sample-stage">'+demo+'</div>')+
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
