const Router = (() => {
  const screens = {
    home:        { el: 'screen-home',        render: renderHome        },
    quiz:        { el: 'screen-quiz',        render: null              },
    results:     { el: 'screen-results',     render: renderResults     },
    leaderboard: { el: 'screen-leaderboard', render: renderLeaderboard },
    spin:        { el: 'screen-spin',        render: renderSpin        },
    admin:       { el: 'screen-admin',       render: renderAdmin       },
    multiplayer: { el: 'screen-multiplayer', render: renderMultiplayer },
    profile:     { el: 'screen-home',        render: () => { alert("Profile page is under construction!"); Router.go('home'); } },
  };

  let current = 'home';

  function go(id) {
    if (!screens[id]) return;

    const prev = document.querySelector('.screen.active');
    if (prev) {
      prev.classList.remove('active');
      prev.style.cssText = ''; // Clear leftover inline styles (like display:flex from quiz)
      prev.innerHTML = '';     // Clear content to save memory
    }

    current = id;
    const next = document.getElementById(screens[id].el);
    if (next) {
      next.classList.add('active');
      if (screens[id].render && id !== 'quiz') screens[id].render();
    }

    if (typeof setActiveNav === 'function') setActiveNav(id);

    // Scroll screen back to top on route change
    const container = document.getElementById('screen-container');
    if (container) container.scrollTop = 0;
    window.scrollTo(0, 0);
  }

  return { go, current: () => current };
})();
