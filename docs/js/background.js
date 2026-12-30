(() => {
  const c = document.getElementById('bg');
  if (!c) return;
  const g = c.getContext('2d');
  if (!g) return;

  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const TAU = Math.PI * 2;
  let w = 0;
  let h = 0;
  let rafId = 0;

  const size = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = innerWidth;
    h = innerHeight;
    c.width = Math.round(w * dpr);
    c.height = Math.round(h * dpr);
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
  };

  size();
  addEventListener('resize', () => {
    size();
    if (still) draw(0);
  });

  const particles = Array.from({ length: 42 }, () => [
    Math.random(),
    Math.random(),
    Math.random() + 0.35,
  ]);

  function draw(t) {
    g.clearRect(0, 0, w, h);

    for (let i = 0; i < 3; i++) {
      const x = w * (0.5 + 0.4 * Math.sin(t / 14000 + i * 2));
      const y = h * (0.35 + 0.25 * Math.cos(t / 17000 + i));
      const r = Math.max(w, h) * 0.45;
      const grad = g.createRadialGradient(x, y, 0, x, y, r);
      grad.addColorStop(0, 'rgba(16, 185, 129, 0.13)');
      grad.addColorStop(1, 'transparent');
      g.fillStyle = grad;
      g.fillRect(0, 0, w, h);
    }

    g.strokeStyle = 'rgba(52, 211, 153, 0.045)';
    g.lineWidth = 1;
    g.beginPath();
    for (let x = 0; x < w; x += 72) {
      g.moveTo(x, 0);
      g.lineTo(x, h);
    }
    for (let y = 0; y < h; y += 72) {
      g.moveTo(0, y);
      g.lineTo(w, y);
    }
    g.stroke();

    g.fillStyle = 'rgba(167, 243, 208, 0.42)';
    for (const [x, y, s] of particles) {
      const py = (((y * h - (t * s) / 220) % h) + h) % h;
      g.beginPath();
      g.arc(x * w, py, s, 0, TAU);
      g.fill();
    }

    if (!still && !document.hidden) {
      rafId = requestAnimationFrame(draw);
    }
  }

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      cancelAnimationFrame(rafId);
    } else if (!still) {
      rafId = requestAnimationFrame(draw);
    }
  });

  draw(0);
})();
