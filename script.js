/* =====================================================================
 *  PORTFOLIO_CONFIG — PASTE YOUR LINKS, CERTIFICATES & RESUME HERE
 * ===================================================================== */
const PORTFOLIO_CONFIG = {
  profilePhoto: 'assets/meimage2.png',
  resumePdf: 'assets/Resume.Arya.pdf',

  projects: {
    chatbot: {
      title: 'MITAOE AI College Assistant',
      category: 'AI / CHATBOT',
      status: 'Completed',
      liveUrl: 'https://aryamitaoe-chatbot.vercel.app/',       // <-- Paste live Chatbot URL here
      repoUrl: 'https://github.com/arya-asati/mitaoe.web-chatbot',       // <-- Paste GitHub repo URL here
      image: '',         // <-- Optional: 'assets/projects/chatbot.png'
      summary: 'AI chatbot that helps MITAOE students access college information, academic resources, and common queries.',
      specs: { Stack: 'Python, LLM API', Interface: 'Web Chatbot', Status: 'Completed' }
    },
    yolo: {
      title: 'Python Object Detector',
      category: 'COMPUTER VISION',
      status: 'Completed',
      liveUrl: '',
      repoUrl: '',
      image: '',
      summary: 'Real-time multi-object detection and classification system using YOLO across images and video streams.',
      specs: { Stack: 'Python, YOLO, OpenCV', Mode: 'Real-Time' }
    },
    studyshared: {
      title: 'Study Shared AI',
      category: 'FULL-STACK',
      status: 'Completed',
      liveUrl: 'https://study-share-ai.vercel.app/',       // <-- Paste live Study Shared AI URL here
      repoUrl: 'https://github.com/arya-asati/Study-Share-AI',       // <-- Paste GitHub repo URL here
      image: '',
      summary: 'HTML, CSS, JavaScript + Groq API powered tool for fast study summaries and question generation.',
      specs: { Stack: 'HTML, CSS, JS, Groq API', Purpose: 'Summaries & Quizzes' }
    },
    interlock: {
      title: 'Multi-Door Safety Interlock',
      category: 'ENTC / HARDWARE',
      status: 'Completed',
      liveUrl: '',
      repoUrl: '',
      image: '',
      summary: 'Vehicle safety prototype using logic gates and switches to demonstrate door-status safety interlocks.',
      specs: { Domain: 'ENTC / Digital Logic', Components: 'Logic Gates, Switches' }
    },
    watertester: {
      title: 'Sensor-Based Water Quality Tester',
      category: 'EMBEDDED / IOT',
      status: 'Completed',
      liveUrl: '',
      repoUrl: '',
      image: '',
      summary: 'Hardware prototype for real-time monitoring of key water quality parameters using embedded sensors.',
      specs: { Domain: 'Embedded & Sensors', Type: 'Hardware Prototype' }
    },
    aquagrid: {
      title: 'AQUA GRID',
      category: 'IOT / SYSTEMS',
      status: 'In Progress',
      liveUrl: '',
      repoUrl: '',
      image: '',
      summary: 'Smart water monitoring system with flow and pressure sensors for leakage detection and real-time alerts.',
      specs: { Domain: 'IoT + ENTC', Sensors: 'Flow & Pressure' }
    },
    jobautomater: {
      title: 'AI Job Automater',
      category: 'AUTOMATION',
      status: 'Working',
      liveUrl: '',
      repoUrl: '',
      image: '',
      summary: 'Human-in-the-loop platform that matches roles, generates truth-locked resumes & cover letters, and tracks applications across Web, WhatsApp, and email.',
      specs: { Channels: 'Web, WhatsApp, Email', Feature: 'Truth-Locked Resumes' }
    }
  },

  certificates: [
    { title: 'Cisco Virtual Internship', issuer: 'AICTE Approved', file: 'assets/certificates/cisco.pdf' },
    { title: 'Samsung Solve for Tomorrow', issuer: 'Samsung India', file: 'assets/certificates/samsung.jpeg' },
    { title: 'Angel One — Basics of Trading', issuer: 'Angel One', file: 'assets/certificates/trading.pdf' },
    { title: 'IEEE MITAOE — Prompt War', issuer: 'IEEE MITAOE', file: 'assets/certificates/pwarmitaoe.pdf' },
    { title: 'Anthropic — Claude 101 + AI Fluency', issuer: 'Anthropic', file: 'assets/certificates/aifluency.pdf' },
    { title: 'HR Money Heist Hackathon', issuer: 'GLM Gurgaon', file: 'assets/certificates/hrmoneyheist.pdf' },
    { title: 'Builderr.ai — AI Trading Agent (Runner-Up)', issuer: 'Builderr.ai', file: 'assets/certificates/builderr.round1.pdf' }
  ]
};

