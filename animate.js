// ShawDrafts live animations: reveal, typing rotator, counters, marquee, card tilt
document.addEventListener('DOMContentLoaded', () => {
  const els = document.querySelectorAll('.post-card, .platform, .info-card, .gig, .testi, .stat, .work-card');
  els.forEach(el => el.classList.add('reveal'));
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

  // Animated counters
  const nums = document.querySelectorAll('.num[data-count]');
  const cio = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      cio.unobserve(e.target);
      const target = +e.target.dataset.count, pre = e.target.dataset.prefix || '', suf = e.target.dataset.suffix || '';
      const t0 = performance.now(), dur = 1300;
      (function step(t) {
        const p = Math.min((t - t0) / dur, 1), eased = 1 - Math.pow(1 - p, 3);
        e.target.textContent = pre + Math.round(target * eased) + suf;
        if (p < 1) requestAnimationFrame(step);
      })(t0);
    });
  }, { threshold: 0.4 });
  nums.forEach(n => cio.observe(n));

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
