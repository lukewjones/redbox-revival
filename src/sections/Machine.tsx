import { KioskArt } from '@/art/Kiosk';
import { LampRig, MachineBackdrop } from '@/art/Scenes';
import { KIOSK_PLACES } from '@/content/data';
import { KioskControls } from '@/kiosk/KioskControls';
import { Reveal } from '@/motion/Reveal';
import { PANELS, screenTitles } from './shared';
import styles from './Machine.module.css';

const places = KIOSK_PLACES.join(', ').replace(/, ([^,]*)$/, ' and $1');

/**
 * The one thing only the kiosk does: a disc out of a slot. Everything else
 * about it (where it stands, no late fees) is said elsewhere on the page.
 */
export function Machine() {
  return (
    <section id="kiosk" className="night section" aria-labelledby="machine-title">
      <div className={`wrap ${styles.layout}`}>
        <Reveal className={styles.copy}>
          <p className="mono quiet">At the kiosk</p>
          <h2 id="machine-title" className="h2">
            Prefer the machine? <em>It’s still by the door.</em>
          </h2>
          <p className="lead">Find one in the app, at {places}.</p>
          <p className="mono quiet">Tap a film on the screen. Then take your disc.</p>
        </Reveal>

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
    </section>
  );
}
