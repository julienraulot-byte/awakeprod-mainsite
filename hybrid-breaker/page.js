// The one live thing: hold to stand and fire, let go to duck. Then: reveal, lazy loops, chapters, bosses.
(() => {
  const d = document, h = d.documentElement; h.classList.add('js');
  const $ = (s, r = d) => r.querySelector(s), $$ = (s, r = d) => [...r.querySelectorAll(s)];
  const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const run = v => { if (!v.src && v.dataset.src) v.src = v.dataset.src; return v.play().catch(() => {}); };

  const hero = $('.hero'), play = $('.play'), btn = $('.hold'), duck = $('.duck'), fire = $('.fire');
  let on = false;
  const up = () => { if (on) return; on = true; if (fire.readyState) fire.currentTime = 0; run(fire); hero.classList.add('held'); };
  const down = () => { if (!on) return; on = false; hero.classList.remove('held'); fire.pause(); };
  play.addEventListener('pointerdown', e => { if (e.button) return; play.setPointerCapture(e.pointerId); up(); });
  ['pointerup', 'pointercancel', 'lostpointercapture'].forEach(n => play.addEventListener(n, down));
  play.addEventListener('contextmenu', e => e.preventDefault());
  btn.addEventListener('keydown', e => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); up(); } });
  btn.addEventListener('keyup', down); btn.addEventListener('blur', down);
  fire.addEventListener('ended', down); // the magazine is empty: he goes down by himself
  fire.load();

  const eye = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); eye.unobserve(e.target); }
  }), { rootMargin: '0px 0px -8% 0px' });
  $$('.rv').forEach(e => eye.observe(e));
  let still = calm; const seen = new Map();
  const see = new IntersectionObserver(es => es.forEach(e => {
    seen.set(e.target, e.isIntersecting); if (e.isIntersecting && !still) run(e.target); else e.target.pause();
  }), { rootMargin: '120px' });
  $$('video.loop').forEach(v => see.observe(v));
  const stop = $('.stop'), word = stop.textContent;
  const label = () => { stop.textContent = still ? stop.dataset.alt : word; };
  stop.addEventListener('click', () => { still = !still; label(); seen.forEach((on, v) => { if (still) v.pause(); else if (on) run(v); }); });
  label();

  const acc = $('.acc'), chs = $$('.ch');
  const fit = () => { const w = acc.clientWidth - 2 * parseFloat(getComputedStyle(acc).paddingLeft); acc.style.setProperty('--open', w * 9 / 13 + 'px'); };
  const open = c => chs.forEach(x => { const y = x === c; x.classList.toggle('on', y); $('.ch__b', x).setAttribute('aria-expanded', y); });
  chs.forEach(c => $('.ch__b', c).addEventListener('click', () => open(c)));
  addEventListener('resize', fit); fit();

  const bv = $('.boss__v video'), bt = $('#bt'), bs = $$('.boss button');
  bs.forEach(b => b.addEventListener('click', () => {
    bs.forEach(x => x.setAttribute('aria-pressed', x === b));
    bt.textContent = $('p', b.parentNode).textContent;
    bv.poster = '/hybrid-breaker/media/' + b.dataset.v + '.webp'; bv.src = '/hybrid-breaker/media/' + b.dataset.v + '.mp4';
    if (!still) bv.play().catch(() => {});
  }));
})();
