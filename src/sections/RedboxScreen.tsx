'use client';
/**
 * A mock of the Redbox app's home screen: a top bar, a featured film, and
 * two poster rails. Tap a poster and it becomes the featured film.
 *
 * It sits inside decorative device art that is hidden from assistive tech,
 * and everything it shows is listed properly elsewhere on the page, so the
 * posters respond to pointer and touch only: a small delight, not a control.
 * Sized entirely in em, so it scales with whatever screen it is set in; the
 * container queries in its stylesheet rearrange it per screen shape.
 */
import { useState } from 'react';
import { PosterArt } from '@/art/Poster';
import type { PosterSpec, TierId, TierInk } from '@/content/types';
import styles from './RedboxScreen.module.css';

export type ScreenFilm = {
  readonly slug: string;
  readonly name: string;
  readonly tier: TierId;
  readonly price: string;
  readonly ink: TierInk;
  readonly flag: string;
  readonly meta: string;
  readonly poster: PosterSpec;
};

function Poster({ spec, className }: { spec: PosterSpec; className?: string }) {
  return (
    <svg viewBox="0 0 100 150" preserveAspectRatio="xMidYMid slice" className={className} focusable="false">
      <PosterArt spec={spec} box={{ x: 0, y: 0, w: 100, h: 150 }} />
    </svg>
  );
}

function Rail({
  title,
  films,
  current,
  onPick,
}: {
  title: string;
  films: readonly ScreenFilm[];
  current: string;
  onPick: (slug: string) => void;
}) {
  return (
    <div className={styles.rail}>
      <p className={styles.railTitle}>{title}</p>
      <ul className={styles.posters}>
        {films.map((f) => (
          <li
            key={f.slug}
            className={styles.thumb}
            data-current={f.slug === current ? 'yes' : 'no'}
            onClick={() => onPick(f.slug)}
          >
            <Poster spec={f.poster} className={styles.thumbArt} />
            <span className={styles.chip} data-ink={f.ink}>
              {f.price}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function RedboxScreen({ films, first }: { films: readonly ScreenFilm[]; first: string }) {
  const [slug, setSlug] = useState(first);
  const feature = films.find((f) => f.slug === slug) ?? films[0];
  if (!feature) return null;

  const fresh = films.filter((f) => f.tier !== 'free');
  const free = films.filter((f) => f.tier === 'free');

  return (
    <div className={styles.ui}>
      <div className={styles.bar}>
        <span className={styles.mark}>redbox</span>
        <span className={styles.tabs}>
          <span className={styles.tabOn}>Home</span>
          <span>Free</span>
          <span>New</span>
        </span>
        <span className={styles.avatar} />
      </div>

      <div key={feature.slug} className={styles.feature}>
        <Poster spec={feature.poster} className={styles.featureArt} />
        <div className={styles.featureText}>
          <span className={styles.chip} data-ink={feature.ink}>
            {feature.flag}
          </span>
          <span className={styles.title}>{feature.name}</span>
          <span className={styles.meta}>{feature.meta}</span>
          <span className={styles.buttons}>
            <span className={styles.rent}>{feature.tier === 'free' ? '▶ Watch free' : `Rent ${feature.price}`}</span>
            <span className={styles.ghost}>▶ Trailer</span>
          </span>
        </div>
      </div>

      <Rail title="New this week" films={fresh} current={feature.slug} onPick={setSlug} />
      <Rail title="Free with ads" films={free} current={feature.slug} onPick={setSlug} />
    </div>
  );
}
