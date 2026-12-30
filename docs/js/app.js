const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];

const TITLES = {
  en: 'MessMate: Free Mess Manager App for Bangladesh | মিল হিসাব',
  bn: 'MessMate: বাংলাদেশের ফ্রি মেস ম্যানেজার অ্যাপ | মিল হিসাব',
};

let bn = false;

const shots = $$('.shots button');
let at = 0;

function updateCaption() {
  const visible = shots.filter(s => !s.hidden);
  if (!visible.length) return;
  const current = visible[at];
  const label = bn ? current.dataset.bnLabel : current.dataset.label;
  $('#box-caption').textContent = `${label} (${at + 1} / ${visible.length})`;
}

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
  if ($('#box').open) updateCaption();
  try {
    localStorage.setItem('messmate-lang', bn ? 'bn' : 'en');
  } catch {}
}

$('#lang').addEventListener('click', () => setLang(!bn));

// Restore saved language preference if present
try {
  if (localStorage.getItem('messmate-lang') === 'bn') setLang(true);
} catch {}

// Modal openers + backdrop click close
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

// Copy email with fallback + reset timer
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

// Screen filter tabs
const filterBtns = $$('[data-f]');
filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    const f = btn.dataset.f;
    filterBtns.forEach(b => {
      const active = b === btn;
      b.classList.toggle('on', active);
      b.setAttribute('aria-pressed', String(active));
    });
    shots.forEach(s => {
      s.hidden = Boolean(f) && s.dataset.n !== f;
    });
  });
});

// Lightbox
function show(i) {
  const visible = shots.filter(s => !s.hidden);
  if (!visible.length) return;
  at = (i + visible.length) % visible.length;
  const img = visible[at].querySelector('img');
  const boxImg = $('#box img');
  boxImg.src = img.src;
  boxImg.alt = img.alt;
  updateCaption();
}

shots.forEach(btn => {
  btn.addEventListener('click', () => {
    const visible = shots.filter(s => !s.hidden);
    show(visible.indexOf(btn));
    $('#box').showModal();
  });
});

$('#box-prev').addEventListener('click', () => show(at - 1));
$('#box-next').addEventListener('click', () => show(at + 1));

addEventListener('keydown', e => {
  if (!$('#box').open) return;
  if (e.key === 'ArrowRight') show(at + 1);
  if (e.key === 'ArrowLeft') show(at - 1);
});

// Safe scroll progress bar
function updateBar() {
  const max = document.documentElement.scrollHeight - innerHeight;
  const pct = max > 0 ? Math.min(100, Math.max(0, (scrollY / max) * 100)) : 0;
  $('#bar').style.width = pct + '%';
}
addEventListener('scroll', updateBar, { passive: true });
addEventListener('resize', updateBar, { passive: true });
updateBar();

// Active nav link highlight
const navLinks = $$('.nav-links a');
const io = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    navLinks.forEach(a => a.classList.toggle('on', a.hash === '#' + entry.target.id));
  });
}, { rootMargin: '-40% 0px -55%' });
$$('section[id]').forEach(s => io.observe(s));

// Bento spotlight hover
$$('.bento article').forEach(card => {
  card.addEventListener('pointermove', e => {
    const r = card.getBoundingClientRect();
    card.style.setProperty('--x', `${e.clientX - r.left}px`);
    card.style.setProperty('--y', `${e.clientY - r.top}px`);
  });
});

// Subtle hero phone tilt on fine pointers only
const ph = $('#phone img');
const allowTilt =
  !matchMedia('(prefers-reduced-motion: reduce)').matches &&
  matchMedia('(hover: hover) and (pointer: fine)').matches;

if (ph && allowTilt) {
  ph.addEventListener('pointermove', e => {
    const r = ph.getBoundingClientRect();
    const ry = (e.clientX - r.left - r.width / 2) / 14;
    const rx = (r.height / 2 - e.clientY + r.top) / 30;
    ph.style.transform = `perspective(800px) rotateY(${ry}deg) rotateX(${rx}deg)`;
  });
  ph.addEventListener('pointerleave', () => {
    ph.style.transform = '';
  });
}
