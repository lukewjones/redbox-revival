'use client';
/**
 * The machine, off since 2024, with a switch. The drawing arrives as
 * children from the server; this only flips one attribute and the CSS
 * does the rest (the flicker, the light, the sign falling away). When the
 * section is pinned, the scroll switches it on instead and the button hides.
 */
import { useState, type ReactNode } from 'react';
import styles from './Comeback.module.css';

export function PowerSwitch({
  className,
  controlsClassName,
  children,
}: {
  className?: string;
  controlsClassName?: string;
  children: ReactNode;
}) {
  const [on, setOn] = useState(false);
  return (
    <div className={className} data-power={on ? 'on' : 'off'}>
      {children}
      <div className={controlsClassName}>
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
