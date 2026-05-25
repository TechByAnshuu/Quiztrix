// ==========================================================
// MULTIPLAYER ROOM SYSTEM
// Simulated real-time multiplayer with room codes + bots
// ==========================================================

const Multiplayer = (() => {

  // ── State ─────────────────────────────────────────────
  let roomCode   = '';
  let roomPlayers = [];
  let botTimers   = [];
  let mpAnswers   = [];    // per-player answer tracking
  let mpMode      = 'lobby'; // 'lobby' | 'quiz' | 'results'
  let mpQuestions = [];
  let mpQIndex    = 0;
  let mpScore     = 0;
  let mpTimer     = null;
  let mpAnswered  = false;

  const BOT_NAMES = [
    'Priya S.', 'Rahul K.', 'Dev T.', 'Sneha R.',
    'Arjun M.', 'Nisha P.', 'Karan L.', 'Riya V.'
  ];
  const BOT_AVATARS = ['P','R','D','S','A','N','K','R'];
  const BOT_COLORS  = [
    '#7C3AED','#0D9488','#EC4899','#F59E0B',
    '#3B82F6','#10B981','#8B5CF6','#EF4444'
  ];

  // ── CSS helper ────────────────────────────────────────
  function th(dark, light) {
    return document.documentElement.getAttribute('data-theme') === 'light' ? light : dark;
  }
  function cardBg()   { return th('#1A1A22','#FFFFFF'); }
  function border()   { return th('#2A2A35','rgba(0,0,0,0.09)'); }
  function textPri()  { return th('#FFFFFF','#0F172A'); }
  function textSec()  { return th('#9999AA','#64748B'); }
  function pageBg()   { return th('#0D1117','#F0F4FF'); }

  // ── Room code generator ───────────────────────────────
  function generateCode() {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    let code = 'QX-';
    for (let i = 0; i < 4; i++) code += chars[Math.floor(Math.random() * chars.length)];
    return code;
  }

  // ── Main render ───────────────────────────────────────
  function render() {
    const screen = document.getElementById('screen-multiplayer');
    if (!screen) return;
    screen.innerHTML = '';
    screen.style.cssText = `min-height:100vh;padding-bottom:100px;font-family:var(--font-heading);background:${pageBg()}`;

    // Check for launch action passed from home/dashboard
    const launchMpRaw = sessionStorage.getItem('qx_launch_multiplayer');
    if (launchMpRaw) {
      sessionStorage.removeItem('qx_launch_multiplayer');
      try {
        const { action, code } = JSON.parse(launchMpRaw);
        if (action === 'create') {
          roomCode = generateCode();
          renderLobby(screen, true);
          return;
        } else if (action === 'join' && code) {
          roomCode = code.toUpperCase();
          renderLobby(screen, false);
          return;
        }
      } catch(e) {}
    }

    renderLanding(screen);
  }

  // ── Landing: Create or Join ───────────────────────────
  function renderLanding(screen) {
    screen.innerHTML = '';
    const wrap = el('div','','',{style:`max-width:700px;margin:0 auto;padding:32px 20px;display:flex;flex-direction:column;gap:24px`});

    // Header
    wrap.innerHTML = `
      <div style="display:flex;align-items:center;gap:12px;margin-bottom:8px">
        <button id="mp-back" style="background:${cardBg()};border:1px solid ${border()};color:${textPri()};width:40px;height:40px;border-radius:50px;display:flex;align-items:center;justify-content:center;cursor:pointer"><i class="ti ti-arrow-left" style="font-size:18px"></i></button>
        <h1 style="font-size:22px;font-weight:800;color:${textPri()}">Multiplayer</h1>
      </div>
      <p style="font-size:14px;color:${textSec()};margin-bottom:8px">Challenge friends in real-time quiz battles. Create a room or join one with a code!</p>

      <!-- CREATE ROOM -->
      <div style="background:${cardBg()};border:1px solid ${border()};border-radius:20px;padding:28px">
        <div style="display:flex;align-items:center;gap:12px;margin-bottom:20px">
          <div style="width:48px;height:48px;border-radius:14px;background:rgba(249,106,47,0.15);display:flex;align-items:center;justify-content:center">
            <i class="ti ti-plus" style="font-size:24px;color:#F96A2F"></i>
          </div>
          <div>
            <div style="font-size:18px;font-weight:800;color:${textPri()}">Create a Room</div>
            <div style="font-size:13px;color:${textSec()}">Generate a code and invite friends</div>
          </div>
        </div>
        <button id="create-room-btn" style="width:100%;height:52px;background:linear-gradient(135deg,#F96A2F,#EA580C);color:#fff;font-weight:800;font-size:15px;border-radius:14px;border:none;cursor:pointer;display:flex;align-items:center;justify-content:center;gap:8px;transition:opacity 0.2s">
          <i class="ti ti-door-enter"></i> Create Room
        </button>
      </div>

      <!-- JOIN ROOM -->
      <div style="background:${cardBg()};border:1px solid ${border()};border-radius:20px;padding:28px">
        <div style="display:flex;align-items:center;gap:12px;margin-bottom:20px">
          <div style="width:48px;height:48px;border-radius:14px;background:rgba(13,148,136,0.15);display:flex;align-items:center;justify-content:center">
            <i class="ti ti-qrcode" style="font-size:24px;color:#0D9488"></i>
          </div>
          <div>
            <div style="font-size:18px;font-weight:800;color:${textPri()}">Join a Room</div>
            <div style="font-size:13px;color:${textSec()}">Enter a room code to join your friends</div>
          </div>
        </div>
        <div style="display:flex;gap:12px">
          <input id="join-code-input" placeholder="Enter code e.g. QX-7F3A" maxlength="7"
            style="flex:1;height:52px;background:${pageBg()};border:1px solid ${border()};border-radius:14px;padding:0 16px;color:${textPri()};font-size:15px;font-weight:700;letter-spacing:0.08em;outline:none;font-family:var(--font-heading)"/>
          <button id="join-room-btn" style="height:52px;padding:0 24px;background:linear-gradient(135deg,#0D9488,#0F766E);color:#fff;font-weight:800;font-size:15px;border-radius:14px;border:none;cursor:pointer;white-space:nowrap">
            Join →
          </button>
        </div>
        <div id="join-error" style="display:none;margin-top:10px;color:#EF4444;font-size:13px;font-weight:600"></div>
      </div>

      <!-- HOW IT WORKS -->
      <div style="background:${cardBg()};border:1px solid ${border()};border-radius:20px;padding:24px">
        <div style="font-size:15px;font-weight:800;color:${textPri()};margin-bottom:16px">⚡ How it works</div>
        <div style="display:flex;flex-direction:column;gap:12px">
          ${['Create a room and share the 6-character code with friends',
             'Up to 8 players can join. Bots fill empty spots automatically',
             'Answer each question before time runs out to earn more points',
             'Fastest correct answer = 150 pts. Wrong = 0 pts. Check the leaderboard!']
          .map((s,i)=>`
            <div style="display:flex;align-items:flex-start;gap:12px">
              <div style="width:26px;height:26px;border-radius:50%;background:rgba(249,106,47,0.15);color:#F96A2F;display:flex;align-items:center;justify-content:center;font-size:12px;font-weight:900;flex-shrink:0">${i+1}</div>
              <div style="font-size:13px;color:${textSec()};line-height:1.6">${s}</div>
            </div>
          `).join('')}
        </div>
      </div>
    `;

    screen.appendChild(wrap);

    wrap.querySelector('#mp-back').addEventListener('click', () => Router.go('home'));

    wrap.querySelector('#create-room-btn').addEventListener('click', () => {
      roomCode = generateCode();
      renderLobby(screen, true);
    });

    const joinBtn = wrap.querySelector('#join-room-btn');
    const joinInput = wrap.querySelector('#join-code-input');
    const joinError = wrap.querySelector('#join-error');

    joinInput.addEventListener('input', () => {
      let v = joinInput.value.toUpperCase().replace(/[^A-Z0-9-]/g,'');
      joinInput.value = v;
    });

    joinBtn.addEventListener('click', () => {
      const code = joinInput.value.trim().toUpperCase();
      if (code.length < 4) {
        joinError.style.display = 'block';
        joinError.textContent = '⚠️ Please enter a valid room code (e.g. QX-7F3A)';
        return;
      }
      roomCode = code;
      renderLobby(screen, false);
    });
  }

  // ── Lobby ─────────────────────────────────────────────
  function renderLobby(screen, isHost) {
    screen.innerHTML = '';
    const u = AppData.currentUser || { name: 'You', coins: 500 };

    // Pick random bots (3–5)
    const botCount = 3 + Math.floor(Math.random() * 3);
    const shuffledBots = [...BOT_NAMES].sort(() => Math.random() - 0.5).slice(0, botCount);
    roomPlayers = [
      { name: u.name, isYou: true, color: '#F96A2F', avatar: (u.avatar || u.name[0]).toString().toUpperCase(), ready: true }
    ];
    // Bots join one by one
    shuffledBots.forEach((n, i) => {
      roomPlayers.push({ name: n, isYou: false, color: BOT_COLORS[i % BOT_COLORS.length], avatar: BOT_AVATARS[i % BOT_AVATARS.length], ready: false });
    });

    const wrap = el('div','','',{style:`max-width:640px;margin:0 auto;padding:28px 20px;display:flex;flex-direction:column;gap:20px`});

    // Code display card
    const codeCard = document.createElement('div');
    codeCard.style.cssText = `background:${cardBg()};border:1px solid ${border()};border-radius:20px;padding:28px;text-align:center`;
    codeCard.innerHTML = `
      <div style="font-size:13px;font-weight:700;color:${textSec()};text-transform:uppercase;letter-spacing:0.1em;margin-bottom:8px">Room Code</div>
      <div style="font-size:42px;font-weight:900;color:#F96A2F;letter-spacing:0.12em;margin-bottom:20px">${roomCode}</div>
      <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap">
        <button id="copy-code-btn" style="background:rgba(249,106,47,0.12);border:1px solid rgba(249,106,47,0.3);color:#F96A2F;border-radius:12px;padding:10px 20px;font-size:13px;font-weight:700;cursor:pointer;display:flex;align-items:center;gap:6px;transition:all 0.2s">
          <i class="ti ti-copy"></i> Copy Code
        </button>
        <button id="copy-link-btn" style="background:rgba(13,148,136,0.12);border:1px solid rgba(13,148,136,0.3);color:#0D9488;border-radius:12px;padding:10px 20px;font-size:13px;font-weight:700;cursor:pointer;display:flex;align-items:center;gap:6px;transition:all 0.2s">
          <i class="ti ti-link"></i> Copy Link
        </button>
      </div>
    `;
    wrap.appendChild(codeCard);

    // Players card
    const playersCard = document.createElement('div');
    playersCard.id = 'lobby-players-card';
    playersCard.style.cssText = `background:${cardBg()};border:1px solid ${border()};border-radius:20px;padding:24px`;
    wrap.appendChild(playersCard);

    // Start button
    const startCard = document.createElement('div');
    startCard.innerHTML = `
      <button id="start-mp-btn" style="width:100%;height:56px;background:linear-gradient(135deg,#F96A2F,#EA580C);color:#fff;font-weight:900;font-size:17px;border-radius:16px;border:none;cursor:pointer;display:flex;align-items:center;justify-content:center;gap:10px;transition:all 0.2s;box-shadow:0 8px 24px rgba(249,106,47,0.35)">
        <i class="ti ti-player-play" style="font-size:20px"></i>
        ${isHost ? 'Start Game!' : 'Ready to Play!'}
      </button>
      <p style="text-align:center;font-size:12px;color:${textSec()};margin-top:10px">Waiting for players to join... you can start anytime!</p>
    `;
    wrap.appendChild(startCard);
    screen.appendChild(wrap);

    function renderPlayerList() {
      playersCard.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:16px">
          <div style="font-size:16px;font-weight:800;color:${textPri()}">Players</div>
          <div style="background:rgba(249,106,47,0.15);color:#F96A2F;border-radius:20px;padding:4px 12px;font-size:12px;font-weight:700">${roomPlayers.length} / 8</div>
        </div>
        <div id="player-list" style="display:flex;flex-direction:column;gap:10px">
          ${roomPlayers.map(p => `
            <div style="display:flex;align-items:center;gap:12px;padding:12px 16px;background:${p.isYou ? 'rgba(249,106,47,0.08)' : pageBg()};border:1px solid ${p.isYou ? 'rgba(249,106,47,0.25)' : border()};border-radius:14px">
              <div style="width:38px;height:38px;border-radius:50%;background:${p.color};display:flex;align-items:center;justify-content:center;color:#fff;font-weight:800;font-size:15px;flex-shrink:0">${p.avatar}</div>
              <div style="flex:1;font-size:14px;font-weight:700;color:${textPri()}">${p.name}${p.isYou ? ' <span style="font-size:11px;color:#F96A2F;font-weight:600">(You)</span>' : ''}</div>
              <div style="font-size:12px;font-weight:700;${p.ready ? 'color:#10B981' : 'color:'+textSec()}">${p.ready ? '✓ Ready' : '• Joining…'}</div>
            </div>
          `).join('')}
        </div>
      `;
    }
    renderPlayerList();

    // Simulate bots going "ready" over time
    roomPlayers.slice(1).forEach((p, i) => {
      setTimeout(() => {
        p.ready = true;
        renderPlayerList();
      }, (i + 1) * 700);
    });

    // Copy buttons
    codeCard.querySelector('#copy-code-btn').addEventListener('click', () => {
      navigator.clipboard.writeText(roomCode).catch(() => {});
      showToast('📋 Code copied: ' + roomCode, '#10B981');
    });
    codeCard.querySelector('#copy-link-btn').addEventListener('click', () => {
      const link = `${location.origin}/home?join=${roomCode}`;
      navigator.clipboard.writeText(link).catch(() => {});
      showToast('🔗 Link copied to clipboard!', '#10B981');
    });

    startCard.querySelector('#start-mp-btn').addEventListener('click', () => {
      startMultiplayerQuiz(screen);
    });
  }

  // ── Multiplayer Quiz ──────────────────────────────────
  async function startMultiplayerQuiz(screen) {
    // Load questions if none exist
    if (!AppData.questions || AppData.questions.length === 0) {
      showToast('⏳ Loading questions…', '#F96A2F');
      try {
        const res = await fetch('/api/fetch-questions', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ subject: 'General Knowledge', amount: 10, difficulty: 'medium' })
        });
        const data = await res.json();
        if (data.status !== 'success') throw new Error('fetch fail');
        const qRes = await fetch('/api/questions');
        AppData.questions = await qRes.json();
      } catch(e) {
        showToast('⚠️ Could not load questions. Using defaults.', '#EF4444');
      }
    }

    mpQuestions = [...AppData.questions];
    mpQIndex    = 0;
    mpScore     = 0;
    mpAnswered  = false;
    mpAnswers   = [];

    // Init bot scores
    roomPlayers.forEach(p => { p.score = 0; p.answeredCount = 0; });

    renderMpQuestion(screen);
  }

  function renderMpQuestion(screen) {
    screen.innerHTML = '';
    if (mpTimer) clearInterval(mpTimer);

    if (mpQIndex >= mpQuestions.length) {
      renderMpResults(screen);
      return;
    }

    const q = mpQuestions[mpQIndex];
    const total = mpQuestions.length;
    const me = roomPlayers[0];

    screen.style.cssText = `min-height:100vh;padding-bottom:20px;font-family:var(--font-heading);background:${pageBg()}`;

    const wrap = document.createElement('div');
    wrap.style.cssText = 'width:100%;max-width:820px;margin:0 auto;display:flex;flex-direction:column;min-height:100vh;position:relative;padding:0';
    screen.appendChild(wrap);

    // ── Header ──────────────────────────────────────────
    const hdr = document.createElement('div');
    hdr.style.cssText = `display:flex;align-items:center;justify-content:space-between;padding:16px 20px;background:${cardBg()};border-bottom:1px solid ${border()}`;
    hdr.innerHTML = `
      <div style="display:flex;align-items:center;gap:8px;font-weight:900;font-size:16px;color:${textPri()}">
        <i class="ti ti-users" style="color:#F96A2F;font-size:20px"></i> Room: <span style="color:#F96A2F">${roomCode}</span>
      </div>
      <div style="text-align:center">
        <div style="width:120px;height:4px;background:${border()};border-radius:999px;overflow:hidden;margin-bottom:4px">
          <div style="width:${(mpQIndex/total)*100}%;height:100%;background:#F96A2F;transition:width 0.3s"></div>
        </div>
        <div style="font-size:12px;color:${textSec()};font-weight:600">Q ${mpQIndex+1} / ${total}</div>
      </div>
      <div style="font-size:14px;font-weight:800;color:#FBBF24"><i class="ti ti-coin"></i> ${me.score || 0} pts</div>
    `;
    wrap.appendChild(hdr);

    // ── Live Score Ticker ────────────────────────────────
    const ticker = document.createElement('div');
    ticker.id = 'mp-score-ticker';
    ticker.style.cssText = `display:flex;gap:10px;padding:10px 20px;overflow-x:auto;scrollbar-width:none;background:${pageBg()};border-bottom:1px solid ${border()}`;
    ticker.innerHTML = roomPlayers.map(p => `
      <div class="mp-player-chip" data-name="${p.name}" style="display:flex;align-items:center;gap:6px;background:${p.isYou ? 'rgba(249,106,47,0.12)' : cardBg()};border:1px solid ${p.isYou ? 'rgba(249,106,47,0.3)' : border()};border-radius:50px;padding:6px 14px;white-space:nowrap;flex-shrink:0">
        <div style="width:24px;height:24px;border-radius:50%;background:${p.color};display:flex;align-items:center;justify-content:center;color:#fff;font-size:10px;font-weight:800;flex-shrink:0">${p.avatar}</div>
        <span style="font-size:12px;font-weight:700;color:${textPri()}">${p.isYou ? 'You' : p.name.split(' ')[0]}</span>
        <span class="player-pts" style="font-size:12px;font-weight:900;color:#F96A2F">${p.score||0}pt</span>
      </div>
    `).join('');
    wrap.appendChild(ticker);

    // ── Timer Ring ───────────────────────────────────────
    const R = 36; const C = 2 * Math.PI * R;
    const timerArea = document.createElement('div');
    timerArea.style.cssText = 'display:flex;justify-content:center;margin:20px 0 8px';
    timerArea.innerHTML = `
      <div style="position:relative;width:80px;height:80px;display:flex;align-items:center;justify-content:center">
        <svg width="80" height="80" viewBox="0 0 80 80" style="position:absolute;transform:rotate(-90deg)">
          <circle cx="40" cy="40" r="${R}" fill="none" stroke="${border()}" stroke-width="6"/>
          <circle id="mp-timer-ring" cx="40" cy="40" r="${R}" fill="none" stroke="#F96A2F" stroke-width="6" stroke-linecap="round" stroke-dasharray="${C}" stroke-dashoffset="0" style="transition:stroke-dashoffset 1s linear,stroke 0.3s"/>
        </svg>
        <div id="mp-timer-txt" style="font-size:26px;font-weight:900;color:${textPri()};position:relative;z-index:2">30</div>
      </div>
    `;
    wrap.appendChild(timerArea);

    // ── Question Card ────────────────────────────────────
    const qCard = document.createElement('div');
    qCard.style.cssText = `background:${cardBg()};border:1px solid ${border()};border-radius:16px;padding:28px 24px;margin:0 20px 20px;`;
    qCard.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:16px">
        <div style="background:${border()};color:#F96A2F;font-size:11px;font-weight:800;padding:4px 12px;border-radius:50px;text-transform:uppercase">${q.category || 'GENERAL'}</div>
        <div style="color:#FBBF24;font-size:12px;font-weight:700">+150 pts for speed!</div>
      </div>
      <div style="text-align:center;font-size:22px;font-weight:800;color:${textPri()};line-height:1.5">${q.text}</div>
    `;
    wrap.appendChild(qCard);

    // ── Answer Options ───────────────────────────────────
    const grid = document.createElement('div');
    grid.style.cssText = `display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:14px;padding:0 20px;margin-bottom:30px`;
    mpAnswered = false;
    let timeLeft = 30;
    const shortcuts = ['A','B','C','D'];

    q.options.forEach((text, i) => {
      const btn = document.createElement('button');
      btn.id = `mp-opt-${i}`;
      btn.style.cssText = `background:${cardBg()};border:1px solid ${border()};border-radius:14px;min-height:72px;padding:14px;display:flex;align-items:center;gap:12px;cursor:pointer;transition:all 0.2s;text-align:left`;
      btn.innerHTML = `
        <div style="width:28px;height:28px;background:${pageBg()};border-radius:8px;display:flex;align-items:center;justify-content:center;font-size:13px;font-weight:800;color:${textSec()};flex-shrink:0">${shortcuts[i]}</div>
        <div style="font-size:14px;font-weight:600;color:${textPri()};flex:1;line-height:1.4">${text}</div>
        <div class="mp-status-icon" style="opacity:0;font-size:18px;flex-shrink:0"></div>
      `;
      btn.addEventListener('mouseenter', () => { if (!mpAnswered) btn.style.background = th('#22222E','#F8FAFC'); });
      btn.addEventListener('mouseleave', () => { if (!mpAnswered) btn.style.background = cardBg(); });

      btn.addEventListener('click', () => {
        if (mpAnswered) return;
        mpAnswered = true;
        clearInterval(mpTimer);

        const isCorrect = i === q.answer;
        const speedBonus = Math.max(0, timeLeft - 5);
        const pts = isCorrect ? (100 + speedBonus * 2) : 0;
        if (isCorrect) mpScore += pts;
        me.score = (me.score || 0) + pts;
        mpAnswers.push({ q, selected: i, isCorrect, pts });

        if (isCorrect) AppData.score = (AppData.score || 0) + 1;

        // Reveal
        revealAnswers(grid, i, q.answer, isCorrect);
        if (isCorrect && typeof createConfetti === 'function') createConfetti();

        // Bots answer after 1s
        simulateBotAnswers(timeLeft, q, () => {
          updateScoreTicker(ticker);
        });

        mpQIndex++;
        setTimeout(() => renderMpQuestion(screen), 2000);
      });
      grid.appendChild(btn);
    });
    wrap.appendChild(grid);

    // ── Keyboard shortcuts ───────────────────────────────
    const keyHandler = (e) => {
      const map = {a:0,b:1,c:2,d:3};
      const idx = map[e.key.toLowerCase()];
      if (idx !== undefined) {
        const b = document.getElementById(`mp-opt-${idx}`);
        if (b) b.click();
      }
    };
    document.addEventListener('keydown', keyHandler);

    // ── Timer ────────────────────────────────────────────
    mpTimer = setInterval(() => {
      timeLeft--;
      const txt = document.getElementById('mp-timer-txt');
      const ring = document.getElementById('mp-timer-ring');
      if (txt) txt.textContent = timeLeft;
      if (ring) {
        ring.style.strokeDashoffset = C * (1 - timeLeft / 30);
        if (timeLeft <= 5) { ring.style.stroke = '#E24B4A'; if(txt) txt.style.color='#E24B4A'; }
      }
      if (timeLeft <= 0) {
        clearInterval(mpTimer);
        document.removeEventListener('keydown', keyHandler);
        if (!mpAnswered) {
          mpAnswered = true;
          mpAnswers.push({ q, selected: -1, isCorrect: false, pts: 0 });
          revealAnswers(grid, -1, q.answer, false);
          simulateBotAnswers(0, q, () => updateScoreTicker(ticker));
          mpQIndex++;
          setTimeout(() => renderMpQuestion(screen), 2000);
        }
      }
    }, 1000);
  }

  function revealAnswers(grid, selected, correct, isCorrect) {
    grid.querySelectorAll('button').forEach((btn, ti) => {
      btn.style.cursor = 'default';
      const icon = btn.querySelector('.mp-status-icon');
      if (ti === correct) {
        btn.style.border = '2px solid #1D9E75';
        btn.style.background = '#1D9E7515';
        if (icon) { icon.style.opacity = '1'; icon.style.color = '#1D9E75'; icon.innerHTML = '<i class="ti ti-check"></i>'; }
      } else if (ti === selected && !isCorrect) {
        btn.style.border = '2px solid #E24B4A';
        btn.style.background = '#E24B4A15';
        if (icon) { icon.style.opacity = '1'; icon.style.color = '#E24B4A'; icon.innerHTML = '<i class="ti ti-x"></i>'; }
      } else {
        btn.style.opacity = '0.4';
      }
    });
  }

  function simulateBotAnswers(timeLeft, q, onUpdate) {
    // Each bot answers at random time with ~65% accuracy
    roomPlayers.slice(1).forEach((bot, i) => {
      const delay = 200 + Math.random() * 1200;
      setTimeout(() => {
        const correct = Math.random() < 0.65;
        const speed = Math.max(0, timeLeft - delay/1000 - 3);
        const pts = correct ? (100 + Math.floor(speed * 2)) : 0;
        bot.score = (bot.score || 0) + pts;
        bot.answeredCount = (bot.answeredCount || 0) + 1;
        onUpdate();
      }, delay + i * 150);
    });
  }

  function updateScoreTicker(ticker) {
    roomPlayers.forEach(p => {
      const chip = ticker.querySelector(`[data-name="${p.name}"] .player-pts`);
      if (chip) chip.textContent = (p.score || 0) + 'pt';
    });
  }

  // ── Multiplayer Results ───────────────────────────────
  function renderMpResults(screen) {
    screen.innerHTML = '';
    if (mpTimer) clearInterval(mpTimer);

    const me = roomPlayers[0];
    const sorted = [...roomPlayers].sort((a, b) => (b.score || 0) - (a.score || 0));
    const myRank = sorted.findIndex(p => p.isYou) + 1;
    const correct = mpAnswers.filter(a => a.isCorrect).length;
    const wrong   = mpAnswers.filter(a => !a.isCorrect).length;
    const accuracy = mpQuestions.length > 0 ? Math.round((correct / mpQuestions.length) * 100) : 0;

    // Award coins
    if (AppData.currentUser) AppData.currentUser.coins += correct * 10;

    const wrap = el('div','','',{style:`max-width:620px;margin:0 auto;padding:28px 20px;display:flex;flex-direction:column;gap:20px`});
    screen.style.cssText = `min-height:100vh;padding-bottom:100px;font-family:var(--font-heading);background:${pageBg()}`;

    // Header
    const medals = ['🥇','🥈','🥉'];
    const headerEl = document.createElement('div');
    headerEl.style.cssText = 'text-align:center;padding:16px 0';
    headerEl.innerHTML = `
      <div style="font-size:72px;margin-bottom:12px;animation:bounceIn 600ms cubic-bezier(0.175,0.885,0.32,1.275)">${myRank <= 3 ? medals[myRank-1] : '🎯'}</div>
      <h1 style="font-size:26px;font-weight:900;color:${textPri()};margin-bottom:6px">${myRank === 1 ? 'You Won! 🎉' : myRank <= 3 ? `You're #${myRank}! Great job!` : 'Quiz Complete!'}</h1>
      <p style="color:${textSec()};font-size:14px">You earned <span style="color:#FBBF24;font-weight:800"><i class="ti ti-coin"></i> +${correct * 10} coins</span></p>
    `;
    wrap.appendChild(headerEl);

    // Stats card
    const statsCard = document.createElement('div');
    statsCard.style.cssText = `background:${cardBg()};border:1px solid ${border()};border-radius:24px;padding:28px 20px;display:flex;align-items:center;justify-content:space-around`;
    statsCard.innerHTML = `
      <div style="text-align:center"><div style="font-size:34px;font-weight:900;color:#F96A2F">${correct}</div><div style="font-size:12px;font-weight:800;color:${textSec()};text-transform:uppercase;letter-spacing:1px;margin-top:4px">Correct</div></div>
      <div style="width:1px;height:44px;background:${border()}"></div>
      <div style="text-align:center"><div style="font-size:34px;font-weight:900;color:#EF4444">${wrong}</div><div style="font-size:12px;font-weight:800;color:${textSec()};text-transform:uppercase;letter-spacing:1px;margin-top:4px">Wrong</div></div>
      <div style="width:1px;height:44px;background:${border()}"></div>
      <div style="text-align:center"><div style="font-size:34px;font-weight:900;color:#10B981">${accuracy}%</div><div style="font-size:12px;font-weight:800;color:${textSec()};text-transform:uppercase;letter-spacing:1px;margin-top:4px">Accuracy</div></div>
      <div style="width:1px;height:44px;background:${border()}"></div>
      <div style="text-align:center"><div style="font-size:34px;font-weight:900;color:#FBBF24">${me.score||0}</div><div style="font-size:12px;font-weight:800;color:${textSec()};text-transform:uppercase;letter-spacing:1px;margin-top:4px">Points</div></div>
    `;
    wrap.appendChild(statsCard);

    // Leaderboard
    const lbCard = document.createElement('div');
    lbCard.style.cssText = `background:${cardBg()};border:1px solid ${border()};border-radius:24px;padding:24px`;
    const podiumMedals = ['🥇','🥈','🥉'];
    lbCard.innerHTML = `
      <div style="font-size:16px;font-weight:800;color:${textPri()};margin-bottom:18px;display:flex;align-items:center;gap:8px"><i class="ti ti-trophy" style="color:#F96A2F"></i> Final Leaderboard</div>
      <div style="display:flex;flex-direction:column;gap:10px">
        ${sorted.map((p, idx) => `
          <div style="display:flex;align-items:center;gap:14px;padding:14px 16px;background:${p.isYou ? 'rgba(249,106,47,0.1)' : pageBg()};border:1px solid ${p.isYou ? 'rgba(249,106,47,0.25)' : border()};border-radius:16px;transition:all 0.2s">
            <div style="font-size:22px;width:32px;text-align:center">${idx < 3 ? podiumMedals[idx] : `<span style="font-size:14px;font-weight:900;color:${textSec()}">#${idx+1}</span>`}</div>
            <div style="width:38px;height:38px;border-radius:50%;background:${p.color};display:flex;align-items:center;justify-content:center;color:#fff;font-size:14px;font-weight:800;flex-shrink:0">${p.avatar}</div>
            <div style="flex:1">
              <div style="font-size:14px;font-weight:800;color:${textPri()}">${p.name}${p.isYou ? ' <span style="font-size:11px;color:#F96A2F">(You)</span>' : ''}</div>
              <div style="font-size:11px;color:${textSec()};margin-top:2px">${mpQuestions.length} questions answered</div>
            </div>
            <div style="font-size:16px;font-weight:900;color:#F96A2F">${(p.score||0).toLocaleString()} <span style="font-size:11px;font-weight:600">pts</span></div>
          </div>
        `).join('')}
      </div>
    `;
    wrap.appendChild(lbCard);

    // Question Review
    if (mpAnswers.length > 0) {
      const reviewCard = document.createElement('div');
      reviewCard.style.cssText = `background:${cardBg()};border:1px solid ${border()};border-radius:24px;padding:24px`;
      reviewCard.innerHTML = `
        <div style="font-size:16px;font-weight:800;color:${textPri()};margin-bottom:16px;display:flex;align-items:center;gap:8px"><i class="ti ti-list-check" style="color:#0D9488"></i> Question Review</div>
        ${mpAnswers.map((a, i) => `
          <div style="display:flex;gap:12px;padding:14px 0;border-bottom:1px solid ${border()}">
            <div style="font-size:18px;flex-shrink:0;margin-top:1px">${a.isCorrect ? '✅' : '❌'}</div>
            <div style="flex:1">
              <div style="font-size:13px;font-weight:700;color:${textPri()};margin-bottom:4px">${i+1}. ${a.q.text}</div>
              <div style="font-size:12px;color:${a.isCorrect ? '#10B981' : '#EF4444'};font-weight:600">${a.isCorrect ? `✓ ${a.q.options[a.q.answer]}` : `✗ You chose: ${a.selected >= 0 ? a.q.options[a.selected] : 'Time out'} · Correct: ${a.q.options[a.q.answer]}`}</div>
              ${a.pts > 0 ? `<div style="font-size:11px;color:#FBBF24;font-weight:700;margin-top:2px">+${a.pts} pts</div>` : ''}
            </div>
          </div>
        `).join('')}
      `;
      wrap.appendChild(reviewCard);
    }

    // Actions
    const actionsEl = document.createElement('div');
    actionsEl.style.cssText = 'display:flex;flex-direction:column;gap:12px';
    actionsEl.innerHTML = `
      <div style="display:flex;gap:12px">
        <button id="mp-restart" class="primary-btn"><i class="ti ti-refresh"></i> Play Again</button>
        <button id="mp-new-room" class="teal-btn"><i class="ti ti-users"></i> New Room</button>
      </div>
      <button id="mp-dashboard" class="secondary-btn"><i class="ti ti-home"></i> Back to Dashboard</button>
      <button id="mp-leaderboard" class="purple-btn" style="width:100%"><i class="ti ti-trophy"></i> Global Leaderboard</button>
    `;
    wrap.appendChild(actionsEl);

    screen.appendChild(wrap);

    actionsEl.querySelector('#mp-restart').addEventListener('click', () => {
      mpQIndex = 0; mpScore = 0; mpAnswers = [];
      roomPlayers.forEach(p => { p.score = 0; p.answeredCount = 0; });
      renderMpQuestion(screen);
    });
    actionsEl.querySelector('#mp-new-room').addEventListener('click', () => {
      roomCode = generateCode();
      renderLobby(screen, true);
    });
    actionsEl.querySelector('#mp-dashboard').addEventListener('click', () => Router.go('home'));
    actionsEl.querySelector('#mp-leaderboard').addEventListener('click', () => Router.go('leaderboard'));
  }

  // ── Public ────────────────────────────────────────────
  return { render };
})();

function renderMultiplayer() { Multiplayer.render(); }
