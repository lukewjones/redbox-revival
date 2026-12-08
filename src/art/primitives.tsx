/**
 * The drawing kit. Every illustration on the page is built from these, so
 * they share one line weight, one dot screen and one palette.
 *
 * Rules for anything added here:
 *  - pure: props in, markup out. No state, no effects, no browser APIs.
 *  - flat inks only, through fillOf/strokeOf. No gradients, no blur, no opacity
 *    used as shading. Tone comes from the halftone screen.
 *  - decorative: <Art> is aria-hidden. Meaning lives in the HTML next to it.
 */
import type { ReactNode } from 'react';
import { fillOf, INKS, strokeOf, type Ink } from './palette';

export type Box = { readonly x: number; readonly y: number; readonly w: number; readonly h: number };
type Pt = readonly [number, number];

/** The one stroke weight, in drawing units. */
export const LINE = 2;

function cls(...parts: ReadonlyArray<string | false | undefined>): string | undefined {
  const out = parts.filter(Boolean).join(' ');
  return out === '' ? undefined : out;
}

/* ------------------------------------------------------------------ */
/* Canvas                                                              */
/* ------------------------------------------------------------------ */

export function Art({
  viewBox,
  className,
  children,
  crop = false,
}: {
  viewBox: string;
  className?: string;
  children: ReactNode;
  /**
   * Fill the box and crop the overflow, rather than letterbox. 'ground'
   * keeps the bottom edge planted and crops sky first.
   */
  crop?: boolean | 'ground';
}) {
  const fit = crop === 'ground' ? 'xMidYMax slice' : crop ? 'xMidYMid slice' : 'xMidYMid meet';
  return (
    <svg viewBox={viewBox} className={className} aria-hidden="true" focusable="false" preserveAspectRatio={fit}>
      {children}
    </svg>
  );
}

/** A drawing placed inside another drawing, with its own coordinate space. */
export function Inset({ box, viewBox, children }: { box: Box; viewBox: string; children: ReactNode }) {
  return (
    <svg x={box.x} y={box.y} width={box.w} height={box.h} viewBox={viewBox} overflow="hidden">
      {children}
    </svg>
  );
}

/**
 * The dot screen: one coarse and one fine pattern per ink, rendered once in
 * the document and referenced by id from every drawing. Kept out of
 * display:none, which breaks references.
 */
function dotId(ink: Ink, fine: boolean): string {
  return `rb-dot-${fine ? 'fine-' : ''}${ink}`;
}

