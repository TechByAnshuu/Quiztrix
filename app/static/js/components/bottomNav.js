function renderNav() {
  renderBottomNav();
  renderSidebarNav();
}

function renderBottomNav() {
  const nav = document.getElementById('bottom-nav');
  if (!nav) return;
  
  const cardBg = 'var(--card-bg)';
  const border = 'var(--card-border)';
  const orange = '#F96A2F';
  const textSec = 'var(--text-secondary)';
  
  nav.style.cssText = `position:fixed;bottom:0;left:0;right:0;height:72px;background:${cardBg};border-top:1px solid ${border};border-radius:24px 24px 0 0;display:flex;justify-content:center;z-index:9000`;
  
  const wrap = document.createElement('div');
  wrap.style.cssText = `width:100%;max-width:480px;height:100%;display:flex;justify-content:space-around;align-items:center;position:relative`;

  // Home (Left)
  const btnHome = document.createElement('div');
  btnHome.className = 'nav-item-custom';
  btnHome.dataset.screen = 'home';
  btnHome.style.cssText = `display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;cursor:pointer;flex:1;color:${textSec};transition:color 0.2s`;
  btnHome.innerHTML = `
    <i class="ti ti-home-2" style="font-size:22px"></i>
    <span style="font-size:11px;font-weight:600">Home</span>
  `;
  btnHome.addEventListener('click', () => Router.go('home'));
  wrap.appendChild(btnHome);

  // Leaderboard / Raised Trophy (Center)
  const btnTrophy = document.createElement('div');
  btnTrophy.className = 'nav-item-custom';
  btnTrophy.dataset.screen = 'leaderboard';
  btnTrophy.style.cssText = `display:flex;flex-direction:column;align-items:center;cursor:pointer;flex:1;position:relative`;
  btnTrophy.innerHTML = `
    <div style="width:56px;height:56px;background:${orange};border:4px solid var(--screen-bg);border-radius:50px;display:flex;align-items:center;justify-content:center;color:#fff;margin-top:-28px;transition:transform 0.2s">
      <i class="ti ti-trophy" style="font-size:24px"></i>
    </div>
  `;
  btnTrophy.addEventListener('mouseenter', () => btnTrophy.firstElementChild.style.transform = 'scale(1.05)');
  btnTrophy.addEventListener('mouseleave', () => btnTrophy.firstElementChild.style.transform = 'scale(1)');
  btnTrophy.addEventListener('click', () => Router.go('leaderboard'));
  wrap.appendChild(btnTrophy);

  // Profile (Right)
  const btnProfile = document.createElement('div');
  btnProfile.className = 'nav-item-custom';
  btnProfile.dataset.screen = 'profile';
  btnProfile.style.cssText = `display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;cursor:pointer;flex:1;color:${textSec};transition:color 0.2s`;
  btnProfile.innerHTML = `
    <i class="ti ti-user" style="font-size:22px"></i>
    <span style="font-size:11px;font-weight:600">Profile</span>
  `;
  btnProfile.addEventListener('click', () => Router.go('profile'));
  wrap.appendChild(btnProfile);

  nav.innerHTML = '';
  nav.appendChild(wrap);
}

