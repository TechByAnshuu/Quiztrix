function renderAdmin() {
  const screen = document.getElementById('screen-admin');
  screen.innerHTML = '';

  const cardBg = 'var(--card-bg)';
  const border = 'var(--card-border)';
  const orange = '#F96A2F';
  const textPri = 'var(--text-primary)';
  const textSec = 'var(--text-secondary)';
  const bgPage = 'var(--input-bg)';

  screen.style.cssText = `min-height:100vh;padding-bottom:100px;font-family:var(--font-heading)`;
  screen.innerHTML = '';

  const wrap = el('div', '', '', { style: `max-width:1200px;margin:0 auto;display:flex;flex-direction:column;width:100%;padding:24px` });

  // Header
  const hdr = el('div', '', '', { style: `display:flex;flex-direction:row;align-items:center;justify-content:space-between;margin-bottom:32px;gap:16px;flex-wrap:wrap` });
  hdr.innerHTML = `
    <div style="display:flex;align-items:center;gap:12px">
      <button id="admin-back" style="background:${cardBg};border:1px solid ${border};color:${textPri};width:40px;height:40px;border-radius:50px;display:flex;align-items:center;justify-content:center;cursor:pointer;transition:background 0.2s" onmouseover="this.style.background='var(--item-hover)'" onmouseout="this.style.background='${cardBg}'"><i class="ti ti-arrow-left" style="font-size:18px"></i></button>
      <h1 style="font-size:22px;font-weight:800;color:${textPri};margin:0">Create Quiz</h1>
    </div>
    <div class="admin-header-stats" style="display:flex;align-items:center;gap:12px">
      <div class="hide-on-mobile" style="display:flex;align-items:center;gap:8px;background:var(--bg-glass);border:1px solid ${border};border-radius:50px;padding:6px 12px;font-size:12px;font-weight:600;color:${textPri}">
        <div style="width:8px;height:8px;border-radius:50px;background:#7C3AED"></div> ${AppData.users.length} Players
      </div>
      <div class="hide-on-mobile" style="display:flex;align-items:center;gap:8px;background:var(--bg-glass);border:1px solid ${border};border-radius:50px;padding:6px 12px;font-size:12px;font-weight:600;color:${textPri}">
        <div style="width:8px;height:8px;border-radius:50px;background:#0D9488"></div> 78% Avg Score
      </div>
      <button id="play-quiz-btn" style="background:#0D9488;color:#fff;font-weight:700;font-size:14px;border-radius:12px;padding:10px 20px;border:none;cursor:pointer;transition:background 0.2s;display:flex;align-items:center;gap:6px" onmouseover="this.style.background='#0F766E'" onmouseout="this.style.background='#0D9488'"><i class="ti ti-player-play"></i> Play Quiz</button>
      <button id="publish-btn" style="background:${orange};color:#fff;font-weight:700;font-size:14px;border-radius:12px;padding:10px 24px;border:none;cursor:pointer;transition:background 0.2s" onmouseover="this.style.background='#EA580C'" onmouseout="this.style.background='${orange}'">Publish Quiz</button>
    </div>
  `;
  wrap.appendChild(hdr);
  hdr.querySelector('#admin-back').addEventListener('click', () => Router.go('home'));

  // Play Quiz — validate then start quiz immediately
  hdr.querySelector('#play-quiz-btn').addEventListener('click', () => {
    if (!AppData.questions || AppData.questions.length === 0) {
      typeof showToast === 'function'
        ? showToast('⚠️ Add at least one question before playing!', '#EF4444')
        : alert('Add at least one question before playing!');
      return;
    }
    startQuiz();
  });

  // Publish Quiz — validate then show success
  hdr.querySelector('#publish-btn').addEventListener('click', () => {
    if (!AppData.questions || AppData.questions.length === 0) {
      typeof showToast === 'function'
        ? showToast('⚠️ Add at least one question before publishing!', '#EF4444')
        : alert('Add at least one question before publishing!');
      return;
    }
    const btn = hdr.querySelector('#publish-btn');
    btn.textContent = '✅ Published!';
    btn.style.background = '#10B981';
    btn.disabled = true;
    typeof showToast === 'function'
      ? showToast(`🚀 Quiz published with ${AppData.questions.length} questions!`, '#10B981')
      : alert(`Quiz published with ${AppData.questions.length} questions!`);
    setTimeout(() => {
      btn.textContent = 'Publish Quiz';
      btn.style.background = orange;
      btn.disabled = false;
    }, 3000);
  });

  // Layout
  const layout = el('div', 'admin-layout', '', { style: `display:flex;gap:24px;width:100%` });

  // Left column (55%)
  const leftCol = el('div', 'admin-left-col', '', { style: `flex:55;min-width:0` });
  leftCol.innerHTML = `
    <div style="background:${cardBg};border:1px solid ${border};border-radius:16px;padding:24px">
      <h2 style="display:flex;align-items:center;gap:8px;font-size:16px;font-weight:800;color:${textPri};margin-bottom:24px">
        <span style="color:#7C3AED"><i class="ti ti-plus"></i></span> Add Question
      </h2>
      
      <form id="admin-form">
        <div style="margin-bottom:20px">
          <label style="display:block;font-size:12px;font-weight:800;color:${textSec};text-transform:uppercase;margin-bottom:8px">Question Text</label>
          <textarea id="q-text" required style="width:100%;background:${bgPage};border:1px solid ${border};border-radius:12px;min-height:120px;padding:14px;color:${textPri};font-size:14px;font-family:var(--font-body);resize:none;outline:none;transition:border 0.2s" placeholder="Type your question here..."></textarea>
        </div>
        
        <div style="margin-bottom:16px">
          <label style="display:block;font-size:12px;font-weight:800;color:${textSec};text-transform:uppercase;margin-bottom:8px">Options</label>
          <div style="display:flex;flex-direction:column;gap:12px">
            ${['A', 'B', 'C', 'D'].map((opt, i) => `
              <div class="opt-wrap" data-index="${i}" style="display:flex;align-items:center;background:${bgPage};border:1px solid ${border};border-radius:12px;padding:6px;transition:border 0.2s">
                <div class="opt-radio" data-index="${i}" style="width:20px;height:20px;border-radius:50px;border:1px solid ${border};margin-left:8px;margin-right:12px;cursor:pointer;flex-shrink:0;transition:all 0.2s;display:flex;align-items:center;justify-content:center">
                  <div class="opt-dot" style="width:10px;height:10px;border-radius:50px;background:transparent;transition:background 0.2s"></div>
                </div>
                <div style="width:32px;height:32px;border-radius:8px;background:${cardBg};border:1px solid ${border};display:flex;align-items:center;justify-content:center;font-size:13px;font-weight:800;color:${textSec};margin-right:8px;flex-shrink:0">${opt}</div>
                <input id="opt-${opt.toLowerCase()}" required type="text" style="background:transparent;border:none;color:${textPri};font-size:14px;width:100%;outline:none;font-family:var(--font-body)" placeholder="Option ${opt}" />
              </div>
            `).join('')}
          </div>
        </div>
        
        <input type="hidden" id="q-answer" value="-1" />
        <button type="submit" style="width:100%;background:${orange};color:#fff;font-weight:800;font-size:15px;height:48px;border-radius:12px;border:none;margin-top:20px;cursor:pointer;transition:background 0.2s" onmouseover="this.style.background='#EA580C'" onmouseout="this.style.background='${orange}'">Add Question</button>
      </form>
    </div>

    <div style="background:${cardBg};border:1px solid ${border};border-radius:16px;padding:24px;margin-top:20px">
      <h2 style="display:flex;align-items:center;gap:10px;font-size:16px;font-weight:800;color:${textPri};margin-bottom:6px">
        <i class="ti ti-download" style="color:#7C3AED"></i> Auto-Fetch MCQs
        <span style="background:rgba(124,58,237,0.18);color:#A78BFA;border-radius:50px;padding:2px 10px;font-size:11px;font-weight:700">FREE</span>
      </h2>
      <p style="font-size:12px;color:${textSec};margin-bottom:18px">Powered by <b style="color:#A78BFA">Open Trivia DB</b> — no API key, completely free. Questions auto-save to your quiz bank.</p>
      <div style="display:flex;flex-direction:column;gap:14px">
        <div>
          <label style="display:block;font-size:11px;font-weight:800;color:${textSec};text-transform:uppercase;margin-bottom:6px">Subject</label>
          <select id="fetch-subject" style="width:100%;background:${bgPage};border:1px solid #2e2050;border-radius:10px;padding:10px 14px;color:${textPri};font-size:14px;outline:none;cursor:pointer">
            <option>General Knowledge</option><option>Books</option><option>Film</option><option>Music</option>
            <option>Musicals & Theatre</option><option>Television</option><option>Video Games</option><option>Board Games</option>
            <option>Science &amp; Nature</option><option>Computers</option><option>Mathematics</option><option>Mythology</option>
            <option>Sports</option><option>Geography</option><option>History</option><option>Politics</option>
            <option>Art</option><option>Celebrities</option><option>Animals</option><option>Vehicles</option>
            <option>Comics</option><option>Gadgets</option><option>Anime & Manga</option><option>Cartoon & Animations</option>
          </select>
        </div>
        <div style="display:flex;gap:12px">
          <div style="flex:1">
            <label style="display:block;font-size:11px;font-weight:800;color:${textSec};text-transform:uppercase;margin-bottom:6px">Amount (max 50)</label>
            <input id="fetch-amount" type="number" min="1" max="50" value="10"
              style="width:100%;background:${bgPage};border:1px solid #2e2050;border-radius:10px;padding:10px 14px;color:${textPri};font-size:14px;outline:none;box-sizing:border-box" />
          </div>
          <div style="flex:1">
            <label style="display:block;font-size:11px;font-weight:800;color:${textSec};text-transform:uppercase;margin-bottom:6px">Difficulty</label>
            <select id="fetch-difficulty" style="width:100%;background:${bgPage};border:1px solid #2e2050;border-radius:10px;padding:10px 14px;color:${textPri};font-size:14px;outline:none;cursor:pointer">
              <option value="easy">Easy</option>
              <option value="medium" selected>Medium</option>
              <option value="hard">Hard</option>
            </select>
          </div>
        </div>
        <button id="fetch-btn" style="width:100%;background:linear-gradient(135deg,#7C3AED,#2563EB);color:#fff;font-weight:800;font-size:15px;height:48px;border-radius:12px;border:none;cursor:pointer;display:flex;align-items:center;justify-content:center;gap:8px;transition:opacity 0.2s">
          <i class="ti ti-download"></i> Fetch Questions
        </button>
        <div id="fetch-status" style="display:none;text-align:center;font-size:13px;font-weight:700;padding:10px;border-radius:10px"></div>
      </div>
    </div>
  `;
  layout.appendChild(leftCol);

  // Right column (45%)
  const rightCol = el('div', 'admin-right-col', '', { style: `flex:45;min-width:0` });
  const rightCard = el('div', '', '', { style: `background:${cardBg};border:1px solid ${border};border-radius:16px;padding:24px;height:100%;min-height:400px` });
  rightCard.innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:16px">
      <h2 style="display:flex;align-items:center;gap:8px;font-size:16px;font-weight:800;color:${textPri};margin:0">
        <span style="color:${textSec}"><i class="ti ti-clipboard-list"></i></span> Question Bank
      </h2>
      <div style="background:rgba(249,106,47,0.2);color:${orange};border-radius:50px;padding:4px 12px;font-size:12px;font-weight:800">
        ${AppData.questions.length} Questions
      </div>
    </div>
  `;

  const qList = el('div', '', '', { style: `display:flex;flex-direction:column;gap:10px` });
  AppData.questions.forEach((q, i) => {
    const item = el('div', '', '', { style: `background:${bgPage};border:1px solid ${border};border-radius:12px;padding:14px 16px;transition:border 0.2s;cursor:pointer` });
    item.addEventListener('mouseenter', () => item.style.borderColor = 'rgba(249,106,47,0.4)');
    item.addEventListener('mouseleave', () => item.style.borderColor = border);

    item.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px">
        <div style="display:flex;gap:8px">
          <span style="color:${textSec};font-size:12px;margin-top:2px">${i + 1}.</span>
          <span style="color:${textPri};font-size:13px;font-weight:700">${q.text}</span>
        </div>
        <button class="q-del" style="width:32px;height:32px;border-radius:8px;background:rgba(226,75,74,0.1);color:#E24B4A;border:none;display:flex;align-items:center;justify-content:center;cursor:pointer;flex-shrink:0;transition:background 0.2s" onmouseover="this.style.background='rgba(226,75,74,0.2)'" onmouseout="this.style.background='rgba(226,75,74,0.1)'"><i class="ti ti-trash"></i></button>
      </div>
      <div style="display:flex;align-items:center;gap:6px;margin-top:6px;padding-left:16px">
        <span style="color:#1D9E75;font-size:12px;font-weight:800">✓</span>
        <span style="color:#1D9E75;font-size:12px;font-weight:800">${q.options[q.answer] || 'Not set'}</span>
      </div>
    `;
    item.querySelector('.q-del').addEventListener('click', () => {
      AppData.questions.splice(i, 1);
      renderAdmin();
    });
    qList.appendChild(item);
  });
  rightCard.appendChild(qList);
  rightCol.appendChild(rightCard);
  layout.appendChild(rightCol);

  wrap.appendChild(layout);
  screen.appendChild(wrap);

  // Interactivity for form
  const form = screen.querySelector('#admin-form');
  const radios = screen.querySelectorAll('.opt-radio');
  const wraps = screen.querySelectorAll('.opt-wrap');
  const ansInput = screen.querySelector('#q-answer');
  const textareas = screen.querySelectorAll('textarea, input[type="text"]');

  textareas.forEach(ta => {
    ta.addEventListener('focus', () => {
      if (ta.tagName === 'TEXTAREA') ta.style.borderColor = orange;
      else ta.parentElement.style.borderColor = orange;
    });
    ta.addEventListener('blur', () => {
      if (ta.tagName === 'TEXTAREA') ta.style.borderColor = border;
      else {
        // preserve green border if it's correct answer
        const idx = ta.parentElement.dataset.index;
        ta.parentElement.style.borderColor = (ansInput.value === idx) ? '#1D9E75' : border;
      }
    });
  });

  radios.forEach(radio => {
    radio.addEventListener('click', () => {
      const idx = radio.dataset.index;
      ansInput.value = idx;

      // Reset all
      radios.forEach(r => {
        r.style.borderColor = border;
        r.style.background = 'transparent';
        r.querySelector('.opt-dot').style.background = 'transparent';
      });
      wraps.forEach(w => w.style.borderColor = border);

      // Set active
      radio.style.borderColor = orange;
      radio.style.background = orange;
      radio.querySelector('.opt-dot').style.background = '#fff';
      wraps[idx].style.borderColor = '#1D9E75';
    });
  });

  form.addEventListener('submit', e => {
    e.preventDefault();
    const ans = parseInt(ansInput.value);
    if (ans < 0) { alert('Please select a correct answer by clicking a radio circle.'); return; }

    AppData.questions.push({
      id: Date.now(),
      category: 'GENERAL',
      text: document.getElementById('q-text').value,
      options: [
        document.getElementById('opt-a').value,
        document.getElementById('opt-b').value,
        document.getElementById('opt-c').value,
        document.getElementById('opt-d').value,
      ],
      answer: ans,
    });
    renderAdmin();
  });

  // ── Auto-Fetch MCQs from Open Trivia DB ──────────────────────────────────
  const fetchBtn = screen.querySelector('#fetch-btn');
  const fetchStatus = screen.querySelector('#fetch-status');

  function setFetchStatus(msg, ok) {
    fetchStatus.style.display = 'block';
    fetchStatus.textContent = msg;
    fetchStatus.style.background = ok ? 'rgba(20,184,166,0.15)' : 'rgba(226,75,74,0.15)';
    fetchStatus.style.color = ok ? '#14B8A6' : '#E24B4A';
    fetchStatus.style.border = `1px solid ${ok ? 'rgba(20,184,166,0.3)' : 'rgba(226,75,74,0.3)'}`;
  }

  fetchBtn.addEventListener('click', async () => {
    const subject = screen.querySelector('#fetch-subject').value;
    const amount = parseInt(screen.querySelector('#fetch-amount').value) || 10;
    const difficulty = screen.querySelector('#fetch-difficulty').value;

    fetchBtn.disabled = true;
    fetchBtn.innerHTML = '<i class="ti ti-loader-2" style="animation:spin 1s linear infinite"></i> Fetching…';
    fetchStatus.style.display = 'none';

    try {
      const res = await fetch('/api/fetch-questions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ subject, amount, difficulty }),
      });
      const data = await res.json();

      if (data.status === 'success') {
        setFetchStatus(`✅ ${data.saved} "${data.subject}" questions added to your bank!`, true);
        // Reload questions from DB and refresh the right-panel count
        const qRes = await fetch('/api/questions');
        const qData = await qRes.json();
        AppData.questions = qData;
        // Refresh only the question bank badge and list without full re-render
        const badge = screen.querySelector('[style*="background:rgba(249,106,47"]');
        if (badge) badge.textContent = `${AppData.questions.length} Questions`;
        const qList = screen.querySelector('[style*="flex-direction:column;gap:10px"]');
        if (qList) {
          qList.innerHTML = '';
          AppData.questions.forEach((q, i) => {
            const item = document.createElement('div');
            item.style.cssText = `background:${bgPage};border:1px solid ${border};border-radius:12px;padding:14px 16px`;
            item.innerHTML = `
              <div style="display:flex;gap:8px">
                <span style="color:${textSec};font-size:12px;margin-top:2px">${i + 1}.</span>
                <span style="color:${textPri};font-size:13px;font-weight:700">${q.text}</span>
              </div>
              <div style="padding-left:16px;margin-top:6px;color:#1D9E75;font-size:12px;font-weight:800">
                ✓ ${q.options[q.answer] || 'N/A'}
              </div>`;
            qList.appendChild(item);
          });
        }
      } else {
        setFetchStatus(`❌ Error: ${data.message}`, false);
      }
    } catch (err) {
      setFetchStatus(`❌ Network error: ${err.message}`, false);
    } finally {
      fetchBtn.disabled = false;
      fetchBtn.innerHTML = '<i class="ti ti-download"></i> Fetch Questions';
    }
  });
}