// ========== LOADER ==========
window.addEventListener('load', () => {
  setTimeout(() => {
    const loader = document.getElementById('loader');
    if (loader) loader.classList.add('hide');
  }, 1250);
});

// ========== MOBILE MENU ==========
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');
if (menuToggle && navLinks) {
  menuToggle.addEventListener('click', () => navLinks.classList.toggle('open'));
  navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => navLinks.classList.remove('open')));
}

// ========== PROFILE PHOTO FALLBACK ==========
const heroPhoto = document.getElementById('heroPhoto');
const photoFallback = document.getElementById('photoFallback');
if (heroPhoto && photoFallback) {
  heroPhoto.src = PORTFOLIO_CONFIG.profilePhoto;
  const showFallback = () => {
    heroPhoto.style.display = 'none';
    photoFallback.classList.add('active');
  };
  heroPhoto.addEventListener('error', showFallback);
  if (heroPhoto.complete && heroPhoto.naturalWidth === 0) showFallback();
}

// ========== LIVE DARK TRADING CANVAS (Candlesticks + Simple Line Charts) ==========
const canvas = document.getElementById('bg-canvas');
const ctx = canvas.getContext('2d');

let w = 0, h = 0, candles = [], linePts = [], trendPts = [];
const candleWidth = 10, candleGap = 6, step = candleWidth + candleGap;
const lineStep = 30;
let candleOffset = 0, lineOffset = 0;

function generateCandle(prevClose) {
  const vol = h * 0.032;
  const open = prevClose;
  let close = open + (Math.random() - 0.49) * vol;
  const minY = h * 0.25, maxY = h * 0.8;
  if (close < minY) close = minY + Math.random() * 20;
  if (close > maxY) close = maxY - Math.random() * 20;
  const high = Math.min(open, close) - Math.random() * (vol * 0.45);
  const low = Math.max(open, close) + Math.random() * (vol * 0.45);
  return { open, high, low, close };
}

function nextLine(prev, minR, maxR, volR) {
  let v = prev + (Math.random() - 0.495) * (h * volR);
  if (v < h * minR) v = h * minR + 14;
  if (v > h * maxR) v = h * maxR - 14;
  return v;
}

function initChart() {
  w = canvas.width = window.innerWidth;
  h = canvas.height = window.innerHeight;
  candles = [];
  let lastC = h * 0.56;
  for (let i = 0; i < Math.ceil(w / step) + 5; i++) {
    const c = generateCandle(lastC);
    candles.push(c);
    lastC = c.close;
  }

  linePts = [];
  trendPts = [];
  let l1 = h * 0.36, l2 = h * 0.48;
  for (let i = 0; i < Math.ceil(w / lineStep) + 5; i++) {
    l1 = nextLine(l1, 0.2, 0.55, 0.045);
    l2 = nextLine(l2, 0.3, 0.72, 0.038);
    linePts.push(l1);
    trendPts.push(l2);
  }
}

window.addEventListener('resize', initChart);
initChart();

function drawGrid() {
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.03)';
  ctx.lineWidth = 1;
  for (let x = 0; x < w; x += 90) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke(); }
  for (let y = 0; y < h; y += 70) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke(); }
}

function drawLine(pts, color, width = 1.4) {
  ctx.beginPath();
  for (let i = 0; i < pts.length; i++) {
    const x = i * lineStep - lineOffset;
    if (i === 0) ctx.moveTo(x, pts[i]);
    else ctx.lineTo(x, pts[i]);
  }
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.stroke();
}

