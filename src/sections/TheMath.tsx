import { EXAMPLE_HABITS, PERSONAS, SERVICES, TIERS } from '@/content/data';
import type { Month } from '@/content/types';
import { cents, compareYear, wholeDollars } from '@/lib/money';
import { Hold } from '@/motion/Hold';
import type { CSSProperties } from 'react';
import styles from './TheMath.module.css';

type CSSVars = CSSProperties & { readonly [k: `--${string}`]: string | number };

const MONTHS: ReadonlyArray<readonly [Month, string]> = [
  [1, 'January'],
  [2, 'February'],
  [3, 'March'],
  [4, 'April'],
  [5, 'May'],
  [6, 'June'],
  [7, 'July'],
  [8, 'August'],
  [9, 'September'],
  [10, 'October'],
  [11, 'November'],
  [12, 'December'],
];

/**
 * One thought, four beats: what you pay for, what you use, what it costs,
 * what you keep. The same squares, bars and figures carry it through.
 */
export function TheMath() {
  const prices = { newRelease: TIERS.new.price, openingNight: TIERS.opening.price };
  const year = compareYear(EXAMPLE_HABITS, prices);
  const paid = SERVICES.length * 12;
  const watched = SERVICES.reduce((n, s) => n + s.opened.length, 0);
  const top = Math.max(year.subscriptions, year.rentals, 1);
  const subsBar: CSSVars = { '--w': (year.subscriptions / top).toFixed(4) };
  const rentBar: CSSVars = { '--w': (year.rentals / top).toFixed(4) };
  const keeps = PERSONAS.map((p) => ({ label: p.label, keep: compareYear(p.habits, prices).verdict.gap }));

  const perService = wholeDollars(cents(Math.round(EXAMPLE_HABITS.monthlyStreaming / SERVICES.length)));

  // An example, said as one: "say you pay for…", never a claim about anyone.
  const beats = [
    { lead: `Say you pay for ${SERVICES.length} streaming services.`, sub: `That’s ${paid} bills a year.` },
    { lead: `Now count the months you used them.`, sub: `Maybe ${watched}. The rest just sent a bill.` },
    {
      lead: `${wholeDollars(year.subscriptions)} a year for that.`,
      sub: `At ${perService} each. The same movie nights on Redbox: ${wholeDollars(year.rentals)}.`,
    },
    { lead: 'You keep the difference.', sub: 'Every year. Mostly watch TV? Keep your subscription.' },
  ] as const;

  return (
    <Hold
      id="math"
      beats={4}
      after="your-numbers"
      label="the math"
      labelledBy="math-title"
      className={`paper ${styles.hold}`}
    >
      <div className={`wrap ${styles.layout}`}>
        <div className={styles.copy}>
          <h2 id="math-title" className="mono quiet">
            Why it’s better
          </h2>
          <ol className={styles.beats}>
            {beats.map((b) => (
              <li key={b.lead} className={styles.beat}>
                <p className="h2">{b.lead}</p>
                <p className="lead quiet">{b.sub}</p>
              </li>
            ))}
          </ol>
        </div>

        <div className={styles.visual}>
          {/* What you pay for, and what you use */}
          <div className={`${styles.panel} ${styles.grid}`}>
            <table className={styles.year}>
              <caption className="sr-only">
                Four streaming services across a year: paid every month, watched in {watched}.
              </caption>
              <tbody>
                {SERVICES.map((s, row) => (
                  <tr key={s.name}>
                    <th scope="row" className="mono quiet">
                      <span aria-hidden="true">{row + 1}</span>
                      <span className="sr-only">{s.name}</span>
                    </th>
                    {MONTHS.map(([m, long]) => {
                      const used = (s.opened as readonly Month[]).includes(m);
                      const order: CSSVars = { '--i': row * 12 + m };
                      return (
                        <td key={m}>
                          <span className={styles.cell} data-used={used ? 'yes' : 'no'} style={order}>
                            <span className="sr-only">{`${s.name}, ${long}: ${used ? 'watched' : 'not watched'}`}</span>
                          </span>
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
            <p className={`mono quiet ${styles.legend}`} aria-hidden="true">
              <span className={styles.key} data-used="yes" /> Watched
              <span className={styles.key} data-used="no" /> Paid for anyway
            </p>
          </div>

          {/* What it costs */}
          <dl className={`${styles.panel} ${styles.bars}`}>
            <div className={styles.row}>
              <dt className="mono">Streaming, a year</dt>
              <dd className={styles.cellRow}>
                <span className={styles.track}>
                  <span className={styles.bar} data-kind="subs" style={subsBar} />
                </span>
                <span className={`h3 ${styles.sum}`}>{wholeDollars(year.subscriptions)}</span>
              </dd>
            </div>
            <div className={styles.row}>
              <dt className="mono">Redbox, a year</dt>
              <dd className={styles.cellRow}>
                <span className={styles.track}>
                  <span className={styles.bar} data-kind="rent" style={rentBar} />
                </span>
                <span className={`h3 ${styles.sum}`}>{wholeDollars(year.rentals)}</span>
              </dd>
            </div>
          </dl>

          {/* What you keep */}
          <div className={`${styles.panel} ${styles.keep}`}>
            <p className={`display ${styles.big}`}>
              <em>{wholeDollars(year.verdict.gap)}</em>
            </p>
            <ul className={styles.people}>
              {keeps.map((k) => (
                <li key={k.label}>
                  <span className="mono quiet">{k.label} keep</span>
                  <span className="h3">{wholeDollars(k.keep)}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </Hold>
  );
}
