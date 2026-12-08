/**
 * Everything invented lives here. Titles, prices, people, campaign.
 * The page renders from this module and adds no facts of its own.
 */
import { cents, dollars, ZERO, type Habits } from '@/lib/money';
import type { Lineup, Offer, Persona, Rung, Service, SnackDeal, Tiers, Title } from './types';

export const LINE = {
  first: 'Pay for the movie.',
  second: 'Not the month.',
} as const;

/* ------------------------------------------------------------------ */
/* Tiers                                                               */
/* ------------------------------------------------------------------ */

export const TIERS = {
  opening: {
    id: 'opening',
    flag: 'Opening night',
    ink: 'cream',
    price: cents(1999),
    adSupported: false,
    when: 'Opening night',
    window: '48 hours',
    line: 'Same night as theaters.',
  },
  new: {
    id: 'new',
    flag: 'New',
    ink: 'lamp',
    price: cents(479),
    adSupported: false,
    when: 'While it’s in theaters',
    window: '48 hours',
    line: 'One flat price for every new film.',
  },
  free: {
    id: 'free',
    flag: 'Free',
    ink: 'screen',
    price: ZERO,
    adSupported: true,
    when: 'After theaters',
    window: 'No limit',
    line: 'Free, with a few ads.',
  },
} as const satisfies Tiers;

/* ------------------------------------------------------------------ */
/* The catalog                                                         */
/* ------------------------------------------------------------------ */

export const TITLES = [
  {
    slug: 'kettle-lake',
    name: 'Kettle Lake',
    year: 2026,
    minutes: 104,
    genre: 'Drama',
    tier: 'opening',
    logline: 'Three sisters, one cabin, the summer the water came up.',
    poster: { motif: 'lake', ground: 'dusk', figure: 'cream', accent: 'lamp' },
  },
  {
    slug: 'orbit-ohio',
    name: 'Orbit, Ohio',
    year: 2026,
    minutes: 98,
    genre: 'Comedy',
    tier: 'opening',
    logline: 'A weather satellite lands in a soybean field. Everyone wants a piece.',
    poster: { motif: 'comet', ground: 'ink', figure: 'lamp', accent: 'screen' },
  },
  {
    slug: 'the-ninth-aisle',
    name: 'The Ninth Aisle',
    year: 2026,
    minutes: 111,
    genre: 'Thriller',
    tier: 'new',
    logline: 'A night stocker finds an aisle that was not there yesterday.',
    poster: { motif: 'aisle', ground: 'cream', figure: 'ink', accent: 'lamp' },
  },
  {
    slug: 'moth-hour',
    name: 'Moth Hour',
    year: 2026,
    minutes: 92,
    genre: 'Horror',
    tier: 'new',
    logline: 'The porch light stays on. Something keeps coming to it.',
    poster: { motif: 'moth', ground: 'ink', figure: 'cream', accent: 'lamp' },
  },
  {
    slug: 'copper-moon-motel',
    name: 'Copper Moon Motel',
    year: 2026,
    minutes: 116,
    genre: 'Mystery',
    tier: 'new',
    logline: 'Twelve rooms, eleven guests, one register that will not add up.',
    poster: { motif: 'motel', ground: 'dusk', figure: 'lamp', accent: 'screen' },
  },
  {
    slug: 'ferris-wheel-weather',
    name: 'Ferris Wheel Weather',
    year: 2026,
    minutes: 101,
    genre: 'Romance',
    tier: 'new',
    logline: 'Two ride operators, one county fair, nine days of rain.',
    poster: { motif: 'wheel', ground: 'lamp', figure: 'ink', accent: 'cream' },
  },
  {
    slug: 'six-miles-of-static',
    name: 'Six Miles of Static',
    year: 2025,
    minutes: 123,
    genre: 'Sci-fi',
    tier: 'new',
    logline: 'A late-night radio host hears tomorrow’s call-ins tonight.',
    poster: { motif: 'tower', ground: 'ink', figure: 'screen', accent: 'cream' },
  },
  {
    slug: 'low-tide-at-mercy',
    name: 'Low Tide at Mercy',
    year: 2025,
    minutes: 109,
    genre: 'Drama',
    tier: 'free',
    logline: 'A harbor town waits out one more bad season.',
    poster: { motif: 'moon', ground: 'dusk', figure: 'cream', accent: 'screen' },
  },
  {
    slug: 'the-understudys-understudy',
    name: 'The Understudy’s Understudy',
    year: 2024,
    minutes: 95,
    genre: 'Comedy',
    tier: 'free',
    logline: 'Opening night. Two people are sick. One person is ready. Nearly.',
    poster: { motif: 'curtain', ground: 'cream', figure: 'dusk', accent: 'lamp' },
  },
  {
    slug: 'long-way-to-lubbock',
    name: 'Long Way to Lubbock',
    year: 2024,
    minutes: 106,
    genre: 'Comedy',
    tier: 'free',
    logline: 'A father, a daughter and a station wagon that will not go above fifty.',
    poster: { motif: 'road', ground: 'lamp', figure: 'ink', accent: 'cream' },
  },
  {
    slug: 'paper-lanterns',
    name: 'Paper Lanterns',
    year: 2023,
    minutes: 90,
    genre: 'Family',
    tier: 'free',
    logline: 'A block party, a power cut and the longest night of the summer.',
    poster: { motif: 'lantern', ground: 'ink', figure: 'lamp', accent: 'cream' },
  },
  {
    slug: 'snow-day-again',
    name: 'Snow Day, Again',
    year: 2023,
    minutes: 88,
    genre: 'Family',
    tier: 'free',
    logline: 'School is closed for the fourth day running. The kids are losing.',
    poster: { motif: 'snow', ground: 'screen', figure: 'cream', accent: 'ink' },
  },
] as const satisfies readonly Title[];

