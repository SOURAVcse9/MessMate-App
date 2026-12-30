const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];

const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = matchMedia('(hover: hover) and (pointer: fine)').matches;

const TITLES = {
  en: 'MessMate: Free Mess Manager App for Bangladesh | মিল হিসাব',
  bn: 'MessMate: বাংলাদেশের ফ্রি মেস ম্যানেজার অ্যাপ | মিল হিসাব',
};

let bn = false;
let currentIdx = 0;
let autoOrbit = !reducedMotion;
let orbitTimer = 0;
let previewObjectUrl = '';

const cfCards = $$('.cf-card');
const tabBtns = $$('[data-go]');
const chapterBtns = $$('.chapter-pill');
const dotsWrap = $('#stage-dots');

// Build carousel dots
cfCards.forEach((_, idx) => {
  const dot = document.createElement('button');
  dot.type = 'button';
  dot.className = 'stage-dot' + (idx === 0 ? ' on' : '');
  dot.setAttribute('aria-label', `Go to screen ${idx + 1}`);
  dot.addEventListener('click', () => {
    setStage(idx);
    restartOrbit();
  });
  dotsWrap.appendChild(dot);
});
const dotBtns = $$('.stage-dot');

function updateStageCaption() {
  const active = cfCards[currentIdx];
  if (!active) return;
  $('#stage-title').textContent = bn ? active.dataset.bnLabel : active.dataset.label;
  $('#stage-desc').textContent = bn ? active.dataset.bnDesc : active.dataset.desc;
}

function updateLightboxCaption() {
  const active = cfCards[currentIdx];
  if (!active) return;
  const label = bn ? active.dataset.bnLabel : active.dataset.label;
  $('#box-caption').textContent = `${label} (${currentIdx + 1} / ${cfCards.length})`;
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
  setStage(idx);
  const img = cfCards[currentIdx].querySelector('img');
  const boxImg = $('#box img');
  boxImg.src = img.src;
  boxImg.alt = img.alt;
  updateLightboxCaption();
  if (!$('#box').open) $('#box').showModal();
}

function syncOrbitButton() {
  const btn = $('#orbit-toggle');
  if (!btn) return;
  btn.setAttribute('aria-pressed', String(autoOrbit));
  btn.textContent = autoOrbit
    ? (bn ? '⏸ অটো স্লাইড' : '⏸ Auto slide')
    : (bn ? '▶ চালু করুন' : '▶ Auto slide');
}

function stopOrbit() {
  clearInterval(orbitTimer);
  orbitTimer = 0;
}

function startOrbit() {
  stopOrbit();
  if (!autoOrbit || reducedMotion || document.hidden) return;
  orbitTimer = setInterval(() => {
    if ($('#box').open) return;
    setStage(currentIdx + 1);
  }, 3800);
}

function restartOrbit() {
  if (autoOrbit) startOrbit();
}

// ---------- Language Toggle ----------
function setLang(v) {
  bn = v;
  $$('[data-bn]').forEach(el => {
    if (el.dataset.en === undefined) el.dataset.en = el.textContent;
    el.textContent = bn ? el.dataset.bn : el.dataset.en;
  });
  document.documentElement.lang = bn ? 'bn' : 'en';
  document.title = bn ? TITLES.bn : TITLES.en;
  const langBtn = $('#lang');
  langBtn.textContent = bn ? 'EN' : 'বাংলা';
  langBtn.setAttribute('aria-pressed', String(bn));
  langBtn.setAttribute('aria-label', bn ? 'Switch language to English' : 'Switch language to Bangla');
  syncOrbitButton();
  updateStageCaption();
  if ($('#box').open) updateLightboxCaption();
  try {
    localStorage.setItem('messmate-lang', bn ? 'bn' : 'en');
  } catch {}
}

$('#lang').addEventListener('click', () => setLang(!bn));
try {
  if (localStorage.getItem('messmate-lang') === 'bn') setLang(true);
} catch {}

// ---------- Dialogs ----------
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

