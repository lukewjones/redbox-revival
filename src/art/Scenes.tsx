/**
 * Whole scenes, composed from primitives: the lot at night, the wall behind
 * the machine, the light above it.
 */
import { Kiosk, KIOSK, KIOSK_PARTS } from './Kiosk';
import { Art, Car, Halftone, Inset, LampPost, ParkingLines, Rect, Rule, Stars, Storefront } from './primitives';
import type { PosterSpec } from '@/content/types';

type Panels = readonly [PosterSpec, PosterSpec];

/** The opening picture: a grocery store, a lot, one red machine by the door. */
export function NightLot({ panels, className }: { panels: Panels; className?: string }) {
  const ground = 560;
  const kioskH = 200;
  const kioskW = (kioskH * KIOSK.view.w) / KIOSK.view.h;
  return (
    <Art viewBox="0 0 1600 760" className={className} crop="ground">
      <Stars box={{ x: 0, y: 0, w: 1600, h: 280 }} count={90} seed={2002} />
      <Storefront box={{ x: 360, y: 300, w: 900, h: ground - 300 }} sign="MARKET" />
      <Rect x={0} y={ground} w={1600} h={200} ink="dusk" />
      <Rect x={0} y={ground} w={1600} h={6} ink="cream" />
      <ParkingLines y={ground + 50} from={60} to={1560} gap={160} depth={140} />
      <LampPost x={1180} top={250} ground={ground + 4} reach={150} arm={-128} lightClass="lamp-flicker" />
      <LampPost x={220} top={300} ground={ground + 30} reach={90} arm={64} lightClass="lamp-flicker lamp-late" />
      <Inset box={{ x: 960, y: ground - kioskH + 6, w: kioskW, h: kioskH }} viewBox={`0 0 ${KIOSK.view.w} ${KIOSK.view.h}`}>
        <Kiosk screen="idle" panels={panels} />
      </Inset>
      <Car x={120} y={ground + 60} w={260} />
      <Car x={1300} y={ground + 74} w={250} flip />
      <Car x={560} y={ground + 96} w={240} ink="ink" flip />
    </Art>
  );
}

/** The wall and the asphalt behind the machine in the long hold. */
export function MachineBackdrop({ className }: { className?: string }) {
  return (
    <Art viewBox="0 0 1200 800" className={className} crop>
      <Stars box={{ x: 0, y: 0, w: 1200, h: 160 }} count={30} seed={48} />
      <Rect x={-20} y={170} w={1240} h={470} ink="dusk" />
      <Rect x={-20} y={160} w={1240} h={14} ink="ink" />
      <Rect x={80} y={300} w={260} h={300} ink="ink" />
      <Halftone ink="lamp">
        <Rect x={80} y={300} w={260} h={300} />
      </Halftone>
      <Rect x={206} y={300} w={6} h={300} ink="dusk" />
      <Rect x={880} y={300} w={240} h={300} ink="ink" />
      <Halftone ink="lamp" fine>
        <Rect x={880} y={300} w={240} h={300} />
      </Halftone>
      <Rect x={-20} y={640} w={1240} h={180} ink="ink" />
      <Rect x={-20} y={640} w={1240} h={6} ink="cream" />
      <Rule from={[-20, 720]} to={[1220, 720]} ink="dusk" weight={3} dash="40 30" />
    </Art>
  );
}

/**
 * The light over the machine. Drawn in the machine's own units so it scales
 * with it; the lit parts carry `lightClass` so the hold can switch them.
 */
export const RIG = {
  w: KIOSK.view.w + 200,
  h: KIOSK.view.h + 300,
  /** Where the machine sits inside the rig. */
  kiosk: { x: 100, y: 300 },
} as const;

export function LampRig({ lightClass, className }: { lightClass: string; className?: string }) {
  return (
    <Art viewBox={`0 0 ${RIG.w} ${RIG.h}`} className={className}>
      <LampPost x={RIG.w - 30} top={30} ground={RIG.h - 16} reach={340} arm={-(RIG.w / 2 - 30)} lightClass={lightClass} />
    </Art>
  );
}

/**
 * The machine by the door, drawn dark with its lit parts tagged, so the
 * section around it can switch the whole scene back on.
 */
export function PowerScene({ panels, className }: { panels: Panels; className?: string }) {
  return (
    <Art viewBox="0 0 800 820" className={className}>
      <Rect x={0} y={0} w={800} h={820} ink="ink" />
      <Stars box={{ x: 0, y: 0, w: 800, h: 50 }} count={14} seed={24} />
      <Rect x={0} y={60} w={800} h={600} ink="dusk" />
      <Rect x={40} y={200} w={160} h={460} ink="ink" />
      <g className={KIOSK_PARTS.lit}>
        <Rect x={40} y={200} w={160} h={460} ink="lamp" />
        <Rect x={118} y={200} w={4} h={460} ink="dusk" />
      </g>
      <Rect x={0} y={660} w={800} h={160} ink="ink" />
      <Rect x={0} y={660} w={800} h={5} ink="cream" />
      <LampPost x={760} top={90} ground={700} reach={250} arm={-305} lightClass={KIOSK_PARTS.lit} />
      <Inset box={{ x: 230, y: 210, w: 450, h: 480 }} viewBox={`0 0 ${KIOSK.view.w} ${KIOSK.view.h}`}>
        <Kiosk screen="switchable" panels={panels} />
      </Inset>
    </Art>
  );
}
