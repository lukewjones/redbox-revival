import { PosterArt } from '@/art/Poster';
import { LADDER, LADDER_FILM, TIERS, titleBySlug } from '@/content/data';
import type { Rung } from '@/content/types';
import { price, ZERO } from '@/lib/money';
import { Hold } from '@/motion/Hold';
import styles from './Ladder.module.css';

type RungView = {
  readonly age: string;
  readonly flag: string;
  readonly ink: 'cream' | 'lamp' | 'screen' | 'none';
  readonly price: string;
  readonly terms: string;
  readonly line: string;
};

function view(r: Rung): RungView {
  if (r.kind === 'nothing') {
    return { age: r.age, flag: r.flag, ink: 'none', price: price(ZERO), terms: 'Nothing to cancel', line: r.line };
  }
  const t = TIERS[r.tier];
  return {
    age: r.age,
    flag: t.flag,
    ink: t.ink,
    price: price(t.price),
    terms: t.adSupported ? 'With ads' : t.window,
    line: t.line,
  };
}

export function Ladder() {
  const film = titleBySlug(LADDER_FILM);
  const rungs = LADDER.map(view);

  return (
    <Hold
      id="prices"
      beats={4}
      after="math"
      label="prices"
      labelledBy="prices-title"
      className={`night ${styles.hold}`}
    >
      <div className={`wrap ${styles.layout}`}>
        <div className={styles.head}>
          <p className="mono quiet">What it costs</p>
          <h2 id="prices-title" className="h2">
            A film gets cheaper as it ages.
          </h2>
        </div>

        <div className={styles.lane} aria-hidden="true">
          <div className={styles.traveller}>
            <svg viewBox="0 0 100 150" className={styles.poster} focusable="false">
              <PosterArt spec={film.poster} box={{ x: 0, y: 0, w: 100, h: 150 }} />
            </svg>
            <span className="mono">{film.name}</span>
          </div>
        </div>

        <ol className={styles.rungs}>
          {rungs.map((r) => (
            <li key={r.age} className={styles.rung}>
              <p className="mono quiet">{r.age}</p>
              <p className={styles.flag} data-ink={r.ink}>
                {r.flag}
              </p>
              <p className={styles.price}>
                <span className="sr-only">Price: </span>
                {r.price}
              </p>
              <p className="mono">{r.terms}</p>
              <p className={`quiet ${styles.line}`}>{r.line}</p>
            </li>
          ))}
        </ol>

      </div>
    </Hold>
  );
}
