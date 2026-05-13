/* ── TIMER RING COMPONENT ────────────────────── */
const TIMER_R = 26;
const TIMER_CIRC = 2 * Math.PI * TIMER_R;

function createTimerRing() {
  const wrap = el('div', 'timer-ring-wrap');
  wrap.innerHTML = `
    <svg class="timer-ring-svg" width="60" height="60" role="timer" aria-live="assertive" aria-atomic="true">
      <circle class="timer-track" cx="30" cy="30" r="${TIMER_R}"/>
      <circle class="timer-arc" id="timer-arc" cx="30" cy="30" r="${TIMER_R}"
              stroke-dasharray="${TIMER_CIRC}" stroke-dashoffset="0"/>
      <text class="timer-text" id="timer-text" x="30" y="30">30</text>
    </svg>
  `;
  return wrap;
}

function updateTimerRing(secondsLeft, totalSeconds = 30) {
  const arc  = document.getElementById('timer-arc');
  const txt  = document.getElementById('timer-text');
  if (!arc || !txt) return;
  const pct    = secondsLeft / totalSeconds;
  const offset = TIMER_CIRC * (1 - pct);
  arc.style.strokeDashoffset = offset;
  txt.textContent = secondsLeft;

  const isWarning = secondsLeft <= 5;
  arc.classList.toggle('warning', isWarning);
  txt.classList.toggle('warning', isWarning);

  if (secondsLeft <= 10) {
    txt.setAttribute('aria-label', `${secondsLeft} seconds remaining`);
  }
}
