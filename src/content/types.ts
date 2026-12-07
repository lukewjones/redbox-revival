import type { ArtInk } from '@/art/palette';
import type { Cents, Habits, ZeroCents } from '@/lib/money';

/* ------------------------------------------------------------------ */
/* Price tiers                                                         */
/* A tier has exactly one flag and one ink, fixed by its id. You can't */
/* build a free tier with a price, or a new-release tier in cream.     */
/* ------------------------------------------------------------------ */

export type TierId = 'opening' | 'new' | 'free';
export type TierInk = Extract<ArtInk, 'cream' | 'lamp' | 'screen'>;

type TierShape<Id extends TierId, Flag extends string, I extends TierInk> = {
  readonly id: Id;
  readonly flag: Flag;
  readonly ink: I;
  /** When in a film's life this tier applies. */
  readonly when: string;
  /** How long you have it. */
  readonly window: string;
  readonly line: string;
};

export type Tier =
  | (TierShape<'opening', 'Opening night', 'cream'> & { readonly price: Cents; readonly adSupported: false })
  | (TierShape<'new', 'New', 'lamp'> & { readonly price: Cents; readonly adSupported: false })
  | (TierShape<'free', 'Free', 'screen'> & { readonly price: ZeroCents; readonly adSupported: true });

/** Every tier present exactly once, each under its own id. */
export type Tiers = { readonly [K in TierId]: Extract<Tier, { readonly id: K }> };

/* ------------------------------------------------------------------ */
/* Titles. Every one invented.                                         */
/* ------------------------------------------------------------------ */

export type Motif =
  | 'lake'
  | 'comet'
  | 'aisle'
  | 'moth'
  | 'motel'
  | 'wheel'
  | 'tower'
  | 'moon'
  | 'curtain'
  | 'road'
  | 'lantern'
  | 'snow';

/** Poster art may not use red. That ink is the brand's. */
export type PosterSpec = {
  readonly motif: Motif;
  readonly ground: ArtInk;
  readonly figure: ArtInk;
  readonly accent: ArtInk;
};

export type Genre = 'Drama' | 'Comedy' | 'Thriller' | 'Horror' | 'Mystery' | 'Romance' | 'Sci-fi' | 'Family';

export type Title = {
  readonly slug: string;
  readonly name: string;
  readonly year: number;
  readonly minutes: number;
  readonly genre: Genre;
  /** One tier. Not an array, not optional. */
  readonly tier: TierId;
  readonly logline: string;
  readonly poster: PosterSpec;
};

/* ------------------------------------------------------------------ */
/* The ladder: a film's life, then the night you watch nothing.        */
/* ------------------------------------------------------------------ */

export type Rung =
  | { readonly kind: 'tier'; readonly tier: TierId; readonly age: string }
  | { readonly kind: 'nothing'; readonly age: string; readonly flag: string; readonly line: string };

/* ------------------------------------------------------------------ */
/* Everything else on the page                                         */
/* ------------------------------------------------------------------ */

export type Month = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12;

export type Service = {
  readonly name: string;
  /** Months it was actually opened. It was paid for in all twelve. */
  readonly opened: readonly Month[];
};

/** A kind of household, and the habits that make the math for them. */
export type Persona = {
  readonly id: string;
  readonly label: string;
  readonly line: string;
  readonly habits: Habits;
};

/** Buy the snack, get the film. */
export type SnackDeal = {
  readonly partner: string;
  /** Said in two beats; the second is the one that gets the light. */
  readonly headline: readonly [string, string];
  readonly line: string;
  readonly steps: readonly [string, string, string];
  readonly fine: string;
};

/** What's on at the machine this week. Slugs must exist in the catalog. */
export type Lineup<Slug extends string = string> = {
  readonly heading: string;
  readonly titles: readonly [Slug, Slug, Slug];
};

/** Where to find one. */
export type FindOne = {
  readonly heading: string;
  readonly line: string;
  readonly sides: { readonly left: string; readonly right: string };
};
