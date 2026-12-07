/**
 * Poster art for the invented catalog. Every motif is drawn in the same
 * 100 × 150 space from the shared primitives, in three art inks — never red.
 */
import type { PosterSpec } from '@/content/types';
import { Circle, Ellipse, Halftone, Inset, Label, Poly, Rect, Ring, Rule, Shape, type Box } from './primitives';

function Motif({ spec }: { spec: PosterSpec }) {
  const { figure: f, accent: a, ground: g } = spec;
  switch (spec.motif) {
    case 'lake':
      return (
        <g>
          <Circle cx={68} cy={46} r={14} ink={a} />
          <Rect x={0} y={84} w={100} h={66} ink={f} />
          <Halftone ink={g}>
            <Rect x={0} y={92} w={100} h={58} />
          </Halftone>
          <Poly ink={g} points={[[18, 84], [30, 70], [42, 84]]} />
          <Rect x={22} y={84} w={16} h={6} ink={g} />
          {[100, 112, 124].map((y) => (
            <Rule key={y} from={[20 + (y % 3) * 10, y]} to={[80 - (y % 2) * 12, y]} ink={a} />
          ))}
        </g>
      );
    case 'comet':
      return (
        <g>
          <Poly ink={a} points={[[90, 10], [96, 16], [40, 66], [34, 60]]} />
          <Circle cx={36} cy={64} r={9} ink={f} />
          <Halftone ink={f}>
            <Rect x={0} y={104} w={100} h={46} />
          </Halftone>
          {[110, 120, 130, 140].map((y, i) => (
            <Rule key={y} from={[0, y]} to={[100, y - 4 + i]} ink={f} />
          ))}
        </g>
      );
    case 'aisle':
      return (
        <g>
          <Poly ink={f} points={[[0, 20], [40, 62], [40, 104], [0, 150]]} />
          <Poly ink={f} points={[[100, 20], [60, 62], [60, 104], [100, 150]]} />
          <Rect x={44} y={66} w={12} h={36} ink={a} />
          {[40, 70, 100, 130].map((y) => (
            <Rule key={y} from={[0, y]} to={[38, 62 + (y - 40) * 0.42]} ink={g} />
          ))}
          {[40, 70, 100, 130].map((y) => (
            <Rule key={`r${y}`} from={[100, y]} to={[62, 62 + (y - 40) * 0.42]} ink={g} />
          ))}
        </g>
      );
    case 'moth':
      return (
        <g>
          <Halftone ink={a}>
            <Circle cx={50} cy={40} r={34} />
          </Halftone>
          <Circle cx={50} cy={40} r={12} ink={a} />
          <Shape ink={f} d="M50 78 C30 58 6 64 10 88 C14 108 36 104 50 92 Z" />
          <Shape ink={f} d="M50 78 C70 58 94 64 90 88 C86 108 64 104 50 92 Z" />
          <Shape ink={f} d="M50 92 C38 100 26 118 36 124 C44 128 48 112 50 104 Z" />
          <Shape ink={f} d="M50 92 C62 100 74 118 64 124 C56 128 52 112 50 104 Z" />
          <Rect x={48} y={74} w={4} h={36} ink={g} />
        </g>
      );
    case 'motel':
      return (
        <g>
          <Rect x={8} y={88} w={84} h={50} ink={f} />
          {[16, 32, 48, 64, 80].map((x) => (
            <Rect key={x} x={x} y={100} w={8} h={12} ink={g} />
          ))}
          <Rect x={70} y={30} w={4} h={58} ink={f} />
          <Circle cx={72} cy={30} r={16} ink={a} />
          <Circle cx={78} cy={26} r={13} ink={g} />
          <Rect x={0} y={138} w={100} h={12} ink={a} />
        </g>
      );
    case 'wheel':
      return (
        <g>
          <Ring cx={50} cy={62} r={38} ink={f} weight={4} />
          {[0, 30, 60, 90, 120, 150].map((deg) => {
            const r = (deg * Math.PI) / 180;
            const dx = Math.cos(r) * 38;
            const dy = Math.sin(r) * 38;
            return <Rule key={deg} from={[50 - dx, 62 - dy]} to={[50 + dx, 62 + dy]} ink={f} />;
          })}
          {[0, 60, 120, 180, 240, 300].map((deg) => {
            const r = (deg * Math.PI) / 180;
            return <Rect key={deg} x={50 + Math.cos(r) * 38 - 5} y={62 + Math.sin(r) * 38} w={10} h={8} ink={a} />;
          })}
          <Poly ink={f} points={[[50, 62], [30, 140], [36, 140], [50, 80], [64, 140], [70, 140]]} />
          <Rect x={0} y={140} w={100} h={10} ink={f} />
        </g>
      );
    case 'tower':
      return (
        <g>
          {[18, 30, 42].map((r) => (
            <Ring key={r} cx={50} cy={34} r={r} ink={a} weight={2} />
          ))}
          <Rect x={0} y={0} w={100} h={34} ink={g} />
          <Circle cx={50} cy={34} r={4} ink={a} />
          <Poly ink={f} points={[[50, 36], [72, 140], [66, 140], [50, 60], [34, 140], [28, 140]]} />
          {[70, 90, 110, 130].map((y) => {
            const half = 6 + (y - 50) * 0.21;
            return <Rule key={y} from={[50 - half, y]} to={[50 + half, y]} ink={f} />;
          })}
          <Rect x={0} y={140} w={100} h={10} ink={f} />
        </g>
      );
    case 'moon':
      return (
        <g>
          <Circle cx={50} cy={58} r={30} ink={f} />
          <Rect x={0} y={96} w={100} h={54} ink={a} />
          <Halftone ink={g}>
            <Rect x={0} y={96} w={100} h={54} />
          </Halftone>
          {[104, 116, 128].map((y, i) => (
            <Rect key={y} x={34 + i * 4} y={y} w={32 - i * 8} h={3} ink={f} />
          ))}
          <Poly ink={g} points={[[14, 96], [30, 96], [26, 102], [18, 102]]} />
        </g>
      );
    case 'curtain':
      return (
        <g>
          <Halftone ink={a}>
            <Ellipse cx={50} cy={120} rx={30} ry={10} />
          </Halftone>
          <Ellipse cx={50} cy={120} rx={14} ry={5} ink={a} />
          <Shape ink={f} d="M0 0 L46 0 C40 40 30 90 20 150 L0 150 Z" />
          <Shape ink={f} d="M100 0 L54 0 C60 40 70 90 80 150 L100 150 Z" />
          <Rect x={0} y={0} w={100} h={12} ink={f} />
          <Rect x={46} y={92} w={8} h={24} ink={g === 'ink' ? 'cream' : 'ink'} />
        </g>
      );
    case 'road':
      return (
        <g>
          <Circle cx={50} cy={74} r={22} ink={a} />
          <Rect x={0} y={74} w={100} h={76} ink={g} />
          <Poly ink={f} points={[[46, 74], [54, 74], [96, 150], [4, 150]]} />
          {[82, 96, 116, 140].map((y, i) => (
            <Rect key={y} x={49 - i} y={y} w={2 + i * 2} h={4 + i * 3} ink={a} />
          ))}
        </g>
      );
    case 'lantern':
      return (
        <g>
          <Shape ink={a} d="M0 30 Q50 56 100 30 L100 32 Q50 58 0 32 Z" />
          {[22, 50, 78].map((x, i) => (
            <g key={x}>
              <Ellipse cx={x} cy={52 + (i === 1 ? 8 : 0)} rx={9} ry={12} ink={f} />
              <Rect x={x - 5} y={38 + (i === 1 ? 8 : 0)} w={10} h={3} ink={a} />
            </g>
          ))}
          <Poly ink={a} points={[[0, 150], [0, 110], [18, 96], [36, 110], [36, 150]]} />
          <Poly ink={a} points={[[56, 150], [56, 104], [78, 88], [100, 104], [100, 150]]} />
          <Rect x={70} y={116} w={10} h={12} ink={f} />
        </g>
      );
    case 'snow':
      return (
        <g>
          <Shape ink={f} d="M0 110 Q40 84 100 104 L100 150 L0 150 Z" />
          <Rect x={58} y={80} w={24} h={20} ink={a} />
          <Poly ink={a} points={[[54, 82], [70, 66], [86, 82]]} />
          <Rect x={66} y={88} w={6} h={6} ink={f} />
          <Halftone ink={f}>
            <Rect x={0} y={0} w={100} h={84} />
          </Halftone>
        </g>
      );
  }
}

