/* ── PROGRESS BAR COMPONENT ──────────────────── */
function createProgressBar(pct = 0, id = '') {
  const wrap = el('div', 'progress-bar');
  const fill = el('div', 'progress-fill');
  fill.style.width = '0%';
  if (id) fill.id = id;
  wrap.appendChild(fill);
  requestAnimationFrame(() => {
    fill.style.width = pct + '%';
  });
  return wrap;
}

function setProgressBar(id, pct) {
  const fill = document.getElementById(id);
  if (fill) fill.style.width = pct + '%';
}
