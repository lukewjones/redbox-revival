import { ILLUSTRATIVE_MONTHLY, TIERS } from '@/content/data';
import { MathBench } from './MathBench';
import styles from './YourNumbers.module.css';

/** The calculator, folded away until someone wants it. Works without JS. */
export function YourNumbers() {
  return (
    <section id="your-numbers" className={`paper ${styles.band}`} aria-label="Your numbers">
      <div className="wrap">
        <details className={styles.details}>
          <summary className={styles.summary}>
            <span className="h3">Run your own numbers</span>
            <span className={styles.chev} aria-hidden="true" />
          </summary>
          <div className={styles.body}>
            <MathBench
              prices={{ newRelease: TIERS.new.price, openingNight: TIERS.opening.price }}
              startMonthly={ILLUSTRATIVE_MONTHLY / 100}
            />
          </div>
        </details>
      </div>
    </section>
  );
}
