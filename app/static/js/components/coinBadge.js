/* ── COIN BADGE ──────────────────────────────── */
function createCoinBadge(coins) {
  const badge = el('div', 'coin-badge');
  badge.setAttribute('aria-label', `${coins} coins`);
  badge.innerHTML = `
    <div class="coin-gem"></div>
    <span class="coin-count" id="coin-count-display">${coins.toLocaleString()}</span>
    <span class="coin-add">+</span>
  `;
  badge.querySelector('.coin-add').addEventListener('click', () => {
    Router.go('spin');
  });
  return badge;
}

function updateCoinDisplay(newVal) {
  const el = document.getElementById('coin-count-display');
  if (el) el.textContent = newVal.toLocaleString();
}
