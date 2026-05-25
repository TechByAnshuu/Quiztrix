(function init() {
  // ── Auth guard: must be logged in ───────────────────────
  const session = JSON.parse(localStorage.getItem('qx_session') || 'null');
  if (!session) {
    window.location.href = '/auth';
    return;
  }

  // ── Gate: /app should only be entered from /home ────────
  // If the referrer is NOT /home, redirect there first.
  const ref = document.referrer;
  const cameFromHome = ref.includes('/home');
  const hasLaunchData = sessionStorage.getItem('qx_launch_subject') !== null || sessionStorage.getItem('qx_launch_multiplayer') !== null;
  const directAccess  = !cameFromHome && !hasLaunchData;

  if (directAccess) {
    // First-time or direct /app access — send to /home first
    window.location.href = '/home';
    return;
  }

  // ── Populate AppData with real user ─────────────────────
  AppData.currentUser = {
    name:   session.name   || 'User',
    email:  session.email  || '',
    phone:  session.phone  || '',
    coins:  session.coins  || 500,
    score:  session.score  || 0,
    avatar: session.avatar || (session.name ? session.name[0].toUpperCase() : 'U'),
    joined: session.joined || 'Today'
  };

  // ── Build navigation ─────────────────────────────────────
  renderNav();

  // ── Theme toggle ─────────────────────────────────────
  const toggleBtn = document.getElementById('theme-toggle');
  let dark = document.documentElement.getAttribute('data-theme') === 'dark';
  applyTheme(dark);
  if (toggleBtn) {
    toggleBtn.addEventListener('click', () => {
      dark = !dark;
      applyTheme(dark);
      localStorage.setItem('qx_theme', dark ? 'dark' : 'light');
    });
  }
  function applyTheme(isDark) {
    document.documentElement.setAttribute('data-theme', isDark ? 'dark' : 'light');
    if (toggleBtn) toggleBtn.innerHTML = isDark ? '<i class="ti ti-sun"></i>' : '<i class="ti ti-moon"></i>';
  }

  // ── Keyboard shortcut: Escape → Home ─────────────────────
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') Router.go('home');
  });

  // ── Check if coming from home.html with a subject or multiplayer ────────
  const launchRaw = sessionStorage.getItem('qx_launch_subject');
  const launchMpRaw = sessionStorage.getItem('qx_launch_multiplayer');
  if (launchRaw) {
    sessionStorage.removeItem('qx_launch_subject');
    try {
      const { subject, name } = JSON.parse(launchRaw);
      Router.go('home');
      setTimeout(() => {
        if (typeof startQuizWithSubject === 'function') {
          // Create a minimal dummy card so the function doesn't crash
          const dummy = document.createElement('div');
          dummy.innerHTML = `<div class="cat-loading" style="display:none"></div>`;
          startQuizWithSubject(subject, name, dummy);
        }
      }, 400);
    } catch(e) {
      Router.go('home');
    }
  } else if (launchMpRaw) {
    Router.go('multiplayer');
  } else {
    Router.go('home');
  }
})();
