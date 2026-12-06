/* Base de la maquette Vitrine : thème, en-tête, apparitions, copie de l'e-mail, phrase de vision. */
window.Base = (() => {
  const params = new URLSearchParams(location.search);
  const root = document.documentElement;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches || params.has('static');
  root.classList.toggle('static', reduced);
  root.dataset.theme = params.get('theme') || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');

  function theme(btn) {
    const label = () => { btn.textContent = root.dataset.theme === 'dark' ? 'Clair' : 'Sombre'; };
    label();
    btn.addEventListener('click', () => { root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark'; label(); });
  }

  function header() {
    const h = document.querySelector('header.top');
    const f = () => h.classList.toggle('scrolled', scrollY > 10);
    addEventListener('scroll', f, { passive: true }); f();
  }

  function reveal(threshold = 0.2) {
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    }, { threshold });
    document.querySelectorAll('.reveal').forEach((el) => (reduced ? el.classList.add('in') : io.observe(el)));
  }

  function copy(btn, text) {
    btn.addEventListener('click', async () => {
      try { await navigator.clipboard.writeText(text); btn.textContent = 'Copiée'; }
      catch { btn.textContent = 'Sélectionnez-la'; }
      setTimeout(() => { btn.textContent = 'Copier'; }, 1800);
    });
  }

  function vision(section, p) {
    p.innerHTML = p.textContent.trim().split(/\s+/).map((w) => `<span class="w">${w}</span>`).join(' ');
    if (reduced) return;
    const words = [...p.querySelectorAll('.w')];
    const tick = () => {
      const r = section.getBoundingClientRect();
      const k = Math.min(1, Math.max(0, (-r.top + innerHeight * 0.2) / (r.height - innerHeight * 0.9)));
      const n = Math.round(k * words.length);
      words.forEach((w, i) => w.classList.toggle('on', i < n));
    };
    addEventListener('scroll', tick, { passive: true }); tick();
  }

  return { params, reduced, theme, header, reveal, copy, vision };
})();
