import { TIERS, TITLES } from '@/content/data';
import { price } from '@/lib/money';
import styles from './Ticker.module.css';

/**
 * Now showing, the way the machine would say it. The list is printed twice
 * so the loop is seamless; the second copy is hidden from screen readers.
 * Pauses under the pointer or keyboard focus; still under reduced motion.
 */
function Items({ hidden = false }: { hidden?: boolean }) {
  return (
    <ul className={styles.list} aria-hidden={hidden || undefined}>
      {TITLES.map((t) => {
        const tier = TIERS[t.tier];
        return (
          <li key={t.slug} className={styles.item}>
            <span className={styles.flag} data-ink={tier.ink}>
              {tier.flag}
            </span>
            <span>{t.name}</span>
            <span className={styles.price}>{price(tier.price)}</span>
          </li>
        );
      })}
    </ul>
  );
}

export function Ticker() {
  return (
    <div className={styles.ticker} role="region" aria-label="Now showing" tabIndex={0}>
      <p className={`mono ${styles.label}`}>Now showing</p>
      <div className={styles.window}>
        <div className={styles.track}>
          <Items />
          <Items hidden />
        </div>
      </div>
    </div>
  );
}
