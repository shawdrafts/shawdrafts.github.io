// ShawDrafts live animations: reveal, typing rotator, counters, marquee, card tilt
// Accessibility (2026-12-18 daily loop): honour prefers-reduced-motion — show content immediately, no reveal/typing/tilt.
const SD_REDUCED = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
document.addEventListener('DOMContentLoaded', () => {
  const els = document.querySelectorAll('.post-card, .platform, .info-card, .gig, .testi, .stat, .work-card');
  if (SD_REDUCED) { els.forEach(el => el.classList.add('visible')); } else { els.forEach(el => el.classList.add('reveal')); }
  const io = new IntersectionObserver(entries => {
    entries.forEach((e, i) => {
      if (e.isIntersecting) {
        e.target.style.animationDelay = (i % 4 * 0.08) + 's';
        e.target.classList.add('visible');
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.1 });
  els.forEach(el => io.observe(el));

  // Typing rotator
  const tEl = document.getElementById('typing');
  if (tEl) {
    const roles = ['SEO Content Writer', 'Canva Designer', 'WordPress Developer', 'Google Ads Specialist', 'Shopify Store Builder'];
    let r = 0, c = 0, del = false;
    (function tick() {
      const word = roles[r];
      tEl.textContent = word.slice(0, c);
      if (!del && c < word.length) { c++; setTimeout(tick, 65); }
      else if (!del) { del = true; setTimeout(tick, 1600); }
      else if (c > 0) { c--; setTimeout(tick, 35); }
      else { del = false; r = (r + 1) % roles.length; setTimeout(tick, 350); }
    })();
  }

  // Counters: static final values (2026-12-21 audit: counting through wrong values looked untrustworthy)
  document.querySelectorAll('.num[data-count]').forEach(n => {
    n.textContent = (n.dataset.prefix || '') + n.dataset.count + (n.dataset.suffix || '');
  });

  // Marquee: duplicate content for a seamless loop
  const track = document.querySelector('.marquee-track');
  if (track) track.innerHTML += track.innerHTML;

  // 3D tilt on work cards (desktop only)
  if (window.matchMedia('(hover: hover)').matches) {
    document.querySelectorAll('.work-card').forEach(card => {
      card.addEventListener('mousemove', ev => {
        const r = card.getBoundingClientRect();
        const x = (ev.clientX - r.left) / r.width - .5, y = (ev.clientY - r.top) / r.height - .5;
        card.style.transform = `perspective(700px) rotateY(${x * 10}deg) rotateX(${-y * 10}deg) translateY(-4px)`;
      });
      card.addEventListener('mouseleave', () => { card.style.transform = ''; });
    });
  }
});

// Animation pack (Gemini round 4): progress bar, back-to-top, quick-quote, active nav
document.addEventListener('DOMContentLoaded', () => {
  const bar = document.createElement('div'); bar.id = 'sd-progress'; document.body.appendChild(bar);
  const top = document.createElement('button'); top.id = 'sd-top'; top.textContent = '↑'; top.setAttribute('aria-label','Back to top');
  top.onclick = () => window.scrollTo({top:0, behavior:'smooth'}); document.body.appendChild(top);
  const header = document.querySelector('header');
  function onScroll(){
    const h = document.documentElement;
    const max = h.scrollHeight - h.clientHeight;
    bar.style.width = (max > 0 ? (h.scrollTop / max) * 100 : 0) + '%';
    top.classList.toggle('sd-show', h.scrollTop > 600);
    if (header) header.classList.toggle('sd-scrolled', h.scrollTop > 10);
  }
  window.addEventListener('scroll', onScroll, {passive:true}); onScroll();

  // Reveal section titles and finder boxes too
  const extra = document.querySelectorAll('.section-title, .finder-box, .subscribe-box');
  const io2 = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); io2.unobserve(e.target); } }), {threshold:.12});
  extra.forEach(el => { if (SD_REDUCED) { el.classList.add('visible'); } else { el.classList.add('reveal'); io2.observe(el); } });

  // Active nav link
  document.querySelectorAll('nav a').forEach(a => {
    try { if (new URL(a.href).pathname === location.pathname) a.classList.add('sd-active'); } catch(e) {}
  });

  // Quick-quote floating button + modal -> WhatsApp prefill
  const qb = document.createElement('button'); qb.id = 'sd-quote-btn'; qb.textContent = 'Get a Quick Quote';
  document.body.appendChild(qb);
  const modal = document.createElement('div'); modal.id = 'sd-quote-modal';
  modal.innerHTML = '<div class="sd-quote-card"><button class="sd-quote-close" aria-label="Close">×</button>' +
    '<h3>Get a Quick Quote</h3><p>Pick a service, add one line about your project, and continue on WhatsApp. No obligation.</p>' +
    '<select id="sd-q-service"><option>SEO blog writing</option><option>Instagram posts & carousels</option><option>Logo design</option>' +
    '<option>YouTube thumbnails</option><option>Shopify store</option><option>WordPress website</option><option>Google Ads audit / setup</option>' +
    '<option>Email marketing</option><option>Python / data automation</option><option>Other</option></select>' +
    '<input id="sd-q-detail" type="text" placeholder="One line about your project (optional)">' +
    '<button class="btn" id="sd-q-send" style="width:100%">Continue on WhatsApp</button>' +
    '<p id="sd-q-fallback" style="text-align:center;margin-top:.9rem">No WhatsApp? <a href="/contact/">Use the contact form</a> or <a href="https://www.fiverr.com/shawdrafts" target="_blank" rel="noopener">order on Fiverr</a>.</p></div>';
  document.body.appendChild(modal);
  qb.onclick = () => modal.classList.add('sd-open');
  modal.addEventListener('click', e => { if (e.target === modal || e.target.classList.contains('sd-quote-close')) modal.classList.remove('sd-open'); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') modal.classList.remove('sd-open'); });
  modal.querySelector('#sd-q-send').onclick = () => {
    const s = modal.querySelector('#sd-q-service').value;
    const d = modal.querySelector('#sd-q-detail').value.trim();
    const msg = 'Hi ShawDrafts! I need a quick quote for: ' + s + (d ? '. ' + d : '. Please share next steps.');
    window.open('https://wa.me/923284411298?text=' + encodeURIComponent(msg), '_blank');
  };
});

