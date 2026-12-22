import { useId } from 'react';

// Advance and pen strokes traced against Allison at 100px, relative to the baseline.
// Separate paths are pen lifts (crossbars, dots, etc.). The mask preserves ink weight.
const alphabet = {
  F: [43.4, 'M17 -27C6 -28 -6 -57 19 -57S80 -32 80 -52', 'M47 -42Q13 3 26 8', 'M18 -14Q32 -25 52 -25'],
  a: [29.2, 'M24 -17C23 -30 -2 1 4 0Q8 2 24 -18Q9 9 28 -4'],
  h: [35.5, 'M10 -16C38 -45 26 -57 13 -25S-4 9 10 -6C25 -29 21 11 36 -3'],
  i: [10.9, 'M19 -31L12 -23', 'M10 -18L3 1'],
  m: [44.2, 'M13 -22L1 0Q24 -24 23 -12T29 -6Q44 -26 40 -12T46 -5'],
  ' ': [17.5],
  M: [107.5, 'M35 -20C60 -46 16 -63 5 -11C-6 32 45 5 78 -54C73 -23 47 40 115 -60Q79 19 107 -2'],
  u: [28.1, 'M14 -21Q-11 18 23 -17Q12 9 28 -2'],
  d: [28.1, 'M25 -16C27 -32 -25 19 19 -4C27 -21 54 -57 38 -33Q17 -10 18 6'],
  K: [77.6, 'M33 -22C59 -60 4 -41 1 -4C-2 28 52 -1 73 -59', 'M101 -56C93 -25 45 -13 51 -25Q61 14 80 -3'],
  n: [33.8, 'M11 -19Q-3 9 6 -2C36 -35 13 13 36 -10'],
  o: [23.6, 'M27 -14C9 -7 8 -19 18 -18C39 -17 -10 16 7 -7Q14 -20 22 -18'],
  r: [19.7, 'M12 -22L2 1Q13 -18 27 -19'],
  G: [48.5, 'M56 -46C82 -93 -13 -13 12 -7Q23 -5 54 -40C43 -1 5 36 12 16Q30 -14 60 -31'],
  f: [18.1, 'M38 -39C44 -87 -16 22 10 2', 'M3 -18L29 -24'],
  W: [82.4, 'M36 -28C-48 42 89 -112 41 -26C20 21 13 24 47 -19Q83 -59 57 -13C44 25 117 -57 86 -50'],
  y: [26.4, 'M11 -25Q-6 14 28 -25C19 14 -5 31 -1 10'],
  p: [27.1, 'M17 -31C0 12 -24 45 -9 13Q13 -30 29 -24Q34 -9 4 0'],
  t: [20.2, 'M27 -40L3 9', 'M2 -16L26 -19'],
  P: [58.2, 'M38 -46Q-4 4 14 6', 'M-5 -29C8 -62 83 -70 67 -35Q56 -22 24 -19'],
  l: [15.4, 'M9 -15L28 -46Q-13 23 15 -2'],
  g: [26.7, 'M27 -20C18 -31 -18 21 27 -23C22 13 -6 34 -1 11'],
  A: [79.7, 'M31 -18C78 -79 -28 -12 -3 11Q18 24 94 -62Q47 22 80 -2', 'M41 -20L87 -26'],
  b: [24.3, 'M9 -19Q41 -64 16 -30L1 3C39 -8 20 -32 4 -4'],
  L: [56.5, 'M13 -28C4 11 97 -65 62 -59Q39 -55 -4 11Q8 -4 44 -5Q53 -6 51 6'],
  e: [19.8, 'M3 -6C32 -19 13 -31 3 -9Q1 6 22 -8'],
  '’': [10.5, 'M13 -33L8 -20'],
  s: [19.2, 'M19 -16C27 -36 -4 -20 10 -7Q13 3 -4 3L18 -2'],
  k: [25.6, 'M13 -21C46 -58 22 -67 -1 6', 'M32 -24L6 -12L24 2'],
  '.': [14.5, 'M10 -4L8 1'],
};

export function InkText({ children, className = '' }) {
  const mask = useId();
  const letters = [...children].map(char => alphabet[char]);
  // Custom project names without a stroke guide still render as regular script.
  if (letters.includes(undefined)) return <span className={className}>{children}</span>;

  let width = 0;
  const strokes = letters.map(([advance, ...paths], index) => {
    const x = width;
    width += advance;
    return (
      <g key={index} transform={`translate(${x} 0)`}>
        {paths.map(d => <path key={d} d={d} pathLength="1" />)}
      </g>
    );
  });

  return (
    <span className={`ink-word ${className}`}>
      <svg width={width / 100 + 'em'} viewBox={`0 -66 ${width} 87`} aria-hidden="true">
        <defs>
          <mask id={mask} maskUnits="userSpaceOnUse" x="-25" y="-90" width={width + 85} height="140"
            fill="none" stroke="white" strokeWidth="12" strokeLinecap="round" strokeLinejoin="round">
            <rect className="ink-base" x="-25" y="-90" width={width + 85} height="140" fill="white" stroke="none" />
            {strokes}
          </mask>
        </defs>
        <text mask={`url(#${mask})`} fill="currentColor" fontSize="100">{children}</text>
      </svg>
      <span className="sr-only">{children}</span>
    </span>
  );
}
