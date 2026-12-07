/**
 * The machine. A front elevation drawn once and reused: lit in the lot,
 * dark after 2024, wrapped for the campaign.
 *
 * KIOSK holds the geometry the interactive layer needs to sit exactly over
 * the glass and the slot. Change a number here and both move together.
 */
import type { PosterSpec } from '@/content/types';
import { PosterArt } from './Poster';
import { Circle, Halftone, Label, Rect, Rule, type Box } from './primitives';

export const KIOSK = {
  view: { w: 600, h: 640 },
  screen: { x: 198, y: 166, w: 204, h: 176 },
  slot: { x: 236, y: 432, w: 128, h: 10 },
  /** The area under the slot where a case can emerge. */
  tray: { x: 226, y: 442, w: 148, h: 92 },
} as const satisfies { view: { w: number; h: number }; screen: Box; slot: Box; tray: Box };

/**
 * off: dark, signed out of service. idle: lit, a list in shapes.
 * switchable: both, with the lit and dark parts tagged by KIOSK_PARTS so a
 * section can power the machine on without redrawing it.
 */
export type KioskScreen = 'off' | 'idle' | 'switchable';

export const KIOSK_PARTS = { lit: 'kiosk-lit', dark: 'kiosk-dark' } as const;

export type KioskProps = {
  screen: KioskScreen;
  panels: readonly [PosterSpec, PosterSpec];
  /** Campaign wrap: words on the side panels instead of posters. */
  wrap?: { readonly left: string; readonly right: string };
};

const PANEL_L: Box = { x: 56, y: 160, w: 124, h: 300 };
const PANEL_R: Box = { x: 420, y: 160, w: 124, h: 300 };

function Panel({ box, poster, words }: { box: Box; poster: PosterSpec; words?: string }) {
  const inner: Box = { x: box.x + 6, y: box.y + 6, w: box.w - 12, h: box.h - 12 };
  return (
    <g>
      <Rect {...box} r={4} ink="ink" />
      {words ? (
        <g>
          <Rect {...inner} ink="cream" />
          {words.split(' ').map((word, i) => (
            <Label key={i} x={inner.x + 10} y={inner.y + 40 + i * 36} size={32} ink="ink" anchor="start">
              {word}
            </Label>
          ))}
        </g>
      ) : (
        <PosterArt spec={poster} box={inner} />
      )}
    </g>
  );
}

/** What the glass shows when nobody is driving it: a list, in shapes. */
function IdleScreen({ box }: { box: Box }) {
  const rows = [0, 1, 2, 3];
  return (
    <g>
      <Rect x={box.x + 12} y={box.y + 12} w={box.w * 0.5} h={8} ink="cream" />
      {rows.map((i) => (
        <g key={i}>
          <Rect x={box.x + 12} y={box.y + 36 + i * 30} w={18} h={22} ink="screen" />
          <Rect x={box.x + 38} y={box.y + 40 + i * 30} w={box.w * (0.36 + (i % 2) * 0.12)} h={6} ink="cream" />
          <Rect x={box.x + 38} y={box.y + 50 + i * 30} w={box.w * 0.2} h={4} ink="dusk" />
          <Rect x={box.x + box.w - 46} y={box.y + 42 + i * 30} w={34} h={8} ink={i === 0 ? 'cream' : 'lamp'} />
        </g>
      ))}
    </g>
  );
}

