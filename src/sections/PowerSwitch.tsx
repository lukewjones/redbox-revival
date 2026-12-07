'use client';
/**
 * The machine, off since 2024, with a switch. The drawing arrives as
 * children from the server; this only flips one attribute and the CSS
 * does the rest (the flicker, the light, the sign falling away).
 */
import { useState, type ReactNode } from 'react';
import styles from './BackOn.module.css';

export function PowerSwitch({ children }: { children: ReactNode }) {
  const [on, setOn] = useState(false);
  return (
    <div className={styles.stage} data-power={on ? 'on' : 'off'}>
      <div className={styles.art}>{children}</div>
      <div className={styles.controls}>
        <button type="button" className={styles.switch} aria-pressed={on} onClick={() => setOn((v) => !v)}>
          <span className={styles.knob} aria-hidden="true" />
          {on ? 'Switch it off' : 'Switch it back on'}
        </button>
        <p className={styles.status} aria-live="polite">
          {on ? <em>Back on.</em> : 'Off since 2024.'}
        </p>
      </div>
    </div>
  );
}