// Greeting by Pakistan time + logo easter egg
document.addEventListener('DOMContentLoaded', () => {
  const heroP = document.querySelector('.hero p');
  if (heroP && !document.getElementById('sd-greeting')) {
    const hour = new Date(new Date().toLocaleString('en-US',{timeZone:'Asia/Karachi'})).getHours();
    const g = hour < 12 ? 'Good morning' : hour < 18 ? 'Good afternoon' : 'Good evening';
    const s = document.createElement('div'); s.id='sd-greeting';
    s.style.cssText='font-family:JetBrains Mono,monospace;color:#0E9F6E;font-weight:700;margin-bottom:.6rem';
    s.textContent = g + ' from Pakistan — ShawDrafts is online.';
    heroP.parentNode.insertBefore(s, heroP);
  }
  let taps = 0;
  const logo = document.querySelector('.brand-logo');
  if (logo) logo.addEventListener('click', e => {
    taps++;
    if (taps >= 5) { taps = 0; e.preventDefault();
      for (let i=0;i<40;i++){ const c=document.createElement('div');
        c.style.cssText='position:fixed;top:-10px;left:'+(Math.random()*100)+'vw;width:9px;height:14px;z-index:10001;pointer-events:none;background:'+['#0E9F6E','#E85D3F','#00d4ff','#8b5cf6'][i%4]+';transform:rotate('+(Math.random()*360)+'deg);transition:all 1.6s ease-in';
        document.body.appendChild(c);
        requestAnimationFrame(()=>{c.style.top='105vh';c.style.opacity='0'});
        setTimeout(()=>c.remove(),1800);
      }
    }
  });
});

