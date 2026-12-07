import { TIERS, TITLES, titleBySlug } from '@/content/data';
import type { PosterSpec } from '@/content/types';
import type { ScreenTitle } from '@/kiosk/KioskControls';
import { price } from '@/lib/money';

/** The two posters in the machine's side panels, everywhere it appears. */
export const PANELS: readonly [PosterSpec, PosterSpec] = [
  titleBySlug('kettle-lake').poster,
  titleBySlug('moth-hour').poster,
];

/** The catalog as the glass shows it: newest and dearest first. */
export function screenTitles(): ScreenTitle[] {
  return TITLES.map((t) => {
    const tier = TIERS[t.tier];
    return {
      slug: t.slug,
      name: t.name,
      tier: t.tier,
      flag: tier.flag === 'Opening night' ? 'Opening' : tier.flag,
      ink: tier.ink,
      price: price(tier.price),
      window: tier.window,
    };
  });
}