/** Bare art, for the side panels of the machine. */
export function PosterArt({ spec, box }: { spec: PosterSpec; box: Box }) {
  return (
    <Inset box={box} viewBox="0 0 100 150">
      <Rect x={0} y={0} w={100} h={150} ink={spec.ground} />
      <Motif spec={spec} />
    </Inset>
  );
}

/** A one-sheet: the art, the title, and the brand band carrying the price. */
export function OneSheet({ spec, title, price, flag }: { spec: PosterSpec; title: string; price: string; flag: string }) {
  return (
    <svg viewBox="0 0 200 300" aria-hidden="true" focusable="false">
      <Rect x={0} y={0} w={200} h={300} ink={spec.ground} />
      <Inset box={{ x: 0, y: 0, w: 200, h: 236 }} viewBox="0 22 100 118">
        <Motif spec={spec} />
      </Inset>
      <Rect x={0} y={232} w={200} h={68} ink="red" />
      <Label x={14} y={258} size={20} ink="cream" anchor="start">
        {title}
      </Label>
      <Label x={14} y={284} size={11} ink="cream" anchor="start" face="mono">
        {`${(flag.split(' ')[0] ?? flag).toUpperCase()} · ${price}`}
      </Label>
      <Label x={186} y={284} size={13} ink="cream" anchor="end">
        redbox
      </Label>
    </svg>
  );
}
