export type Mood = "idle" | "happy" | "lie";

const NOSE_STEP = 18;
const BASE_TIP_Y = 196;

export function noseLengthCm(level: number): number {
  return 3 + Math.max(0, Math.round(level)) * 2;
}

function noseTipY(level: number): number {
  return BASE_TIP_Y + Math.max(0, level) * NOSE_STEP;
}

function noseMarkup(level: number): string {
  const tipY = noseTipY(level);
  const waistY = 176 + Math.max(0, tipY - BASE_TIP_Y) * 0.55;
  return `
    <path class="nose-shaft" d="M154 170
      C 149 178, 148 ${waistY}, 147 ${tipY - 8}
      C 147 ${tipY + 10}, 173 ${tipY + 10}, 173 ${tipY - 8}
      C 172 ${waistY}, 171 178, 166 170
      Z" />
    <ellipse class="nose-shine" cx="156" cy="${Math.min(tipY - 2, 184)}" rx="3.2" ry="2.2" />
  `;
}

function eyesMarkup(mood: Mood): string {
  if (mood === "happy") {
    return `
      <path d="M128 154c7-8 18-8 26 0" fill="none" stroke="#2a2420" stroke-width="3.5" stroke-linecap="round"/>
      <path d="M166 154c7-8 18-8 26 0" fill="none" stroke="#2a2420" stroke-width="3.5" stroke-linecap="round"/>
    `;
  }
  if (mood === "lie") {
    return `
      <ellipse cx="140" cy="156" rx="6" ry="7" fill="#2a2420"/>
      <ellipse cx="180" cy="156" rx="6" ry="7" fill="#2a2420"/>
      <circle cx="142" cy="154" r="1.6" fill="#fffaf3"/>
      <circle cx="182" cy="154" r="1.6" fill="#fffaf3"/>
    `;
  }
  return `
    <ellipse cx="140" cy="156" rx="5" ry="6.5" fill="#2a2420"/>
    <ellipse cx="180" cy="156" rx="5" ry="6.5" fill="#2a2420"/>
  `;
}

function mouthMarkup(mood: Mood): string {
  if (mood === "lie") {
    return `<path d="M146 214c6-6 22-6 28 0" fill="none" stroke="#b4544c" stroke-width="3.5" stroke-linecap="round"/>`;
  }
  return `<path d="M142 210c8 12 28 12 36 0" fill="none" stroke="#b4544c" stroke-width="3.5" stroke-linecap="round"/>`;
}

export function characterSvg(level: number, mood: Mood): string {
  const sweat =
    mood === "lie"
      ? `<g class="sweat" aria-hidden="true">
          <path d="M112 122c0 8-6 12-6 18a6 6 0 0 0 12 0c0-6-6-10-6-18z" fill="#7eb6dc"/>
          <path d="M214 118c0 7-5 10-5 16a5 5 0 0 0 10 0c0-6-5-9-5-16z" fill="#7eb6dc"/>
        </g>`
      : "";

  return `
    <svg class="face mood-${mood}" viewBox="0 0 320 430" role="img" aria-label="鼻の長さ ${noseLengthCm(level)}センチのイラスト">
      <defs>
        <pattern id="floral" width="64" height="64" patternUnits="userSpaceOnUse">
          <rect width="64" height="64" fill="#f6efe4"/>
          <circle cx="14" cy="16" r="6" fill="#f3d5d0"/>
          <circle cx="14" cy="16" r="2" fill="#e0aea6"/>
          <circle cx="46" cy="40" r="5" fill="#e4eee1"/>
          <circle cx="46" cy="40" r="1.8" fill="#b7c9b0"/>
          <path d="M30 8c5 7 3 14-2 18" fill="none" stroke="#c5d0be" stroke-width="1.3"/>
          <path d="M8 46c8-2 14 3 16 10" fill="none" stroke="#d5cdc2" stroke-width="1.3"/>
          <circle cx="54" cy="12" r="1.3" fill="#e2c48a"/>
        </pattern>
      </defs>
      <rect width="320" height="430" rx="24" fill="url(#floral)"/>
      <g aria-hidden="true">
        <path d="M42 70l2 5.5L50 78l-6 1.6L42 85l-2-5.4L34 78l6-1.5z" fill="#e7c56a"/>
        <path d="M274 108l1.5 4.2L280 114l-4.5 1.3L274 120l-1.5-4.7L268 114l4.5-1.8z" fill="#e7c56a"/>
        <path d="M258 58l1.2 3.2L263 62.5l-3.8 1.1L258 67l-1.2-3.4L253 62.5l3.8-1.3z" fill="#f0d48a"/>
      </g>
      <g class="character">
        <path d="M54 430c8-118 38-178 106-178s98 60 106 178z" fill="#5c6168"/>
        <path d="M114 268c14 16 30 24 46 24s32-8 46-24c-8 26-24 38-46 38s-38-12-46-38z" fill="#4e545b"/>
        <rect x="142" y="226" width="36" height="34" rx="12" fill="#efc0a4"/>
        <ellipse cx="98" cy="176" rx="15" ry="20" fill="#efc0a4"/>
        <ellipse cx="222" cy="176" rx="15" ry="20" fill="#efc0a4"/>
        <ellipse cx="160" cy="170" rx="64" ry="70" fill="#f3c7ab"/>
        <path d="M98 160c2-56 28-84 62-84s60 28 62 84c-8-26-26-40-62-40s-54 14-62 40z" fill="#1d1b1a"/>
        <path d="M108 132c10-22 24-36 40-42-16 12-28 26-40 42z" fill="#2c2928"/>
        <path d="M212 132c-10-22-24-36-40-42 16 12 28 26 40 42z" fill="#2c2928"/>
        <path d="M116 140c12-8 24-10 36-6" fill="none" stroke="#1d1b1a" stroke-width="6" stroke-linecap="round"/>
        <path d="M168 134c12-4 24-2 36 6" fill="none" stroke="#1d1b1a" stroke-width="6" stroke-linecap="round"/>
        ${eyesMarkup(mood)}
        <ellipse cx="124" cy="180" rx="13" ry="8" fill="#e98986" opacity="0.9"/>
        <ellipse cx="196" cy="180" rx="13" ry="8" fill="#e98986" opacity="0.9"/>
        <g class="nose">${noseMarkup(level)}</g>
        ${mouthMarkup(mood)}
        ${sweat}
      </g>
    </svg>
  `;
}

export function mountCharacter(container: HTMLElement): {
  setState: (level: number, mood: Mood) => void;
  animateNose: (from: number, to: number) => Promise<void>;
} {
  let level = 0;
  let mood: Mood = "idle";

  const paint = () => {
    container.innerHTML = characterSvg(level, mood);
  };

  paint();

  return {
    setState(nextLevel, nextMood) {
      level = nextLevel;
      mood = nextMood;
      paint();
    },
    animateNose(from, to) {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduce || to <= from) {
        level = to;
        mood = to > from ? "lie" : mood;
        paint();
        return Promise.resolve();
      }

      return new Promise((resolve) => {
        const start = performance.now();
        const duration = 700;
        mood = "lie";

        const tick = (now: number) => {
          const t = Math.min(1, (now - start) / duration);
          const eased = 1 - (1 - t) * (1 - t);
          level = from + (to - from) * eased;
          paint();
          if (t < 1) {
            requestAnimationFrame(tick);
          } else {
            level = to;
            paint();
            resolve();
          }
        };

        requestAnimationFrame(tick);
      });
    },
  };
}
