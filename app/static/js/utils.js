/* ── ELEMENT HELPER ────────────────── */
function el(tag, cls, inner, attrs) {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (inner) e.innerHTML = inner;
  if (attrs) Object.entries(attrs).forEach(([k, v]) => e.setAttribute(k, v));
  return e;
}

/* ── COIN BADGE ─────────────────────── */
function createCoinBadge(coins) {
  const badge = el('button', 'coin-badge');
  badge.innerHTML = `<div class="coin-gem"></div><span class="coin-count">${coins.toLocaleString()}</span><span style="color:rgba(255,255,255,0.5);margin-left:2px;font-size:18px">+</span>`;
  return badge;
}

/* ── CONFETTI BURST ─────────────────── */
function createConfetti() {
  const colors = ['#FF6B35','#8B5CF6','#14B8A6','#F59E0B','#EC4899','#10B981'];
  for (let i = 0; i < 60; i++) {
    const c = document.createElement('div');
    c.style.cssText = `position:fixed;width:${Math.random()*8+4}px;height:${Math.random()*8+4}px;background:${colors[Math.floor(Math.random()*colors.length)]};border-radius:${Math.random()>0.5?'50%':'2px'};left:${Math.random()*100}%;top:${Math.random()*60+10}%;pointer-events:none;z-index:9999;animation:confettiFall ${Math.random()*1.5+0.8}s ease forwards;opacity:1`;
    document.body.appendChild(c);
    setTimeout(() => c.remove(), 2400);
  }
}

/* ── PRIZE TOAST ──────────────────── */
function showPrizeToast(msg) {
  const t = document.getElementById('prize-toast');
  if (!t) return;
  t.textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 2800);
}

/* ── RESULTS HELPERS ─────────────── */
function countScore(el, target, duration) {
  const start = performance.now();
  function step(now) {
    const p = Math.min((now - start) / duration, 1);
    el.textContent = Math.round(p * target) + '%';
    if (p < 1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}

/* ── TOAST NOTIFICATION ──────────── */
function showToast(msg, color) {
  color = color || '#F96A2F';
  const existing = document.querySelector('.qx-toast');
  if (existing) existing.remove();
  const t = document.createElement('div');
  t.className = 'qx-toast';
  t.style.cssText = `
    position:fixed;bottom:90px;left:50%;transform:translateX(-50%) translateY(20px);
    background:${color};color:#fff;padding:12px 24px;
    border-radius:50px;font-size:13px;font-weight:700;z-index:99999;
    opacity:0;transition:all 0.3s;white-space:nowrap;
    font-family:var(--font-heading);box-shadow:0 8px 24px rgba(0,0,0,0.3);
  `;
  t.textContent = msg;
  document.body.appendChild(t);
  requestAnimationFrame(() => { t.style.opacity = '1'; t.style.transform = 'translateX(-50%) translateY(0)'; });
  setTimeout(() => {
    t.style.opacity = '0';
    setTimeout(() => t.remove(), 300);
  }, 3000);
}
