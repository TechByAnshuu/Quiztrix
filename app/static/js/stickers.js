/**
 * QUIZTRIX SVG STICKER LIBRARY
 * Pure inline SVGs — theme-adaptive via CSS variables.
 * All paths use fill="currentColor" or specific palette so they
 * look great in both dark and light themes.
 */

const QxStickers = {

  /* ── TROPHY ─────────────────────────────────────────────
     Gold gradient trophy — always vibrant regardless of theme */
  trophy: `
    <svg width="80" height="80" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="sg-trophy" x1="0" y1="0" x2="80" y2="80" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#FBBF24"/>
          <stop offset="100%" stop-color="#F59E0B"/>
        </linearGradient>
        <linearGradient id="sg-trophy-shine" x1="0" y1="0" x2="40" y2="80" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#FEF3C7" stop-opacity="0.8"/>
          <stop offset="100%" stop-color="#F59E0B" stop-opacity="0"/>
        </linearGradient>
        <filter id="sg-trophy-glow">
          <feGaussianBlur stdDeviation="3" result="blur"/>
          <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
        </filter>
      </defs>
      <g filter="url(#sg-trophy-glow)">
        <!-- Cup body -->
        <path d="M24 12h32v22c0 12-8 20-16 22-8-2-16-10-16-22V12z" fill="url(#sg-trophy)"/>
        <!-- Shine -->
        <path d="M28 14h10v16c0 6-3 11-6 14V14z" fill="url(#sg-trophy-shine)" opacity="0.5"/>
        <!-- Handles -->
        <path d="M24 16H14a8 8 0 0 0 8 8h2V16z" fill="#F59E0B"/>
        <path d="M56 16h10a8 8 0 0 1-8 8h-2V16z" fill="#F59E0B"/>
        <!-- Stem -->
        <rect x="35" y="56" width="10" height="6" rx="2" fill="#F59E0B"/>
        <!-- Base -->
        <rect x="26" y="62" width="28" height="6" rx="3" fill="#FBBF24"/>
        <!-- Stars -->
        <circle cx="40" cy="8" r="3" fill="#FEF3C7"/>
        <circle cx="20" cy="10" r="2" fill="#FEF3C7" opacity="0.7"/>
        <circle cx="62" cy="8" r="2" fill="#FEF3C7" opacity="0.7"/>
        <circle cx="16" cy="30" r="1.5" fill="#FBBF24" opacity="0.8"/>
        <circle cx="66" cy="28" r="1.5" fill="#FBBF24" opacity="0.8"/>
      </g>
    </svg>
  `,

  /* ── BRAIN ──────────────────────────────────────────────
     Glowing brain with circuit lines — adapts with glow color */
  brain: `
    <svg width="72" height="72" viewBox="0 0 72 72" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="sg-brain" x1="0" y1="0" x2="72" y2="72" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#A855F7"/>
          <stop offset="100%" stop-color="#7C3AED"/>
        </linearGradient>
        <filter id="sg-brain-glow"><feGaussianBlur stdDeviation="4" result="blur"/>
          <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
        </filter>
      </defs>
      <g filter="url(#sg-brain-glow)">
        <!-- Brain shape -->
        <path d="M36 14c-10 0-18 7-18 16 0 4 1.5 7.5 4 10-1 1.5-2 3.5-2 5.5 0 5.5 5 10 12 10.5V58h8v-2c7-.5 12-5 12-10.5 0-2-.8-4-2-5.5 2.5-2.5 4-6 4-10C54 21 46 14 36 14z" fill="url(#sg-brain)"/>
        <!-- Dividing line -->
        <line x1="36" y1="18" x2="36" y2="56" stroke="#C4B5FD" stroke-width="1.5" stroke-dasharray="3 3" opacity="0.6"/>
        <!-- Circuit nodes -->
        <circle cx="28" cy="28" r="2.5" fill="#DDD6FE"/>
        <circle cx="44" cy="28" r="2.5" fill="#DDD6FE"/>
        <circle cx="24" cy="38" r="2" fill="#C4B5FD" opacity="0.8"/>
        <circle cx="48" cy="38" r="2" fill="#C4B5FD" opacity="0.8"/>
        <!-- Circuit lines -->
        <line x1="28" y1="28" x2="24" y2="38" stroke="#C4B5FD" stroke-width="1.2" opacity="0.6"/>
        <line x1="44" y1="28" x2="48" y2="38" stroke="#C4B5FD" stroke-width="1.2" opacity="0.6"/>
        <!-- Glow dots -->
        <circle cx="36" cy="10" r="2" fill="#C4B5FD" opacity="0.8"/>
        <circle cx="18" cy="20" r="1.5" fill="#A855F7" opacity="0.6"/>
        <circle cx="54" cy="20" r="1.5" fill="#A855F7" opacity="0.6"/>
      </g>
    </svg>
  `,

  /* ── ROCKET ─────────────────────────────────────────────
     Orange rocket with flame — always vivid */
  rocket: `
    <svg width="72" height="72" viewBox="0 0 72 72" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="sg-rocket" x1="0" y1="0" x2="72" y2="72" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#FF8C42"/>
          <stop offset="100%" stop-color="#F96A2F"/>
        </linearGradient>
        <linearGradient id="sg-flame" x1="36" y1="50" x2="36" y2="72" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#FBBF24"/>
          <stop offset="60%" stop-color="#F96A2F"/>
          <stop offset="100%" stop-color="#F96A2F" stop-opacity="0"/>
        </linearGradient>
      </defs>
      <!-- Flame -->
      <ellipse cx="36" cy="62" rx="6" ry="12" fill="url(#sg-flame)" opacity="0.85"/>
      <!-- Rocket body -->
      <path d="M36 10 C28 20 24 30 24 42 L48 42 C48 30 44 20 36 10z" fill="url(#sg-rocket)"/>
      <!-- Nose -->
      <path d="M36 8 L42 20 L30 20 z" fill="#FF6B35"/>
      <!-- Window -->
      <circle cx="36" cy="30" r="6" fill="#1E40AF" opacity="0.9"/>
      <circle cx="36" cy="30" r="4" fill="#60A5FA"/>
      <circle cx="35" cy="29" r="1.5" fill="white" opacity="0.8"/>
      <!-- Fins -->
      <path d="M24 42 L16 54 L28 46z" fill="#EA580C"/>
      <path d="M48 42 L56 54 L44 46z" fill="#EA580C"/>
      <!-- Stars -->
      <circle cx="16" cy="16" r="2" fill="#FEF3C7" opacity="0.8"/>
      <circle cx="58" cy="24" r="1.5" fill="#FEF3C7" opacity="0.7"/>
      <circle cx="12" cy="36" r="1" fill="#FEF3C7" opacity="0.6"/>
    </svg>
  `,

  /* ── LIGHTNING / SPEED ───────────────────────────────────
     Used for "fast answer" bonus indicator */
  lightning: `
    <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="sg-bolt" x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#FEF3C7"/>
          <stop offset="100%" stop-color="#F59E0B"/>
        </linearGradient>
      </defs>
      <path d="M22 4 L10 22 L18 22 L16 36 L30 18 L22 18 Z" fill="url(#sg-bolt)"/>
      <circle cx="32" cy="8" r="2" fill="#FEF3C7" opacity="0.7"/>
      <circle cx="8" cy="12" r="1.5" fill="#FEF3C7" opacity="0.5"/>
    </svg>
  `,

  /* ── CHECKMARK ───────────────────────────────────────────
     Green success check — used in quiz answers */
  check: `
    <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="16" cy="16" r="14" fill="#10B981" opacity="0.15"/>
      <circle cx="16" cy="16" r="10" fill="#10B981" opacity="0.25"/>
      <path d="M10 16 L14 20 L22 12" stroke="#10B981" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>
  `,

  /* ── CROSS ───────────────────────────────────────────────
     Red wrong answer — used in quiz answers */
  cross: `
    <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="16" cy="16" r="14" fill="#EF4444" opacity="0.15"/>
      <circle cx="16" cy="16" r="10" fill="#EF4444" opacity="0.25"/>
      <path d="M12 12 L20 20 M20 12 L12 20" stroke="#EF4444" stroke-width="2.5" stroke-linecap="round"/>
    </svg>
  `,

  /* ── COIN ────────────────────────────────────────────────
     Gold coin sticker — used in score displays */
  coin: `
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="sg-coin" x1="0" y1="0" x2="28" y2="28" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#FEF3C7"/>
          <stop offset="100%" stop-color="#F59E0B"/>
        </linearGradient>
      </defs>
      <circle cx="14" cy="14" r="12" fill="url(#sg-coin)"/>
      <circle cx="14" cy="14" r="9" fill="#F59E0B" opacity="0.5"/>
      <text x="14" y="18" text-anchor="middle" font-size="10" font-weight="900" fill="#78350F">C</text>
    </svg>
  `,

  /* ── STAR ────────────────────────────────────────────────
     Decorative star sparkle */
  star: `
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 2 L14.5 9.5 L22 12 L14.5 14.5 L12 22 L9.5 14.5 L2 12 L9.5 9.5 Z"
        fill="#FBBF24" stroke="#F59E0B" stroke-width="0.5"/>
    </svg>
  `,

  /* ── SHIELD ──────────────────────────────────────────────
     Quiztrix logo/shield mark — theme-adaptive via opacity */
  shield: `
    <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="sg-shield" x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#F96A2F"/>
          <stop offset="100%" stop-color="#EA580C"/>
        </linearGradient>
      </defs>
      <path d="M20 4 L34 10 L34 22 C34 30 27 36 20 38 C13 36 6 30 6 22 L6 10 Z" fill="url(#sg-shield)"/>
      <path d="M14 20 L18 24 L26 16" stroke="white" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>
  `,

  /* ── MULTIPLAYER ─────────────────────────────────────────
     Two people competing — teal gradient */
  multiplayer: `
    <svg width="72" height="72" viewBox="0 0 72 72" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="sg-mp" x1="0" y1="0" x2="72" y2="72" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#14B8A6"/>
          <stop offset="100%" stop-color="#0D9488"/>
        </linearGradient>
      </defs>
      <!-- Left person -->
      <circle cx="24" cy="24" r="10" fill="url(#sg-mp)"/>
      <path d="M8 54 C8 42 16 36 24 36 C32 36 40 42 40 54z" fill="#0D9488" opacity="0.8"/>
      <!-- Right person -->
      <circle cx="48" cy="24" r="10" fill="#7C3AED"/>
      <path d="M32 54 C32 42 40 36 48 36 C56 36 64 42 64 54z" fill="#7C3AED" opacity="0.8"/>
      <!-- VS badge -->
      <circle cx="36" cy="38" r="8" fill="var(--sticker-card-bg)" stroke="var(--sticker-card-bd)" stroke-width="1"/>
      <text x="36" y="42" text-anchor="middle" font-size="9" font-weight="900" fill="var(--sticker-text)">VS</text>
      <!-- Lightning bolts -->
      <circle cx="14" cy="10" r="2" fill="#14B8A6" opacity="0.6"/>
      <circle cx="60" cy="12" r="1.5" fill="#A855F7" opacity="0.6"/>
    </svg>
  `,

  /* ── QUIZ CARD ───────────────────────────────────────────
     Floating answer cards — adapts card bg via CSS var */
  quizCard: `
    <svg width="80" height="70" viewBox="0 0 80 70" fill="none" xmlns="http://www.w3.org/2000/svg">
      <!-- Back card -->
      <rect x="12" y="10" width="58" height="40" rx="10" fill="#7C3AED" opacity="0.5"/>
      <!-- Middle card -->
      <rect x="6" y="16" width="58" height="40" rx="10" fill="#A855F7" opacity="0.7"/>
      <!-- Front card -->
      <rect x="0" y="22" width="60" height="40" rx="10" fill="var(--sticker-card-bg)" stroke="var(--sticker-card-bd)" stroke-width="1"/>
      <rect x="0" y="22" width="60" height="40" rx="10" fill="url(#sg-qcard-grad)" opacity="0.08"/>
      <defs>
        <linearGradient id="sg-qcard-grad" x1="0" y1="22" x2="60" y2="62" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#7C3AED"/>
          <stop offset="100%" stop-color="#F96A2F"/>
        </linearGradient>
      </defs>
      <!-- Q mark -->
      <text x="30" y="47" text-anchor="middle" font-size="22" font-weight="900" fill="var(--sticker-text)" opacity="0.8">?</text>
      <!-- Check mark on front -->
      <circle cx="54" cy="26" r="8" fill="#10B981"/>
      <path d="M50 26 L53 29 L58 23" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>
  `,

  /* ── LEADERBOARD ─────────────────────────────────────────
     Podium with medal colors */
  leaderboard: `
    <svg width="80" height="72" viewBox="0 0 80 72" fill="none" xmlns="http://www.w3.org/2000/svg">
      <!-- 2nd place -->
      <rect x="4" y="38" width="22" height="30" rx="4" fill="#94A3B8"/>
      <circle cx="15" cy="28" r="12" fill="#94A3B8"/>
      <text x="15" y="32" text-anchor="middle" font-size="12" font-weight="900" fill="white">2</text>
      <!-- 1st place -->
      <rect x="29" y="24" width="22" height="44" rx="4" fill="#F59E0B"/>
      <circle cx="40" cy="14" r="12" fill="#FBBF24"/>
      <text x="40" y="18" text-anchor="middle" font-size="12" font-weight="900" fill="white">1</text>
      <path d="M35 4 L40 0 L45 4 L43 10 L37 10 Z" fill="#F59E0B"/>
      <!-- 3rd place -->
      <rect x="54" y="46" width="22" height="22" rx="4" fill="#D97706"/>
      <circle cx="65" cy="36" r="12" fill="#D97706"/>
      <text x="65" y="40" text-anchor="middle" font-size="12" font-weight="900" fill="white">3</text>
      <!-- Confetti -->
      <circle cx="6" cy="14" r="2" fill="#F96A2F" opacity="0.7"/>
      <circle cx="74" cy="18" r="2" fill="#A855F7" opacity="0.7"/>
      <circle cx="20" cy="60" r="1.5" fill="#14B8A6" opacity="0.7"/>
      <circle cx="60" cy="64" r="1.5" fill="#FBBF24" opacity="0.7"/>
    </svg>
  `,
};

/* ─────────────────────────────────────────────────────
   Helper: inject SVG sticker into a container element
   Usage: QxStickers.inject(el, 'trophy', { size: 80 })
───────────────────────────────────────────────────── */
QxStickers.inject = function(container, name, opts = {}) {
  const svg = this[name];
  if (!svg || !container) return;
  const wrap = document.createElement('div');
  wrap.className = 'sticker svg-sticker-wrap';
  if (opts.size) { wrap.style.width = opts.size + 'px'; wrap.style.height = opts.size + 'px'; }
  if (opts.style) wrap.style.cssText += opts.style;
  wrap.innerHTML = svg;
  container.appendChild(wrap);
  return wrap;
};

/* Helper: get raw SVG string */
QxStickers.get = function(name) { return this[name] || ''; };
