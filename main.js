/* ============================================================
   AZ STUDIO — AIRPORT WAYFINDING PORTFOLIO
   main.js — All Animations & Interactivity
   ============================================================ */

/* ── CONSTANTS ─────────────────────────────────────────────── */
const FLAP_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789·-·';
const FLAP_SPEED = 55;    // ms per frame
const FLAP_CYCLES = 8;    // scramble iterations before settling

/* ── PAGE LOAD REVEAL ──────────────────────────────────────── */
window.addEventListener('load', () => {
  const loader = document.getElementById('loader');
  setTimeout(() => {
    loader.classList.add('hidden');
    document.body.classList.add('revealed');
    initSplitFlap();
  }, 1000);
});

/* ── SPLIT-FLAP ANIMATION ──────────────────────────────────── */
function initSplitFlap() {
  const el = document.getElementById('flap-name');
  if (!el) return;
  const target = el.dataset.text || el.textContent.trim();
  el.textContent = '';

  // Build char spans
  const chars = target.split('').map((ch) => {
    const span = document.createElement('span');
    span.classList.add('char');
    span.textContent = ch === ' ' ? '\u00A0' : '?';
    el.appendChild(span);
    return { span, target: ch };
  });

  chars.forEach((item, i) => {
    if (item.target === ' ') {
      item.span.textContent = '\u00A0';
      return;
    }
    let cycles = 0;
    const delay = i * 60;
    setTimeout(() => {
      const tick = setInterval(() => {
        if (cycles < FLAP_CYCLES) {
          item.span.textContent = FLAP_CHARS[Math.floor(Math.random() * FLAP_CHARS.length)];
          cycles++;
        } else {
          item.span.textContent = item.target;
          clearInterval(tick);
        }
      }, FLAP_SPEED);
    }, delay);
  });
}

/* ── INTERSECTION OBSERVER — SCROLL REVEAL ─────────────────── */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

/* ── NAVIGATION: ACTIVE INDICATOR ─────────────────────────── */
const navLinks    = document.querySelectorAll('.nav-link[data-section]');
const indicator   = document.querySelector('.nav-indicator');
const sections    = [];

navLinks.forEach(link => {
  const id = link.dataset.section;
  const sec = document.getElementById(id);
  if (sec) sections.push({ link, sec });

  link.addEventListener('click', (e) => {
    e.preventDefault();
    sec.scrollIntoView({ behavior: 'smooth' });
    setActiveLink(link);
  });
});

function setActiveLink(activeLink) {
  navLinks.forEach(l => l.classList.remove('active'));
  activeLink.classList.add('active');
  if (indicator) {
    indicator.style.left  = activeLink.offsetLeft + 'px';
    indicator.style.width = activeLink.offsetWidth + 'px';
  }
}

// Set initial indicator on first link
if (navLinks.length && indicator) {
  setActiveLink(navLinks[0]);
}

// Update on scroll
const scrollObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const match = sections.find(s => s.sec === entry.target);
      if (match) setActiveLink(match.link);
    }
  });
}, { threshold: 0.35 });

sections.forEach(({ sec }) => scrollObserver.observe(sec));

/* ── MOBILE NAV ────────────────────────────────────────────── */
const burger    = document.getElementById('nav-burger');
const mobileNav = document.getElementById('nav-mobile');

if (burger && mobileNav) {
  burger.addEventListener('click', () => {
    mobileNav.classList.toggle('open');
  });
  mobileNav.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      mobileNav.classList.remove('open');
      const id = link.dataset.section;
      const sec = document.getElementById(id);
      if (sec) sec.scrollIntoView({ behavior: 'smooth' });
    });
  });
}

/* ── LOAD PROJECTS FROM JSON ───────────────────────────────── */
async function loadProjects() {
  const grid = document.getElementById('portfolio-grid');
  if (!grid) return;

  let projects = [];

  // First try: fetch projects.json (works when hosted on a server)
  try {
    const res = await fetch('projects.json');
    if (!res.ok) throw new Error('fetch failed');
    const data = await res.json();
    projects = data.projects || [];
  } catch (e) {
    // Fallback: use inline data embedded in the page (works for local file:// opening)
    if (window.PROJECTS_DATA && window.PROJECTS_DATA.projects) {
      projects = window.PROJECTS_DATA.projects;
    } else {
      console.warn('Could not load projects.', e);
      grid.innerHTML = '<p style="color:var(--secondary);letter-spacing:.2em;font-size:.75rem;text-transform:uppercase;padding:24px">No projects found. Add entries to projects.json.</p>';
      return;
    }
  }

  grid.innerHTML = '';
  projects.forEach(proj => {
    const card = document.createElement('div');
    card.className = 'portfolio-card';
    card.dataset.gate  = proj.gate;
    card.dataset.title = proj.title;
    card.dataset.cat   = proj.category;
    card.dataset.desc  = proj.description;
    card.dataset.img   = proj.image;
    card.dataset.link  = proj.link || '#';
    card.id = 'gate-' + (proj.gate || '').replace(/[^a-z0-9]/gi, '').toLowerCase();

    card.innerHTML = `
      <div class="card-gate">${proj.gate}</div>
      <div class="card-img">
        <img src="${proj.image}" alt="${proj.title}" loading="lazy">
      </div>
      <div class="card-bar">
        <span class="card-title">${proj.title}</span>
        <span class="card-cat">${proj.category}</span>
        <span class="card-view">→ VIEW</span>
      </div>
    `;

    card.addEventListener('click', () => openModal(proj));
    grid.appendChild(card);

    // re-observe for scroll reveal
    revealObserver.observe(card);
  });

  // Also update departure board in hero
  updateDepartureBoard(projects);
}

