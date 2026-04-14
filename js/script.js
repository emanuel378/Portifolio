// ========== TERMINAL LINES REVEAL ==========
document.querySelectorAll('.term-line').forEach((line, i) => {
  setTimeout(() => line.classList.add('vis'), 400 + i * 380);
});

// ========== GIT TYPING ANIMATION ==========
const GIT_CMDS = [
  'git init portfolio', 'git add .', 'git commit -m "feat: hero terminal"',
  'npm run dev', 'git push origin main', 'npx create-react-app astrolume',
  'npm install firebase', 'git checkout -b feature/wastech', 'firebase deploy --only hosting',
  'git log --oneline', 'npm run build', 'git merge main', 'git status', 'node server.js'
];
const PROMPT_COLORS = ['#5aff9a', '#e8d5b0', '#82aaff', '#c792ea', '#f78c6c'];
let gIdx = 0, gChar = 0, gDel = false;
const gOut = document.getElementById('gitTyped');
const gPrompt = document.getElementById('gitPrompt');

function typeGit() {
  const cmd = GIT_CMDS[gIdx % GIT_CMDS.length];
  if (!gDel) {
    gOut.textContent = cmd.slice(0, gChar + 1);
    gChar++;
    if (gChar === cmd.length) {
      setTimeout(() => { gDel = true; typeGit(); }, 1900);
      return;
    }
    setTimeout(typeGit, 55 + Math.random() * 28);
  } else {
    gOut.textContent = cmd.slice(0, gChar - 1);
    gChar--;
    if (gChar === 0) {
      gDel = false;
      gIdx++;
      gPrompt.style.color = PROMPT_COLORS[gIdx % PROMPT_COLORS.length];
      setTimeout(typeGit, 320);
      return;
    }
    setTimeout(typeGit, 26);
  }
}
setTimeout(typeGit, 1900);

// ========== CUSTOM CURSOR ==========
const cur = document.getElementById('cursor');
const ring = document.getElementById('cursor-ring');
let mx = 0, my = 0, rx = 0, ry = 0;
document.addEventListener('mousemove', e => {
  mx = e.clientX; my = e.clientY;
  cur.style.left = mx + 'px'; cur.style.top = my + 'px';
});
function animRing() {
  rx += (mx - rx) * 0.13; ry += (my - ry) * 0.13;
  ring.style.left = rx + 'px'; ring.style.top = ry + 'px';
  requestAnimationFrame(animRing);
}
animRing();

// ========== HEADER SCROLL ==========
const hdr = document.getElementById('mainHeader');
window.addEventListener('scroll', () => { hdr.classList.toggle('scrolled', window.scrollY > 40); });

// ========== MOBILE MENU ==========
function toggleMobile() { document.getElementById('mobileMenu').classList.toggle('open'); }
function closeMobile() { document.getElementById('mobileMenu').classList.remove('open'); }

// ========== SCROLL REVEAL ==========
const revealEls = document.querySelectorAll('.reveal, .reveal-l, .reveal-r');
const conquistaCards = document.querySelectorAll('.conquista-card');
function checkReveal() {
  revealEls.forEach(el => { if (el.getBoundingClientRect().top < window.innerHeight - 60) el.classList.add('visible'); });
  conquistaCards.forEach(card => { if (card.getBoundingClientRect().top < window.innerHeight - 80) card.classList.add('visible'); });
}
window.addEventListener('scroll', checkReveal, { passive: true });
window.addEventListener('load', checkReveal);