function draw() {
  ctx.clearRect(0, 0, w, h);
  drawGrid();

  // Simple line charts in background
  lineOffset += 0.38;
  if (lineOffset >= lineStep) {
    lineOffset -= lineStep;
    linePts.shift(); linePts.push(nextLine(linePts[linePts.length - 1], 0.2, 0.55, 0.045));
    trendPts.shift(); trendPts.push(nextLine(trendPts[trendPts.length - 1], 0.3, 0.72, 0.038));
  }
  drawLine(linePts, 'rgba(255, 255, 255, 0.11)', 1.3);
  drawLine(trendPts, 'rgba(245, 166, 35, 0.13)', 1.2);

  // Scrolling OHLC Candlesticks
  candleOffset += 0.35;
  if (candleOffset >= step) {
    candleOffset -= step;
    candles.shift();
    candles.push(generateCandle(candles[candles.length - 1].close));
  }

  candles.forEach((c, i) => {
    const x = i * step - candleOffset;
    const isBull = c.close <= c.open;
    ctx.strokeStyle = isBull ? 'rgba(0, 230, 118, 0.2)' : 'rgba(255, 69, 96, 0.18)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(x + candleWidth / 2, c.high);
    ctx.lineTo(x + candleWidth / 2, c.low);
    ctx.stroke();

    ctx.fillStyle = isBull ? 'rgba(0, 230, 118, 0.14)' : 'rgba(255, 69, 96, 0.12)';
    ctx.fillRect(x, Math.min(c.open, c.close), candleWidth, Math.max(Math.abs(c.close - c.open), 2));
  });

  // Moving Average
  ctx.beginPath();
  ctx.strokeStyle = 'rgba(0, 230, 118, 0.22)';
  ctx.lineWidth = 1.5;
  const period = 5;
  for (let i = period; i < candles.length; i++) {
    let sum = 0;
    for (let j = 0; j < period; j++) sum += candles[i - j].close;
    const x = i * step - candleOffset + candleWidth / 2;
    if (i === period) ctx.moveTo(x, sum / period);
    else ctx.lineTo(x, sum / period);
  }
  ctx.stroke();

  requestAnimationFrame(draw);
}
draw();

