function renderNavigation() {
  const items = [
    { id:'home',        icon:'ti-layout-dashboard', label:'Dashboard' },
    { id:'quiz',        icon:'ti-pencil-question',  label:'Daily Quiz', isAction: true },
    { id:'leaderboard', icon:'ti-trophy',           label:'Leaderboard' },
    { id:'spin',        icon:'ti-gift',             label:'Rewards' },
    { id:'admin',       icon:'ti-settings',         label:'Admin Panel' },
  ];

  const sidebar = document.getElementById('sidebar-nav');
  const bottomNav = document.getElementById('bottom-nav');
  
  if(sidebar) sidebar.innerHTML = '';
  if(bottomNav) bottomNav.innerHTML = '';

  items.forEach(item => {
    /* Sidebar */
    if (sidebar) {
      const btn = el('button', 'nav-item');
      btn.dataset.screen = item.id;
      btn.innerHTML = `<i class="ti ${item.icon}"></i><span>${item.label}</span>`;
      btn.addEventListener('click', () => handleNavClick(item));
      sidebar.appendChild(btn);
    }
    
    /* Bottom Nav (Mobile) - only subset */
    if (bottomNav && ['home','leaderboard','spin','admin'].includes(item.id)) {
      const btn = el('button', 'nav-item');
      btn.dataset.screen = item.id;
      btn.innerHTML = `<i class="ti ${item.icon}"></i><span>${item.label}</span>`;
      btn.addEventListener('click', () => handleNavClick(item));
      bottomNav.appendChild(btn);
    }
  });

  const topActions = document.getElementById('top-nav-actions');
  if (topActions && !document.getElementById('top-coin-badge')) {
    const badge = createCoinBadge(AppData.currentUser.coins);
    badge.id = 'top-coin-badge';
    topActions.insertBefore(badge, topActions.firstChild);
  }
}

function handleNavClick(item) {
  if (item.isAction && item.id === 'quiz') {
    if (typeof startQuiz === 'function') startQuiz();
  } else {
    Router.go(item.id);
  }
  document.getElementById('sidebar').classList.remove('open');
}

function setActiveNav(screenId) {
  document.querySelectorAll('.nav-item').forEach(b => {
    b.classList.toggle('active', b.dataset.screen === screenId);
  });
}