// ========== CANVAS BACKGROUND PARTICLES ==========
(function () {
  const canvas = document.getElementById('bg-canvas');
  const ctx = canvas.getContext('2d');
  let W, H;
  const mouse = { x: -9999, y: -9999 };
  function resize() { W = canvas.width = window.innerWidth; H = canvas.height = window.innerHeight; }
  window.addEventListener('resize', resize); resize();
  window.addEventListener('mousemove', e => { mouse.x = e.clientX; mouse.y = e.clientY; });
  window.addEventListener('touchmove', e => { if (e.touches[0]) { mouse.x = e.touches[0].clientX; mouse.y = e.touches[0].clientY; } });
  const N = 60;
  const dots = Array.from({ length: N }, () => ({
    x: Math.random() * 1400, y: Math.random() * 900,
    vx: (Math.random() - 0.5) * 0.35, vy: (Math.random() - 0.5) * 0.35,
    r: Math.random() * 1.5 + 0.5, op: Math.random() * 0.35 + 0.1
  }));
  function dist(a, b) { return Math.hypot(a.x - b.x, a.y - b.y); }
  function draw() {
    ctx.clearRect(0, 0, W, H);
    const LINK = 140, MLINK = 180;
    dots.forEach(d => {
      const md = dist(d, mouse);
      if (md < MLINK) { const f = (MLINK - md) / MLINK * 0.25; const ang = Math.atan2(d.y - mouse.y, d.x - mouse.x); d.vx += Math.cos(ang) * f; d.vy += Math.sin(ang) * f; }
      d.vx *= 0.97; d.vy *= 0.97; d.x += d.vx; d.y += d.vy;
      if (d.x < 0) { d.x = 0; d.vx *= -1; } if (d.x > W) { d.x = W; d.vx *= -1; }
      if (d.y < 0) { d.y = 0; d.vy *= -1; } if (d.y > H) { d.y = H; d.vy *= -1; }
    });
    for (let i = 0; i < dots.length; i++) {
      for (let j = i + 1; j < dots.length; j++) {
        const d = dist(dots[i], dots[j]);
        if (d < LINK) { ctx.beginPath(); ctx.moveTo(dots[i].x, dots[i].y); ctx.lineTo(dots[j].x, dots[j].y); ctx.strokeStyle = `rgba(240,236,228,${(1 - d / LINK) * 0.15})`; ctx.lineWidth = 0.5; ctx.stroke(); }
      }
      const md = dist(dots[i], mouse);
      if (md < MLINK) { ctx.beginPath(); ctx.moveTo(dots[i].x, dots[i].y); ctx.lineTo(mouse.x, mouse.y); ctx.strokeStyle = `rgba(232,213,176,${(1 - md / MLINK) * 0.5})`; ctx.lineWidth = 0.8; ctx.stroke(); }
    }
    dots.forEach(d => { const g = dist(d, mouse) < MLINK ? 2 : 1; ctx.beginPath(); ctx.arc(d.x, d.y, d.r * g, 0, Math.PI * 2); ctx.fillStyle = `rgba(240,236,228,${d.op * g})`; ctx.fill(); });
    requestAnimationFrame(draw);
  }
  draw();
})();

// ========== FORM COM EMAILJS ==========
(function () {
  // Inicializa o EmailJS com sua Public Key
  emailjs.init('-HQfBifYQSg8XOKCF');
})();

function sendMsg() {
  const n = document.getElementById('fName').value.trim();
  const e = document.getElementById('fEmail').value.trim();
  const m = document.getElementById('fMsg').value.trim();

  if (!n || !e || !m) {
    alert('Por favor, preencha todos os campos.');
    return;
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(e)) {
    alert('Por favor, insira um e-mail válido.');
    return;
  }

  const btn = document.querySelector('.btn-send');
  const originalText = btn.textContent;
  btn.textContent = 'Enviando…';
  btn.disabled = true;
  btn.style.opacity = '0.7';

  const templateParams = {
    from_name: n,
    from_email: e,
    message: m,
  };

  emailjs.send('service_tfalukb', 'template_kj9vzqq', templateParams)
    .then(() => {
      btn.textContent = '✅ Mensagem enviada!';
      btn.style.opacity = '1';
      document.getElementById('fName').value = '';
      document.getElementById('fEmail').value = '';
      document.getElementById('fMsg').value = '';
      setTimeout(() => {
        btn.textContent = originalText;
        btn.disabled = false;
      }, 4000);
    })
    .catch((err) => {
      console.error('Erro EmailJS:', err);
      btn.textContent = '❌ Erro ao enviar. Tente novamente.';
      btn.style.opacity = '1';
      btn.disabled = false;
      setTimeout(() => {
        btn.textContent = originalText;
      }, 3000);
    });
}

// ========== CAROUSEL ==========
(function () {
  const track = document.getElementById('projTrack');
  const slides = track ? track.querySelectorAll('.proj-slide') : [];
  const dotsWrap = document.getElementById('projDots');
  const prevBtn = document.getElementById('projPrev');
  const nextBtn = document.getElementById('projNext');
  const curLabel = document.getElementById('projCurrent');
  const totLabel = document.getElementById('projTotal');
  if (!track || slides.length === 0) return;
  let current = 0;
  const total = slides.length;
  totLabel.textContent = String(total).padStart(2, '0');
  slides.forEach((_, i) => {
    const d = document.createElement('button');
    d.className = 'proj-dot' + (i === 0 ? ' active' : '');
    d.setAttribute('aria-label', 'Slide ' + (i + 1));
    d.onclick = () => goTo(i);
    dotsWrap.appendChild(d);
  });
  function goTo(idx) {
    current = (idx + total) % total;
    track.style.transform = `translateX(-${current * 100}%)`;
    curLabel.textContent = String(current + 1).padStart(2, '0');
    dotsWrap.querySelectorAll('.proj-dot').forEach((d, i) => d.classList.toggle('active', i === current));
    if (prevBtn) prevBtn.disabled = current === 0;
    if (nextBtn) nextBtn.disabled = current === total - 1;
  }
  window.projMove = (dir) => goTo(current + dir);
  document.addEventListener('keydown', e => { if (e.key === 'ArrowLeft') goTo(current - 1); if (e.key === 'ArrowRight') goTo(current + 1); });
  let tx = 0;
  if (track) {
    track.addEventListener('touchstart', e => { tx = e.touches[0].clientX; }, { passive: true });
    track.addEventListener('touchend', e => { const dx = e.changedTouches[0].clientX - tx; if (Math.abs(dx) > 40) goTo(current + (dx < 0 ? 1 : -1)); });
  }
  goTo(0);
})();

