import React from 'react';

export type AmongUsStyle = 'pixel' | 'smooth' | 'neon';
export type AmongUsVariant = 'crewmate' | 'impostor' | 'dead';

interface AmongUsCharacterProps {
  color?: string;
  size?: number;
  variant?: AmongUsVariant;
  design?: AmongUsStyle;
  className?: string;
  /** Neon design only: off for dark ink on a bright background */
  glow?: boolean;
}

/* ── Helpers ──────────────────────────────────────────────────────────── */

function hexToRgb(hex: string) {
  const n = parseInt(hex.replace('#', ''), 16);
  return { r: (n >> 16) & 255, g: (n >> 8) & 255, b: n & 255 };
}
function shade(hex: string, amt: number): string {
  const { r, g, b } = hexToRgb(hex);
  return `rgb(${Math.max(0, Math.min(255, r + amt))},${Math.max(0, Math.min(255, g + amt))},${Math.max(0, Math.min(255, b + amt))})`;
}
function rgba(hex: string, a: number): string {
  const { r, g, b } = hexToRgb(hex);
  return `rgba(${r},${g},${b},${a})`;
}

/* ════════════════════════════════════════════════════════════════════════
   STYLE 1 — PIXEL ART
   10-column × 12-row grid. Each cell = 10×10 units in a 100×120 viewBox.
   ════════════════════════════════════════════════════════════════════════ */

//  Legend: X=body  V=visor  B=backpack(dark)  .=transparent
const CREW_GRID = [
  '..XXXXXX..',
  '.XXXXXXXX.',
  '.XVVVVVXXB',
  '.XVVVVVXXB',
  '.XXXXXXXXB.',
  '.XXXXXXXXB.',
  '.XXXXXXXX..',
  '.XXXXXXXX..',
  '.XX....XX..',
  '.XX....XX..',
  'XXX....XXX.',
  'XX......XX.',
];

// Impostor: same grid but visor becomes evil eyes
const IMP_GRID = [
  '..XXXXXX..',
  '.XXXXXXXX.',
  '.XEEXXXEEB', // E=evil eye
  '.XEEXXXEEB',
  '.XXXXXXXXB.',
  '.XXXXXXXXB.',
  '.XXXXXXXX..',
  '.XXXXXXXX..',
  '.XX....XX..',
  '.XX....XX..',
  'XXX....XXX.',
  'XX......XX.',
];

const DEAD_GRID = [
  '..XXXXXX..',
  '.XXXXXXXX.',
  '.XDXVVXDXB', // D=dead X mark
  '.XVDXXDVXB',
  '.XXXXXXXXB.',
  '.XXXXXXXXB.',
  '.XXXXXXXX..',
  '.XXXXXXXX..',
  '.XX....XX..',
  '.XX....XX..',
  'XXX....XXX.',
  'XX......XX.',
];

function PixelChar({ color, variant }: { color: string; variant: AmongUsVariant }) {
  const dark = shade(color, -60);
  const grid = variant === 'impostor' ? IMP_GRID : variant === 'dead' ? DEAD_GRID : CREW_GRID;

  return (
    <svg viewBox="0 0 100 120" xmlns="http://www.w3.org/2000/svg" style={{ imageRendering: 'pixelated', display: 'block' }}>
      {grid.map((row, rowIdx) =>
        row.split('').map((cell, colIdx) => {
          if (cell === '.') return null;
          let fill = color;
          if (cell === 'V') fill = '#7ee8ff';
          if (cell === 'B') fill = dark;
          if (cell === 'E') fill = '#ff2222';
          if (cell === 'D') fill = '#88ccdd';
          return (
            <rect
              key={`${rowIdx}-${colIdx}`}
              x={colIdx * 10}
              y={rowIdx * 10}
              width={10}
              height={10}
              fill={fill}
            />
          );
        })
      )}
      {/* Pixel-art visor shine (1 pixel) */}
      {variant === 'crewmate' && (
        <rect x={20} y={20} width={10} height={10} fill="white" opacity={0.5} />
      )}
    </svg>
  );
}

/* ════════════════════════════════════════════════════════════════════════
   STYLE 2 — SMOOTH
   SVG bezier paths. Faithful proportions, glass visor with highlights.
   ════════════════════════════════════════════════════════════════════════ */

