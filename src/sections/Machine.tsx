import { KioskArt } from '@/art/Kiosk';
import { LampRig, MachineBackdrop } from '@/art/Scenes';
import { KioskControls } from '@/kiosk/KioskControls';
import { Hold } from '@/motion/Hold';
import { PANELS, screenTitles } from './shared';
import styles from './Machine.module.css';

const BEATS = [
  { heading: 'Find one.', body: 'By the door of your grocery store.' },
  { heading: 'Tap a film.', body: 'Every price is on the screen. Try it.' },
  { heading: 'Take the disc.', body: 'It slides right out.' },
  { heading: 'Pay once.', body: 'No membership. No late fees. Nothing next month.' },
] as const;

export function Machine() {
  return (
    <Hold
      id="how"
      beats={4}
      after="prices"
      label="how it works"
      labelledBy="machine-title"
      className={`night ${styles.hold}`}
    >
      <div className={`wrap ${styles.layout}`}>
        <div className={styles.copy}>
          <p className="mono quiet">How it works</p>
          <h2 id="machine-title" className="h2">
            Four steps. No account.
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
