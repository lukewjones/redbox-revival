import { PowerScene } from '@/art/Scenes';
import { Reveal } from '@/motion/Reveal';
import { PowerSwitch } from './PowerSwitch';
import { PANELS } from './shared';
import styles from './BackOn.module.css';

export function BackOn() {
  return (
    <section id="back-on" className="paper section" aria-labelledby="back-on-title">
      <div className={`wrap ${styles.grid}`}>
        <Reveal className={styles.copy}>
          <p className="mono quiet">Remember these?</p>
          <h2 id="back-on-title" className="h2">
            The return that’s been overdue for two years.
          </h2>
          <p className={`h3 ${styles.kicker}`}>
            But there’s <em>no late fee.</em>
          </p>
        </Reveal>
        <PowerSwitch>
          <PowerScene panels={PANELS} className={styles.scene} />
        </PowerSwitch>
      </div>
    </section>
  );
}