function SmoothChar({ color, variant }: { color: string; variant: AmongUsVariant }) {
  const dark = shade(color, -65);
  const mid  = shade(color, -30);
  const lit  = shade(color, +35);
  const isImp  = variant === 'impostor';
  const isDead = variant === 'dead';

  return (
    <svg viewBox="0 0 100 128" xmlns="http://www.w3.org/2000/svg" style={{ display: 'block' }}>
      <defs>
        <radialGradient id={`sg-body-${color.replace('#','')}`} cx="38%" cy="28%" r="65%">
          <stop offset="0%"   stopColor={lit}  stopOpacity="0.6" />
          <stop offset="100%" stopColor={dark} stopOpacity="0.4" />
        </radialGradient>
      </defs>

      {/* Shadow */}
      <ellipse cx="50" cy="125" rx="26" ry="3.5" fill="rgba(0,0,0,0.3)" />

      {/* Legs */}
      <rect x="18" y="93" width="23" height="25" rx="10" fill={color} />
      <rect x="59" y="93" width="23" height="25" rx="10" fill={color} />
      {/* Leg tops shading */}
      <rect x="18" y="93" width="23" height="7" rx="4" fill={dark} opacity="0.3" />
      <rect x="59" y="93" width="23" height="7" rx="4" fill={dark} opacity="0.3" />

      {/* Body: dome + torso as one closed path */}
      <path
        d="M 18 98 L 18 60 C 18 16 82 16 82 60 L 82 98 Z"
        fill={color}
      />
      {/* Body gradient overlay */}
      <path
        d="M 18 98 L 18 60 C 18 16 82 16 82 60 L 82 98 Z"
        fill={`url(#sg-body-${color.replace('#','')})`}
      />
      {/* Right-side shading */}
      <path
        d="M 70 18 C 82 32 82 60 82 98 L 74 98 L 74 60 C 74 32 72 20 70 18 Z"
        fill={dark} opacity="0.2"
      />

      {/* Backpack */}
      <rect x="81" y="52" width="16" height="28" rx="7" fill={dark} />
      <rect x="83" y="54" width="10" height="24" rx="4" fill={mid}  opacity="0.55" />

      {/* Visor */}
      {isDead ? (
        <>
          <path d="M 30 46 C 30 25 70 25 70 46 C 70 62 50 67 50 67 C 50 67 30 62 30 46 Z"
            fill="#7ee8ff" opacity="0.72" />
          <g stroke="#1a4455" strokeWidth="4.5" strokeLinecap="round">
            <line x1="35" y1="37" x2="45" y2="48" /><line x1="45" y1="37" x2="35" y2="48" />
            <line x1="55" y1="37" x2="65" y2="48" /><line x1="65" y1="37" x2="55" y2="48" />
          </g>
        </>
      ) : isImp ? (
        <>
          {/* Dark void visor */}
          <path d="M 30 46 C 30 25 70 25 70 46 C 70 62 50 67 50 67 C 50 67 30 62 30 46 Z"
            fill="#110000" opacity="0.9" />
          {/* Red ambient */}
          <path d="M 32 46 C 32 27 68 27 68 46 C 68 60 50 65 50 65 C 50 65 32 60 32 46 Z"
            fill="#440000" opacity="0.65" />
          {/* Eyes */}
          <ellipse cx="39" cy="43" rx="8" ry="9" fill="#ff1a1a" />
          <ellipse cx="61" cy="43" rx="8" ry="9" fill="#ff1a1a" />
          <ellipse cx="39" cy="41" rx="4" ry="5" fill="#880000" />
          <ellipse cx="61" cy="41" rx="4" ry="5" fill="#880000" />
          <circle  cx="41" cy="38" r="2"           fill="rgba(255,190,190,0.5)" />
          <circle  cx="63" cy="38" r="2"           fill="rgba(255,190,190,0.5)" />
          {/* Angry brows */}
          <path d="M 29 28 L 47 36" stroke="#ff3333" strokeWidth="4"  strokeLinecap="round" />
          <path d="M 71 28 L 53 36" stroke="#ff3333" strokeWidth="4"  strokeLinecap="round" />
          {/* Red tint */}
          <path d="M 30 46 C 30 25 70 25 70 46 C 70 62 50 67 50 67 C 50 67 30 62 30 46 Z"
            fill="rgba(255,0,0,0.08)" />
          {/* Knife */}
          <g transform="translate(5,68) rotate(-32)">
            <polygon points="3,0 8,0 5.5,-26" fill="#d4d4d4" />
            <polygon points="5.5,-26 8,0 6.8,0" fill="#aaa" />
            <line x1="5" y1="-2" x2="5" y2="-22" stroke="white" strokeWidth="1.3" opacity="0.55" strokeLinecap="round" />
            <rect x="1" y="0" width="9" height="4.5" rx="1.5" fill="#888" />
            <rect x="2.5" y="4.5" width="6" height="13" rx="2.5" fill="#5a2800" />
            <rect x="2.5" y="7"   width="6" height="2"  rx="1"   fill="rgba(0,0,0,0.35)" />
            <rect x="2.5" y="10"  width="6" height="2"  rx="1"   fill="rgba(0,0,0,0.35)" />
          </g>
        </>
      ) : (
        <>
          {/* Glass visor */}
          <path d="M 30 46 C 30 25 70 25 70 46 C 70 62 50 67 50 67 C 50 67 30 62 30 46 Z"
            fill="#7ee8ff" opacity="0.96" />
          {/* Inner bright core */}
          <path d="M 34 45 C 34 29 66 29 66 45 C 66 58 50 63 50 63 C 50 63 34 58 34 45 Z"
            fill="#aff3ff" opacity="0.35" />
          {/* Top reflection */}
          <path d="M 36 31 C 41 25 57 25 64 31 C 61 38 55 41 50 41 C 45 41 38 38 36 31 Z"
            fill="white" opacity="0.42" />
          {/* Shine dot */}
          <circle cx="37" cy="30" r="3.5" fill="white" opacity="0.28" />
          {/* Rim */}
          <path d="M 30 46 C 30 25 70 25 70 46 C 70 62 50 67 50 67 C 50 67 30 62 30 46 Z"
            fill="none" stroke="#55c8e0" strokeWidth="1.2" opacity="0.5" />
        </>
      )}
    </svg>
  );
}

