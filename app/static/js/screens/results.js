// ==========================================
// Results Screen Module
// ==========================================

const ResultsScreen = (() => {

  // ==========================================
  // CONFIG
  // ==========================================

  const CONFIG = {
    COLORS: {
      bg: '#0D1117',
      card: '#1A1A22',
      border: '#2A2A35',
      orange: '#F96A2F',
      green: '#10B981',
      red: '#EF4444',
      purple: '#7C3AED',
      white: '#FFFFFF',
      muted: '#9999AA',
      gold: '#FBBF24'
    }
  };

  // ==========================================
  // PUBLIC METHOD
  // ==========================================

  function render() {

    const screen =
      document.getElementById('screen-results');

    if (!screen) return;

    const stats = calculateStats();

    updateUserCoins(stats.coinsEarned);

    screen.className = 'results-screen';

    screen.innerHTML = `
      <div class="results-container">

        ${renderHeader(stats)}

        ${renderStatsCard(stats)}

        ${renderLeaderboard(stats)}

        ${renderActions()}

      </div>
    `;

    bindEvents();
  }

  // ==========================================
  // STATS
  // ==========================================

  function calculateStats() {

    const total =
      AppData.questions?.length || 0;

    const correct =
      AppData.score || 0;

    const wrong =
      total - correct;

    const accuracy =
      total > 0
        ? Math.round((correct / total) * 100)
        : 0;

    const coinsEarned =
      correct * 10;

    return {
      total,
      correct,
      wrong,
      accuracy,
      coinsEarned,
      isWinner: accuracy >= 70,
      multiplayer: detectMultiplayer()
    };
  }

  function detectMultiplayer() {

    // Replace later with actual room/session state

    return Boolean(AppData.roomId);
  }

  function updateUserCoins(coins) {

    if (!AppData.currentUser) return;

    AppData.currentUser.coins += coins;
  }

  // ==========================================
  // HEADER
  // ==========================================

  function renderHeader(stats) {

    return `
      <section class="results-header">

        <div class="results-emoji">
          ${stats.isWinner ? '🏆' : '🎯'}
        </div>

        <h1 class="results-title">
          Quiz Completed!
        </h1>

        <p class="results-subtitle">
          You earned
          <span class="coin-highlight">
            <i class="ti ti-coin"></i>
            +${stats.coinsEarned} coins
          </span>
        </p>

      </section>
    `;
  }

  // ==========================================
  // SCORE CARD
  // ==========================================

  function renderStatsCard(stats) {

    return `
      <section class="stats-card">

        ${renderStatItem(
      stats.correct,
      'Correct',
      'orange'
    )}

        <div class="stats-divider"></div>

        ${renderStatItem(
      stats.wrong,
      'Wrong',
      'red'
    )}

        <div class="stats-divider"></div>

        ${renderStatItem(
      `${stats.accuracy}%`,
      'Accuracy',
      'green'
    )}

      </section>
    `;
  }

  function renderStatItem(value, label, type) {

    return `
      <div class="stat-item">

        <div class="stat-value ${type}">
          ${value}
        </div>

        <div class="stat-label">
          ${label}
        </div>

      </div>
    `;
  }

  // ==========================================
  // LEADERBOARD
  // ==========================================

  function renderLeaderboard(stats) {

    if (!stats.multiplayer) return '';

    const leaderboard = generateLeaderboard(
      stats.correct
    );

    return `
      <section class="leaderboard-card">

        <div class="leaderboard-title">
          <i class="ti ti-users"></i>
          Room Results
        </div>

        <div class="leaderboard-list">

          ${leaderboard
        .map(renderLeaderboardItem)
        .join('')}

        </div>

      </section>
    `;
  }

  function generateLeaderboard(correct) {

    return [
      {
        rank: '🥇',
        name: 'You',
        score: correct * 150,
        active: true
      },
      {
        rank: '🥈',
        name: 'Alex B.',
        score: Math.max(correct - 1, 0) * 150
      },
      {
        rank: '🥉',
        name: 'Sarah M.',
        score: Math.max(correct - 2, 0) * 150
      }
    ];
  }

  function renderLeaderboardItem(player) {

    return `
      <div class="
        leaderboard-item
        ${player.active ? 'active' : ''}
      ">

        <div class="leaderboard-rank">
          ${player.rank}
        </div>

        <div class="leaderboard-name">
          ${player.name}
        </div>

        <div class="leaderboard-score">
          ${player.score} pts
        </div>

      </div>
    `;
  }

  // ==========================================
  // ACTIONS
  // ==========================================

  function renderActions() {

    return `
      <section class="results-actions">

        <div class="action-row">

          <button
            id="restart-btn"
            class="primary-btn"
          >
            <i class="ti ti-refresh"></i>
            Restart Quiz
          </button>

          <button
            id="new-quiz-btn"
            class="purple-btn"
          >
            <i class="ti ti-plus"></i>
            New Quiz
          </button>

        </div>

        <button
          id="home-btn"
          class="secondary-btn"
        >
          <i class="ti ti-home"></i>
          Back to Dashboard
        </button>

      </section>
    `;
  }

  // ==========================================
  // EVENTS
  // ==========================================

  function bindEvents() {

    document
      .getElementById('restart-btn')
      ?.addEventListener(
        'click',
        handleRestart
      );

    document
      .getElementById('new-quiz-btn')
      ?.addEventListener(
        'click',
        handleNewQuiz
      );

    document
      .getElementById('home-btn')
      ?.addEventListener(
        'click',
        handleHome
      );
  }

  function handleRestart() {

    QuizEngine.start();
  }

  function handleNewQuiz() {

    Router.go('home');
  }

  function handleHome() {

    Router.go('home');
  }

  // ==========================================
  // EXPOSE
  // ==========================================

  return {
    render
  };

})();

// Global bridge for Router compatibility
function renderResults() {
  ResultsScreen.render();
}