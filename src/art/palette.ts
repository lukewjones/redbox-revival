/**
 * The palette. Seven inks, defined once as CSS custom properties on :root
 * (see globals.css) and referred to here by name, so the drawings and the
 * layout can never disagree about what "lamp" is.
 *
 * Drawings paint through the global .f-* / .s-* classes rather than inline
 * fill attributes: var() is not reliable inside SVG presentation attributes,
 * and a class keeps the markup short.
 */
export const INKS = ['ink', 'dusk', 'paper', 'cream', 'red', 'lamp', 'screen'] as const;
export type Ink = (typeof INKS)[number];

/** Red belongs to the brand: the machine, the wordmark, the wrap. Nothing else may use it. */
export type BrandInk = Extract<Ink, 'red'>;
export type ArtInk = Exclude<Ink, BrandInk>;

export function fillOf(ink: Ink): `f-${Ink}` {
  return `f-${ink}`;
}

export function strokeOf(ink: Ink): `s-${Ink}` {
  return `s-${ink}`;
}
