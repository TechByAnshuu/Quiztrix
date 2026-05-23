let quizTimer;

function startQuiz() {
  AppData.currentQIndex = 0;
  AppData.score = 0;
  AppData.userAnswers = [];
  Router.go('quiz');
  renderQuizQuestion();
  document.addEventListener('keydown', handleKeydown);
}

function handleKeydown(e) {
  if (Router.current() !== 'quiz') return;
  const keyMap = { 'a': 0, 'b': 1, 'c': 2, 'd': 3 };
  const idx = keyMap[e.key.toLowerCase()];
  if (idx !== undefined) {
    const btn = document.getElementById(`opt-btn-${idx}`);
    if (btn) btn.click();
  }
}

function renderQuizQuestion() {
  const screen = document.getElementById('screen-quiz');
  screen.innerHTML = '';
  if (quizTimer) clearInterval(quizTimer);

  if (AppData.currentQIndex >= AppData.questions.length) {
    document.removeEventListener('keydown', handleKeydown);
    Router.go('results');
    return;
  }

  const q     = AppData.questions[AppData.currentQIndex];
  const total = AppData.questions.length;
  const idx   = AppData.currentQIndex;
  const u     = AppData.currentUser;
  const R = 36; const C = 2 * Math.PI * R;

  screen.style.cssText = 'display:flex;flex-direction:column;align-items:center;font-family:var(--font-heading);overflow-y:auto;min-height:100vh;background:var(--screen-bg)';

  const wrap = document.createElement('div');
  wrap.style.cssText = 'width:100%;max-width:800px;display:flex;flex-direction:column;min-height:100vh;margin:0 auto;position:relative';
  screen.appendChild(wrap);

  // ── HEADER ──────────────────────────────────────────────
  const header = document.createElement('div');
  header.className = 'quiz-header';
  header.style.cssText = 'display:flex;align-items:center;justify-content:space-between;padding:16px 20px;width:100%;';
  header.innerHTML = `
    <div style="display:flex;align-items:center;gap:8px;font-weight:900;font-size:18px">
      <i class="ti ti-shield-check" style="color:#F96A2F;font-size:22px"></i> Quiztrix
    </div>
    <div style="text-align:center">
      <div style="width:120px;height:4px;background:var(--card-border);border-radius:999px;overflow:hidden;margin-bottom:4px">
        <div style="width:${(idx / total) * 100}%;height:100%;background:#F96A2F;transition:width 0.3s"></div>
      </div>
      <div style="font-size:12px;color:var(--text-secondary);font-weight:600">Question ${idx + 1} of ${total}</div>
    </div>
    <div style="display:flex;align-items:center;gap:6px;font-weight:800;color:#FBBF24">
      <i class="ti ti-coin"></i> ${u.coins}
    </div>
  `;
  wrap.appendChild(header);

  // ── TIMER RING ───────────────────────────────────────────
  const timerArea = document.createElement('div');
  timerArea.style.cssText = 'display:flex;justify-content:center;margin:24px 0 16px';
  timerArea.innerHTML = `
    <div style="position:relative;width:80px;height:80px;display:flex;align-items:center;justify-content:center">
      <svg width="80" height="80" viewBox="0 0 80 80" style="position:absolute;transform:rotate(-90deg)">
        <circle cx="40" cy="40" r="${R}" fill="none" stroke="var(--card-border)" stroke-width="6"/>
        <circle id="qz-timer-ring" cx="40" cy="40" r="${R}" fill="none" stroke="#F96A2F" stroke-width="6" stroke-linecap="round"
          stroke-dasharray="${C}" stroke-dashoffset="0" style="transition:stroke-dashoffset 1s linear,stroke 0.3s"/>
      </svg>
      <div id="qz-timer-txt" class="quiz-timer-txt" style="font-size:26px;font-weight:900;position:relative;z-index:2">30</div>
    </div>
  `;
  wrap.appendChild(timerArea);

  // ── QUESTION CARD ────────────────────────────────────────
  const qCard = document.createElement('div');
  qCard.className = 'quiz-card';
  qCard.style.cssText = 'padding:32px 24px;margin:0 20px 24px;position:relative';
  qCard.innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:20px">
      <div style="background:var(--input-bg);color:#F96A2F;font-size:11px;font-weight:800;padding:4px 12px;border-radius:50px;text-transform:uppercase;letter-spacing:0.05em">${q.category || 'GENERAL'}</div>
      <div style="color:#FBBF24;font-size:12px;font-weight:700">+100 coins</div>
    </div>
    <div style="text-align:center;font-size:24px;font-weight:800;color:var(--text-primary);line-height:1.5">${q.text}</div>
  `;
  wrap.appendChild(qCard);

  // ── ANSWER OPTIONS ────────────────────────────────────────
  const grid = document.createElement('div');
  grid.style.cssText = 'display:grid;grid-template-columns:repeat(auto-fit, minmax(280px, 1fr));gap:16px;padding:0 20px;margin-bottom:40px';
  let answered = false;
  const shortcuts = ['A', 'B', 'C', 'D'];

  q.options.forEach((text, i) => {
    const btn = document.createElement('button');
    btn.id = `opt-btn-${i}`;
    // Use CSS class for theme-aware styling — no hardcoded hover colors!
    btn.className = 'quiz-opt';
    btn.style.cssText = 'min-height:80px;padding:16px;display:flex;align-items:center;gap:14px;width:100%;position:relative;overflow:hidden';

    btn.innerHTML = `
      <div class="quiz-shortcut">${shortcuts[i]}</div>
      <div style="font-size:15px;font-weight:600;color:var(--text-primary);flex:1;line-height:1.4">${text}</div>
      <div class="status-icon" style="opacity:0;font-size:20px;flex-shrink:0"></div>
    `;

    btn.addEventListener('click', () => {
      if (answered) return;
      answered = true;
      clearInterval(quizTimer);

      const isCorrect = i === q.answer;
      AppData.userAnswers.push({ q, selected: i, isCorrect });
      if (isCorrect) AppData.score++;

      // Show selected orange flash
      btn.style.border = '2px solid #F96A2F';
      btn.style.boxShadow = '-4px 0 12px rgba(249,106,47,0.3)';

      setTimeout(() => {
        grid.querySelectorAll('button').forEach((t, ti) => {
          t.disabled = true;
          t.classList.remove('quiz-opt'); // remove hover effects
          const icon = t.querySelector('.status-icon');
          if (ti === q.answer) {
            t.style.cssText = `background:rgba(29,158,117,0.12);border:2px solid #1D9E75;border-radius:14px;min-height:80px;padding:16px;display:flex;align-items:center;gap:14px;width:100%;position:relative`;
            if (icon) { icon.style.opacity = '1'; icon.style.color = '#1D9E75'; icon.innerHTML = '<i class="ti ti-check"></i>'; }
          } else if (ti === i && !isCorrect) {
            t.style.cssText = `background:rgba(226,75,74,0.12);border:2px solid #E24B4A;border-radius:14px;min-height:80px;padding:16px;display:flex;align-items:center;gap:14px;width:100%;position:relative;animation:wrongShake 350ms ease`;
            if (icon) { icon.style.opacity = '1'; icon.style.color = '#E24B4A'; icon.innerHTML = '<i class="ti ti-x"></i>'; }
          } else {
            t.style.opacity = '0.35';
            t.style.cursor = 'default';
          }
        });

        if (isCorrect && typeof createConfetti === 'function') createConfetti();
        AppData.currentQIndex++;
        setTimeout(() => renderQuizQuestion(), 1600);
      }, 400);
    });

    grid.appendChild(btn);
  });
  wrap.appendChild(grid);

  // Spacer
  const spacer = document.createElement('div');
  spacer.style.flex = '1';
  wrap.appendChild(spacer);

  // ── BOTTOM BAR ────────────────────────────────────────────
  const btmBar = document.createElement('div');
  btmBar.className = 'quiz-btm';
  btmBar.style.cssText = 'display:flex;justify-content:space-between;align-items:center;padding:16px 20px;';
  btmBar.innerHTML = `
    <div style="display:flex;align-items:center;gap:10px">
      <div style="width:32px;height:32px;border-radius:50px;background:linear-gradient(135deg,#6366F1,#A855F7);display:flex;align-items:center;justify-content:center;font-weight:800;font-size:14px;color:#fff">${u.name[0]}</div>
      <div style="font-size:14px;font-weight:700;color:var(--text-primary)">${u.name.split(' ')[0]}</div>
    </div>
    <div style="color:#FBBF24;font-size:14px;font-weight:800"><i class="ti ti-coin"></i> ${u.coins.toLocaleString()}</div>
  `;
  wrap.appendChild(btmBar);

  // ── TIMER LOGIC ───────────────────────────────────────────
  let timeLeft = 30;
  quizTimer = setInterval(() => {
    timeLeft--;
    const txt  = document.getElementById('qz-timer-txt');
    const ring = document.getElementById('qz-timer-ring');
    if (txt)  txt.textContent = timeLeft;
    if (ring) {
      ring.style.strokeDashoffset = C * (1 - timeLeft / 30);
      if (timeLeft <= 5) {
        ring.style.stroke = '#E24B4A';
        if (txt) { txt.style.color = '#E24B4A'; txt.style.animation = 'wrongShake 500ms ease infinite'; }
      }
    }
    if (timeLeft <= 0) {
      clearInterval(quizTimer);
      if (!answered) {
        answered = true;
        AppData.userAnswers.push({ q, selected: -1, isCorrect: false });
        grid.querySelectorAll('button').forEach((t, ti) => {
          t.disabled = true;
          t.classList.remove('quiz-opt');
          if (ti === q.answer) {
            t.style.cssText = `background:rgba(29,158,117,0.12);border:2px solid #1D9E75;border-radius:14px;min-height:80px;padding:16px;display:flex;align-items:center;gap:14px;width:100%;position:relative`;
            const icon = t.querySelector('.status-icon');
            if (icon) { icon.style.opacity='1'; icon.style.color='#1D9E75'; icon.innerHTML='<i class="ti ti-check"></i>'; }
          } else {
            t.style.opacity = '0.35';
          }
        });
        AppData.currentQIndex++;
        setTimeout(() => renderQuizQuestion(), 1600);
      }
    }
  }, 1000);
}
