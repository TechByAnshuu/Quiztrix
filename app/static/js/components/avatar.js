/* ── AVATAR COMPONENT ────────────────────────── */
function createAvatar(emoji, size = 'sm', rank = null) {
  const div = el('div', `avatar avatar--${size}`);
  if (rank === 1) div.classList.add('avatar--gold');
  else if (rank === 2) div.classList.add('avatar--silver');
  else if (rank === 3) div.classList.add('avatar--bronze');
  div.textContent = emoji;
  div.setAttribute('aria-hidden', 'true');
  return div;
}
