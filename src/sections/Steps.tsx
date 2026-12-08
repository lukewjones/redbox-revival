import styles from './Steps.module.css';

/** A short numbered run of steps. Used wherever the page says "how". */
export function Steps({ steps }: { steps: readonly string[] }) {
  return (
    <ol className={styles.steps}>
      {steps.map((step, i) => (
        <li key={step} className={styles.step}>
          <span className={`h2 ${styles.n}`} aria-hidden="true">
            {i + 1}
          </span>
          <span className="lead">{step}</span>
        </li>
      ))}
    </ol>
  );
}
