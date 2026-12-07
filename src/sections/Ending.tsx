import { Billboard } from '@/art/Campaign';
import { LINE } from '@/content/data';
import { PANELS } from './shared';
import { Reveal } from '@/motion/Reveal';
import { Wordmark } from './Brand';
import { SignUp } from './SignUp';
import styles from './Ending.module.css';

export function Ending() {
  return (
    <section id="welcome" className={`night section ${styles.ending}`} aria-labelledby="welcome-title">
      <div className={`wrap ${styles.grid}`}>
        <Reveal>
          <h2 id="welcome-title" className="display">
            Welcome <em>back.</em>
          </h2>
          <p className={`h3 ${styles.sub}`}>
            {LINE.first} {LINE.second}
          </p>
        </Reveal>
        <SignUp />
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className={`night ${styles.footer}`}>
      <Billboard panels={PANELS} className={styles.billboard} />
      <div className={`wrap ${styles.footGrid}`}>
        <Wordmark />
        <p className="mono quiet">Concept. Not affiliated with Redbox. Titles and prices are illustrative.</p>
      </div>
    </footer>
  );
}
