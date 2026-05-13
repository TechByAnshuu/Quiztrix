let quizTimer;

function startQuiz() {
  AppData.currentQIndex = 0;
  AppData.score = 0;
  AppData.userAnswers = [];
  Router.go('quiz');
  renderQuizQuestion();

  // Keyboard shortcut listener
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

  const q = AppData.questions[AppData.currentQIndex];
  const total = AppData.questions.length;
  const idx = AppData.currentQIndex;
  const u = AppData.currentUser;

  // Colors
  const bg = '#0D1117';
  const cardBg = '#1A1A22';
  const border = '#2A2A35';
  const orange = '#F96A2F';
  const textPrimary = '#FFFFFF';
  const textSecondary = '#9999AA';

  // Screen layout - normal flow so sidebar stays accessible
  screen.style.cssText = `display:flex;flex-direction:column;align-items:center;font-family:var(--font-heading);overflow-y:auto;min-height:100vh;`;

  // Wrapper for max-width
  const wrap = document.createElement('div');
  wrap.style.cssText = 'width:100%;max-width:800px;display:flex;flex-direction:column;min-height:100vh;margin:0 auto;position:relative';
  screen.appendChild(wrap);

  // 1. HEADER BAR
  const header = document.createElement('div');
  header.style.cssText = 'display:flex;align-items:center;justify-content:space-between;padding:16px 20px;width:100%;';
  header.innerHTML = `
    <div style="display:flex;align-items:center;gap:8px;font-weight:900;font-size:18px;color:${textPrimary}">
      <i class="ti ti-shield-check" style="color:${orange};font-size:22px"></i> Quiztrix
    </div>
    <div style="text-align:center">
      <div style="width:120px;height:4px;background:${border};border-radius:999px;overflow:hidden;margin-bottom:4px">
        <div style="width:${((idx) / total) * 100}%;height:100%;background:${orange};transition:width 0.3s"></div>
      </div>
      <div style="font-size:12px;color:${textSecondary};font-weight:600">Question ${idx + 1} of ${total}</div>
    </div>
    <div style="display:flex;align-items:center;gap:6px;font-weight:800;color:#FBBF24">
      <i class="ti ti-coin"></i> ${u.coins}
    </div>
  `;
  wrap.appendChild(header);

  // 2. TIMER RING
  const timerArea = document.createElement('div');
  timerArea.style.cssText = 'display:flex;justify-content:center;margin:24px 0 16px';
  const R = 36; const C = 2 * Math.PI * R;
  timerArea.innerHTML = `
    <div style="position:relative;width:80px;height:80px;display:flex;align-items:center;justify-content:center">
      <svg width="80" height="80" viewBox="0 0 80 80" style="position:absolute;transform:rotate(-90deg)">
        <circle cx="40" cy="40" r="${R}" fill="none" stroke="${border}" stroke-width="6"/>
        <circle id="qz-timer-ring" cx="40" cy="40" r="${R}" fill="none" stroke="${orange}" stroke-width="6" stroke-linecap="round" stroke-dasharray="${C}" stroke-dashoffset="0" style="transition:stroke-dashoffset 1s linear, stroke 0.3s"/>
      </svg>
      <div id="qz-timer-txt" style="font-size:26px;font-weight:900;color:${textPrimary};position:relative;z-index:2">30</div>
    </div>
  `;
  wrap.appendChild(timerArea);

  // 3. QUESTION CARD
  const qCard = document.createElement('div');
  qCard.style.cssText = `background:${cardBg};border:1px solid ${border};border-radius:16px;padding:32px 24px;margin:0 20px 24px;position:relative`;
  qCard.innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:20px">
      <div style="background:${border};color:${orange};font-size:11px;font-weight:800;padding:4px 12px;border-radius:50px;text-transform:uppercase;letter-spacing:0.05em">${q.category || 'GENERAL'}</div>
      <div style="color:#FBBF24;font-size:12px;font-weight:700">+100 coins</div>
    </div>
    <div style="text-align:center;font-size:24px;font-weight:800;color:${textPrimary};line-height:1.5">${q.text}</div>
  `;
  wrap.appendChild(qCard);

  // 4. ANSWER OPTIONS (Responsive Grid)
  const grid = document.createElement('div');
  grid.style.cssText = 'display:grid;grid-template-columns:repeat(auto-fit, minmax(280px, 1fr));gap:16px;padding:0 20px;margin-bottom:40px';
  let answered = false;

  const shortcuts = ['A', 'B', 'C', 'D'];

  q.options.forEach((text, i) => {
    const btn = document.createElement('button');
    btn.id = `opt-btn-${i}`;
    btn.style.cssText = `background:${cardBg};border:1px solid ${border};border-radius:16px;min-height:80px;padding:16px;display:flex;align-items:center;gap:14px;cursor:pointer;transition:all 0.2s;text-align:left;position:relative;overflow:hidden`;

    // Default structure
    btn.innerHTML = `
      <div class="shortcut-badge" style="width:28px;height:28px;background:${bg};border-radius:8px;display:flex;align-items:center;justify-content:center;font-size:13px;font-weight:800;color:${textSecondary};flex-shrink:0">${shortcuts[i]}</div>
      <div style="font-size:15px;font-weight:600;color:${textPrimary};flex:1;line-height:1.4">${text}</div>
      <div class="status-icon" style="opacity:0;font-size:20px;flex-shrink:0"></div>
    `;

    // Hover effect (simulated CSS)
    btn.addEventListener('mouseenter', () => {
      if (!answered) {
        btn.style.background = '#22222E';
        btn.style.borderLeft = `3px solid ${orange}`;
      }
    });
    btn.addEventListener('mouseleave', () => {
      if (!answered) {
        btn.style.background = cardBg;
        btn.style.borderLeft = '';
        btn.style.border = `1px solid ${border}`;
      }
    });

    // Click handler
    btn.addEventListener('click', () => {
      if (answered) return;
      answered = true;
      clearInterval(quizTimer);

      const isCorrect = i === q.answer;
      AppData.userAnswers.push({ q, selected: i, isCorrect });
      if (isCorrect) AppData.score++;

      // Apply Selected State first (briefly)
      btn.style.border = `2px solid ${orange}`;
      btn.style.boxShadow = `-4px 0 12px ${orange}40`;

      setTimeout(() => {
        // Reveal states
        grid.querySelectorAll('button').forEach((t, ti) => {
          t.style.cursor = 'default';
          const icon = t.querySelector('.status-icon');

          if (ti === q.answer) {
            // Correct Answer Reveal
            t.style.border = '2px solid #1D9E75';
            t.style.background = '#1D9E7515';
            t.style.boxShadow = 'none';
            icon.style.opacity = '1';
            icon.style.color = '#1D9E75';
            icon.innerHTML = '<i class="ti ti-check"></i>';
          } else if (ti === i && !isCorrect) {
            // Wrong Answer Reveal
            t.style.border = '2px solid #E24B4A';
            t.style.background = '#E24B4A15';
            t.style.boxShadow = 'none';
            t.style.animation = 'wrongShake 350ms ease';
            icon.style.opacity = '1';
            icon.style.color = '#E24B4A';
            icon.innerHTML = '<i class="ti ti-x"></i>';
          } else {
            t.style.opacity = '0.4';
            t.style.border = `1px solid ${border}`;
            t.style.background = cardBg;
            t.style.boxShadow = 'none';
          }
        });

        if (isCorrect && typeof createConfetti === 'function') createConfetti();

        // Proceed to next
        AppData.currentQIndex++;
        setTimeout(() => renderQuizQuestion(), 1600);

      }, 400); // 400ms delay to show selected orange state before reveal
    });
    grid.appendChild(btn);
  });
  wrap.appendChild(grid);

  // Spacer
  const spacer = document.createElement('div');
  spacer.style.flex = '1';
  wrap.appendChild(spacer);

  // 5. BOTTOM BAR
  const btmBar = document.createElement('div');
  btmBar.style.cssText = `display:flex;justify-content:space-between;align-items:center;padding:16px 20px;border-top:1px solid ${border};background:${bg}`;
  btmBar.innerHTML = `
    <div style="display:flex;align-items:center;gap:10px">
      <div style="width:32px;height:32px;border-radius:50px;background:linear-gradient(135deg,#6366F1,#A855F7);display:flex;align-items:center;justify-content:center;font-weight:800;font-size:14px;color:#fff">${u.name[0]}</div>
      <div style="font-size:14px;font-weight:700;color:${textPrimary}">${u.name.split(' ')[0]}</div>
    </div>
    <div style="color:#FBBF24;font-size:14px;font-weight:800"><i class="ti ti-coin"></i> ${u.coins.toLocaleString()}</div>
  `;
  wrap.appendChild(btmBar);

  // TIMER LOGIC
  let timeLeft = 30;
  quizTimer = setInterval(() => {
    timeLeft--;
    const txt = document.getElementById('qz-timer-txt');
    const ring = document.getElementById('qz-timer-ring');

    if (txt) txt.textContent = timeLeft;
    if (ring) {
      ring.style.strokeDashoffset = C * (1 - timeLeft / 30);
      if (timeLeft <= 5) {
        ring.style.stroke = '#E24B4A';
        txt.style.color = '#E24B4A';
        txt.style.animation = 'wrongShake 500ms ease infinite';
      }
    }

    if (timeLeft <= 0) {
      clearInterval(quizTimer);
      if (!answered) {
        answered = true;
        AppData.userAnswers.push({ q, selected: -1, isCorrect: false });
        grid.querySelectorAll('button').forEach((t, ti) => {
          if (ti === q.answer) {
            t.style.border = '2px solid #1D9E75';
            t.style.background = '#1D9E7515';
            const icon = t.querySelector('.status-icon');
            icon.style.opacity = '1';
            icon.style.color = '#1D9E75';
            icon.innerHTML = '<i class="ti ti-check"></i>';
          } else {
            t.style.opacity = '0.4';
          }
        });
        AppData.currentQIndex++;
        setTimeout(() => renderQuizQuestion(), 1600);
      }
    }
  }, 1000);
}
