const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];

const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = matchMedia('(hover: hover) and (pointer: fine)').matches;
const isMobile = innerWidth < 768 || matchMedia('(pointer: coarse)').matches;
const isBn = document.documentElement.lang === 'bn';

const bnDigits = s => String(s).replace(/\d/g, d => '০১২৩৪৫৬৭৮৯'[d]);
const fmtNum = (val, decimals = 2) => {
  const fixed = Number.isFinite(val) ? val.toFixed(decimals) : '0.00';
  const parts = fixed.split('.');
  parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  const out = parts.join('.');
  return isBn ? bnDigits(out) : out;
};
const fmtTk = val => {
  const abs = Math.abs(val);
  const str = `৳${fmtNum(abs, 2)}`;
  if (Math.abs(val) < 0.005) return `৳${isBn ? '০.০০' : '0.00'}`;
  return (val > 0 ? '+' : '−') + str;
};

let currentIdx = 0;
let autoOrbit = !reducedMotion && !isMobile;
let orbitTimer = 0;

const cfCards = $$('.cf-card');
const tabBtns = $$('[data-go]');
const chapterBtns = $$('.chapter-pill');
const dotsWrap = $('#stage-dots');

if (dotsWrap && cfCards.length) {
  cfCards.forEach((_, idx) => {
    const dot = document.createElement('button');
    dot.type = 'button';
    dot.className = 'stage-dot' + (idx === 0 ? ' on' : '');
    dot.setAttribute('aria-label', isBn ? `স্ক্রিন ${bnDigits(idx + 1)}-এ যান` : `Go to screen ${idx + 1}`);
    dot.addEventListener('click', () => {
      setStage(idx);
      restartOrbit();
    });
    dotsWrap.appendChild(dot);
  });
}
const dotBtns = $$('.stage-dot');

function updateStageCaption() {
  const active = cfCards[currentIdx];
  if (!active || !$('#stage-title')) return;
  $('#stage-title').textContent = isBn ? active.dataset.bnLabel : active.dataset.label;
  $('#stage-desc').textContent = isBn ? active.dataset.bnDesc : active.dataset.desc;
}

function updateLightboxCaption() {
  const active = cfCards[currentIdx];
  if (!active || !$('#box-caption')) return;
  const label = isBn ? active.dataset.bnLabel : active.dataset.label;
  const count = isBn ? `${bnDigits(currentIdx + 1)} / ${bnDigits(cfCards.length)}` : `${currentIdx + 1} / ${cfCards.length}`;
  $('#box-caption').textContent = `${label} (${count})`;
}

function setStage(index) {
  const n = cfCards.length;
  if (!n) return;
  currentIdx = ((index % n) + n) % n;

  cfCards.forEach((card, i) => {
    card.classList.remove('is-center', 'is-prev', 'is-next', 'is-far-prev', 'is-far-next', 'is-hidden');
    let d = i - currentIdx;
    if (d > n / 2) d -= n;
    if (d < -n / 2) d += n;

    if (d === 0) {
      card.classList.add('is-center');
      card.setAttribute('aria-current', 'true');
      card.tabIndex = 0;
    } else {
      card.removeAttribute('aria-current');
      if (d === -1) { card.classList.add('is-prev'); card.tabIndex = 0; }
      else if (d === 1) { card.classList.add('is-next'); card.tabIndex = 0; }
      else if (d === -2) { card.classList.add('is-far-prev'); card.tabIndex = -1; }
      else if (d === 2) { card.classList.add('is-far-next'); card.tabIndex = -1; }
      else { card.classList.add('is-hidden'); card.tabIndex = -1; }
    }
  });

  tabBtns.forEach(b => {
    const on = Number(b.dataset.go) === currentIdx;
    b.classList.toggle('on', on);
    b.setAttribute('aria-pressed', String(on));
  });

  dotBtns.forEach((d, i) => d.classList.toggle('on', i === currentIdx));
  updateStageCaption();
}

