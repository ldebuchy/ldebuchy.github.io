/* Base commune des maquettes : thème, lien personnalisé, apparitions, phrase de vision, panorama. */
window.Base = (() => {
  const params = new URLSearchParams(location.search);
  const root = document.documentElement;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches || params.has('static');
  root.classList.toggle('static', reduced);
  root.dataset.theme = params.get('theme') || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');

  // ?for=Acme : nom d'entreprise affiché tel quel, nettoyé, rien n'est stocké ni envoyé.
  const company = (params.get('for') || '').replace(/[^\p{L}\p{N} &.'-]/gu, '').trim().slice(0, 30);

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

  // Illustration à plat d'un intérieur industriel, pour la visite virtuelle de Cyclife.
  function pano(box) {
    const svg = box.querySelector('svg.strip');
    const W = 1500;
    svg.setAttribute('viewBox', `0 0 ${W} 210`);
    let s = `<line x1="0" y1="186" x2="${W}" y2="186"/><line x1="0" y1="38" x2="${W}" y2="38"/><line x1="0" y1="52" x2="${W}" y2="52"/>`;
    let x = 30, k = 0;
    while (x < W - 80) {
      const kind = k++ % 5;
      if (kind === 0) { s += `<rect x="${x}" y="78" width="78" height="108" rx="30"/><line x1="${x}" y1="110" x2="${x + 78}" y2="110"/><line x1="${x}" y1="150" x2="${x + 78}" y2="150"/>`; x += 120; }
      else if (kind === 1) { s += `<line x1="${x}" y1="52" x2="${x}" y2="186"/><line x1="${x + 26}" y1="52" x2="${x + 26}" y2="186"/>`; for (let y = 66; y < 186; y += 16) s += `<line x1="${x}" y1="${y}" x2="${x + 26}" y2="${y}"/>`; x += 70; }
      else if (kind === 2) { s += `<line x1="${x}" y1="96" x2="${x + 150}" y2="96"/><line x1="${x}" y1="108" x2="${x + 150}" y2="108"/><circle cx="${x + 75}" cy="102" r="14"/><path d="M${x + 65} 92 L${x + 85} 112 M${x + 85} 92 L${x + 65} 112"/>`; x += 190; }
      else if (kind === 3) { s += `<rect x="${x}" y="120" width="54" height="66" rx="4"/><circle cx="${x + 27}" cy="146" r="9"/><line x1="${x + 27}" y1="52" x2="${x + 27}" y2="120"/>`; x += 96; }
      else { s += `<path d="M${x} 186 L${x} 140 L${x + 110} 140 L${x + 110} 186"/><line x1="${x}" y1="160" x2="${x + 110}" y2="160"/>`; for (let i = 0; i <= 110; i += 22) s += `<line x1="${x + i}" y1="140" x2="${x + i}" y2="186"/>`; x += 150; }
    }
    svg.innerHTML = s;
    const setW = () => box.style.setProperty('--pano-w', box.clientWidth + 'px');
    setW(); addEventListener('resize', setW);
  }

  return { params, reduced, company, theme, header, reveal, copy, vision, pano };
})();
