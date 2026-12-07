// Le dé du héros : un toucher le fait culbuter (planche 10 × 8 de l'app), puis il revient au repos.
(() => {
  const die = document.querySelector('.die');
  if (!die || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const roll = die.querySelector('.die__roll');
  const COLS = 10, ROWS = 8, N = COLS * ROWS, MS = 1020;
  let sheet = null, busy = false;
  const load = () => sheet || (sheet = new Promise((ok) => {
    const img = new Image();
    img.onload = ok;
    img.onerror = ok;
    img.src = '/dappa/img/roll.webp?v=2';
    roll.style.backgroundImage = 'url(/dappa/img/roll.webp?v=2)';
  }));
  die.addEventListener('pointerenter', load, { once: true });
  die.addEventListener('click', async () => {
    if (busy) return;
    busy = true;
    await load();
    die.classList.add('is-rolling');
    const t0 = performance.now();
    const step = (t) => {
      const p = Math.min(1, (t - t0) / MS);
      const i = Math.min(N - 1, Math.floor(p * N)); // vitesse constante, comme l'app
      roll.style.backgroundPosition = `${(i % COLS) * 100 / (COLS - 1)}% ${Math.floor(i / COLS) * 100 / (ROWS - 1)}%`;
      if (p < 1) requestAnimationFrame(step);
      else { die.classList.remove('is-rolling'); busy = false; }
    };
    requestAnimationFrame(step);
  });
})();