function openLightbox(idx) {
  const box = $('#box');
  if (!box) return;
  setStage(idx);
  const img = cfCards[currentIdx].querySelector('img');
  const boxImg = $('#box img');
  boxImg.src = img.src;
  boxImg.alt = img.alt;
  updateLightboxCaption();
  if (!box.open) box.showModal();
}

function syncOrbitButton() {
  const btn = $('#orbit-toggle');
  if (!btn) return;
  btn.setAttribute('aria-pressed', String(autoOrbit));
  btn.textContent = autoOrbit
    ? (isBn ? '⏸ অটো স্লাইড' : '⏸ Auto slide')
    : (isBn ? '▶ অটো স্লাইড' : '▶ Auto slide');
}

function stopOrbit() {
  clearInterval(orbitTimer);
  orbitTimer = 0;
}

function startOrbit() {
  stopOrbit();
  if (!autoOrbit || reducedMotion || document.hidden || !cfCards.length) return;
  orbitTimer = setInterval(() => {
    if ($('#box')?.open) return;
    setStage(currentIdx + 1);
  }, 4200);
}

function restartOrbit() {
  if (autoOrbit) startOrbit();
}

// Dialog openers + backdrop close
$$('[data-open]').forEach(btn => {
  btn.addEventListener('click', () => {
    const dlg = $('#' + btn.dataset.open);
    if (dlg) dlg.showModal();
  });
});

$$('dialog').forEach(dlg => {
  dlg.addEventListener('click', e => {
    if (e.target === dlg) dlg.close();
  });
});

// Copy email button
const copyBtn = $('#copy');
if (copyBtn) {
  let copyTimer;
  copyBtn.addEventListener('click', async e => {
    const btn = e.currentTarget;
    const mail = btn.dataset.mail;
    const original = btn.dataset.label || btn.textContent;
    btn.dataset.label = original;
    let ok = false;
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(mail);
        ok = true;
      } else {
        const ta = document.createElement('textarea');
        ta.value = mail;
        ta.setAttribute('readonly', '');
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        ok = document.execCommand('copy');
        document.body.removeChild(ta);
      }
    } catch {}
    btn.textContent = ok ? (isBn ? 'কপি হয়েছে' : 'Copied!') : mail;
    clearTimeout(copyTimer);
    copyTimer = setTimeout(() => { btn.textContent = original; }, 2200);
  });
}

// Hero interactive 3D deck
const deck = $('#hero-deck');
const deckCards = $$('.deck-card');

deckCards.forEach(card => {
  card.addEventListener('click', () => {
    const slot = card.dataset.slot;
    if (slot === 'center') {
      document.querySelector('#screens')?.scrollIntoView({ behavior: 'smooth' });
      return;
    }
    const centerCard = deckCards.find(c => c.dataset.slot === 'center');
    if (centerCard) {
      centerCard.dataset.slot = slot;
      centerCard.setAttribute('aria-pressed', 'false');
    }
    card.dataset.slot = 'center';
    card.setAttribute('aria-pressed', 'true');
  });
});

if (deck && !reducedMotion && finePointer) {
  deck.addEventListener('pointermove', e => {
    const r = deck.getBoundingClientRect();
    const px = ((e.clientX - r.left) / r.width - 0.5) * 2;
    const py = ((e.clientY - r.top) / r.height - 0.5) * 2;
    deck.style.setProperty('--px', px.toFixed(3));
    deck.style.setProperty('--py', py.toFixed(3));
  });
  deck.addEventListener('pointerleave', () => {
    deck.style.setProperty('--px', '0');
    deck.style.setProperty('--py', '0');
  });
}