// ========== FOOTER YEAR ==========
document.getElementById('year').textContent = new Date().getFullYear();

// ========== SKILL ASSETS ==========
const SKILL_ASSETS = {
  html: "Images/FrontEnd/html-5.png",
  css: "Images/FrontEnd/CSS.png",
  js: "Images/FrontEnd/js.png",
  ts_svg: `<svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg"><rect width="32" height="32" rx="3" fill="#3178c6"/><path d="M17.5 19v2c.5.3 1.1.4 1.7.4 1.8 0 3.1-1.1 3.1-2.8 0-1.5-.8-2.2-2.3-2.8l-.5-.2c-.7-.3-1-.5-1-1 0-.4.3-.7.9-.7.5 0 1 .2 1.4.7l1.5-1.1c-.6-1-1.6-1.5-2.9-1.5-1.8 0-3 1.1-3 2.7 0 1.5.8 2.3 2.5 2.9l.5.2c.7.3 1 .5 1 1 0 .5-.4.8-1.1.8-.8 0-1.5-.4-1.8-1zm-4.5-5.5H15V12H9v1.5h2.5V21H13z" fill="#fff"/></svg>`,
  react: "Images/FrontEnd/biblioteca.png",
  node: `<svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg"><path d="M16 3L4 10v12l12 7 12-7V10z" fill="#3c873a"/><path d="M16 8l-8 4.5v9l8 4.5 8-4.5v-9z" fill="#3c873a"/><circle cx="16" cy="16" r="3.5" fill="#fff"/></svg>`,
  express: `<svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg"><rect width="32" height="32" rx="4" fill="#1a1a1a"/><rect x="1" y="1" width="30" height="30" rx="3" fill="none" stroke="rgba(255,255,255,0.15)" stroke-width="1"/><text x="5" y="21" font-size="11" fill="#f0ece4" font-family="monospace" font-weight="bold" letter-spacing="-0.5">Expr</text></svg>`,
  python: "Images/Backend/python.png",
  restapi: `<svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg"><rect x="3" y="8" width="12" height="6" rx="3" fill="none" stroke="#5aff9a" stroke-width="1.5"/><rect x="17" y="18" width="12" height="6" rx="3" fill="none" stroke="#5aff9a" stroke-width="1.5"/><path d="M15 11h4l-2-3m0 3l-2 3" stroke="#5aff9a" stroke-width="1.5" fill="none"/><path d="M17 21H13l2-3m0 3l2 3" stroke="#5aff9a" stroke-width="1.5" fill="none"/></svg>`,
  firebase: `<svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg"><path d="M5.5 24.5L10 5l5.5 9.5-2.5 3.5z" fill="#ffa000"/><path d="M13.5 13.5l3-10.5 10 21.5z" fill="#f57f17"/><path d="M5.5 24.5l9-5.5 9 5.5z" fill="#ffca28"/><path d="M13.5 19l-8 5.5 9.5-20.5z" fill="#ffa000"/></svg>`,
  mysql: "Images/BancoDados/mysql.png",
  git: `<svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg"><path d="M29.5 14.6L17.4 2.5a2 2 0 00-2.8 0l-2.5 2.5 3 3A2.5 2.5 0 0118.5 11a2.5 2.5 0 01-1 2l2.8 2.8A2.5 2.5 0 0122 18.5a2.5 2.5 0 11-4-2l-2.6-2.6v6.8A2.5 2.5 0 0117 23a2.5 2.5 0 11-3.6-2.2V13a2.5 2.5 0 01-1.4-3.2L9 6.7 2.5 13.2a2 2 0 000 2.8L14.6 28a2 2 0 002.8 0L29.5 17.4a2 2 0 000-2.8z" fill="#f34f29"/></svg>`,
  figma: `<svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg"><rect x="8" y="4" width="8" height="8" rx="4" fill="#f24e1e"/><rect x="16" y="4" width="8" height="8" rx="4" fill="#ff7262"/><rect x="8" y="12" width="8" height="8" fill="#a259ff"/><rect x="8" y="20" width="8" height="8" rx="4" fill="#0acf83"/><circle cx="20" cy="16" r="4" fill="#1abcfe"/></svg>`,
  vscode: `<svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg"><path d="M23.5 3.5l-13 11.5L5 10.5 3 12l5.5 4L3 20l2 1.5 5.5-4.5 13 11.5 6-2.5V6zm0 4l-10 8.5 10 8.5z" fill="#0078d7"/></svg>`,
  scrum: `<svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg"><rect x="3" y="8" width="7" height="18" rx="2" fill="#1D9E75"/><rect x="12.5" y="12" width="7" height="14" rx="2" fill="#BA7517"/><rect x="22" y="5" width="7" height="17" rx="2" fill="#7F77DD"/></svg>`,
  ai: `<svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg"><circle cx="16" cy="16" r="4.5" fill="none" stroke="#c792ea" stroke-width="1.5"/><circle cx="16" cy="5" r="2" fill="#c792ea"/><circle cx="16" cy="27" r="2" fill="#c792ea"/><circle cx="5" cy="16" r="2" fill="#c792ea"/><circle cx="27" cy="16" r="2" fill="#c792ea"/><circle cx="8.5" cy="8.5" r="1.5" fill="#c792ea"/><circle cx="23.5" cy="23.5" r="1.5" fill="#c792ea"/><circle cx="23.5" cy="8.5" r="1.5" fill="#c792ea"/><circle cx="8.5" cy="23.5" r="1.5" fill="#c792ea"/><line x1="16" y1="7" x2="16" y2="11.5" stroke="#c792ea" stroke-width="1"/><line x1="16" y1="20.5" x2="16" y2="25" stroke="#c792ea" stroke-width="1"/><line x1="7" y1="16" x2="11.5" y2="16" stroke="#c792ea" stroke-width="1"/><line x1="20.5" y1="16" x2="25" y2="16" stroke="#c792ea" stroke-width="1"/></svg>`
};

