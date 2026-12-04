// Le dé du héros : un toucher le fait culbuter (planche 8 × 4 de l'app), puis il revient au repos.
(() => {
  const die = document.querySelector('.die');
  if (!die || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const roll = die.querySelector('.die__roll');
  const COLS = 8, ROWS = 4, N = COLS * ROWS, MS = 1000;
  let sheet = null, busy = false;
  const load = () => sheet || (sheet = new Promise((ok) => {
    const img = new Image();
    img.onload = ok;
    img.onerror = ok;
    img.src = '/dappa/img/roll.webp';
    roll.style.backgroundImage = 'url(/dappa/img/roll.webp)';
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
      const i = Math.floor((1 - (1 - p) * (1 - p)) * N) % N; // ralentit en fin de culbute
      roll.style.backgroundPosition = `${(i % COLS) * 100 / (COLS - 1)}% ${Math.floor(i / COLS) * 100 / (ROWS - 1)}%`;
      if (p < 1) requestAnimationFrame(step);
      else { die.classList.remove('is-rolling'); busy = false; }
    };
    requestAnimationFrame(step);
  });
})();
