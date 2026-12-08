import { PosterArt } from '@/art/Poster';
import type { PosterSpec, TierInk } from '@/content/types';
import styles from './RedboxScreen.module.css';

export type ScreenFilm = {
  readonly slug: string;
  readonly name: string;
  readonly price: string;
  readonly ink: TierInk;
  readonly poster: PosterSpec;
};

export type ScreenFeature = ScreenFilm & {
  readonly flag: string;
  readonly meta: string;
};

function Poster({ spec, className }: { spec: PosterSpec; className?: string }) {
  return (
    <svg viewBox="0 0 100 150" preserveAspectRatio="xMidYMid slice" className={className} focusable="false">
      <PosterArt spec={spec} box={{ x: 0, y: 0, w: 100, h: 150 }} />
    </svg>
  );
}

function Rail({ title, films }: { title: string; films: readonly ScreenFilm[] }) {
  return (
    <div className={styles.rail}>
      <p className={styles.railTitle}>{title}</p>
      <ul className={styles.posters}>
        {films.map((f) => (
          <li key={f.slug} className={styles.thumb}>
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

/**
 * A mock of the Redbox app's home screen: a top bar, a featured film you can
 * rent, and two poster rails. Pure markup, sized entirely in em, so it scales
 * with whatever screen it is set in; the container queries in its stylesheet
 * rearrange it for a square kiosk screen, a wide TV and a tall phone.
 */
export function RedboxScreen({
  feature,
  fresh,
  free,
}: {
  feature: ScreenFeature;
  fresh: readonly ScreenFilm[];
  free: readonly ScreenFilm[];
}) {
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

      <div className={styles.feature}>
        <Poster spec={feature.poster} className={styles.featureArt} />
        <div className={styles.featureText}>
          <span className={styles.chip} data-ink={feature.ink}>
            {feature.flag}
          </span>
          <span className={styles.title}>{feature.name}</span>
          <span className={styles.meta}>{feature.meta}</span>
          <span className={styles.buttons}>
            <span className={styles.rent}>Rent {feature.price}</span>
            <span className={styles.ghost}>▶ Trailer</span>
          </span>
        </div>
      </div>

      <Rail title="New this week" films={fresh} />
      <Rail title="Free with ads" films={free} />
    </div>
  );
}
