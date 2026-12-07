import { PopcornBox } from '@/art/Campaign';
import { SNACK_DEAL } from '@/content/data';
import { Reveal } from '@/motion/Reveal';
import { SnackBox } from './SnackBox';
import styles from './SnackNight.module.css';

export function SnackNight() {
  return (
    <section id="snacks" className="paper section" aria-labelledby="snacks-title">
      <div className={`wrap ${styles.grid}`}>
        <Reveal className={styles.copy}>
          <p className="mono quiet">Snack night = free movie night</p>
          <h2 id="snacks-title" className="h2">
            {SNACK_DEAL.headline[0]} <em>{SNACK_DEAL.headline[1]}</em>
          </h2>
          <p className="lead">{SNACK_DEAL.line}</p>
          <ol className={styles.steps}>
            {SNACK_DEAL.steps.map((step, i) => (
              <li key={step} className={styles.step}>
                <span className={`h2 ${styles.n}`} aria-hidden="true">
                  {i + 1}
                </span>
                <span className="lead">{step}</span>
              </li>
            ))}
          </ol>
          <p className="mono quiet">{SNACK_DEAL.fine}</p>
        </Reveal>
        <SnackBox>
          <PopcornBox partner={SNACK_DEAL.partner} line="One film on us." className={styles.plate} />
        </SnackBox>
      </div>
    </section>
  );
}
