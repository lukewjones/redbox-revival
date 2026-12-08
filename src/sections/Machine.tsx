import { KioskArt } from '@/art/Kiosk';
import { LampRig, MachineBackdrop } from '@/art/Scenes';
import { KioskControls } from '@/kiosk/KioskControls';
import { Hold } from '@/motion/Hold';
import { KIOSK_PLACES } from '@/content/data';
import { PANELS, screenTitles } from './shared';
import styles from './Machine.module.css';

const places = KIOSK_PLACES.join(', ').replace(/, ([^,]*)$/, ' and $1');

const BEATS = [
  { heading: 'Find one in the app.', body: `At ${places}.` },
  { heading: 'Tap a film.', body: 'Every price is on the screen. Try it.' },
  { heading: 'Take the disc.', body: 'It slides right out.' },
  { heading: 'Bring it back to any kiosk.', body: 'No membership. No late fees.' },
] as const;

export function Machine() {
  return (
    <Hold
      id="kiosk"
      beats={4}
      after="snacks"
      label="the kiosk"
      labelledBy="machine-title"
      className={`night ${styles.hold}`}
    >
      <div className={`wrap ${styles.layout}`}>
        <div className={styles.copy}>
          <p className="mono quiet">At the kiosk</p>
          <h2 id="machine-title" className="h2">
            Prefer the machine? <em>It’s still by the door.</em>
          </h2>
          <ol className={styles.beats}>
            {BEATS.map((b, i) => (
              <li key={b.heading} className={styles.beat}>
                <p className="mono quiet">{String(i + 1).padStart(2, '0')}</p>
                <h3 className="h3">{b.heading}</h3>
                <p className="body quiet">{b.body}</p>
              </li>
            ))}
          </ol>
        </div>

        <div className={styles.art}>
          <MachineBackdrop className={styles.backdrop} />
          <div className={styles.camera}>
            <div className={styles.rig}>
              <LampRig className={styles.lamp} lightClass={styles.light ?? ''} />
              <div className={styles.kiosk}>
                <KioskControls titles={screenTitles()}>
                  <KioskArt screen="idle" panels={PANELS} />
                </KioskControls>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Hold>
  );
}
