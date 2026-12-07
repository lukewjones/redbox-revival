/**
 * Money is whole cents, branded so a plain number (or dollars) can't be passed
 * where cents are meant. Nothing here touches the DOM, so it runs anywhere.
 */
declare const centsBrand: unique symbol;
export type Cents = number & { readonly [centsBrand]: true };
export type ZeroCents = 0 & Cents;

export function cents(value: number): Cents {
  if (!Number.isSafeInteger(value) || value < 0) {
    throw new RangeError(`Cents must be a whole, non-negative number. Got ${value}.`);
  }
  return value as Cents;
}

export const ZERO = 0 as ZeroCents;

export function dollars(whole: number): Cents {
  return cents(Math.round(whole * 100));
}

/** $4.79 */
export function price(c: Cents): string {
  return `$${(c / 100).toFixed(2)}`;
}

/** $1,203 — for yearly totals, where the pennies are noise. */
export function wholeDollars(c: Cents): string {
  return `$${Math.round(c / 100).toLocaleString('en-US')}`;
}

/* ------------------------------------------------------------------ */
/* The year, both ways.                                               */
/* ------------------------------------------------------------------ */

export type Habits = {
  readonly monthlyStreaming: Cents;
  readonly newFilmsPerMonth: number;
  readonly openingNightsPerYear: number;
};

export type Prices = {
  readonly newRelease: Cents;
  readonly openingNight: Cents;
};

/** Within this much a year, calling a winner would be pretending. */
const EVEN_BAND = cents(2500);

export type Verdict =
  | { readonly kind: 'rentals'; readonly gap: Cents }
  | { readonly kind: 'subscriptions'; readonly gap: Cents }
  | { readonly kind: 'even'; readonly gap: Cents };

export type Year = {
  readonly subscriptions: Cents;
  readonly rentals: Cents;
  readonly verdict: Verdict;
  /** New films a month at which renting stops being cheaper. null if it never was. */
  readonly breakEven: number | null;
};

export function compareYear(h: Habits, p: Prices): Year {
  const subscriptions = cents(h.monthlyStreaming * 12);
  const rentals = cents(h.newFilmsPerMonth * 12 * p.newRelease + h.openingNightsPerYear * p.openingNight);
  const diff = subscriptions - rentals;
  const gap = cents(Math.abs(diff));

  const verdict: Verdict =
    gap < EVEN_BAND ? { kind: 'even', gap } : diff > 0 ? { kind: 'rentals', gap } : { kind: 'subscriptions', gap };

  const headroom = subscriptions - h.openingNightsPerYear * p.openingNight;
  const breakEven = headroom > 0 ? Math.floor(headroom / (12 * p.newRelease)) : null;

  return { subscriptions, rentals, verdict, breakEven };
}
