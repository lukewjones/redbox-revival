import { WrapPlate } from '@/art/Campaign';
import { FIND_ONE } from '@/content/data';
import { Reveal } from '@/motion/Reveal';
import { PANELS } from './shared';
import styles from './FindOne.module.css';

export function FindOne() {
  return (
    <section id="find" className="paper section" aria-labelledby="find-title">
      <div className={`wrap ${styles.grid}`}>
        <Reveal className={styles.art}>
          <WrapPlate panels={PANELS} wrap={FIND_ONE.sides} className={styles.plate} />
        </Reveal>
        <Reveal className={styles.copy}>
          <p className="mono quiet">Find one</p>
          <h2 id="find-title" className="h2">
            {FIND_ONE.heading}
          </h2>
          <p className="lead">{FIND_ONE.line}</p>
          <a className={styles.cta} href="#welcome">
            Get a heads-up
          </a>
        </Reveal>
      </div>
    </section>
  );
}