/* ════════════════════════════════════════════════════════════════════════
   STYLE 3 — NEON OUTLINE
   Body = glowing outline only (no fill). Matches the game's neon theme.
   ════════════════════════════════════════════════════════════════════════ */

function NeonChar({ color, variant, glow }: { color: string; variant: AmongUsVariant; glow: boolean }) {
  const glowFull = rgba(color, 1);
  const id = color.replace('#', 'nc');
  const bodyGlow = glow ? `url(#neon-glow-${id})` : undefined;
  const isImp  = variant === 'impostor';
  const isDead = variant === 'dead';

  // The body path — same as smooth but used as stroke only
  const bodyPath = "M 18 96 L 18 60 C 18 18 82 18 82 60 L 82 96";
  const visorPath = "M 31 46 C 31 26 69 26 69 46 C 69 61 50 66 50 66 C 50 66 31 61 31 46 Z";

  return (
    <svg viewBox="0 0 100 128" xmlns="http://www.w3.org/2000/svg" style={{ display: 'block' }}>
      <defs>
        <filter id={`neon-glow-${id}`} x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur in="SourceGraphic" stdDeviation="3" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <filter id={`neon-glow-sm-${id}`} x="-60%" y="-60%" width="220%" height="220%">
          <feGaussianBlur in="SourceGraphic" stdDeviation="2" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Ground shadow */}
      <ellipse cx="50" cy="125" rx="24" ry="3" fill={rgba(color, 0.18)} />

      {/* Body fill — very dark, translucent */}
      <path d={bodyPath + " Z"} fill={rgba(color, 0.08)} />
      <rect x="18" y="93" width="23" height="25" rx="10" fill={rgba(color, 0.08)} />
      <rect x="59" y="93" width="23" height="25" rx="10" fill={rgba(color, 0.08)} />

      {/* ── Glowing outlines ── */}
      {/* Body */}
      <path d={bodyPath} fill="none" stroke={glowFull} strokeWidth="2.5"
        strokeLinecap="round" filter={bodyGlow} />
      {/* Left leg */}
      <rect x="18" y="93" width="23" height="25" rx="10" fill="none"
        stroke={glowFull} strokeWidth="2.5" filter={bodyGlow} />
      {/* Right leg */}
      <rect x="59" y="93" width="23" height="25" rx="10" fill="none"
        stroke={glowFull} strokeWidth="2.5" filter={bodyGlow} />
      {/* Backpack */}
      <rect x="81" y="52" width="15" height="28" rx="7" fill={rgba(color, 0.1)}
        stroke={glowFull} strokeWidth="2" filter={bodyGlow} />

      {/* ── Visor ── */}
      {isDead ? (
        <>
          <path d={visorPath} fill="rgba(120,220,255,0.12)" stroke="#7ee8ff"
            strokeWidth="2" filter={`url(#neon-glow-sm-${id})`} />
          <g stroke="#7ee8ff" strokeWidth="3.5" strokeLinecap="round"
            filter={`url(#neon-glow-sm-${id})`} opacity="0.9">
            <line x1="36" y1="38" x2="45" y2="48" /><line x1="45" y1="38" x2="36" y2="48" />
            <line x1="55" y1="38" x2="64" y2="48" /><line x1="64" y1="38" x2="55" y2="48" />
          </g>
        </>
      ) : isImp ? (
        <>
          {/* Visor outline — red */}
          <path d={visorPath} fill="rgba(255,0,0,0.1)" stroke="#ff2222"
            strokeWidth="2" filter={`url(#neon-glow-sm-${id})`} />
          {/* Eyes */}
          <ellipse cx="39" cy="44" rx="7" ry="8" fill="rgba(255,0,0,0.2)"
            stroke="#ff1a1a" strokeWidth="2" filter={`url(#neon-glow-sm-${id})`} />
          <ellipse cx="61" cy="44" rx="7" ry="8" fill="rgba(255,0,0,0.2)"
            stroke="#ff1a1a" strokeWidth="2" filter={`url(#neon-glow-sm-${id})`} />
          {/* Angry brows */}
          <path d="M 30 29 L 46 36" stroke="#ff2222" strokeWidth="3" strokeLinecap="round"
            filter={`url(#neon-glow-sm-${id})`} />
          <path d="M 70 29 L 54 36" stroke="#ff2222" strokeWidth="3" strokeLinecap="round"
            filter={`url(#neon-glow-sm-${id})`} />
          {/* Knife outline */}
          <g transform="translate(5,68) rotate(-32)" filter={`url(#neon-glow-sm-${id})`}>
            <polygon points="3,0 8,0 5.5,-26" fill="rgba(255,255,255,0.08)"
              stroke="#ff4444" strokeWidth="1.5" />
            <rect x="1" y="0" width="9" height="4" rx="1.5" fill="none"
              stroke="#ff4444" strokeWidth="1.5" />
            <rect x="2.5" y="4" width="6" height="13" rx="2.5" fill="none"
              stroke="#ff4444" strokeWidth="1.5" />
          </g>
        </>
      ) : (
        <>
          {/* Visor glass */}
          <path d={visorPath} fill="rgba(126,232,255,0.18)" stroke="#7ee8ff"
            strokeWidth="2.2" filter={`url(#neon-glow-sm-${id})`} />
          {/* Shine highlight */}
          <path d="M 38 32 C 42 26 58 26 63 32" fill="none" stroke="rgba(255,255,255,0.7)"
            strokeWidth="2" strokeLinecap="round" />
        </>
      )}
    </svg>
  );
}

/* ════════════════════════════════════════════════════════════════════════
   Main export — picks the right sub-renderer
   ════════════════════════════════════════════════════════════════════════ */

const AmongUsCharacter: React.FC<AmongUsCharacterProps> = ({
  color    = '#132ed2',
  size     = 80,
  variant  = 'crewmate',
  design   = 'smooth',
  className = '',
  glow = true,
}) => {
  const aspectRatio = design === 'pixel' ? 100 / 120 : 100 / 128;
  const h = Math.round(size / aspectRatio);

  return (
    <div
      className={className}
      style={{ width: size, height: h, display: 'inline-block', lineHeight: 0 }}
    >
      {design === 'pixel'  && <PixelChar  color={color} variant={variant} />}
      {design === 'smooth' && <SmoothChar color={color} variant={variant} />}
      {design === 'neon'   && <NeonChar   color={color} variant={variant} glow={glow} />}
    </div>
  );
};

export default AmongUsCharacter;