function updateDepartureBoard(projects) {
  const list = document.getElementById('board-list');
  if (!list) return;
  list.innerHTML = '';
  projects.forEach(proj => {
    const row = document.createElement('a');
    row.href = '#gate-' + (proj.gate || '').replace(/[^a-z0-9]/gi, '').toLowerCase();
    row.className = 'board-row';
    row.innerHTML = `
      <span class="gate-code">${proj.gate}</span>
      <span class="board-divider">/</span>
      <span class="board-title">${proj.title}</span>
      <span class="board-cat">${proj.category}</span>
      <span class="board-arrow">→</span>
    `;
    list.appendChild(row);
  });
  // Add "NEXT PROJECT · SOON" row
  const soon = document.createElement('div');
  soon.className = 'board-row soon';
  const nextNum = projects.length + 1;
  const gateNum = nextNum < 10 ? '0' + nextNum : '' + nextNum;
  soon.innerHTML = `
    <span class="gate-code">G·${gateNum}</span>
    <span class="board-divider">/</span>
    <span class="board-title">NEXT PROJECT</span>
    <span class="board-cat">Soon</span>
    <span class="board-arrow">→</span>
  `;
  list.appendChild(soon);
}

/* ── MODAL ─────────────────────────────────────────────────── */
const modalOverlay = document.getElementById('modal-overlay');
const modalClose   = document.getElementById('modal-close');

function openModal(proj) {
  const overlay = document.getElementById('modal-overlay');
  overlay.querySelector('.modal-gate').textContent  = proj.gate + ' · ' + (proj.year || '');
  overlay.querySelector('.modal-title').textContent = proj.title;
  overlay.querySelector('.modal-cat').textContent   = proj.category;
  overlay.querySelector('.modal-desc').textContent  = proj.description;
  overlay.querySelector('.modal-img img').src       = proj.image;
  overlay.querySelector('.modal-img img').alt       = proj.title;

  const viewBtn = overlay.querySelector('#modal-view-btn');
  if (proj.link && proj.link !== '#') {
    viewBtn.href = proj.link;
    viewBtn.style.display = 'inline-block';
  } else {
    viewBtn.style.display = 'none';
  }

  overlay.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  modalOverlay.classList.remove('open');
  document.body.style.overflow = '';
}

if (modalClose)   modalClose.addEventListener('click', closeModal);
if (modalOverlay) modalOverlay.addEventListener('click', e => { if (e.target === modalOverlay) closeModal(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

/* ── EMAIL COPY ON CLICK ───────────────────────────────────── */
document.querySelectorAll('.contact-email').forEach(el => {
  el.addEventListener('click', () => {
    const email = el.textContent.trim();
    navigator.clipboard.writeText(email).then(() => {
      const orig = el.textContent;
      el.textContent = 'COPIED ✓';
      el.style.color = 'var(--accent)';
      setTimeout(() => {
        el.textContent = orig;
        el.style.color = '';
      }, 1800);
    });
  });
});

/* ── GENERATE CSS BARCODE ──────────────────────────────────── */
function buildBarcode() {
  const bc = document.getElementById('barcode');
  if (!bc) return;
  const pattern = [3,1,2,1,4,1,2,3,1,2,1,3,2,1,3,1,2,1,4,2,1,3,1,2,3,1,2,1,3,4,1,2,1,3,2,1,2,1,3,1,4,1,2,1,3,2];
  pattern.forEach(w => {
    const bar = document.createElement('div');
    bar.className = 'barcode-bar';
    bar.style.width = (w * 1.5) + 'px';
    const heights = [48, 40, 48, 36, 48, 44, 48, 40, 48, 36];
    bar.style.height = heights[Math.floor(Math.random() * heights.length)] + 'px';
    bc.appendChild(bar);
  });
}

/* ── INIT ──────────────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  loadProjects();
  buildBarcode();
});
