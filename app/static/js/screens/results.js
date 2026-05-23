// ==========================================
// Results Screen Module — Enhanced
// ==========================================

const ResultsScreen = (() => {

  // ==========================================
  // CONFIG
  // ==========================================

  const CONFIG = {
    COLORS: {
      bg:     'var(--bg)',
      card:   'var(--card-bg)',
      border: 'var(--card-border)',
      orange: '#F96A2F',
      green:  '#10B981',
      red:    '#EF4444',
      purple: '#7C3AED',
      white:  'var(--text-primary)',
      muted:  'var(--text-secondary)',
      gold:   '#FBBF24'
    }
  };

  // ==========================================
  // PUBLIC METHOD
  // ==========================================

  function render() {
    const screen = document.getElementById('screen-results');
    if (!screen) return;

    const stats = calculateStats();
    updateUserCoins(stats.coinsEarned);

    screen.className = 'results-screen';
    screen.innerHTML = `
      <div class="results-container">
        ${renderHeader(stats)}
        ${renderStatsCard(stats)}
        ${stats.multiplayer ? renderLeaderboard(stats) : ''}
        ${renderReview()}
        ${renderActions()}
      </div>
    `;

    bindEvents();
  }

  // ==========================================
  // STATS
  // ==========================================

  function calculateStats() {
    const total    = AppData.questions?.length || 0;
    const correct  = AppData.score || 0;
    const wrong    = total - correct;
    const accuracy = total > 0 ? Math.round((correct / total) * 100) : 0;
    const coinsEarned = correct * 10;

    return {
      total, correct, wrong, accuracy, coinsEarned,
      isWinner:    accuracy >= 70,
      multiplayer: Boolean(AppData.roomId)
    };
  }

  function detectMultiplayer() {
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
    const stickerName = stats.accuracy >= 90 ? 'trophy' : stats.accuracy >= 70 ? 'brain' : stats.accuracy >= 50 ? 'shield' : 'rocket';
    const stickerHtml = QxStickers.get(stickerName);
    const msg   = stats.accuracy >= 90 ? 'Outstanding!' : stats.accuracy >= 70 ? 'Great job!' : stats.accuracy >= 50 ? 'Good effort!' : 'Keep practicing!';
    return `
      <section class="results-header">
        <div class="results-emoji sticker" style="width:100px;height:100px;margin:0 auto 16px;display:flex;align-items:center;justify-content:center;">${stickerHtml}</div>
        <h1 class="results-title">Quiz Complete!</h1>
        <p class="results-subtitle">${msg} You earned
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
        ${renderStatItem(stats.correct,         'Correct',  'orange')}
        <div class="stats-divider"></div>
        ${renderStatItem(stats.wrong,           'Wrong',    'red')}
        <div class="stats-divider"></div>
        ${renderStatItem(`${stats.accuracy}%`,  'Accuracy', 'green')}
      </section>
    `;
  }

  function renderStatItem(value, label, type) {
    return `
      <div class="stat-item">
        <div class="stat-value ${type}">${value}</div>
        <div class="stat-label">${label}</div>
      </div>
    `;
  }

  // ==========================================
  // LEADERBOARD (multiplayer mode)
  // ==========================================

  function renderLeaderboard(stats) {
    const leaderboard = generateLeaderboard(stats.correct);
    return `
      <section class="leaderboard-card">
        <div class="leaderboard-title">
          <i class="ti ti-users"></i> Room Results
        </div>
        <div class="leaderboard-list">
          ${leaderboard.map(renderLeaderboardItem).join('')}
        </div>
      </section>
    `;
  }

  function generateLeaderboard(correct) {
    return [
      { rank: '🥇', name: 'You',      score: correct * 150, active: true },
      { rank: '🥈', name: 'Alex B.',  score: Math.max(correct - 1, 0) * 150 },
      { rank: '🥉', name: 'Sarah M.', score: Math.max(correct - 2, 0) * 150 }
    ];
  }

  function renderLeaderboardItem(player) {
    return `
      <div class="leaderboard-item ${player.active ? 'active' : ''}">
        <div class="leaderboard-rank">${player.rank}</div>
        <div class="leaderboard-name">${player.name}</div>
        <div class="leaderboard-score">${player.score} pts</div>
      </div>
    `;
  }

  // ==========================================
  // QUESTION REVIEW
  // ==========================================

  function renderReview() {
    const answers = AppData.userAnswers || [];
    if (!answers.length) return '';

    const rows = answers.map((a, i) => {
      const isCorrect = a.isCorrect;
      return `
        <div class="review-item-row">
          <div style="font-size:18px;flex-shrink:0;margin-top:2px">${isCorrect ? '✅' : '❌'}</div>
          <div style="flex:1">
            <div style="font-size:13px;font-weight:700;color:var(--text-primary);margin-bottom:4px">${i+1}. ${a.q.text}</div>
            <div style="font-size:12px;font-weight:600;color:${isCorrect ? '#10B981' : '#EF4444'}">
              ${isCorrect
                ? `✓ ${a.q.options[a.q.answer]}`
                : `✗ You chose: ${a.selected >= 0 ? a.q.options[a.selected] : 'Time out'} &nbsp;·&nbsp; Correct: ${a.q.options[a.q.answer]}`
              }
            </div>
          </div>
        </div>
      `;
    }).join('');

    return `
      <section class="review-card">
        <div style="font-size:15px;font-weight:800;color:var(--text-primary);margin-bottom:16px;display:flex;align-items:center;gap:8px">
          <i class="ti ti-list-check" style="color:#0D9488"></i> Question Review
        </div>
        ${rows}
      </section>
    `;
  }

  // ==========================================
  // ACTIONS — Restart / Dashboard / Leaderboard
  // ==========================================

  function renderActions() {
    return `
      <section class="results-actions">
        <div class="action-row">
          <button id="restart-btn" class="primary-btn">
            <i class="ti ti-refresh"></i> Restart Quiz
          </button>
          <button id="leaderboard-btn" class="teal-btn">
            <i class="ti ti-trophy"></i> Leaderboard
          </button>
        </div>
        <button id="home-btn" class="secondary-btn">
          <i class="ti ti-home"></i> Back to Dashboard
        </button>
      </section>
    `;
  }

  // ==========================================
  // EVENTS
  // ==========================================

  function bindEvents() {
    document.getElementById('restart-btn')
      ?.addEventListener('click', handleRestart);

    document.getElementById('leaderboard-btn')
      ?.addEventListener('click', handleLeaderboard);

    document.getElementById('home-btn')
      ?.addEventListener('click', handleHome);
  }

  function handleRestart() {
    // Reset quiz state and replay same questions
    AppData.currentQIndex = 0;
    AppData.score = 0;
    AppData.userAnswers = [];
    Router.go('quiz');
    renderQuizQuestion();
  }

  function handleLeaderboard() {
    Router.go('leaderboard');
  }

  function handleHome() {
    Router.go('home');
  }

  // ==========================================
  // EXPOSE
  // ==========================================

  return { render };

})();

// Global bridge for Router compatibility
function renderResults() {
  ResultsScreen.render();
}