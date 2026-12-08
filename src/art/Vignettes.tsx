/**
 * Three small scenes for the one Redbox to stand in: the store at night, the
 * living room, the couch. All share one frame (960 × 660) and one floor line
 * (GROUND), so whatever device stands in front of them stands on the floor.
 */
import { Art, Circle, Ellipse, Halftone, LampPost, Poly, Rect, Rule, Shape, Stars } from './primitives';

export const VIGNETTE = { w: 960, h: 660, ground: 580 } as const;
const G = VIGNETTE.ground;
const VIEW = `0 0 ${VIGNETTE.w} ${VIGNETTE.h}`;

/** By the door of the store, under the lot's light. */
export function LotScene({ className }: { className?: string }) {
  return (
    <Art viewBox={VIEW} className={className} crop>
      <Rect x={0} y={0} w={960} h={660} ink="ink" />
      <Stars box={{ x: 0, y: 0, w: 960, h: 110 }} count={26} seed={44} />
      <Rect x={0} y={112} w={960} h={10} ink="ink" />
      <Rect x={0} y={122} w={960} h={G - 122} ink="dusk" />
      {[40, 690].map((x) => (
        <g key={x}>
          <Rect x={x} y={230} w={230} h={G - 250} ink="ink" />
          <Halftone ink="lamp">
            <Rect x={x} y={230} w={230} h={G - 250} />
          </Halftone>
          <Rect x={x + 113} y={230} w={4} h={G - 250} ink="dusk" />
        </g>
      ))}
      <Rect x={0} y={G} w={960} h={660 - G} ink="ink" />
      <Rect x={0} y={G - 2} w={960} h={5} ink="cream" />
      <Rule from={[0, 628]} to={[960, 628]} ink="dusk" weight={4} dash="46 34" />
      <LampPost x={920} top={30} ground={G + 4} reach={250} arm={-440} />
    </Art>
  );
}

/** A living room: a window on the night, a floor lamp, a rug. */
export function LivingScene({ className }: { className?: string }) {
  return (
    <Art viewBox={VIEW} className={className} crop>
      <Rect x={0} y={0} w={960} h={660} ink="dusk" />
      {/* Window */}
      <Rect x={52} y={96} w={186} h={246} ink="ink" />
      <Stars box={{ x: 64, y: 108, w: 162, h: 222 }} count={12} seed={9} />
      <Circle cx={184} cy={156} r={22} ink="lamp" />
      <Rect x={143} y={96} w={4} h={246} ink="dusk" />
      <Rect x={52} y={217} w={186} h={4} ink="dusk" />
      <Rect x={40} y={342} w={210} h={10} ink="ink" />
      {/* Floor lamp, lit */}
      <Halftone ink="lamp">
        <Poly points={[[832, 160], [892, 160], [960, G], [764, G]]} />
      </Halftone>
      <Rect x={859} y={150} w={6} h={G - 150} ink="ink" />
      <Poly ink="lamp" points={[[828, 100], [896, 100], [908, 156], [816, 156]]} />
      <Rect x={836} y={G - 8} w={52} h={8} ink="ink" />
      {/* Floor and rug */}
      <Rect x={0} y={G} w={960} h={660 - G} ink="ink" />
      <Ellipse cx={480} cy={618} rx={380} ry={26} ink="dusk" />
    </Art>
  );
}

const BOWL: ReadonlyArray<readonly [number, number, number]> = [
  [742, 466, 11],
  [760, 458, 12],
  [778, 464, 11],
  [752, 450, 9],
  [770, 446, 9],
];

/** Movie night on the couch: cushions, a blanket, popcorn within reach. */
export function CouchScene({ className }: { className?: string }) {
  return (
    <Art viewBox={VIEW} className={className} crop>
      <Rect x={0} y={0} w={960} h={660} ink="dusk" />
      {/* String of lights along the wall */}
      <Shape ink="ink" d="M0 70 Q240 120 480 80 T960 76 L960 80 Q720 84 480 84 Q240 124 0 74 Z" />
      {[60, 170, 280, 390, 500, 610, 720, 830, 920].map((x, i) => (
        <Circle key={x} cx={x} cy={i % 2 ? 98 : 92} r={7} ink="lamp" />
      ))}
      {/* Sofa */}
      <Rect x={120} y={300} w={720} h={210} r={30} ink="ink" />
      <Rect x={170} y={330} w={300} h={150} r={22} ink="dusk" />
      <Rect x={490} y={330} w={300} h={150} r={22} ink="dusk" />
      <Rect x={70} y={420} w={110} h={G - 420} r={26} ink="ink" />
      <Rect x={780} y={420} w={110} h={G - 420} r={26} ink="ink" />
      <Rect x={150} y={480} w={660} h={G - 480} r={16} ink="ink" />
      {/* Throw cushion and blanket */}
      <g transform="rotate(-10 230 450)">
        <Rect x={190} y={410} w={84} h={84} r={14} ink="screen" />
      </g>
      <Poly ink="lamp" points={[[760, 420], [890, 420], [900, 560], [820, 540], [790, 500]]} />
      <Halftone ink="ink">
        <Poly points={[[760, 420], [890, 420], [900, 560], [820, 540], [790, 500]]} />
      </Halftone>
      {/* Popcorn, in the brand's bowl */}
      {BOWL.map(([cx, cy, r], i) => (
        <Circle key={i} cx={cx} cy={cy} r={r} ink={i % 2 ? 'lamp' : 'cream'} />
      ))}
      <Shape ink="red" d="M726 468 L796 468 L786 500 L736 500 Z" />
      {/* Floor */}
      <Rect x={0} y={G} w={960} h={660 - G} ink="ink" />
      <Ellipse cx={480} cy={624} rx={400} ry={22} ink="dusk" />
    </Art>
  );
}
