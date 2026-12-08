/**
 * The opening picture: the lot at night, the store, the machine by the door.
 */
import { Kiosk, KIOSK } from './Kiosk';
import { Art, Car, Inset, LampPost, ParkingLines, Rect, Stars, Storefront } from './primitives';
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