export function Kiosk({ screen, panels, wrap }: KioskProps) {
  const s = KIOSK.screen;
  const t = KIOSK.slot;
  // A switchable machine is drawn dark; its lit parts sit on top, tagged.
  const off = screen !== 'idle';
  return (
    <g>
      {/* Cabinet */}
      <Rect x={32} y={36} w={536} h={28} r={6} ink="red" />
      <Rect x={40} y={60} w={520} h={548} r={8} ink="red" />
      <Rect x={40} y={60} w={520} h={4} ink="ink" />

      {/* Header */}
      <Label x={300} y={124} size={64} ink="cream">
        redbox
      </Label>
      <Rect x={40} y={142} w={520} h={4} ink="ink" />

      <Panel box={PANEL_L} poster={panels[0]} {...(wrap ? { words: wrap.left } : {})} />
      <Panel box={PANEL_R} poster={panels[1]} {...(wrap ? { words: wrap.right } : {})} />

      {/* Screen */}
      <Rect x={s.x - 10} y={s.y - 10} w={s.w + 20} h={s.h + 20} r={8} ink="ink" />
      <Rect x={s.x} y={s.y} w={s.w} h={s.h} r={3} ink={off ? 'dusk' : 'ink'} />
      {screen === 'switchable' ? (
        <g className={KIOSK_PARTS.lit}>
          <Rect x={s.x} y={s.y} w={s.w} h={s.h} r={3} ink="ink" />
          <IdleScreen box={s} />
        </g>
      ) : null}
      {screen === 'idle' ? <IdleScreen box={s} /> : null}
      {screen !== 'idle' ? (
        <g className={screen === 'switchable' ? KIOSK_PARTS.dark : undefined}>
          <g transform={`rotate(-4 ${s.x + s.w / 2} ${s.y + s.h / 2})`}>
            <Rect x={s.x + 34} y={s.y + 58} w={s.w - 68} h={58} ink="cream" />
            <Label x={s.x + s.w / 2} y={s.y + 84} size={15} ink="ink" face="mono">
              OUT OF
            </Label>
            <Label x={s.x + s.w / 2} y={s.y + 104} size={15} ink="ink" face="mono">
              SERVICE
            </Label>
          </g>
        </g>
      ) : null}

      {/* Card reader and speaker */}
      <Rect x={206} y={370} w={70} h={36} r={3} ink="ink" />
      <Rect x={214} y={386} w={54} h={4} ink={off ? 'dusk' : 'lamp'} />
      {screen === 'switchable' ? <Rect x={214} y={386} w={54} h={4} ink="lamp" className={KIOSK_PARTS.lit} /> : null}
      <Halftone ink="ink" fine>
        <Rect x={320} y={370} w={74} h={36} />
      </Halftone>

      {/* Slot */}
      <Rect x={t.x - 10} y={t.y - 10} w={t.w + 20} h={t.h + 20} r={4} ink="ink" />
      <Rect x={t.x} y={t.y} w={t.w} h={t.h} ink={off ? 'dusk' : 'screen'} />
      {screen === 'switchable' ? <Rect x={t.x} y={t.y} w={t.w} h={t.h} ink="screen" className={KIOSK_PARTS.lit} /> : null}
      <Label x={300} y={480} size={12} ink="cream" face="mono">
        RENT · RETURN
      </Label>

      {/* Lower band */}
      {wrap ? (
        <g>
          <Rect x={40} y={500} w={520} h={58} ink="cream" />
          <Label x={300} y={539} size={28} ink="ink">
            Pay for the movie. Not the month.
          </Label>
        </g>
      ) : (
        <g>
          <Rule from={[40, 520]} to={[560, 520]} ink="ink" weight={4} />
          {[120, 300, 480].map((x) => (
            <Circle key={x} cx={x} cy={540} r={4} ink="ink" />
          ))}
        </g>
      )}

      {/* Kick plate and the shaded flank */}
      <Rect x={40} y={566} w={520} h={42} ink="ink" />
      <Rect x={60} y={608} w={40} h={10} ink="ink" />
      <Rect x={500} y={608} w={40} h={10} ink="ink" />
      <Halftone ink="ink">
        <Rect x={532} y={64} w={28} h={502} />
      </Halftone>

      {off ? (
        <g className={screen === 'switchable' ? KIOSK_PARTS.dark : undefined}>
          <Halftone ink="ink" fine>
            <Rect x={32} y={36} w={536} h={572} />
          </Halftone>
        </g>
      ) : null}
    </g>
  );
}

/** The machine on its own, as a standalone drawing. */
export function KioskArt(props: KioskProps & { className?: string }) {
  const { className, ...rest } = props;
  return (
    <svg
      viewBox={`0 0 ${KIOSK.view.w} ${KIOSK.view.h}`}
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <Kiosk {...rest} />
    </svg>
  );
}
