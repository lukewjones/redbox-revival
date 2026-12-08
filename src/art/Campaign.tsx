/**
 * Promotional plates. Each is printed on a night-ink ground so it reads as a
 * print laid on the paper section around it.
 */
import { Kiosk, KIOSK } from './Kiosk';
import { Art, Circle, Ellipse, Halftone, Inset, Label, Poly, QrMark, Rect, Rule, Stars, Wordmark } from './primitives';
import type { PosterSpec } from '@/content/types';

type Panels = readonly [PosterSpec, PosterSpec];
const KVIEW = `0 0 ${KIOSK.view.w} ${KIOSK.view.h}`;

export function Billboard({ panels, className }: { panels: Panels; className?: string }) {
  return (
    <Art viewBox="0 20 800 470" className={className}>
      <Rect x={0} y={0} w={800} h={520} ink="ink" />
      <Stars box={{ x: 0, y: 20, w: 800, h: 60 }} count={24} seed={7} />
      <Rect x={0} y={440} w={800} h={80} ink="dusk" />
      <Rule from={[0, 470]} to={[800, 470]} ink="lamp" weight={4} dash="34 26" />
      <Rect x={250} y={350} w={14} h={92} ink="dusk" />
      <Rect x={536} y={350} w={14} h={92} ink="dusk" />
      <Rect x={84} y={90} w={632} h={268} ink="dusk" />
      <Rect x={96} y={102} w={608} h={244} ink="cream" />
      {/* Three lamps on arms over the face, washing its top edge. */}
      {[200, 400, 600].map((x) => (
        <g key={x}>
          <Halftone ink="lamp">
            <Poly points={[[x - 10, 66], [x + 10, 66], [x + 70, 124], [x - 70, 124]]} />
          </Halftone>
          <Rect x={x - 2} y={66} w={4} h={26} ink="dusk" />
          <Rect x={x - 16} y={56} w={32} h={10} r={2} ink="dusk" />
          <Rect x={x - 10} y={66} w={20} h={3} ink="lamp" />
        </g>
      ))}
      <Label x={124} y={190} size={64} ink="ink" anchor="start">
        Pay for the movie.
      </Label>
      <Label x={124} y={258} size={64} ink="ink" anchor="start">
        Not the month.
      </Label>
      <Wordmark x={124} y={286} w={130} />
      <Inset box={{ x: 556, y: 206, w: 132, h: 141 }} viewBox={KVIEW}>
        <Kiosk screen="idle" panels={panels} />
      </Inset>
    </Art>
  );
}

/**
 * The box itself, in 480 × 480, with a QR code on the front. BOX.qr is where
 * the code sits so the promo can scan across it; the popped kernels carry
 * BOX_PARTS.pop so the promo can throw them once a scan succeeds.
 */
export const BOX = { view: 480, qr: { x: 188, y: 310, size: 64 } } as const;
export const BOX_PARTS = { pop: 'box-pop' } as const;

/** Thrown clear of the box, either side. */
const KERNELS: ReadonlyArray<readonly [number, number, number]> = [
  [92, 66, 15],
  [66, 34, 12],
  [112, 22, 10],
  [356, 50, 16],
  [404, 28, 12],
  [342, 14, 10],
];

const WINDOW_KERNELS: ReadonlyArray<readonly [number, number, number]> = [
  [180, 226, 14],
  [204, 216, 16],
  [230, 222, 15],
  [256, 228, 13],
  [192, 244, 13],
  [222, 244, 15],
  [250, 248, 12],
];

export function PopcornBox({ partner, line, className }: { partner: string; line: string; className?: string }) {
  const q = BOX.qr;
  return (
    <Art viewBox={`0 0 ${BOX.view} ${BOX.view}`} className={className}>
      <Rect x={0} y={0} w={480} h={480} ink="ink" />
      <Ellipse cx={240} cy={438} rx={170} ry={16} ink="dusk" />
      {/* Kernels that pop when the code scans */}
      <g className={BOX_PARTS.pop}>
        {KERNELS.map(([cx, cy, r], i) => (
          <Circle key={i} cx={cx} cy={cy} r={r} ink={i % 3 === 0 ? 'lamp' : 'cream'} />
        ))}
      </g>
      {/* Side face and lid */}
      <Poly ink="dusk" points={[[330, 96], [384, 76], [384, 404], [330, 432]]} />
      <Halftone ink="ink">
        <Poly points={[[330, 96], [384, 76], [384, 404], [330, 432]]} />
      </Halftone>
      <Poly ink="paper" points={[[110, 96], [330, 96], [384, 76], [164, 76]]} />
      {/* Front */}
      <Rect x={110} y={96} w={220} h={336} ink="cream" />
      <Rect x={110} y={96} w={220} h={70} ink="red" />
      <Label x={220} y={146} size={40} ink="cream">
        redbox
      </Label>
      <Label x={220} y={186} size={12} ink="ink" face="mono">
        {`× ${partner.toUpperCase()}`}
      </Label>
      <Rect x={150} y={198} w={140} h={70} r={4} ink="dusk" />
      {WINDOW_KERNELS.map(([cx, cy, r], i) => (
        <Circle key={i} cx={cx} cy={cy} r={r} ink={i % 3 === 0 ? 'lamp' : 'cream'} />
      ))}
      <Label x={220} y={296} size={22} ink="ink">
        {line}
      </Label>
      <QrMark x={q.x} y={q.y} size={q.size} seed={2024} />
      <Label x={220} y={398} size={10} ink="ink" face="mono">
        SCAN FOR A FREE MOVIE
      </Label>
    </Art>
  );
}
