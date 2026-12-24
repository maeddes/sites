// Falling snow + twinkling stars; tap for a burst of flakes
(() => {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const cv = document.getElementById('fx'), ctx = cv.getContext('2d');
  let W, H, dpr;
  const fit = () => { dpr = devicePixelRatio || 1; W = cv.width = innerWidth * dpr; H = cv.height = innerHeight * dpr; };
  fit(); addEventListener('resize', fit);
  const rnd = (a, b) => a + Math.random() * (b - a);
  const flake = (x, y, burst) => ({
    x, y, r: rnd(1.5, 4.5) * dpr, p: rnd(0, 6.3), sway: rnd(.4, 1.2),
    vx: burst ? rnd(-5, 5) * dpr : 0, vy: burst ? rnd(-6, -1) * dpr : rnd(.6, 2) * dpr, burst
  });
  const flakes = [], stars = [];
  for (let i = 0; i < 90; i++) flakes.push(flake(rnd(0, W), rnd(0, H), false));
  for (let i = 0; i < 22; i++) stars.push({ x: rnd(0, W), y: rnd(0, H * .6), s: rnd(5, 12) * dpr, p: rnd(0, 6.3), v: rnd(.02, .06) });
  addEventListener('pointerdown', e => { for (let i = 0; i < 40; i++) flakes.push(flake(e.clientX * dpr, e.clientY * dpr, true)); });

  const star = (x, y, s) => {
    ctx.beginPath();
    for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4, r = i % 2 ? s * .2 : s; ctx.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r); }
    ctx.closePath(); ctx.fill();
  };
  (function frame() {
    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = '#ffd166';
    for (const t of stars) { t.p += t.v; ctx.globalAlpha = Math.max(0, Math.sin(t.p)) * .9; star(t.x, t.y, t.s); }
    ctx.fillStyle = '#fff';
    for (let i = flakes.length - 1; i >= 0; i--) {
      const f = flakes[i];
      f.p += .02; f.x += f.vx + Math.sin(f.p) * f.sway * dpr; f.y += f.vy;
      if (f.burst) { f.vy += .2 * dpr; f.vx *= .98; }
      if (f.y > H + 10) { if (f.burst) { flakes.splice(i, 1); continue; } f.y = -10; f.x = rnd(0, W); }
      ctx.globalAlpha = .85; ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, 6.3); ctx.fill();
    }
    ctx.globalAlpha = 1;
    requestAnimationFrame(frame);
  })();
})();
