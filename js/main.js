/* 씨앗회계법인 — interactions */
document.addEventListener('DOMContentLoaded', function () {

  // --- sticky header state ---
  const header = document.querySelector('.site-header');
  const setSolid = () => {
    if (window.scrollY > 40) header.classList.add('solid');
    else header.classList.remove('solid');
  };
  setSolid();
  window.addEventListener('scroll', setSolid, { passive: true });

  // --- mobile nav ---
  const toggle = document.querySelector('.nav-toggle');
  const nav = document.querySelector('.nav');
  if (toggle && nav) {
    toggle.addEventListener('click', () => nav.classList.toggle('open'));
    nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => nav.classList.remove('open')));
  }

  // --- scroll reveal ---
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  document.querySelectorAll('.reveal').forEach(el => io.observe(el));

  // --- count up stats ---
  const stats = document.querySelectorAll('[data-count]');
  if (stats.length) {
    const sio = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (!e.isIntersecting) return;
        const el = e.target;
        const target = parseFloat(el.dataset.count);
        const dur = 1400; const start = performance.now();
        const tick = (now) => {
          const p = Math.min((now - start) / dur, 1);
          const eased = 1 - Math.pow(1 - p, 3);
          el.textContent = (target % 1 === 0)
            ? Math.floor(eased * target).toLocaleString()
            : (eased * target).toFixed(1);
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
        sio.unobserve(el);
      });
    }, { threshold: 0.5 });
    stats.forEach(s => sio.observe(s));
  }

  // --- news tabs ---
  const tabs = document.querySelectorAll('.tab-bar button');
  if (tabs.length) {
    tabs.forEach(btn => btn.addEventListener('click', () => {
      tabs.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const f = btn.dataset.filter;
      document.querySelectorAll('.news-row').forEach(row => {
        row.style.display = (f === 'all' || row.dataset.cat === f) ? '' : 'none';
      });
    }));
  }

  // --- contact form ---
  const form = document.getElementById('inquiry-form');
  if (form) {
    form.addEventListener('submit', (ev) => {
      ev.preventDefault();
      const ok = document.getElementById('form-success');
      ok.classList.add('show');
      form.reset();
      ok.scrollIntoView({ behavior: 'smooth', block: 'center' });
      setTimeout(() => ok.classList.remove('show'), 6000);
    });
  }
});
