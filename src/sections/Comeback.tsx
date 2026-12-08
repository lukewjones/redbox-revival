import { KioskArt } from '@/art/Kiosk';
import { PosterArt } from '@/art/Poster';
import { CouchScene, LivingScene, StoreScene } from '@/art/Vignettes';
import { LADDER_FILM, TIERS, TITLES } from '@/content/data';
import type { PosterSpec, Title } from '@/content/types';
import { KioskControls } from '@/kiosk/KioskControls';
import { price } from '@/lib/money';
import { Hold } from '@/motion/Hold';
import { PowerSwitch } from './PowerSwitch';
import { RedboxScreen, type ScreenFilm } from './RedboxScreen';
import { PANELS, screenTitles } from './shared';
import styles from './Comeback.module.css';

/*
 * One story in six beats, in one framed scene:
 *   0  the machine, out of service since 2024
 *   1  it comes back on
 *   2  how it works: tap a film (the view moves in to the glass)
 *   3  take the disc (the case slides out)
 *   4  or on your TV (the kiosk becomes a TV; the store becomes a living room)
 *   5  or anywhere at home (the TV becomes a phone, on the couch)
 *
 * Pinned, only the first frame shows and the beat drives it. Unpinned
 * (reduced motion, touch, small screens), it unfolds into three frames:
 * the kiosk with its switch and its working screen, then the TV, then the
 * phone, each beside its own words.
 */

type Form = 'kiosk' | 'tv' | 'phone';

type Beat = {
  readonly kicker?: string;
  readonly heading: string;
  readonly body: string;
  /** Pinned-only beats are told by the TV and phone frames when unpinned. */
  readonly pinnedOnly?: boolean;
};

const BEATS: readonly Beat[] = [
  { kicker: 'Remember these?', heading: 'The return that’s been overdue for two years.', body: 'But there’s no late fee.' },
  { heading: 'It’s back on.', body: 'By the door of the store you were going to anyway.' },
  { kicker: 'How it works', heading: 'Tap a film.', body: 'Every price is on the screen. Try it.' },
  { heading: 'Take the disc.', body: 'Watch it tonight. Bring it back to any kiosk.' },
  { kicker: 'Three ways in', heading: 'Or on your TV.', body: 'Open the app. Older movies are free, with a few ads.', pinnedOnly: true },
  { heading: 'Or anywhere at home.', body: 'Rent a new one once, on any screen. No subscription.', pinnedOnly: true },
];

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

/**
 * The red device that morphs. Its form is a set of custom properties (see
 * the stylesheet), so changing form is a transition, not a swap.
 */
function Device({
  form,
  morph = false,
  films,
  panels,
}: {
  form: Form;
  morph?: boolean;
  films: readonly ScreenFilm[];
  panels: readonly [PosterSpec, PosterSpec];
}) {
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
          <RedboxScreen films={films} first={LADDER_FILM} />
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

function BeatText({ beat }: { beat: Beat }) {
  return (
    <>
      {beat.kicker ? <p className="mono quiet">{beat.kicker}</p> : null}
      <p className="h2">{beat.heading}</p>
      <p className="lead quiet">{beat.body}</p>
    </>
  );
}

export function Comeback() {
  const films = TITLES.map(asFilm);
  const [tvBeat, phoneBeat] = BEATS.filter((b) => b.pinnedOnly);

  return (
    <Hold id="how" beats={6} after="prices" label="the kiosk, TV and home" labelledBy="how-title" className={`paper ${styles.hold}`}>
      <div className={`wrap ${styles.layout}`}>
        <h2 id="how-title" className="sr-only">
          Redbox is back: how it works
        </h2>

        {/* The kiosk: out of service, back on, tap a film, take the disc. */}
        <div className={styles.row}>
          <ol className={styles.beats}>
            {BEATS.map((b) => (
              <li key={b.heading} className={b.pinnedOnly ? `${styles.beat} ${styles.pinOnly}` : styles.beat}>
                <BeatText beat={b} />
              </li>
            ))}
          </ol>

          <PowerSwitch className={styles.power} controlsClassName={styles.switchRow}>
            <div className={styles.plate}>
              <div className={styles.camera}>
                <div className={styles.backdrop}>
                  <StoreScene className={`${styles.scene} ${styles.sceneStore}`} />
                  <LivingScene className={`${styles.scene} ${styles.sceneLiving} ${styles.pinOnly}`} />
                  <CouchScene className={`${styles.scene} ${styles.sceneCouch} ${styles.pinOnly}`} />
                </div>
                <div className={styles.machine}>
                  <KioskControls titles={screenTitles()}>
                    <KioskArt screen="switchable" panels={PANELS} />
                  </KioskControls>
                </div>
                <div className={styles.pinOnly}>
                  <Device form="kiosk" morph films={films} panels={PANELS} />
                </div>
              </div>
            </div>
          </PowerSwitch>
        </div>

        {/* Unpinned only: the TV and the phone, each in its own room. */}
        {[
          { form: 'tv' as const, beat: tvBeat, Scene: LivingScene },
          { form: 'phone' as const, beat: phoneBeat, Scene: CouchScene },
        ].map(({ form, beat, Scene }) =>
          beat ? (
            <div key={form} className={`${styles.row} ${styles.flowOnly}`}>
              <div className={styles.beat}>
                <BeatText beat={beat} />
              </div>
              <div className={styles.plate}>
                <div className={styles.backdrop}>
                  <Scene className={styles.scene} />
                </div>
                <Device form={form} films={films} panels={PANELS} />
              </div>
            </div>
          ) : null,
        )}
      </div>
    </Hold>
  );
}
