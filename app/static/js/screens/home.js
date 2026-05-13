// ==============================================
// HOME SCREEN — with glassmorphism + OTD categories
// ==============================================

function renderHome() {
  const screen = document.getElementById('screen-home');
  const u = AppData.currentUser || { name: 'Ivan L.', coins: 1500 };

  screen.innerHTML = '';
  screen.style.minHeight = '100vh';
  screen.style.fontFamily = 'var(--font-heading)';

  const orange = '#F96A2F';
  const textPri = '#FFFFFF';
  const textSec = 'rgba(255,255,255,0.55)';
  const glass   = 'rgba(255,255,255,0.05)';
  const glassBd = 'rgba(255,255,255,0.10)';

  const wrap = document.createElement('div');
  wrap.style.cssText = `max-width:1000px;margin:0 auto;display:flex;flex-direction:column;width:100%;padding:20px;gap:20px;`;

  // ── HEADER ──────────────────────────────
  const hdr = document.createElement('div');
  hdr.style.cssText = `display:flex;align-items:center;justify-content:space-between;width:100%;`;
  hdr.innerHTML = `
    <div class="mobile-header-left" style="display:flex;align-items:center;gap:12px">
      <div style="width:44px;height:44px;border-radius:50px;background:#A855F7;display:flex;align-items:center;justify-content:center;color:#fff;font-size:18px;font-weight:700">${u.name[0]}</div>
      <div>
        <div style="font-size:12px;color:${textSec};font-weight:500;margin-bottom:2px">Hello! 👋</div>
        <div style="font-size:18px;font-weight:700;color:${textPri}">${u.name.split(' ')[0]} L.</div>
      </div>
    </div>
    <div class="desktop-header-left" style="display:none;font-size:24px;font-weight:800;color:${textPri}">
      Hello ${u.name.split(' ')[0]} 👋
    </div>
    <div style="background:${glass};backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);border:1px solid ${glassBd};border-radius:50px;padding:8px 16px;display:flex;align-items:center;gap:8px">
      <div style="color:#FBBF24;font-size:16px"><i class="ti ti-coin"></i></div>
      <div style="font-size:14px;font-weight:700;color:${textPri}">${u.coins.toLocaleString()}</div>
      <div id="add-coins-btn" style="width:20px;height:20px;border-radius:50px;background:${orange};display:flex;align-items:center;justify-content:center;color:#fff;font-size:14px;margin-left:4px;cursor:pointer;transition:transform 0.2s"><i class="ti ti-plus"></i></div>
    </div>
  `;
  wrap.appendChild(hdr);
  hdr.querySelector('#add-coins-btn').addEventListener('mouseenter', e => e.currentTarget.style.transform = 'scale(1.15)');
  hdr.querySelector('#add-coins-btn').addEventListener('mouseleave', e => e.currentTarget.style.transform = 'scale(1)');
  hdr.querySelector('#add-coins-btn').addEventListener('click', () => {
    AppData.currentUser.coins += 100;
    u.coins = AppData.currentUser.coins;
    renderHome(); // re-render with updated coins
  });

  // ── MODE CARDS ──────────────────────────
  const modes = document.createElement('div');
  modes.className = 'modes-grid';
  modes.style.cssText = `display:grid;gap:16px;`;

  const cardData = [
    { title: 'Create Quiz', sub: 'Add your own questions', icon: 'ti-plus',  bg: '#F96A2F', dest: 'admin' },
    { title: 'Solo Mode',   sub: 'Practice alone',        icon: 'ti-user',   bg: '#7C3AED', dest: 'quiz'  },
    { title: 'Multiplayer', sub: 'Challenge friends',      icon: 'ti-users',  bg: '#0D9488', dest: 'quiz'  }
  ];
  cardData.forEach(c => {
    const card = document.createElement('div');
    card.style.cssText = `min-height:140px;background:${c.bg};border-radius:20px;padding:24px;display:flex;flex-direction:column;justify-content:space-between;cursor:pointer;transition:transform 200ms ease,box-shadow 200ms ease;`;
    card.innerHTML = `
      <i class="ti ${c.icon}" style="font-size:36px;color:#fff"></i>
      <div>
        <div style="font-size:16px;font-weight:700;color:#fff;margin-bottom:4px">${c.title}</div>
        <div style="font-size:13px;color:rgba(255,255,255,0.7)">${c.sub}</div>
      </div>
    `;
    card.addEventListener('mouseenter', () => { card.style.transform = 'scale(1.03)'; card.style.boxShadow = `0 12px 32px rgba(0,0,0,0.4)`; });
    card.addEventListener('mouseleave', () => { card.style.transform = 'scale(1)'; card.style.boxShadow = 'none'; });
    card.addEventListener('click', () => { if (c.dest === 'quiz') startQuiz(); else Router.go(c.dest); });
    modes.appendChild(card);
  });
  wrap.appendChild(modes);

  // ── BROWSE CATEGORIES (glassmorphism box) ─
  const catBox = document.createElement('div');
  catBox.style.cssText = `
    background:rgba(255,255,255,0.04);
    backdrop-filter:blur(24px);
    -webkit-backdrop-filter:blur(24px);
    border:1px solid rgba(255,255,255,0.10);
    border-radius:24px;
    padding:24px;
  `;

  catBox.innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:flex-end;margin-bottom:20px">
      <div>
        <div style="font-size:11px;font-weight:800;color:${orange};text-transform:uppercase;letter-spacing:0.12em;margin-bottom:4px">EXPLORE</div>
        <h2 style="font-size:22px;font-weight:800;color:${textPri};margin:0">Browse <span style="color:${orange}">Categories</span></h2>
      </div>
      <span style="font-size:13px;font-weight:700;color:${orange};cursor:pointer">See all →</span>
    </div>
  `;

  // Open Trivia DB categories
  const subjects = [
    { icon: '💻', name: 'Computers',    subject: 'Computers'        },
    { icon: '🧠', name: 'General GK',   subject: 'General Knowledge'},
    { icon: '🔬', name: 'Science',      subject: 'Science & Nature' },
    { icon: '🌍', name: 'Geography',    subject: 'Geography'        },
    { icon: '🎬', name: 'Movies',       subject: 'Film'             },
    { icon: '⚽', name: 'Sports',       subject: 'Sports'           },
    { icon: '🤖', name: 'AI / Tech',    subject: 'Computers'        },
    { icon: '🎯', name: 'Trivia',        subject: 'General Knowledge'        },
    { icon: '📜', name: 'History',      subject: 'History'          },
    { icon: '🎵', name: 'Music',        subject: 'Music'            },
    { icon: '🐾', name: 'Animals',      subject: 'Animals'          },
    { icon: '🧮', name: 'Mathematics',  subject: 'Mathematics'      },
    { icon: '🎭', name: 'Mythology',    subject: 'Mythology'        },
    { icon: '🎮', name: 'Video Games',  subject: 'Video Games'      },
    { icon: '🗺️', name: 'Politics',     subject: 'Politics'         },
    { icon: '🎨', name: 'Art',          subject: 'Art'              },
  ];

  const catGrid = document.createElement('div');
  catGrid.style.cssText = `display:grid;grid-template-columns:repeat(auto-fill,minmax(90px,1fr));gap:10px;`;

  subjects.forEach(s => {
    const card = document.createElement('div');
    card.style.cssText = `
      background:rgba(255,255,255,0.06);
      border:1px solid rgba(255,255,255,0.08);
      border-radius:16px;
      padding:16px 8px;
      display:flex;flex-direction:column;align-items:center;gap:8px;
      cursor:pointer;
      transition:all 0.2s;
      text-align:center;
      position:relative;
    `;
    card.innerHTML = `
      <div style="font-size:30px;line-height:1">${s.icon}</div>
      <div style="font-size:11px;font-weight:700;color:${textPri};line-height:1.3">${s.name}</div>
      <div class="cat-loading" style="display:none;position:absolute;inset:0;background:rgba(0,0,0,0.5);border-radius:16px;align-items:center;justify-content:center;font-size:18px">⏳</div>
    `;
    card.addEventListener('mouseenter', () => {
      card.style.background = 'rgba(249,106,47,0.14)';
      card.style.borderColor = 'rgba(249,106,47,0.45)';
      card.style.transform = 'translateY(-4px)';
    });
    card.addEventListener('mouseleave', () => {
      card.style.background = 'rgba(255,255,255,0.06)';
      card.style.borderColor = 'rgba(255,255,255,0.08)';
      card.style.transform = 'translateY(0)';
    });
    card.addEventListener('click', () => startQuizWithSubject(s.subject, s.name, card));
    catGrid.appendChild(card);
  });

  catBox.appendChild(catGrid);
  wrap.appendChild(catBox);

  // ── SPIN BANNER ──────────────────────────
  const promo = document.createElement('div');
  promo.style.cssText = `
    background:rgba(30,16,64,0.65);
    backdrop-filter:blur(16px);
    -webkit-backdrop-filter:blur(16px);
    border:1px solid rgba(139,92,246,0.35);
    border-radius:20px;
    height:140px;
    padding:24px;
    display:flex;justify-content:space-between;align-items:center;
    position:relative;overflow:hidden;cursor:pointer;
    transition:transform 0.2s;
  `;
  promo.innerHTML = `
    <div style="z-index:2">
      <div style="font-size:18px;font-weight:700;color:#fff;line-height:1.2">SPIN AND GET</div>
      <div style="font-size:18px;font-weight:700;color:${orange};margin-bottom:12px;line-height:1.2">MORE REWARDS</div>
      <button id="spin-btn" style="background:${orange};color:#fff;font-weight:700;border:none;border-radius:50px;padding:10px 24px;font-size:14px;cursor:pointer;transition:background 0.2s">Spin Now</button>
    </div>
    <div style="position:absolute;right:16px;top:50%;transform:translateY(-50%);z-index:1;width:100px;height:100px">
      <svg id="promo-wheel" width="100" height="100" viewBox="0 0 100 100" style="transition:transform 2s cubic-bezier(0.2,0.8,0.2,1);transform-origin:center center">
        <path d="M50,50 L50,5 A45,45 0 0,1 88.97,27.5 Z" fill="${orange}"></path>
        <path d="M50,50 L88.97,27.5 A45,45 0 0,1 88.97,72.5 Z" fill="#A855F7"></path>
        <path d="M50,50 L88.97,72.5 A45,45 0 0,1 50,95 Z" fill="#14B8A6"></path>
        <path d="M50,50 L50,95 A45,45 0 0,1 11.03,72.5 Z" fill="#F59E0B"></path>
        <path d="M50,50 L11.03,72.5 A45,45 0 0,1 11.03,27.5 Z" fill="#EC4899"></path>
        <path d="M50,50 L11.03,27.5 A45,45 0 0,1 50,5 Z" fill="#10B981"></path>
        <circle cx="50" cy="50" r="12" fill="rgba(0,0,0,0.5)" stroke="rgba(255,255,255,0.2)" stroke-width="2"/>
        <circle cx="50" cy="50" r="4" fill="#FFFFFF"/>
      </svg>
    </div>
  `;
  promo.querySelector('#spin-btn').addEventListener('click', e => {
    e.stopPropagation();
    const wheel = promo.querySelector('#promo-wheel');
    const rot = parseInt(wheel.dataset.rot || '0') + 1080 + Math.random() * 360;
    wheel.dataset.rot = rot;
    wheel.style.transform = `rotate(${rot}deg)`;
    setTimeout(() => Router.go('spin'), 1500);
  });
  promo.addEventListener('click', () => Router.go('spin'));
  promo.addEventListener('mouseenter', () => promo.style.transform = 'scale(1.01)');
  promo.addEventListener('mouseleave', () => promo.style.transform = 'scale(1)');

  wrap.appendChild(promo);
  screen.appendChild(wrap);
}

// ==============================================
// AUTO-FETCH + START QUIZ FOR A SUBJECT
// ==============================================

async function startQuizWithSubject(subject, name, cardEl) {
  const loader = cardEl.querySelector('.cat-loading');
  if (loader) loader.style.display = 'flex';
  cardEl.style.pointerEvents = 'none';

  try {
    const fetchRes = await fetch('/api/fetch-questions', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ subject, amount: 10, difficulty: 'medium' })
    });
    const fetchData = await fetchRes.json();

    if (fetchData.status !== 'success') throw new Error(fetchData.message || 'Fetch failed');

    const qRes = await fetch('/api/questions');
    const questions = await qRes.json();
    if (!questions.length) throw new Error('No questions returned');

    AppData.questions = questions;
    startQuiz();

  } catch (err) {
    if (loader) loader.style.display = 'none';
    cardEl.style.pointerEvents = '';
    showToast(`⚠️ Could not load "${name}" questions. Try again.`, '#EF4444');
  }
}

// ==============================================
// TOAST HELPER
// ==============================================

function showToast(msg, color = '#F96A2F') {
  const t = document.createElement('div');
  t.style.cssText = `
    position:fixed;bottom:90px;left:50%;transform:translateX(-50%) translateY(20px);
    background:${color};color:#fff;padding:12px 24px;
    border-radius:50px;font-size:13px;font-weight:700;z-index:9999;
    opacity:0;transition:all 0.3s;white-space:nowrap;
  `;
  t.textContent = msg;
  document.body.appendChild(t);
  requestAnimationFrame(() => { t.style.opacity = '1'; t.style.transform = 'translateX(-50%) translateY(0)'; });
  setTimeout(() => {
    t.style.opacity = '0';
    setTimeout(() => t.remove(), 300);
  }, 3000);
}