function renderSidebarNav() {
  const sidebar = document.getElementById('sidebar-nav');
  if (!sidebar) return;

  const cardBgHover = 'var(--item-hover)';
  const border = 'var(--card-border)';
  const orange = '#F96A2F';
  const textSec = 'var(--text-secondary)';
  const u = AppData && AppData.currentUser ? AppData.currentUser : { name: 'Ivan L.', coins: 1500 };

  sidebar.innerHTML = `
    <div style="padding: 24px 20px; border-bottom: 1px solid ${border}">
      <div style="display:flex;align-items:center;gap:12px;font-size:18px;font-weight:800;color:var(--text-primary)">
        <i class="ti ti-hexagon-letter-q" style="color:${orange};font-size:24px"></i> Quiztrix
      </div>
    </div>
    <div style="flex:1; padding:12px; display:flex; flex-direction:column; gap:4px">
      <div class="sidebar-item" data-screen="home" style="display:flex;align-items:center;gap:12px;padding:12px 16px;border-radius:12px;color:${textSec};cursor:pointer;font-weight:600;font-size:14px;transition:all 0.2s;border-left:3px solid transparent">
        <i class="ti ti-home-2" style="font-size:20px"></i> Home
      </div>
      <div class="sidebar-item" data-screen="leaderboard" style="display:flex;align-items:center;gap:12px;padding:12px 16px;border-radius:12px;color:${textSec};cursor:pointer;font-weight:600;font-size:14px;transition:all 0.2s;border-left:3px solid transparent">
        <i class="ti ti-trophy" style="font-size:20px"></i> Leaderboard
      </div>
      <div class="sidebar-item" data-screen="create" style="display:flex;align-items:center;gap:12px;padding:12px 16px;border-radius:12px;color:${textSec};cursor:pointer;font-weight:600;font-size:14px;transition:all 0.2s;border-left:3px solid transparent">
        <i class="ti ti-plus" style="font-size:20px"></i> Create Quiz
      </div>
      <div class="sidebar-item" data-screen="multiplayer" style="display:flex;align-items:center;gap:12px;padding:12px 16px;border-radius:12px;color:${textSec};cursor:pointer;font-weight:600;font-size:14px;transition:all 0.2s;border-left:3px solid transparent">
        <i class="ti ti-users" style="font-size:20px"></i> Multiplayer
      </div>
      <div class="sidebar-item" data-screen="spin" style="display:flex;align-items:center;gap:12px;padding:12px 16px;border-radius:12px;color:${textSec};cursor:pointer;font-weight:600;font-size:14px;transition:all 0.2s;border-left:3px solid transparent">
        <i class="ti ti-steering-wheel" style="font-size:20px"></i> Spin Wheel
      </div>
      <div class="sidebar-item" data-screen="profile" style="display:flex;align-items:center;gap:12px;padding:12px 16px;border-radius:12px;color:${textSec};cursor:pointer;font-weight:600;font-size:14px;transition:all 0.2s;border-left:3px solid transparent">
        <i class="ti ti-user" style="font-size:20px"></i> Profile
      </div>
    </div>
    <div style="padding: 16px 20px; border-top: 1px solid ${border}; display:flex; align-items:center; gap:12px;cursor:pointer" onclick="showProfilePanel()">
      <div style="width:36px;height:36px;border-radius:50px;background:linear-gradient(135deg,#7C3AED,#A855F7);display:flex;align-items:center;justify-content:center;color:#fff;font-weight:800;font-size:15px;flex-shrink:0">${u.avatar || u.name[0]}</div>
      <div style="flex:1; overflow:hidden">
        <div style="color:var(--text-primary); font-size:14px; font-weight:700; white-space:nowrap; overflow:hidden; text-overflow:ellipsis">${u.name}</div>
        <div style="color:#F59E0B; font-size:13px; font-weight:800; display:flex; align-items:center; gap:4px">
          <div style="width:14px;height:14px;background:#F59E0B;border-radius:50px;display:flex;align-items:center;justify-content:center;color:#fff;font-size:8px;font-weight:900">C</div>
          ${(u.coins||0).toLocaleString()}
        </div>
      </div>
      <button id="logout-btn" title="Sign out" style="background:rgba(239,68,68,0.1);border:1px solid rgba(239,68,68,0.2);border-radius:8px;color:var(--color-error);padding:6px 8px;cursor:pointer;font-size:15px;flex-shrink:0" onclick="event.stopPropagation();localStorage.removeItem('qx_session');window.location.href='/auth'"><i class="ti ti-logout"></i></button>
    </div>
  `;

  sidebar.querySelectorAll('.sidebar-item').forEach(item => {
    item.addEventListener('mouseenter', () => {
      if(!item.classList.contains('active-side')) {
        item.style.background = cardBgHover;
        item.style.color = 'var(--text-primary)';
      }
    });
    item.addEventListener('mouseleave', () => {
      if(!item.classList.contains('active-side')) {
        item.style.background = 'transparent';
        item.style.color = textSec;
      }
    });
    item.addEventListener('click', () => {
      const dest = item.dataset.screen;
      if (dest === 'create')  Router.go('admin');
      else if (dest === 'profile') showProfilePanel();
      else Router.go(dest);
    });
  });

  // Settings/gear icon → profile
  sidebar.querySelector('.sidebar-gear')?.addEventListener('click', showProfilePanel);

  // Logout button
  sidebar.querySelector('#logout-btn')?.addEventListener('click', () => {
    localStorage.removeItem('qx_session');
    window.location.href = '/auth';
  });
}

