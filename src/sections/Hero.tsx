import { NightLot } from '@/art/Scenes';
import { LINE } from '@/content/data';
import { PANELS } from './shared';
import { Ticker } from './Ticker';
import styles from './Hero.module.css';

export function Hero() {
  return (
    <section className={`night ${styles.hero}`} aria-labelledby="hero-title">
      <div className={`wrap ${styles.copy}`}>
        <p className={`mono quiet ${styles.kicker}`}>It’s back.</p>
        <h1 id="hero-title" className={`display ${styles.line}`}>
          <span className={styles.half}>{LINE.first}</span> <em className={styles.half}>{LINE.second}</em>
        </h1>
        <p className={`lead ${styles.sub}`}>Redbox is back on your phone, your TV and the kiosk by the door. Free movies with ads. New ones, rented once. No subscription.</p>
      </div>
      <NightLot panels={PANELS} className={styles.art} />
      <Ticker />
    </section>
  );
}