// ---------- Copy Email ----------
let copyTimer;
$('#copy').addEventListener('click', async e => {
  const btn = e.currentTarget;
  const mail = btn.dataset.mail;
  const original = bn ? btn.dataset.bn : (btn.dataset.en ?? 'Copy email');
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
  btn.textContent = ok ? (bn ? 'কপি হয়েছে' : 'Copied!') : mail;
  clearTimeout(copyTimer);
  copyTimer = setTimeout(() => {
    btn.textContent = bn ? btn.dataset.bn : (btn.dataset.en ?? original);
  }, 2200);
});

// ---------- Hero 3D Interactive Phone Deck ----------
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

// ---------- Coverflow Wiring ----------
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

$('#stage-prev').addEventListener('click', () => {
  setStage(currentIdx - 1);
  restartOrbit();
});

$('#stage-next').addEventListener('click', () => {
  setStage(currentIdx + 1);
  restartOrbit();
});

$('#orbit-toggle').addEventListener('click', () => {
  autoOrbit = !autoOrbit;
  syncOrbitButton();
  if (autoOrbit) startOrbit();
  else stopOrbit();
});

const coverflow = $('#coverflow');
coverflow.addEventListener('pointerenter', stopOrbit);
coverflow.addEventListener('pointerleave', () => { if (autoOrbit) startOrbit(); });

// Touch / pointer swipe on coverflow
let swipeStartX = null;
coverflow.addEventListener('pointerdown', e => { swipeStartX = e.clientX; });
coverflow.addEventListener('pointerup', e => {
  if (swipeStartX === null) return;
  const dx = e.clientX - swipeStartX;
  swipeStartX = null;
  if (Math.abs(dx) > 42) {
    setStage(currentIdx + (dx < 0 ? 1 : -1));
    restartOrbit();
  }
});

