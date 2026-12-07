'use client';
/**
 * The popcorn box, openable. Open it and the lid lifts, kernels pop, and a
 * ticket with a free-rental code rises out. The drawing arrives as children
 * from the server; this flips one attribute and holds the code.
 */
import { useState, type ReactNode } from 'react';
import styles from './SnackNight.module.css';

const ALPHABET = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';

function makeCode(): string {
  const bytes = new Uint32Array(4);
  crypto.getRandomValues(bytes);
  return `RBX-${Array.from(bytes, (n) => ALPHABET.charAt(n % ALPHABET.length)).join('')}`;
}

export function SnackBox({ children }: { children: ReactNode }) {
  const [code, setCode] = useState<string | null>(null);
  const open = code !== null;
  const toggle = () => setCode((c) => (c ? null : makeCode()));

  return (
    <div className={styles.box} data-open={open ? 'yes' : 'no'}>
      <div className={styles.art} onClick={toggle}>
        {children}
        <div className={styles.mouth} aria-hidden="true">
          <div className={styles.ticket}>
            <span className={styles.ticketTop}>Free movie night</span>
            <span className={styles.code}>{code ?? 'RBX-····'}</span>
          </div>
        </div>
      </div>
      <div className={styles.controls}>
        <button type="button" className={styles.open} onClick={toggle} aria-expanded={open}>
          {open ? 'Close the box' : 'Open the box'}
        </button>
        <p className={styles.status} aria-live="polite">
          {open ? (
            <>
              Your code: <em>{code}</em>
            </>
          ) : (
            'There’s a code inside.'
          )}
        </p>
      </div>
    </div>
  );
}