const SKILL_DATA = {
  frontend: [
    { name: 'HTML5', img: SKILL_ASSETS.html },
    { name: 'CSS3', img: SKILL_ASSETS.css },
    { name: 'JavaScript', img: SKILL_ASSETS.js },
    { name: 'TypeScript', svg: SKILL_ASSETS.ts_svg },
    { name: 'React', img: SKILL_ASSETS.react },
  ],
  backend: [
    { name: 'Node.js', svg: SKILL_ASSETS.node },
    { name: 'Express.js', svg: SKILL_ASSETS.express },
    { name: 'Python', img: SKILL_ASSETS.python },
    { name: 'REST APIs', svg: SKILL_ASSETS.restapi },
  ],
  database: [
    { name: 'Firebase / Firestore', svg: SKILL_ASSETS.firebase },
    { name: 'MySQL', img: SKILL_ASSETS.mysql },
  ],
  tools: [
    { name: 'Git & GitHub', svg: SKILL_ASSETS.git },
    { name: 'Figma', svg: SKILL_ASSETS.figma },
    { name: 'VS Code', svg: SKILL_ASSETS.vscode },
    { name: 'Scrum / Kanban', svg: SKILL_ASSETS.scrum },
    { name: 'IA Tools', svg: SKILL_ASSETS.ai },
  ]
};

const builtPanels = new Set();

function buildSkillPanel(key) {
  if (builtPanels.has(key)) return;
  const panel = document.getElementById('skillpanel-' + key);
  if (!panel) return;
  builtPanels.add(key);
  const grid = document.createElement('div');
  grid.className = 'skills-grid';
  SKILL_DATA[key].forEach(s => {
    const card = document.createElement('div');
    card.className = 'skill-card';
    const iconContent = s.img
      ? `<img src="${s.img}" alt="${s.name}" style="width: 32px; height: 32px; object-fit: contain;">`
      : s.svg;
    card.innerHTML = `
      <div class="skill-card-icon">${iconContent}</div>
      <span class="skill-card-name">${s.name}</span>
    `;
    grid.appendChild(card);
  });
  panel.appendChild(grid);
}

window.switchSkillTab = function (key) {
  const keys = ['frontend', 'backend', 'database', 'tools'];
  document.querySelectorAll('.skills-tab').forEach((t, i) => {
    t.classList.toggle('active', keys[i] === key);
  });
  document.querySelectorAll('.skills-panel').forEach(p => {
    p.classList.remove('active');
  });
  buildSkillPanel(key);
  const activePanel = document.getElementById('skillpanel-' + key);
  if (activePanel) activePanel.classList.add('active');
};

document.addEventListener('DOMContentLoaded', () => {
  switchSkillTab('frontend');
});