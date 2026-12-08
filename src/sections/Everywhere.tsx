import { PosterArt } from '@/art/Poster';
import { CouchScene, LivingScene, LotScene } from '@/art/Vignettes';
import { LADDER_FILM, TIERS, TITLES } from '@/content/data';
import type { PosterSpec, Title } from '@/content/types';
import { price } from '@/lib/money';
import { Hold } from '@/motion/Hold';
import { RedboxScreen, type ScreenFilm } from './RedboxScreen';
import { PANELS } from './shared';
import styles from './Everywhere.module.css';

type Form = 'kiosk' | 'tv' | 'phone';

const BEATS = [
  { form: 'kiosk', heading: 'At the kiosk.', body: 'By the door of the store you were going to anyway.' },
  { form: 'tv', heading: 'On your TV.', body: 'Open the app. Older movies are free, with a few ads.' },
  { form: 'phone', heading: 'Anywhere at home.', body: 'Rent a new one once, on any screen. No subscription.' },
] as const satisfies ReadonlyArray<{ form: Form; heading: string; body: string }>;

type ScreenData = { films: ScreenFilm[]; first: string };

function asFilm(t: Title): ScreenFilm {
  const tier = TIERS[t.tier];
  const hours = Math.floor(t.minutes / 60);
  return {
    slug: t.slug,
    name: t.name,
    tier: t.tier,
    price: tier.adSupported ? 'Free' : price(tier.price),
    ink: tier.ink,
    flag: tier.flag,
    meta: `${t.year} · ${t.genre} · ${hours}h ${t.minutes % 60}m`,
    poster: t.poster,
  };
}

/** The whole catalog, with tonight's opening featured first. */
function screenData(): ScreenData {
  return { films: TITLES.map(asFilm), first: LADDER_FILM };
}

/**
 * One Redbox, three shapes. The device is plain markup whose size, corners,
 * colour and screen position all come from custom properties set per form,
 * so changing form is a transition on a handful of properties: the red
 * cabinet widens into a TV, the TV folds into a phone, and the same screen,
 * with the same films on it, rides through every step. Behind it, the scene
 * for each form (store, living room, couch) crossfades with it.
 */
function Device({ form, morph, ui, panels }: { form: Form; morph: boolean; ui: ScreenData; panels: readonly [PosterSpec, PosterSpec] }) {
  return (
    <div className={morph ? `${styles.device} ${styles.morph}` : styles.device} data-form={form} aria-hidden="true">
      {/* The three places it lives; the current form's scene shows. */}
      <LotScene className={`${styles.scene} ${styles.sceneKiosk}`} />
      <LivingScene className={`${styles.scene} ${styles.sceneTv}`} />
      <CouchScene className={`${styles.scene} ${styles.scenePhone}`} />
      <div className={styles.rig}>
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
            <RedboxScreen {...ui} />
          </div>
          <span className={styles.slot} />
          <span className={styles.kick} />
          <span className={styles.notch} />
          <span className={styles.homebar} />
        </div>
        <span className={styles.stand} />
      </div>
    </div>
  );
}

export function Everywhere() {
  const ui = screenData();

  return (
    <Hold
      id="everywhere"
      beats={3}
      after="prices"
      label="kiosk, TV and home"
      labelledBy="everywhere-title"
      className={`night ${styles.hold}`}
    >
      <div className={`wrap ${styles.layout}`}>
        <div className={styles.copy}>
          <p className="mono quiet">How it works</p>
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
          <p className="mono quiet">Try it: tap a poster on the screen.</p>
        </div>
        <div className={styles.stage}>
          {BEATS.map((b, i) => (
            <Device key={b.form} form={b.form} morph={i === 0} ui={ui} panels={PANELS} />
          ))}
        </div>
      </div>
    </Hold>
  );
}
