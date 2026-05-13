function renderSpin() {
  const screen = document.getElementById('screen-spin');
  screen.innerHTML = '';

  const wrap = el('div', 'spin-screen-wrap');

  // Back button
  const backBtn = el('button', 'btn btn--glass', '<i class="ti ti-arrow-left"></i>', {style:'position:absolute;top:20px;left:20px;padding:10px 14px'});
  backBtn.addEventListener('click', () => Router.go('home'));
  screen.appendChild(backBtn);

  // Header
  const hdr = el('div', 'spin-header');
  hdr.innerHTML = `<h2>🎡 Spin & Win</h2><p>Try your luck for free coins!</p>`;
  wrap.appendChild(hdr);

  // Wheel
  const outerWrap = el('div', 'wheel-outer-wrap');
  outerWrap.innerHTML = `<div class="wheel-marker"></div>`;
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('viewBox', '0 0 100 100');
  svg.classList.add('wheel-svg');
  buildWheelSVG(svg);
  outerWrap.appendChild(svg);

  const spinBtn = el('button', 'wheel-center-btn', 'SPIN!');
  outerWrap.appendChild(spinBtn);
  wrap.appendChild(outerWrap);

  // Free spins label
  const freeLabel = el('div', 'spin-free-label');
  freeLabel.innerHTML = `Free spins remaining: <span>2/3</span> &nbsp;·&nbsp; Resets at midnight`;
  wrap.appendChild(freeLabel);

  screen.appendChild(wrap);

  // Spin logic
  let isSpinning = false;
  let currentRot = 0;

  spinBtn.addEventListener('click', () => {
    if (isSpinning) return;
    isSpinning = true;
    spinBtn.textContent = '...';

    const prizes = AppData.spinPrizes;
    const slice = 360 / prizes.length;
    const idx = Math.floor(Math.random() * prizes.length);
    const target = 360 - (idx * slice) - (slice / 2);
    currentRot += 360 * 6 + target - (currentRot % 360);

    svg.style.transition = `transform ${AppData.spinDuration || 4000}ms cubic-bezier(0.17,0.67,0.12,0.99)`;
    svg.style.transform = `rotate(${currentRot}deg)`;

    setTimeout(() => {
      isSpinning = false;
      spinBtn.textContent = 'SPIN!';
      const prize = prizes[idx];
      if (prize.val > 0) {
        AppData.currentUser.coins += prize.val;
        showWinModal(prize);
      } else {
        showWinModal(null);
      }
    }, AppData.spinDuration || 4000);
  });
}

function showWinModal(prize) {
  const overlay = el('div', 'win-modal-overlay');
  const won = prize && prize.val > 0;
  overlay.innerHTML = `
    <div class="win-modal">
      <span class="win-emoji">${won ? '🎉' : '😅'}</span>
      <div class="win-title">${won ? 'You Won!' : 'Try Again!'}</div>
      <div class="win-amount">${won ? `+${prize.val} Coins 🪙` : 'No luck today...'}</div>
      <button class="btn btn--orange btn--full" id="win-claim">${won ? 'Claim Reward' : 'Spin Again'}</button>
    </div>
  `;
  document.body.appendChild(overlay);
  if (won) createConfetti();
  overlay.querySelector('#win-claim').addEventListener('click', () => { overlay.remove(); });
  overlay.addEventListener('click', (e) => { if(e.target === overlay) overlay.remove(); });
}

function buildWheelSVG(svg) {
  const items = AppData.spinPrizes;
  const cx = 50, cy = 50, r = 48;
  const slice = 360 / items.length;

  // Outer ring
  const ring = document.createElementNS('http://www.w3.org/2000/svg','circle');
  ring.setAttribute('cx', cx); ring.setAttribute('cy', cy); ring.setAttribute('r', 49);
  ring.setAttribute('fill', 'none'); ring.setAttribute('stroke', 'rgba(255,255,255,0.15)'); ring.setAttribute('stroke-width', '2');
  svg.appendChild(ring);

  items.forEach((item, i) => {
    const startAngle = i * slice;
    const endAngle = (i + 1) * slice;
    const startRad = (startAngle - 90) * Math.PI / 180;
    const endRad   = (endAngle - 90) * Math.PI / 180;
    const x1 = cx + r * Math.cos(startRad), y1 = cy + r * Math.sin(startRad);
    const x2 = cx + r * Math.cos(endRad),   y2 = cy + r * Math.sin(endRad);
    const large = slice > 180 ? 1 : 0;
    const path = document.createElementNS('http://www.w3.org/2000/svg','path');
    path.setAttribute('d', `M${cx} ${cy} L${x1} ${y1} A${r} ${r} 0 ${large} 1 ${x2} ${y2}Z`);
    path.setAttribute('fill', item.color);
    // segment separator
    const sep = document.createElementNS('http://www.w3.org/2000/svg','line');
    sep.setAttribute('x1', cx); sep.setAttribute('y1', cy);
    sep.setAttribute('x2', x1); sep.setAttribute('y2', y1);
    sep.setAttribute('stroke', 'rgba(0,0,0,0.2)'); sep.setAttribute('stroke-width', '0.8');
    svg.appendChild(path);
    svg.appendChild(sep);

    const textAngle = startAngle + slice / 2;
    const textRad = (textAngle - 90) * Math.PI / 180;
    const tx = cx + (r * 0.68) * Math.cos(textRad);
    const ty = cy + (r * 0.68) * Math.sin(textRad);
    const txt = document.createElementNS('http://www.w3.org/2000/svg','text');
    txt.setAttribute('x', tx); txt.setAttribute('y', ty);
    txt.setAttribute('fill','#fff'); txt.setAttribute('font-size','5.5'); txt.setAttribute('font-weight','800');
    txt.setAttribute('text-anchor','middle'); txt.setAttribute('alignment-baseline','middle');
    txt.setAttribute('transform',`rotate(${textAngle + 90}, ${tx}, ${ty})`);
    txt.textContent = item.label;
    svg.appendChild(txt);
  });

  // Center circle
  const center = document.createElementNS('http://www.w3.org/2000/svg','circle');
  center.setAttribute('cx', cx); center.setAttribute('cy', cy); center.setAttribute('r', '10');
  center.setAttribute('fill','rgba(0,0,0,0.5)');
  svg.appendChild(center);
}