// ========== 3D PHOTO TILT ==========
const photoFrame = document.getElementById('photoFrame');
if (photoFrame) {
  photoFrame.addEventListener('mousemove', e => {
    if (!heroPhoto || heroPhoto.style.display === 'none') return;
    const r = photoFrame.getBoundingClientRect();
    const rx = (((e.clientY - r.top) - r.height / 2) / (r.height / 2)) * -7;
    const ry = (((e.clientX - r.left) - r.width / 2) / (r.width / 2)) * 7;
    heroPhoto.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) scale(1.02)`;
  });
  photoFrame.addEventListener('mouseleave', () => {
    if (heroPhoto) heroPhoto.style.transform = 'perspective(900px) rotateX(0) rotateY(0) scale(1)';
  });
}

// ========== SCROLL REVEAL ==========
const observer = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
}, { threshold: 0.1 });
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

// ========== TOAST ==========
const toastEl = document.getElementById('toast');
let toastTimer;
function showToast(msg) {
  if (!toastEl) return;
  toastEl.textContent = msg;
  toastEl.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove('show'), 3000);
}

// ========== MODAL VIEWER (Certificates / Projects / Resume) ==========
const modal = document.getElementById('mediaModal');
const modalTitle = document.getElementById('modalTitle');
const modalBody = document.getElementById('modalBody');
const modalMeta = document.getElementById('modalMeta');
const modalActions = document.getElementById('modalActions');
const modalClose = document.getElementById('modalClose');

function openModal({ title, meta, bodyNode, actions = [] }) {
  modalTitle.textContent = title;
  modalMeta.textContent = meta;
  modalBody.innerHTML = '';
  modalBody.appendChild(bodyNode);
  modalActions.innerHTML = '';
  actions.forEach(act => modalActions.appendChild(act));
  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
  modalBody.innerHTML = '';
  document.body.style.overflow = '';
}

modalClose.addEventListener('click', closeModal);
modal.addEventListener('click', e => { if (e.target === modal) closeModal(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape' && modal.classList.contains('open')) closeModal(); });

function makeActionBtn(label, cls, onClickOrHref, isExternal = false, forceDownload = false) {
  if (typeof onClickOrHref === 'function') {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = `btn-card ${cls}`;
    b.textContent = label;
    b.addEventListener('click', onClickOrHref);
    return b;
  }
  const a = document.createElement('a');
  a.className = `btn-card ${cls}`;
  a.textContent = label;
  a.href = onClickOrHref;
  if (forceDownload) a.setAttribute('download', '');
  if (isExternal) { a.target = '_blank'; a.rel = 'noopener'; }
  return a;
}

function buildPlaceholder(badge, title, msg, pathHint) {
  const box = document.createElement('div');
  box.className = 'modal-placeholder';
  box.innerHTML = `<span class="ph-badge">${badge}</span><h4>${title}</h4><p>${msg}</p><p style="margin-top:0.7rem">Path: <code>${pathHint}</code></p>`;
  return box;
}

// Certificate Lightbox
let activeCertIdx = 0;
function openCertificate(index) {
  const certs = PORTFOLIO_CONFIG.certificates;
  activeCertIdx = (index + certs.length) % certs.length;
  const cert = certs[activeCertIdx];
  const isPdf = cert.file.toLowerCase().endsWith('.pdf');
  const wrap = document.createElement('div');
  wrap.style.width = '100%';
  wrap.style.textAlign = 'center';

  if (isPdf) {
    const iframe = document.createElement('iframe');
    iframe.className = 'modal-iframe';
    iframe.src = cert.file;
    wrap.appendChild(iframe);
  } else {
    const img = document.createElement('img');
    img.className = 'modal-img';
    img.src = cert.file;
    img.alt = cert.title;
    img.onerror = () => {
      wrap.innerHTML = '';
      wrap.appendChild(buildPlaceholder('UPLOAD READY', cert.title, `Issued by ${cert.issuer}. Upload the file to your repo to display it here.`, cert.file));
    };
    wrap.appendChild(img);
  }

  openModal({
    title: cert.title,
    meta: `${cert.issuer} • ${cert.file}`,
    bodyNode: wrap,
    actions: [
      makeActionBtn('← Prev', 'secondary', () => openCertificate(activeCertIdx - 1)),
      makeActionBtn('Next →', 'secondary', () => openCertificate(activeCertIdx + 1)),
      makeActionBtn('Open Raw ↗', 'primary', cert.file, true)
    ]
  });
}
document.querySelectorAll('[data-cert-index]').forEach(btn => {
  btn.addEventListener('click', () => openCertificate(Number(btn.dataset.certIndex)));
});

// Project Details & Links
function openProjectModal(key) {
  const p = PORTFOLIO_CONFIG.projects[key];
  if (!p) return;
  const box = document.createElement('div');
  box.className = 'modal-spec';

  if (p.image) {
    const img = document.createElement('img');
    img.className = 'modal-img';
    img.style.marginBottom = '1rem';
    img.src = p.image;
    img.onerror = () => img.remove();
    box.appendChild(img);
  }

  const desc = document.createElement('p');
  desc.textContent = p.summary;
  box.appendChild(desc);

  const grid = document.createElement('div');
  grid.className = 'spec-grid';
  Object.entries(p.specs).forEach(([k, v]) => {
    const cell = document.createElement('div');
    cell.className = 'spec-cell';
    cell.innerHTML = `<span>${k.toUpperCase()}</span><strong>${v}</strong>`;
    grid.appendChild(cell);
  });
  box.appendChild(grid);

  if (!p.liveUrl && !p.repoUrl && !p.image) {
    box.appendChild(buildPlaceholder('LINK READY', `Connect ${p.title}`, 'Add your live URL or GitHub link in script.js so visitors can open it directly.', `PORTFOLIO_CONFIG.projects.${key}`));
  }

  const actions = [];
  if (p.liveUrl) actions.push(makeActionBtn('Launch Live ↗', 'primary', p.liveUrl, true));
  if (p.repoUrl) actions.push(makeActionBtn('GitHub Repo ↗', 'secondary', p.repoUrl, true));
  actions.push(makeActionBtn('Close', 'secondary', closeModal));

  openModal({ title: p.title, meta: `${p.category} • ${p.status}`, bodyNode: box, actions });
}
document.querySelectorAll('[data-project-modal]').forEach(btn => {
  btn.addEventListener('click', () => openProjectModal(btn.dataset.projectModal));
});
document.querySelectorAll('[data-project-link]').forEach(link => {
  const key = link.dataset.projectLink;
  const p = PORTFOLIO_CONFIG.projects[key];
  if (!p) return;
  const url = p.liveUrl || p.repoUrl;
  if (url) { link.href = url; link.target = '_blank'; link.rel = 'noopener'; }
  else {
    link.addEventListener('click', e => {
      e.preventDefault();
      openProjectModal(key);
      showToast(`Add ${key} URL in PORTFOLIO_CONFIG (script.js)`);
    });
  }
});

// Resume PDF Viewer
const resumePdf = PORTFOLIO_CONFIG.resumePdf;
const resumeDl = document.getElementById('resumeDownloadBtn');
if (resumeDl) resumeDl.href = resumePdf;
function openResumeModal() {
  const wrap = document.createElement('div');
  wrap.style.width = '100%';
  const iframe = document.createElement('iframe');
  iframe.className = 'modal-iframe';
  iframe.src = resumePdf;
  wrap.appendChild(iframe);
  openModal({
    title: 'Aarya_Asati_Resume.pdf',
    meta: `FILE: ${resumePdf}`,
    bodyNode: wrap,
    actions: [
      makeActionBtn('Download PDF', 'primary', resumePdf, false, true),
      makeActionBtn('Open in New Tab ↗', 'secondary', resumePdf, true)
    ]
  });
}
document.querySelectorAll('[data-open-resume]').forEach(btn => btn.addEventListener('click', openResumeModal));