export function ArtDefs() {
  return (
    <svg className="art-defs" aria-hidden="true" focusable="false" width="0" height="0">
      <defs>
        {INKS.map((ink) => (
          <pattern
            key={ink}
            id={dotId(ink, false)}
            width="7"
            height="7"
            patternUnits="userSpaceOnUse"
            patternTransform="rotate(30)"
          >
            <circle cx="3.5" cy="3.5" r="1.6" className={fillOf(ink)} />
          </pattern>
        ))}
        {INKS.map((ink) => (
          <pattern
            key={`fine-${ink}`}
            id={dotId(ink, true)}
            width="4"
            height="4"
            patternUnits="userSpaceOnUse"
            patternTransform="rotate(30)"
          >
            <circle cx="2" cy="2" r="0.9" className={fillOf(ink)} />
          </pattern>
        ))}
      </defs>
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Shapes. ink is optional so a shape can take its colour from a group. */
/* ------------------------------------------------------------------ */

type Paint = { ink?: Ink; className?: string };

export function Rect({ x, y, w, h, r, ink, className }: Box & Paint & { r?: number }) {
  return <rect x={x} y={y} width={w} height={h} rx={r} className={cls(ink && fillOf(ink), className)} />;
}

export function Circle({ cx, cy, r, ink, className }: { cx: number; cy: number; r: number } & Paint) {
  return <circle cx={cx} cy={cy} r={r} className={cls(ink && fillOf(ink), className)} />;
}

export function Ellipse({ cx, cy, rx, ry, ink, className }: { cx: number; cy: number; rx: number; ry: number } & Paint) {
  return <ellipse cx={cx} cy={cy} rx={rx} ry={ry} className={cls(ink && fillOf(ink), className)} />;
}

export function Poly({ points, ink, className }: { points: readonly Pt[] } & Paint) {
  return <polygon points={points.map(([x, y]) => `${x},${y}`).join(' ')} className={cls(ink && fillOf(ink), className)} />;
}

export function Shape({ d, ink, className }: { d: string } & Paint) {
  return <path d={d} className={cls(ink && fillOf(ink), className)} />;
}

/** A stroked line. The only place strokes are used. */
export function Rule({
  from,
  to,
  ink,
  weight = LINE,
  dash,
}: {
  from: Pt;
  to: Pt;
  ink: Ink;
  weight?: number;
  dash?: string;
}) {
  return (
    <line
      x1={from[0]}
      y1={from[1]}
      x2={to[0]}
      y2={to[1]}
      className={strokeOf(ink)}
      strokeWidth={weight}
      strokeDasharray={dash}
      strokeLinecap="butt"
    />
  );
}

export function Ring({ cx, cy, r, ink, weight = LINE }: { cx: number; cy: number; r: number; ink: Ink; weight?: number }) {
  return <circle cx={cx} cy={cy} r={r} fill="none" className={strokeOf(ink)} strokeWidth={weight} />;
}

/** Tone without a gradient: whatever is inside is printed as a dot screen. */
export function Halftone({ ink, fine = false, className, children }: { ink: Ink; fine?: boolean; className?: string; children: ReactNode }) {
  return (
    <g fill={`url(#${dotId(ink, fine)})`} className={className}>
      {children}
    </g>
  );
}

/* ------------------------------------------------------------------ */
/* Type inside drawings. Always decorative; the real words are in HTML. */
/* ------------------------------------------------------------------ */

export function Label({
  x,
  y,
  size,
  ink,
  face = 'display',
  anchor = 'middle',
  children,
}: {
  x: number;
  y: number;
  size: number;
  ink: Ink;
  face?: 'display' | 'mono' | 'body';
  anchor?: 'start' | 'middle' | 'end';
  children: ReactNode;
}) {
  return (
    <text x={x} y={y} fontSize={size} textAnchor={anchor} className={cls(fillOf(ink), `art-${face}`)}>
      {children}
    </text>
  );
}

/* ------------------------------------------------------------------ */
/* Recurring objects                                                   */
/* ------------------------------------------------------------------ */

/** Deterministic, so the server and any re-render draw the same sky. */
function seeded(seed: number): () => number {
  let s = seed >>> 0 || 1;
  return () => {
    s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

export function Stars({ box, count, seed, ink = 'cream' }: { box: Box; count: number; seed: number; ink?: Ink }) {
  const next = seeded(seed);
  const stars = Array.from({ length: count }, () => {
    const big = next() < 0.12;
    return { x: Math.round(box.x + next() * box.w), y: Math.round(box.y + next() * box.h), s: big ? 3 : 1.5 };
  });
  return (
    <g className={fillOf(ink)}>
      {stars.map((s, i) => (
        <rect key={i} x={s.x} y={s.y} width={s.s} height={s.s} />
      ))}
    </g>
  );
}

/**
 * A QR-style mark: three finder squares and a seeded field of modules. It is
 * a drawing of a code, not a code; nothing scans it.
 */
export function QrMark({ x, y, size, seed, ink = 'ink', ground = 'cream' }: { x: number; y: number; size: number; seed: number; ink?: Ink; ground?: Ink }) {
  const n = 21;
  const m = size / n;
  const next = seeded(seed);
  const inFinder = (c: number, r: number) => (c < 8 && r < 8) || (c > 12 && r < 8) || (c < 8 && r > 12);
  const modules: Array<readonly [number, number]> = [];
  for (let r = 0; r < n; r++) {
    for (let c = 0; c < n; c++) {
      if (!inFinder(c, r) && next() < 0.48) modules.push([c, r]);
    }
  }
  const finders: Array<readonly [number, number]> = [
    [0, 0],
    [14, 0],
    [0, 14],
  ];
  return (
    <g>
      <Rect x={x - m} y={y - m} w={size + 2 * m} h={size + 2 * m} ink={ground} />
      {finders.map(([c, r]) => (
        <g key={`${c}-${r}`}>
          <Rect x={x + c * m} y={y + r * m} w={7 * m} h={7 * m} ink={ink} />
          <Rect x={x + (c + 1) * m} y={y + (r + 1) * m} w={5 * m} h={5 * m} ink={ground} />
          <Rect x={x + (c + 2) * m} y={y + (r + 2) * m} w={3 * m} h={3 * m} ink={ink} />
        </g>
      ))}
      <g className={fillOf(ink)}>
        {modules.map(([c, r]) => (
          <rect key={`${c}-${r}`} x={x + c * m} y={y + r * m} width={m} height={m} />
        ))}
      </g>
    </g>
  );
}

/** The brand's name in its box. Red is allowed here and almost nowhere else. */
export function Wordmark({ x, y, w }: { x: number; y: number; w: number }) {
  const h = w * 0.3;
  return (
    <g>
      <Rect x={x} y={y} w={w} h={h} r={w * 0.02} ink="red" />
      <Label x={x + w / 2} y={y + h * 0.74} size={h * 0.72} ink="cream">
        redbox
      </Label>
    </g>
  );
}

/**
 * A parking-lot light. `arm` is the signed distance from the post to the
 * centre of the lamp head. The pool and cone carry `lightClass` so a section
 * can switch the light on without redrawing anything.
 */
export function LampPost({
  x,
  top,
  ground,
  reach,
  arm,
  lightClass,
}: {
  x: number;
  top: number;
  ground: number;
  reach: number;
  arm: number;
  lightClass?: string;
}) {
  const headW = 44;
  const centre = x + arm;
  const left = centre - headW / 2;
  const beamTop = top + 14;
  return (
    <g>
      <g className={lightClass}>
        <Halftone ink="lamp">
          <Poly
            points={[
              [left + 6, beamTop],
              [left + headW - 6, beamTop],
              [centre + reach, ground],
              [centre - reach, ground],
            ]}
          />
        </Halftone>
        <Ellipse cx={centre} cy={ground} rx={reach} ry={reach * 0.12} ink="lamp" />
      </g>
      <Rect x={x - 4} y={top} w={8} h={ground - top} ink="ink" />
      <Rect x={Math.min(x, centre)} y={top} w={Math.abs(arm) + 4} h={6} ink="ink" />
      <Rect x={left} y={top - 2} w={headW} h={14} r={3} ink="ink" />
      <Rect x={left + 6} y={top + 10} w={headW - 12} h={4} ink="lamp" className={lightClass} />
    </g>
  );
}

export function Car({ x, y, w, ink = 'ink', flip = false }: { x: number; y: number; w: number; ink?: Ink; flip?: boolean }) {
  const s = w / 200;
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s}) translate(${flip ? -200 : 0} 0)`}>
      <Shape ink={ink} d="M8 54 L14 34 L52 30 L74 8 L138 8 L162 30 L190 36 L196 54 Z" />
      <Shape ink="dusk" d="M80 14 L104 14 L104 30 L64 30 Z M110 14 L134 14 L152 30 L110 30 Z" />
      <Circle cx={50} cy={56} r={14} ink="ink" />
      <Circle cx={156} cy={56} r={14} ink="ink" />
      <Circle cx={50} cy={56} r={5} ink="dusk" />
      <Circle cx={156} cy={56} r={5} ink="dusk" />
    </g>
  );
}

/** A disc in its case, as it comes out of the slot. */
export function DiscCase({ x, y, w, label }: { x: number; y: number; w: number; label?: string }) {
  const h = w * 0.62;
  return (
    <g>
      {/* An ink edge, so the red case reads against the red machine. */}
      <Rect x={x} y={y} w={w} h={h} r={w * 0.04} ink="ink" />
      <Rect x={x + LINE * 1.5} y={y} w={w - LINE * 3} h={h - LINE * 1.5} r={w * 0.03} ink="red" />
      <Rect x={x + w * 0.08} y={y + h * 0.2} w={w * 0.84} h={h * 0.34} ink="cream" />
      <Circle cx={x + w * 0.5} cy={y + h * 0.78} r={h * 0.12} ink="ink" />
      {label ? (
        <Label x={x + w / 2} y={y + h * 0.44} size={h * 0.16} ink="ink" face="mono">
          {label}
        </Label>
      ) : null}
    </g>
  );
}

/** A grocery store front: wall, lit windows, a sign. */
export function Storefront({ box, sign, lit = true }: { box: Box; sign: string; lit?: boolean }) {
  const { x, y, w, h } = box;
  const signH = h * 0.16;
  const winTop = y + signH + h * 0.16;
  const winH = h - (winTop - y) - h * 0.04;
  const doorW = w * 0.12;
  const doorX = x + w * 0.5 - doorW / 2;
  const windows: Box[] = [
    { x: x + w * 0.05, y: winTop, w: doorX - x - w * 0.08, h: winH },
    { x: doorX + doorW + w * 0.03, y: winTop, w: x + w * 0.95 - (doorX + doorW + w * 0.03), h: winH },
  ];
  return (
    <g>
      <Rect x={x} y={y} w={w} h={h} ink="dusk" />
      <Rect x={x - 8} y={y - 10} w={w + 16} h={12} ink="ink" />
      <Rect x={x + w * 0.3} y={y + h * 0.05} w={w * 0.4} h={signH} ink="ink" />
      <Label x={x + w / 2} y={y + h * 0.05 + signH * 0.76} size={signH * 0.66} ink={lit ? 'lamp' : 'dusk'}>
        {sign}
      </Label>
      {windows.map((b, i) => (
        <g key={i}>
          <Rect {...b} ink="ink" />
          {lit ? (
            <Halftone ink="lamp">
              <Rect x={b.x} y={b.y} w={b.w} h={b.h} />
            </Halftone>
          ) : null}
          {Array.from({ length: Math.max(1, Math.floor(b.w / 70)) }, (_, k) => (
            <Rect key={k} x={b.x + ((k + 1) * b.w) / (Math.floor(b.w / 70) + 1) - 2} y={b.y} w={4} h={b.h} ink="dusk" />
          ))}
        </g>
      ))}
      <Rect x={doorX} y={winTop - h * 0.04} w={doorW} h={h - (winTop - y) + h * 0.04} ink={lit ? 'lamp' : 'ink'} />
      <Rect x={doorX + doorW / 2 - 1.5} y={winTop - h * 0.04} w={3} h={h - (winTop - y) + h * 0.04} ink="dusk" />
    </g>
  );
}

/** Painted bays on asphalt, seen at a slight angle. */
export function ParkingLines({ y, from, to, gap, depth }: { y: number; from: number; to: number; gap: number; depth: number }) {
  const count = Math.floor((to - from) / gap) + 1;
  return (
    <g>
      {Array.from({ length: count }, (_, i) => {
        const x = from + i * gap;
        return <Rule key={i} from={[x, y]} to={[x - depth * 0.35, y + depth]} ink="cream" weight={3} />;
      })}
    </g>
  );
}
