import { OneSheet } from '@/art/Poster';
import { LINEUP, TIERS, titleBySlug } from '@/content/data';
import { price } from '@/lib/money';
import { Reveal } from '@/motion/Reveal';
import styles from './ThisWeek.module.css';

export function ThisWeek() {
  return (
    <section id="now-showing" className="night section" aria-labelledby="now-showing-title">
      <div className="wrap">
        <Reveal className={styles.head}>
          <p className="mono quiet">Now showing</p>
          <h2 id="now-showing-title" className="h2">
            {LINEUP.heading}
          </h2>
        </Reveal>
        <ul className={styles.sheets}>
          {LINEUP.titles.map((slug) => {
            const t = titleBySlug(slug);
            const tier = TIERS[t.tier];
            return (
              <li key={slug} className={styles.item}>
                <Reveal className={styles.card}>
                  <div className={styles.sheet}>
                    <OneSheet spec={t.poster} title={t.name} price={price(tier.price)} flag={tier.flag} />
                  </div>
                  <h3 className="h3">{t.name}</h3>
                  <p className={`mono ${styles.flag}`} data-ink={tier.ink}>
                    {tier.flag} · {price(tier.price)}
                  </p>
                  <p className="body quiet">{t.logline}</p>
                </Reveal>
              </li>
            );
          })}
        </ul>
        <a className={styles.cta} href="#everywhere">
          Rent it in the app
        </a>
      </div>
    </section>
  );
}
