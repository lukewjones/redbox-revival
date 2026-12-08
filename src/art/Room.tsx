/**
 * A living room at night: a TV on a low cabinet, a floor lamp, a bowl of
 * popcorn. The TV's glass is left blank for the live layer to fill, and ROOM
 * holds its geometry so that layer can sit exactly over it.
 */
import { Art, Circle, Ellipse, Halftone, Poly, Rect, Shape, type Box } from './primitives';

export const ROOM = {
  view: { w: 800, h: 560 },
  tv: { x: 134, y: 84, w: 452, h: 262 },
} as const satisfies { view: { w: number; h: number }; tv: Box };

const KERNELS: ReadonlyArray<readonly [number, number, number]> = [
  [536, 374, 9],
  [552, 368, 10],
  [568, 372, 9],
  [544, 362, 8],
  [560, 358, 8],
];

export function LivingRoom({ className }: { className?: string }) {
  const t = ROOM.tv;
  return (
    <Art viewBox={`0 0 ${ROOM.view.w} ${ROOM.view.h}`} className={className}>
      <Rect x={0} y={0} w={800} h={560} ink="dusk" />
      {/* Floor lamp, lit */}
      <Halftone ink="lamp">
        <Poly points={[[30, 96], [94, 96], [150, 500], [-26, 500]]} />
      </Halftone>
      <Rect x={58} y={120} w={6} h={380} ink="ink" />
      <Poly ink="lamp" points={[[34, 70], [90, 70], [100, 112], [24, 112]]} />
      <Rect x={40} y={494} w={42} h={8} ink="ink" />
      {/* TV */}
      <Rect x={t.x - 14} y={t.y - 14} w={t.w + 28} h={t.h + 28} r={8} ink="ink" />
      <Rect x={t.x} y={t.y} w={t.w} h={t.h} ink="ink" />
      <Rect x={340} y={t.y + t.h + 14} w={40} h={34} ink="ink" />
      <Rect x={280} y={t.y + t.h + 46} w={160} h={10} ink="ink" />
      {/* Cabinet */}
      <Rect x={90} y={402} w={540} h={98} ink="ink" />
      <Rect x={359} y={414} w={2} h={74} ink="dusk" />
      <Rect x={330} y={446} w={14} h={4} ink="dusk" />
      <Rect x={376} y={446} w={14} h={4} ink="dusk" />
      {/* Popcorn, in the brand's bowl */}
      {KERNELS.map(([cx, cy, r], i) => (
        <Circle key={i} cx={cx} cy={cy} r={r} ink={i % 2 ? 'lamp' : 'cream'} />
      ))}
      <Shape ink="red" d="M520 372 L584 372 L576 402 L528 402 Z" />
      {/* Floor */}
      <Rect x={0} y={500} w={800} h={60} ink="ink" />
      <Ellipse cx={360} cy={530} rx={250} ry={16} ink="dusk" />
    </Art>
  );
}