// Coverflow events + mouse/touch drag fix
const coverflow = $('#coverflow');
if (coverflow && cfCards.length) {
  cfCards.forEach((card, idx) => {
    card.addEventListener('click', () => {
      if (idx === currentIdx) openLightbox(idx);
      else {
        setStage(idx);
        restartOrbit();
      }
    });
  });

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      setStage(Number(btn.dataset.go));
      restartOrbit();
    });
  });

  $('#stage-prev')?.addEventListener('click', () => {
    setStage(currentIdx - 1);
    restartOrbit();
  });

  $('#stage-next')?.addEventListener('click', () => {
    setStage(currentIdx + 1);
    restartOrbit();
  });

  $('#orbit-toggle')?.addEventListener('click', () => {
    autoOrbit = !autoOrbit;
    syncOrbitButton();
    if (autoOrbit) startOrbit();
    else stopOrbit();
  });

  coverflow.addEventListener('pointerenter', stopOrbit);
  coverflow.addEventListener('pointerleave', () => { if (autoOrbit) startOrbit(); });

  let swipeStartX = null;
  let swiped = false;
  coverflow.addEventListener('pointerdown', e => { swipeStartX = e.clientX; });
  coverflow.addEventListener('pointerup', e => {
    if (swipeStartX === null) return;
    const dx = e.clientX - swipeStartX;
    swipeStartX = null;
    if (Math.abs(dx) > 42) {
      swiped = true;
      setTimeout(() => { swiped = false; }, 0);
      setStage(currentIdx + (dx < 0 ? 1 : -1));
      restartOrbit();
    }
  });
  coverflow.addEventListener('click', e => {
    if (swiped) e.stopPropagation();
  }, true);

  $('#box-prev')?.addEventListener('click', () => openLightbox(currentIdx - 1));
  $('#box-next')?.addEventListener('click', () => openLightbox(currentIdx + 1));
  addEventListener('keydown', e => {
    if (!$('#box')?.open) return;
    if (e.key === 'ArrowRight') openLightbox(currentIdx + 1);
    if (e.key === 'ArrowLeft') openLightbox(currentIdx - 1);
  });

  setStage(0);
  syncOrbitButton();
  startOrbit();

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) stopOrbit();
    else if (autoOrbit) startOrbit();
  });
}

// Video controls & chapter sync
const videoShell = $('#video-shell');
const appVideo = $('#app-video');
const ratioBtns = $$('[data-ratio]');

if (videoShell && appVideo) {
  ratioBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      videoShell.dataset.ratio = btn.dataset.ratio;
      ratioBtns.forEach(b => {
        const on = b === btn;
        b.classList.toggle('on', on);
        b.setAttribute('aria-pressed', String(on));
      });
    });
  });

  appVideo.addEventListener('timeupdate', () => {
    const t = appVideo.currentTime;
    let activeBtn = chapterBtns[0];
    for (const btn of chapterBtns) {
      if (t + 0.4 >= Number(btn.dataset.seek)) activeBtn = btn;
    }
    chapterBtns.forEach(b => b.classList.toggle('on', b === activeBtn));
  });

  chapterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      chapterBtns.forEach(b => b.classList.toggle('on', b === btn));
      const seek = Number(btn.dataset.seek);
      const doSeek = () => {
        appVideo.currentTime = seek;
        appVideo.play().catch(() => {});
      };
      if (appVideo.readyState >= 1) doSeek();
      else appVideo.addEventListener('loadedmetadata', doSeek, { once: true });
      if (btn.dataset.screen !== undefined) {
        setStage(Number(btn.dataset.screen));
      }
    });
  });
}

// Live Meal Rate Calculator (integer poisha precision)
const calcOpen = $('#c-open');
const calcBazar = $('#c-bazar');
const calcClose = $('#c-close');
const calcMeals = $('#c-meals');
const calcMyMeals = $('#c-my-meals');
const calcDeposit = $('#c-deposit');