// Lightbox Prev/Next + keyboard
$('#box-prev').addEventListener('click', () => openLightbox(currentIdx - 1));
$('#box-next').addEventListener('click', () => openLightbox(currentIdx + 1));
addEventListener('keydown', e => {
  if (!$('#box').open) return;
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

// ---------- Full-App Video Stage ----------
const videoShell = $('#video-shell');
const videoFrame = $('#video-frame');
const demoVideo = $('#demo-video');
const videoPlaceholder = $('#video-placeholder');
const videoToolbar = $('#video-toolbar');
const videoFileName = $('#video-file-name');
const fileInput = $('#video-file-input');
const ratioBtns = $$('[data-ratio]');

function setRatio(ratio) {
  videoShell.dataset.ratio = ratio;
  ratioBtns.forEach(b => {
    const on = b.dataset.ratio === ratio;
    b.classList.toggle('on', on);
    b.setAttribute('aria-pressed', String(on));
  });
}

ratioBtns.forEach(btn => {
  btn.addEventListener('click', () => setRatio(btn.dataset.ratio));
});

function loadVideoSource(src, webmSrc = '', label = '') {
  demoVideo.innerHTML = '';
  const mp4 = document.createElement('source');
  mp4.src = src;
  mp4.type = 'video/mp4';
  demoVideo.appendChild(mp4);
  if (webmSrc) {
    const webm = document.createElement('source');
    webm.src = webmSrc;
    webm.type = 'video/webm';
    demoVideo.appendChild(webm);
  }
  demoVideo.load();
  demoVideo.hidden = false;
  videoPlaceholder.hidden = true;
  if (label) {
    videoFileName.textContent = label;
    videoToolbar.hidden = false;
  }
}

demoVideo.addEventListener('loadedmetadata', () => {
  if (demoVideo.videoWidth && demoVideo.videoHeight) {
    setRatio(demoVideo.videoHeight > demoVideo.videoWidth ? 'portrait' : 'landscape');
  }
});

// If user configures a deployed video URL on #video-shell, auto-load it with zero 404 otherwise
const configuredSrc = videoShell.dataset.videoSrc?.trim();
if (configuredSrc) {
  loadVideoSource(configuredSrc, videoShell.dataset.videoWebm?.trim() || '');
}

// Highlight active chapter pill automatically while video plays
demoVideo.addEventListener('timeupdate', () => {
  const t = demoVideo.currentTime;
  let activeBtn = chapterBtns[0];
  for (const btn of chapterBtns) {
    if (t + 0.4 >= Number(btn.dataset.seek)) activeBtn = btn;
  }
  chapterBtns.forEach(b => b.classList.toggle('on', b === activeBtn));
});

function handleLocalFile(file) {
  if (!file || !file.type.startsWith('video/')) return;
  if (previewObjectUrl) URL.revokeObjectURL(previewObjectUrl);
  previewObjectUrl = URL.createObjectURL(file);
  loadVideoSource(previewObjectUrl, '', `${file.name} (${(file.size / 1048576).toFixed(1)} MB)`);
  demoVideo.play().catch(() => {});
}

['pick-video', 'pick-video-btn', 'change-video-btn'].forEach(id => {
  const el = $('#' + id);
  if (el) el.addEventListener('click', () => fileInput.click());
});

fileInput.addEventListener('change', () => {
  handleLocalFile(fileInput.files?.[0]);
  fileInput.value = '';
});

['dragenter', 'dragover'].forEach(ev => {
  videoFrame.addEventListener(ev, e => {
    e.preventDefault();
    videoFrame.classList.add('dragover');
  });
});

['dragleave', 'drop'].forEach(ev => {
  videoFrame.addEventListener(ev, e => {
    e.preventDefault();
    videoFrame.classList.remove('dragover');
  });
});

videoFrame.addEventListener('drop', e => {
  handleLocalFile(e.dataTransfer?.files?.[0]);
});

chapterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    chapterBtns.forEach(b => b.classList.toggle('on', b === btn));
    const seek = Number(btn.dataset.seek);
    if (!demoVideo.hidden) {
      const doSeek = () => {
        demoVideo.currentTime = seek;
        demoVideo.play().catch(() => {});
      };
      if (demoVideo.readyState >= 1) doSeek();
      else demoVideo.addEventListener('loadedmetadata', doSeek, { once: true });
    }
    if (btn.dataset.screen !== undefined) {
      setStage(Number(btn.dataset.screen));
    }
  });
});

// ---------- Scroll Progress & Parallax ----------
let scrollTick = false;
function onScroll() {
  if (scrollTick) return;
  scrollTick = true;
  requestAnimationFrame(() => {
    const max = document.documentElement.scrollHeight - innerHeight;
    const pct = max > 0 ? Math.min(100, Math.max(0, (scrollY / max) * 100)) : 0;
    $('#bar').style.width = pct + '%';

    if (deck && !reducedMotion) {
      const progress = Math.min(1, Math.max(0, scrollY / 520));
      deck.style.setProperty('--scroll', progress.toFixed(3));
    }
    scrollTick = false;
  });
}
addEventListener('scroll', onScroll, { passive: true });
addEventListener('resize', onScroll, { passive: true });
onScroll();

// ---------- Scroll Reveal ----------
if (!reducedMotion && 'IntersectionObserver' in window) {
  const revIo = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in');
        revIo.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  $$('.reveal').forEach(el => revIo.observe(el));
} else {
  $$('.reveal').forEach(el => el.classList.add('in'));
}

// ---------- Active Nav Link ----------
const navLinks = $$('.nav-links a');
const navIo = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    navLinks.forEach(a => a.classList.toggle('on', a.hash === '#' + entry.target.id));
  });
}, { rootMargin: '-40% 0px -55%' });
$$('section[id]').forEach(s => navIo.observe(s));

// ---------- Bento Spotlight ----------
$$('.bento article').forEach(card => {
  card.addEventListener('pointermove', e => {
    const r = card.getBoundingClientRect();
    card.style.setProperty('--x', `${e.clientX - r.left}px`);
    card.style.setProperty('--y', `${e.clientY - r.top}px`);
  });
});
