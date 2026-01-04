import * as React from 'react';

type BoardVariant = 'minimal' | 'luxe';

type HexSpiralBoardProps = {
  variant: BoardVariant;
  tileCount?: number;
  className?: string;
};

type Axial = { q: number; r: number };

const SQRT3 = Math.sqrt(3);

function axialToPixel(ax: Axial, size: number) {
  // Pointy-top axial
  const x = size * SQRT3 * (ax.q + ax.r / 2);
  const y = size * 1.5 * ax.r;
  return { x, y };
}

function hexPoints(cx: number, cy: number, size: number) {
  // Pointy-top; start at -30deg for nicer horizontal edges.
  const pts: string[] = [];
  for (let i = 0; i < 6; i++) {
    const angle = (Math.PI / 180) * (60 * i - 30);
    const x = cx + size * Math.cos(angle);
    const y = cy + size * Math.sin(angle);
    pts.push(`${x.toFixed(2)},${y.toFixed(2)}`);
  }
  return pts.join(' ');
}

function axialAdd(a: Axial, b: Axial): Axial {
  return { q: a.q + b.q, r: a.r + b.r };
}

function axialScale(a: Axial, k: number): Axial {
  return { q: a.q * k, r: a.r * k };
}

function generateSpiralAxials(countExcludingCenter: number): Axial[] {
  // Standard outward spiral from center, then reverse so numbering goes from outer ring inward.
  // Directions for axial coords (pointy-top).
  const dirs: Axial[] = [
    { q: 1, r: 0 },
    { q: 1, r: -1 },
    { q: 0, r: -1 },
    { q: -1, r: 0 },
    { q: -1, r: 1 },
    { q: 0, r: 1 }
  ];

  const out: Axial[] = [];
  let radius = 1;

  while (out.length < countExcludingCenter) {
    // Start at "south-west" corner of the ring for a pleasing bottom-ish start when reversed.
    // For pointy-top axial, choose start = dir[4] * radius.
    let hex = axialScale(dirs[4], radius);

    for (let side = 0; side < 6; side++) {
      for (let step = 0; step < radius; step++) {
        if (out.length >= countExcludingCenter) break;
        out.push(hex);
        hex = axialAdd(hex, dirs[side]);
      }
    }

    radius++;
  }

  return out.reverse();
}

