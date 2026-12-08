import { PosterArt } from '@/art/Poster';
import type { PosterSpec } from '@/content/types';
import { Hold } from '@/motion/Hold';
import { PANELS, screenTitles } from './shared';
import styles from './Everywhere.module.css';

type Form = 'kiosk' | 'tv' | 'phone';

const BEATS = [
  { form: 'kiosk', heading: 'At the kiosk.', body: 'By the door of the store you were going to anyway.' },
  { form: 'tv', heading: 'On your TV.', body: 'Free with ads, or rent the new one once.' },
  { form: 'phone', heading: 'Anywhere at home.', body: 'On your phone or laptop. Couch, kitchen, bed.' },
] as const satisfies ReadonlyArray<{ form: Form; heading: string; body: string }>;

type Row = { readonly slug: string; readonly name: string; readonly price: string; readonly ink: string };

/**
 * One Redbox, three shapes. The device is plain markup whose size, corners,
 * colour and screen position all come from custom properties set per form,
 * so changing form is a transition on a handful of properties: the red
 * cabinet narrows and darkens into a TV, the TV folds into a phone, and the
 * same screen, with the same films on it, rides through every step.
 */
function Device({ form, morph, rows, panels }: { form: Form; morph: boolean; rows: readonly Row[]; panels: readonly [PosterSpec, PosterSpec] }) {
  return (
    <div className={morph ? `${styles.device} ${styles.morph}` : styles.device} data-form={form} aria-hidden="true">
      <div className={styles.body}>
        <span className={styles.header}>redbox</span>
        {panels.map((p, i) => (
          <span key={i} className={`${styles.panel} ${i === 0 ? styles.left : styles.right}`}>
            <svg viewBox="0 0 100 150" preserveAspectRatio="xMidYMid slice" focusable="false">
              <PosterArt spec={p} box={{ x: 0, y: 0, w: 100, h: 150 }} />
            </svg>
          </span>
        ))}
        <div className={styles.screen}>
          <p className={styles.screenHead}>
            <span>Tonight</span>
            <span className={styles.mark}>redbox</span>
          </p>
          <ul className={styles.rows}>
            {rows.map((r) => (
              <li key={r.slug} className={styles.row}>
                <span className={styles.name}>{r.name}</span>
                <span className={styles.price} data-ink={r.ink}>
                  {r.price}
                </span>
              </li>
            ))}
          </ul>
        </div>
        <span className={styles.slot} />
        <span className={styles.kick} />
        <span className={styles.notch} />
        <span className={styles.homebar} />
      </div>
      <span className={styles.stand} />
    </div>
  );
}

export function Everywhere() {
  // A spread across the tiers: one opening night, two new, one free.
  const all = screenTitles();
  const pick = [
    ...all.filter((t) => t.tier === 'opening').slice(0, 1),
    ...all.filter((t) => t.tier === 'new').slice(0, 2),
    ...all.filter((t) => t.tier === 'free').slice(0, 1),
  ];
  const rows: Row[] = pick.map((t) => ({
    slug: t.slug,
    name: t.name,
    price: t.tier === 'free' ? 'Free' : t.price,
    ink: t.ink,
  }));

  return (
    <Hold
      id="everywhere"
      beats={3}
      after="app"
      label="kiosk, TV and home"
      labelledBy="everywhere-title"
      className={`night ${styles.hold}`}
    >
      <div className={`wrap ${styles.layout}`}>
        <div className={styles.copy}>
          <h2 id="everywhere-title" className="h2">
            Same Redbox. <em>Three ways in.</em>
          </h2>
          <ol className={styles.beats}>
            {BEATS.map((b) => (
              <li key={b.form} className={styles.beat}>
                <p className="h3">{b.heading}</p>
                <p className="lead quiet">{b.body}</p>
              </li>
            ))}
          </ol>
        </div>
        <div className={styles.stage}>
          {BEATS.map((b, i) => (
            <Device key={b.form} form={b.form} morph={i === 0} rows={rows} panels={PANELS} />
          ))}
        </div>
      </div>
    </Hold>
  );
}