export type TitleSlug = (typeof TITLES)[number]['slug'];

export function titleBySlug(slug: TitleSlug): Title {
  const found = TITLES.find((t) => t.slug === slug);
  if (!found) throw new Error(`Unknown title ${slug}`);
  return found;
}

/** The film the ladder follows from opening night to free. */
export const LADDER_FILM: TitleSlug = 'kettle-lake';

export const LADDER = [
  { kind: 'tier', tier: 'opening', age: 'Day one' },
  { kind: 'tier', tier: 'new', age: 'Weeks later' },
  { kind: 'tier', tier: 'free', age: 'Months later' },
  { kind: 'nothing', age: 'Nights off', flag: 'Nothing', line: 'Watch nothing, pay nothing.' },
] as const satisfies readonly Rung[];

/* ------------------------------------------------------------------ */
/* A year of four subscriptions. Illustrative.                        */
/* ------------------------------------------------------------------ */

export const ILLUSTRATIVE_MONTHLY = dollars(64);

/** The household the math follows: two new films a month, one opening night a year. */
export const EXAMPLE_HABITS = {
  monthlyStreaming: ILLUSTRATIVE_MONTHLY,
  newFilmsPerMonth: 2,
  openingNightsPerYear: 1,
} as const satisfies Habits;

export const SERVICES = [
  { name: 'Service one', opened: [1, 2, 11, 12] },
  { name: 'Service two', opened: [3, 12] },
  { name: 'Service three', opened: [6, 7, 8] },
  { name: 'Service four', opened: [10] },
] as const satisfies readonly Service[];

/* ------------------------------------------------------------------ */
/* Who it is for: three households and their habits. Illustrative.     */
/* ------------------------------------------------------------------ */

export const PERSONAS = [
  {
    id: 'families',
    label: 'Families',
    line: 'Friday movie night, every week.',
    habits: { monthlyStreaming: dollars(64), newFilmsPerMonth: 4, openingNightsPerYear: 0 },
  },
  {
    id: 'students',
    label: 'College students',
    line: 'Free movies, plus the one everyone’s talking about.',
    habits: { monthlyStreaming: dollars(38), newFilmsPerMonth: 2, openingNightsPerYear: 2 },
  },
  {
    id: 'new-release-fans',
    label: 'New-release fans',
    line: 'Opening night, without the theater.',
    habits: { monthlyStreaming: dollars(70), newFilmsPerMonth: 2, openingNightsPerYear: 4 },
  },
] as const satisfies readonly Persona[];

/* ------------------------------------------------------------------ */
/* Promotions                                                          */
/* ------------------------------------------------------------------ */

export const SNACK_DEAL = {
  partner: 'Hartley’s Market',
  headline: ['Buy the popcorn.', 'The movie’s on us.'],
  line: 'Every box of Redbox popcorn has a QR code. Scan it for a free movie in the app.',
  steps: ['Grab Redbox popcorn at the store.', 'Scan the code on the box.', 'Your movie’s free in the app.'],
  fine: 'One free new release per box.',
} as const satisfies SnackDeal;

export const LINEUP = {
  heading: 'New this week.',
  titles: ['kettle-lake', 'orbit-ohio', 'moth-hour'],
} as const satisfies Lineup<TitleSlug>;

/** What the phone in "How it works" lists: two to rent, two free. */
export const APP_PICKS = ['kettle-lake', 'moth-hour', 'low-tide-at-mercy', 'paper-lanterns'] as const satisfies readonly [
  TitleSlug,
  TitleSlug,
  TitleSlug,
  TitleSlug,
];

/** Where the kiosks stand. */
export const KIOSK_PLACES = ['grocery stores', 'shopping centers', 'convenience stores', 'libraries'] as const;

export const FIRST_NIGHT = {
  headline: 'Your first movie night is two for one.',
  line: 'Get the app and your first two new releases cost the price of one.',
} as const satisfies Offer;