function updateCalc() {
  if (!calcOpen || !calcBazar || !calcMeals) return;
  const openP = Math.round((parseFloat(calcOpen.value) || 0) * 100);
  const bazarP = Math.round((parseFloat(calcBazar.value) || 0) * 100);
  const closeP = Math.round((parseFloat(calcClose.value) || 0) * 100);
  const totalMeals = Math.max(0, parseFloat(calcMeals.value) || 0);
  const myMeals = Math.max(0, parseFloat(calcMyMeals.value) || 0);
  const depositP = Math.round((parseFloat(calcDeposit.value) || 0) * 100);

  const actualP = Math.max(0, openP + bazarP - closeP);
  const rateP = totalMeals > 0 ? Math.round(actualP / totalMeals) : 0;
  // Use exact unrounded meal rate (matching MessMate app's zero-drift poisha engine)
  const myCostP = totalMeals > 0 ? Math.round((actualP * myMeals) / totalMeals) : 0;
  const balP = depositP - myCostP;

  $('#out-rate').textContent = `৳${fmtNum(rateP / 100, 2)}`;
  $('#out-actual').textContent = `৳${fmtNum(actualP / 100, 2)}`;
  $('#out-cost').textContent = `৳${fmtNum(myCostP / 100, 2)}`;
  $('#out-bal').textContent = fmtTk(balP / 100);

  const badge = $('#out-badge');
  if (balP > 0) {
    badge.className = 'status-badge receive';
    badge.textContent = isBn ? 'পাবেন' : 'Receive';
  } else if (balP < 0) {
    badge.className = 'status-badge due';
    badge.textContent = isBn ? 'দিবেন' : 'Due';
  } else {
    badge.className = 'status-badge settled';
    badge.textContent = isBn ? 'সমান' : 'Settled';
  }

  $('#out-formula').textContent = isBn
    ? `(${fmtNum(openP / 100, 0)} + ${fmtNum(bazarP / 100, 0)} − ${fmtNum(closeP / 100, 0)}) ÷ ${fmtNum(totalMeals, 1)} = ৳${fmtNum(rateP / 100, 2)}`
    : `(${fmtNum(openP / 100, 0)} + ${fmtNum(bazarP / 100, 0)} − ${fmtNum(closeP / 100, 0)}) ÷ ${fmtNum(totalMeals, 1)} = ৳${fmtNum(rateP / 100, 2)}`;
}

if (calcOpen) {
  [calcOpen, calcBazar, calcClose, calcMeals, calcMyMeals, calcDeposit].forEach(inp => {
    inp.addEventListener('input', updateCalc);
  });
  $('#calc-reset')?.addEventListener('click', () => {
    calcOpen.value = 850;
    calcBazar.value = 9050;
    calcClose.value = 450;
    calcMeals.value = 298.5;
    calcMyMeals.value = 66.5;
    calcDeposit.value = 3500;
    updateCalc();
  });
  updateCalc();
}

// Scroll progress bar & subtle hero parallax
let scrollTick = false;
function onScroll() {
  if (scrollTick) return;
  scrollTick = true;
  requestAnimationFrame(() => {
    const max = document.documentElement.scrollHeight - innerHeight;
    const pct = max > 0 ? Math.min(100, Math.max(0, (scrollY / max) * 100)) : 0;
    const bar = $('#bar');
    if (bar) bar.style.width = pct + '%';

    if (deck && !reducedMotion && !isMobile) {
      const progress = Math.min(1, Math.max(0, scrollY / 520));
      deck.style.setProperty('--scroll', progress.toFixed(3));
    }
    scrollTick = false;
  });
}
addEventListener('scroll', onScroll, { passive: true });
addEventListener('resize', onScroll, { passive: true });
onScroll();

// Scroll reveal
if (!reducedMotion && 'IntersectionObserver' in window) {
  const revIo = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in');
        revIo.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });
  $$('.reveal').forEach(el => revIo.observe(el));
} else {
  $$('.reveal').forEach(el => el.classList.add('in'));
}

// Active nav highlight
const navLinks = $$('.nav-links a');
if (navLinks.length) {
  const navIo = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      navLinks.forEach(a => a.classList.toggle('on', a.hash === '#' + entry.target.id));
    });
  }, { rootMargin: '-40% 0px -55%' });
  $$('section[id]').forEach(s => navIo.observe(s));
}

// Bento spotlight hover
if (finePointer) {
  $$('.bento article').forEach(card => {
    card.addEventListener('pointermove', e => {
      const r = card.getBoundingClientRect();
      card.style.setProperty('--x', `${e.clientX - r.left}px`);
      card.style.setProperty('--y', `${e.clientY - r.top}px`);
    });
  });
}