// Live demo buttons on sample pages
document.addEventListener('DOMContentLoaded', () => {
  const m = location.pathname.match(/^\/samples\/([^/]+)\//);
  if (!m) return;
  document.querySelectorAll('article.sample').forEach((art, i) => {
    const p = art.querySelector('.sample-body p:last-of-type') || art.querySelector('.sample-body');
    const a = document.createElement('a');
    a.className = 'btn'; a.style.marginRight = '.6rem';
    a.href = '/demo/?service=' + m[1] + '&sample=' + (i + 1);
    a.textContent = 'Open live clickable demo';
    if (p) p.prepend(a);
  });
});

// Samples gallery transform: picture cards first, text articles hidden
document.addEventListener('DOMContentLoaded', () => {
  const m = location.pathname.match(/^\/samples\/([^/]+)\//);
  if (!m) return;
  const slug = m[1];
  const s = document.createElement('script');
  s.src = '/samples-data.js';
  s.onload = () => {
    const arr = (window.SD_SAMPLES || {})[slug] || [];
    if (!arr.length) return;
    document.querySelectorAll('article.sample').forEach(a => a.style.display = 'none');
    const main = document.querySelector('main');
    const gal = document.createElement('div');
    const cat = arr[0].category;
    const svcOrder = Object.keys(window.SD_SAMPLES).filter(k => window.SD_SAMPLES[k][0].category === cat)
      .sort((x, y) => window.SD_SAMPLES[x][0].service.localeCompare(window.SD_SAMPLES[y][0].service));
    const sIdx = svcOrder.indexOf(slug), rows = Math.ceil(svcOrder.length * 5 / 5);
    const sheet = '/images/samples-' + cat.toLowerCase().replace(/[^a-z]+/g, '-') + '.webp?v=2';
    gal.innerHTML = '<div class="work-grid">' + arr.map((a, i) => {
      const tile = sIdx * 5 + i, col = tile % 5, row = Math.floor(tile / 5);
      const pos = (col / 4 * 100) + '% ' + (rows > 1 ? row / (rows - 1) * 100 : 0) + '%';
      return '<a href="/demo/?service=' + slug + '&sample=' + (i + 1) + '" style="text-decoration:none;color:inherit">' +
      '<div class="work-card" style="padding:0;overflow:hidden">' +
      '<div role="img" aria-label="' + a.title + ' sample picture" style="width:100%;height:210px;background-image:url(' + sheet + ');background-size:500% ' + (rows * 100) + '%;background-position:' + pos + '"></div>' +
      '<div style="padding:1.3rem"><div class="tag">Live Demo ' + (i + 1) + '</div><h3>' + a.title + '</h3>' +
      '<p>' + a.client + '</p><p><b>' + a.headline + '</b></p>' +
      '<span class="btn">Open live sample →</span></div></div></a>';}).join('') + '</div>' +
      '<p style="color:var(--dim);margin-top:1.4rem">Each sample opens on its own page — click everything inside it. Full details below: header, pages, footer and functions.</p>';
    const first = document.querySelector('article.sample');
    if (first) main.insertBefore(gal, first); else main.appendChild(gal);
  };
  document.body.appendChild(s);
});

// Nav consistency: add Services/Samples/Blog/Work where missing (2026-12-21: Blog on 60 sample pages, Work orphan fix)
document.addEventListener('DOMContentLoaded', () => {
  const nav = document.querySelector('nav'); if (!nav) return;
  const has = href => !!nav.querySelector('a[href="' + href + '"]');
  const insertBefore = (href,label,beforeHref) => {
    if (has(href)) return;
    const a=document.createElement('a'); a.href=href; a.textContent=label;
    const before=nav.querySelector('a[href="'+beforeHref+'"]');
    if (before) nav.insertBefore(a, before); else nav.appendChild(a);
  };
  insertBefore('/services/','Services','/samples/');
  insertBefore('/samples/','Samples','/tools/');
  insertBefore('/work/','Work','/certs/');
  insertBefore('/posts/','Blog','/about/');
  // Footer: standard site links on every page (footers differed per page)
  const fl=document.querySelector('footer .flinks');
  if (fl) {
    [['/','Home'],['/services/','Services'],['/samples/','Samples'],['/work/','Work'],['/posts/','Blog'],['/contact/','Contact']].reverse().forEach(([href,label])=>{
      if (!fl.querySelector('a[href="'+href+'"]')) { const a=document.createElement('a'); a.href=href; a.textContent=label; fl.insertBefore(a, fl.firstChild); }
    });
  }
});

// Related Posts + share buttons on blog posts (2026-12-21, Gemini deferred item)
document.addEventListener('DOMContentLoaded', () => {
  const m = location.pathname.match(/^\/posts\/([^/]+)\//);
  if (!m) return;
  // Author byline + read time (2026-12-25 audit/Gemini)
  const main=document.querySelector('main.post')||document.querySelector('main');
  const h1=main&&main.querySelector('h1');
  if(h1&&!document.getElementById('sd-byline')){
    const words=(main.innerText||'').trim().split(/\s+/).length;
    const mins=Math.max(1,Math.round(words/200));
    const by=document.createElement('p'); by.id='sd-byline';
    by.style.cssText='color:var(--dim);font-size:.92rem;margin:.2rem 0 1.2rem';
    by.textContent='By Syed Haider Ali Shah Bukhari · '+mins+' min read';
    h1.insertAdjacentElement('afterend',by);
  }
  const posts = [
    ['choose-colour-palette-for-your-brand','How to Choose a Colour Palette for Your Brand','design'],
    ['shopify-product-descriptions-not-ranking',"Why Your Shopify Product Descriptions Aren't Ranking",'writing'],
    ['seo-vs-paid-search-shopify','SEO vs Paid Search: Why Your Shopify Store Needs Both','marketing'],
    ['copywriting-vs-content-writing','Copywriting vs Content Writing: Which One Does Your Store Need?','writing'],
    ['instagram-feed-audit-brand-consistency','How to Audit Your Own Instagram Feed for Brand Consistency','design'],
    ['canva-brand-kits-visual-consistency','Canva Brand Kits: Visual Consistency Without a Designer','design'],
    ['about-us-page-losing-leads',"Why Your 'About Us' Page Is Losing You Leads",'writing'],
    ['designers-vs-ai','Designers vs AI: How to Use AI as an Assistant, Not a Replacement','design'],
    ['wordpress-content-structure','Structuring WordPress Content for Better Engagement','writing'],
    ['seo-driven-copywriting','SEO-Driven Copywriting: Write for Users and Algorithms','writing'],
    ['psychology-of-color-brand-logos','The Psychology of Color in Brand Logos','design'],
    ['understanding-tone-of-voice','Understanding Tone of Voice in Content','writing'],
    ['shopify-store-conversions-checklist','Is Your Shopify Store Set Up for Conversions?','stores'],
    ['minimalist-logo-brand-impact','How a Minimalist Logo Impacts Your Brand','design'],
    ['instagram-feed-design-mistakes','3 Common Instagram Feed Design Mistakes','design'],
    ['seo-titles-that-get-clicked','How to Write SEO Titles That Get Clicked','writing'],
    ['what-is-aeo','What Is AEO?','writing'],
    ['geo-ai-search-guide','GEO Guide 2026','writing'],
    ['shopify-speed-guide','Shopify Store Speed Guide','stores'],
    ['logo-design-checklist','Logo Design Checklist','design'],
    ['instagram-carousel-size-guide','Instagram Carousel Size Guide','design'],
    ['hire-seo-writer-checklist','Hire a Freelance SEO Writer Checklist','writing'],
    ['google-ads-audit-checklist','Google Ads Audit Checklist','marketing'],
    ['followers-to-customers','Followers Into Customers','marketing'],
    ['email-subject-lines','Email Subject Lines','writing'],
    ['inbound-marketing-101','Inbound Marketing 101','marketing'],
    ['revenue-operations','Revenue Operations','marketing'],
    ['ai-studios-review','How to Make Free AI Videos','marketing']
  ];
  const idx = posts.findIndex(p => p[0] === m[1]);
  if (idx < 0) return;
  const sameCat = posts.filter((p,i) => i !== idx && p[2] === posts[idx][2]);
  const others = posts.filter((p,i) => i !== idx && p[2] !== posts[idx][2]);
  const related = sameCat.concat(others).slice(0,3);
  const url = encodeURIComponent(location.href);
  const title = encodeURIComponent(document.title.replace(/ — ShawDrafts$/,''));
  const box = document.createElement('div');
  box.className = 'answer-box';
  box.innerHTML = '<h2 style="margin-top:0">Related Posts</h2><ul>' +
    related.map(p => '<li><a href="/posts/' + p[0] + '/">' + p[1] + '</a></li>').join('') + '</ul>' +
    '<p style="margin-top:1rem"><strong>Share this post:</strong> ' +
    '<a href="https://wa.me/?text=' + title + '%20' + url + '" target="_blank" rel="noopener">WhatsApp</a> · ' +
    '<a href="https://twitter.com/intent/tweet?text=' + title + '&url=' + url + '" target="_blank" rel="noopener">X</a> · ' +
    '<a href="https://www.facebook.com/sharer/sharer.php?u=' + url + '" target="_blank" rel="noopener">Facebook</a> · ' +
    '<a href="https://www.linkedin.com/sharing/share-offsite/?url=' + url + '" target="_blank" rel="noopener">LinkedIn</a></p>';
  const back = document.querySelector('p.back');
  if (back) back.parentNode.insertBefore(box, back);
});

// No floating quote button on samples/demo (it covered sample buttons)
document.addEventListener('DOMContentLoaded', () => {
  if (/^\/(samples|demo)\//.test(location.pathname)) {
    const b = document.getElementById('sd-quote-btn'); if (b) b.remove();
  }
});

// Footer year: keep copyright current automatically (2027-01-01 audit: footer still said 2026)
document.querySelectorAll('footer').forEach(function(f){f.innerHTML=f.innerHTML.replace(/©\s*20\d\d(?!\s*[–-])/g,'© 2026–'+new Date().getFullYear());});

// Table of Contents on long posts (Gemini 2027-01-01 #1 gap): auto-built from H2s, anchor ids added
(function(){
  if(!/^\/posts\/[a-z0-9-]+\/?$/.test(location.pathname)) return;
  var main=document.querySelector('main'); if(!main) return;
  var h2s=[].slice.call(main.querySelectorAll('h2')).filter(function(h){return !/frequently asked/i.test(h.textContent);});
  if(h2s.length<4) return;
  var box=document.createElement('nav'); box.className='sd-toc'; box.setAttribute('aria-label','Table of contents');
  box.style.cssText='border:1px solid var(--border,#333);border-radius:12px;padding:1rem 1.25rem;margin:1.5rem 0';
  var html='<strong>In this guide</strong><ol style="margin:.5rem 0 0;padding-left:1.2rem">';
  h2s.forEach(function(h,i){
    if(!h.id) h.id='section-'+(i+1);
    html+='<li style="margin:.25rem 0"><a href="#'+h.id+'">'+h.textContent+'</a></li>';
  });
  box.innerHTML=html+'</ol>';
  var anchor=main.querySelector('.answer-box')||main.querySelector('picture');
  if(anchor) anchor.insertAdjacentElement('afterend',box);
})();