export function HexSpiralBoard({ variant, tileCount = 92, className }: HexSpiralBoardProps) {
  const size = 26; // hex radius in px (SVG units)
  const padding = 44;
  const view = 900;
  const center = view / 2;

  const tiles = React.useMemo(() => generateSpiralAxials(tileCount), [tileCount]);

  return (
    <div className={className}>
      <svg
        viewBox={`0 0 ${view} ${view}`}
        width="100%"
        height="100%"
        role="img"
        aria-label="Hex spiral game board"
        className={variant === 'minimal' ? 'hex-board hex-board--minimal' : 'hex-board hex-board--luxe'}
      >
        <defs>
          <radialGradient id="boardBg" cx="50%" cy="45%" r="70%">
            <stop offset="0%" stopColor="var(--color-slate-800)" stopOpacity="0.22" />
            <stop offset="65%" stopColor="var(--color-slate-950)" stopOpacity="0.65" />
            <stop offset="100%" stopColor="var(--color-slate-950)" stopOpacity="0.92" />
          </radialGradient>

          <filter id="softShadow" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="10" stdDeviation="14" floodColor="var(--color-slate-950)" floodOpacity="0.55" />
          </filter>

          <filter id="tileLift" x="-30%" y="-30%" width="160%" height="160%">
            <feDropShadow dx="0" dy="2" stdDeviation="1.2" floodColor="var(--color-slate-950)" floodOpacity="0.50" />
          </filter>

          <linearGradient id="luxeTile" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--color-slate-800)" stopOpacity="0.36" />
            <stop offset="100%" stopColor="var(--color-slate-950)" stopOpacity="0.55" />
          </linearGradient>

          <linearGradient id="luxeRim" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="var(--color-amber-500)" stopOpacity="0.55" />
            <stop offset="100%" stopColor="var(--color-amber-500)" stopOpacity="0.22" />
          </linearGradient>
        </defs>

        {/* Background */}
        <rect x="0" y="0" width={view} height={view} fill="url(#boardBg)" />

        {/* Outer frame (keeps palette, adds pro finish) */}
        <g filter={variant === 'luxe' ? 'url(#softShadow)' : undefined}>
          <rect
            x={padding}
            y={padding}
            width={view - padding * 2}
            height={view - padding * 2}
            rx="34"
            fill="transparent"
            stroke="var(--color-amber-500)"
            strokeOpacity={variant === 'luxe' ? 0.26 : 0.18}
            strokeWidth={variant === 'luxe' ? 2 : 1}
          />
        </g>

        {/* Tiles */}
        <g transform={`translate(${center},${center})`}>
          {tiles.map((ax, idx) => {
            const n = idx + 1;
            const { x, y } = axialToPixel(ax, size);

            const isMilestone = n % 10 === 0;
            const isStart = n === 1;

            const tileFill =
              variant === 'luxe'
                ? isMilestone
                  ? 'url(#luxeTile)'
                  : 'rgba(19, 43, 61, 0.55)'
                : isMilestone
                  ? 'rgba(45, 74, 94, 0.35)'
                  : 'rgba(19, 43, 61, 0.45)';

            const stroke = variant === 'luxe' ? 'url(#luxeRim)' : 'var(--color-amber-500)';
            const strokeOpacity = variant === 'luxe' ? 0.28 : 0.22;
            const strokeWidth = variant === 'luxe' ? 1.6 : 1.1;

            return (
              <g key={`${ax.q},${ax.r}`}
                filter={variant === 'luxe' ? 'url(#tileLift)' : undefined}
              >
                <polygon
                  points={hexPoints(x, y, size)}
                  fill={tileFill}
                  stroke={stroke}
                  strokeOpacity={strokeOpacity}
                  strokeWidth={strokeWidth}
                />

                {/* Start marker as consistent badge-like ring */}
                {isStart && (
                  <polygon
                    points={hexPoints(x, y, size - 4)}
                    fill="transparent"
                    stroke="var(--color-amber-500)"
                    strokeOpacity={variant === 'luxe' ? 0.55 : 0.45}
                    strokeWidth={variant === 'luxe' ? 2 : 1.6}
                  />
                )}

                {/* Numbers */}
                <text
                  x={x}
                  y={y + 1}
                  textAnchor="middle"
                  dominantBaseline="middle"
                  fill={variant === 'luxe' ? 'rgba(245,245,245,0.92)' : 'rgba(245,245,245,0.88)'}
                  fontSize={12}
                  fontWeight={600}
                  style={{ fontVariantNumeric: 'tabular-nums' } as React.CSSProperties}
                >
                  {n}
                </text>

                {/* Optional START label (kept minimal, avoids clutter) */}
                {isStart && (
                  <text
                    x={x}
                    y={y + 18}
                    textAnchor="middle"
                    dominantBaseline="middle"
                    fill="rgba(201, 162, 77, 0.95)"
                    fontSize={9}
                    fontWeight={700}
                    letterSpacing="0.16em"
                  >
                    START
                  </text>
                )}
              </g>
            );
          })}

          {/* Center "META" tile */}
          <g filter={variant === 'luxe' ? 'url(#tileLift)' : undefined}>
            <polygon
              points={hexPoints(0, 0, size + 4)}
              fill={variant === 'luxe' ? 'rgba(19, 43, 61, 0.70)' : 'rgba(19, 43, 61, 0.55)'}
              stroke="var(--color-amber-500)"
              strokeOpacity={variant === 'luxe' ? 0.45 : 0.35}
              strokeWidth={variant === 'luxe' ? 2.2 : 1.6}
            />
            <text
              x={0}
              y={1}
              textAnchor="middle"
              dominantBaseline="middle"
              fill="rgba(201, 162, 77, 0.98)"
              fontSize={14}
              fontWeight={800}
              letterSpacing="0.18em"
            >
              META
            </text>
          </g>
        </g>
      </svg>
    </div>
  );
}
