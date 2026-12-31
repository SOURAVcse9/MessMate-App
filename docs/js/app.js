const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];

const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = matchMedia('(hover: hover) and (pointer: fine)').matches;
const isMobile = innerWidth < 768 || matchMedia('(pointer: coarse)').matches;
const isBn = document.documentElement.lang === 'bn';

const bnDigits = s => String(s).replace(/\d/g, d => '০১২৩৪৫৬৭৮৯'[d]);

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

let releaseLoaded = false;
let releaseLoading = false;

function formatBytesMB(bytes) {
  const mb = (bytes / 1048576).toFixed(1);
  return isBn ? `${bnDigits(mb)} এমবি` : `${mb} MB`;
}

function renderReleaseNotes(container, markdown) {
  container.replaceChildren();
  const lines = String(markdown || '').split(/\r?\n/);
  let list = null;

  const cleanText = s => s
    .replace(/\*\*(.*?)\*\*/g, '$1')
    .replace(/`([^`]*)`/g, '$1')
    .replace(/^\s*[-*]\s+/, '')
    .trim();

  for (const raw of lines) {
    const line = raw.trim();
    if (!line) {
      list = null;
      continue;
    }
    // Skip SHA-256 checksum & signing cert sections to keep the popup clean and readable
    if (/^#{1,4}\s*(SHA-256|Checksums)/i.test(line) || /^\*\*Signing Certificate/i.test(line)) {
      break;
    }
    if (/^#{1,4}\s+/.test(line)) {
      list = null;
      const heading = line.replace(/^#{1,4}\s+/, '').replace(/\*\*/g, '').trim();
      if (/^MessMate\s+v/i.test(heading)) continue;
      const h4 = document.createElement('h4');
      h4.textContent = heading;
      container.appendChild(h4);
      continue;
    }
    if (/^[-*]\s+/.test(raw.trimStart())) {
      const indent = raw.match(/^\s*/)[0].length;
      if (!list || (indent === 0 && list.dataset.nested === '1')) {
        list = document.createElement('ul');
        if (indent > 0) list.dataset.nested = '1';
        container.appendChild(list);
      }
      const li = document.createElement('li');
      li.textContent = cleanText(raw);
      list.appendChild(li);
      continue;
    }
    list = null;
    const p = document.createElement('p');
    p.textContent = cleanText(line);
    container.appendChild(p);
  }

  if (!container.childNodes.length) {
    const p = document.createElement('p');
    p.className = 'dim';
    p.textContent = isBn
      ? 'সম্পূর্ণ রিলিজ নোট দেখতে উপরের গিটহাব লিংকে ক্লিক করুন।'
      : 'Open the GitHub link above to read the full release notes.';
    container.appendChild(p);
  }
}

async function loadLatestRelease() {
  if (releaseLoaded || releaseLoading) return;
  const verEl = $('#dl-version');
  const dateEl = $('#dl-date');
  const notesEl = $('#dl-notes');
  const linkEl = $('#dl-release-link');
  const size64El = $('#dl-size-arm64');
  const size32El = $('#dl-size-arm32');
  if (!verEl || !notesEl) return;

  releaseLoading = true;
  try {
    const res = await fetch('https://api.github.com/repos/SOURAVcse9/MessMate-App/releases/latest', {
      headers: { Accept: 'application/vnd.github+json' },
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();

    if (data.tag_name) {
      verEl.textContent = data.name ? data.name.replace(/^MessMate\s+/i, '') : data.tag_name;
    }
    if (data.published_at && dateEl) {
      const dt = new Date(data.published_at);
      dateEl.textContent = dt.toLocaleDateString(isBn ? 'bn-BD' : 'en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
      });
    }
    if (data.html_url && linkEl) {
      linkEl.href = data.html_url;
    }
    if (Array.isArray(data.assets)) {
      const a64 = data.assets.find(a => /arm64/i.test(a.name));
      const a32 = data.assets.find(a => /armeabi-v7a|v7a/i.test(a.name));
      if (a64 && size64El && a64.size) size64El.textContent = `· ${formatBytesMB(a64.size)}`;
      if (a32 && size32El && a32.size) size32El.textContent = `· ${formatBytesMB(a32.size)}`;
    }
    renderReleaseNotes(notesEl, data.body);
    releaseLoaded = true;
  } catch {
    notesEl.replaceChildren();
    const p = document.createElement('p');
    p.className = 'dim';
    p.textContent = isBn
      ? 'রিলিজ নোট এখন লোড করা যায়নি। ডাউনলোড বাটন থেকে সর্বশেষ APK নামাতে পারবেন।'
      : 'Could not load release notes right now. Both download buttons still point to the latest APK.';
    notesEl.appendChild(p);
  } finally {
    releaseLoading = false;
  }
}

$$('[data-open]').forEach(btn => {
  btn.addEventListener('click', () => {
    const dlg = $('#' + btn.dataset.open);
    if (dlg) {
      dlg.showModal();
      if (btn.dataset.open === 'dl') loadLatestRelease();
    }
  });
});

$$('dialog').forEach(dlg => {
  dlg.addEventListener('click', e => {
    if (e.target === dlg) dlg.close();
  });
});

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

if (finePointer) {
  $$('.bento-card').forEach(card => {
    card.addEventListener('pointermove', e => {
      const r = card.getBoundingClientRect();
      card.style.setProperty('--x', `${e.clientX - r.left}px`);
      card.style.setProperty('--y', `${e.clientY - r.top}px`);
    });
  });
}