// ── Profile Panel (slide-in) ─────────────────────
function showProfilePanel() {
  const existing = document.getElementById('profile-panel');
  if (existing) { existing.remove(); return; }

  const u = AppData.currentUser || {};
  const orange = '#F96A2F';
  const panel = document.createElement('div');
  panel.id = 'profile-panel';
  panel.style.cssText = `
    position:fixed;top:0;right:0;bottom:0;width:320px;
    background:var(--card-bg);backdrop-filter:blur(24px);
    border-left:1px solid var(--card-border);
    z-index:9999;display:flex;flex-direction:column;
    padding:32px 24px;font-family:var(--font-heading);
    animation:slideInRight 0.3s cubic-bezier(0.22,1,0.36,1)
  `;
  panel.innerHTML = `
    <style>@keyframes slideInRight{from{transform:translateX(100%)}to{transform:translateX(0)}}</style>
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:28px">
      <h2 style="color:var(--text-primary);font-size:20px;font-weight:800">My Profile</h2>
      <button id="close-profile" style="background:var(--input-bg);border:none;border-radius:50%;width:36px;height:36px;color:var(--text-primary);font-size:18px;cursor:pointer">✕</button>
    </div>
    <div style="text-align:center;margin-bottom:28px">
      <div style="width:80px;height:80px;border-radius:50%;background:linear-gradient(135deg,#7C3AED,#A855F7);display:flex;align-items:center;justify-content:center;font-size:32px;font-weight:900;color:#fff;margin:0 auto 12px;border:3px solid ${orange}">${u.avatar || '?'}</div>
      <div style="font-size:20px;font-weight:800;color:var(--text-primary)">${u.name || 'User'}</div>
      <div style="font-size:13px;color:var(--text-secondary);margin-top:4px">${u.email || ''}</div>
      ${u.joined ? `<div style="font-size:12px;color:var(--text-secondary);margin-top:2px">Joined ${u.joined}</div>` : ''}
    </div>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-bottom:24px">
      <div style="background:rgba(249,106,47,0.08);border:1px solid rgba(249,106,47,0.2);border-radius:16px;padding:16px;text-align:center">
        <div style="font-size:24px;font-weight:900;color:${orange}">${(u.coins||0).toLocaleString()}</div>
        <div style="font-size:12px;font-weight:700;color:var(--text-secondary);margin-top:4px">🪙 Coins</div>
      </div>
      <div style="background:rgba(16,185,129,0.08);border:1px solid rgba(16,185,129,0.25);border-radius:16px;padding:16px;text-align:center">
        <div style="font-size:24px;font-weight:900;color:#10B981">${(u.score||0).toLocaleString()}</div>
        <div style="font-size:12px;font-weight:700;color:var(--text-secondary);margin-top:4px">🏆 Score</div>
      </div>
    </div>
    ${u.phone ? `<div style="background:var(--input-bg);border:1px solid var(--card-border);border-radius:12px;padding:14px 16px;margin-bottom:12px;font-size:13px;color:var(--text-secondary)"><span style="margin-right:8px">📱</span>${u.phone}</div>` : ''}
    <div style="margin-top:auto">
      <button id="panel-logout" style="width:100%;padding:14px;background:rgba(239,68,68,0.1);border:1px solid rgba(239,68,68,0.2);border-radius:12px;color:#EF4444;font-size:14px;font-weight:700;cursor:pointer;font-family:var(--font-heading);transition:background 0.2s"
        onmouseover="this.style.background='rgba(239,68,68,0.2)'" onmouseout="this.style.background='rgba(239,68,68,0.1)'">
        <i class="ti ti-logout"></i> Sign Out
      </button>
    </div>
  `;
  document.body.appendChild(panel);
  panel.querySelector('#close-profile').addEventListener('click', () => panel.remove());
  panel.querySelector('#panel-logout').addEventListener('click', () => {
    localStorage.removeItem('qx_session');
    window.location.href = '/auth';
  });
  // Close on backdrop click
  setTimeout(() => {
    document.addEventListener('click', function closePanel(e) {
      if (!panel.contains(e.target)) { panel.remove(); document.removeEventListener('click', closePanel); }
    });
  }, 100);
}

function setActiveNav(screenId) {
  const orange = '#F96A2F';
  const textSec = 'var(--text-secondary)';
  
  // Bottom Nav
  document.querySelectorAll('.nav-item-custom').forEach(btn => {
    if (btn.dataset.screen === screenId) {
      if (btn.dataset.screen !== 'leaderboard') {
        btn.style.color = orange;
      }
    } else {
      if (btn.dataset.screen !== 'leaderboard') {
        btn.style.color = textSec;
      }
    }
  });

  // Sidebar Nav
  document.querySelectorAll('.sidebar-item').forEach(item => {
    let checkScreen = item.dataset.screen;
    if (checkScreen === 'create') checkScreen = 'admin';
    if (checkScreen === screenId) {
      item.classList.add('active-side');
      item.style.background = `${orange}18`;
      item.style.color = orange;
      item.style.borderLeftColor = orange;
    } else {
      item.classList.remove('active-side');
      item.style.background = 'transparent';
      item.style.color = textSec;
      item.style.borderLeftColor = 'transparent';
    }
  });
}
