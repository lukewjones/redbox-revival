'use client';
/**
 * The popcorn box with its QR code. Scan it and a light sweeps the code,
 * kernels pop, and the app's card slides up with a free-movie code. The
 * drawing arrives as children from the server; this holds the phase.
 */
import { useEffect, useState, type CSSProperties, type ReactNode } from 'react';
import { BOX } from '@/art/Campaign';
import styles from './SnackNight.module.css';

const ALPHABET = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
const SCAN_MS = 1100;

type Phase = { readonly kind: 'idle' } | { readonly kind: 'scanning' } | { readonly kind: 'done'; readonly code: string };
type CSSVars = CSSProperties & { readonly [k: `--${string}`]: string | number };

function makeCode(): string {
  const bytes = new Uint32Array(4);
  crypto.getRandomValues(bytes);
  return `RBX-${Array.from(bytes, (n) => ALPHABET.charAt(n % ALPHABET.length)).join('')}`;
}

function pct(n: number): string {
  return `${((n / BOX.view) * 100).toFixed(3)}%`;
}

const GEOMETRY: CSSVars = {
  '--qx': pct(BOX.qr.x),
  '--qy': pct(BOX.qr.y),
  '--qs': pct(BOX.qr.size),
};

export function SnackBox({ children }: { children: ReactNode }) {
  const [phase, setPhase] = useState<Phase>({ kind: 'idle' });

  useEffect(() => {
    if (phase.kind !== 'scanning') return;
    const id = window.setTimeout(() => setPhase({ kind: 'done', code: makeCode() }), SCAN_MS);
    return () => window.clearTimeout(id);
  }, [phase]);

  const scan = () => setPhase((p) => (p.kind === 'scanning' ? p : { kind: 'scanning' }));

  return (
    <div className={styles.box} data-phase={phase.kind} style={GEOMETRY}>
      <div className={styles.art} onClick={scan}>
        {children}
        <div className={styles.qr} aria-hidden="true">
          <span className={styles.beam} />
        </div>
        <div className={styles.card} aria-hidden="true">
          <span className={styles.cardTop}>
            <span className={styles.mark}>redbox</span> Free movie unlocked
          </span>
          <span className={styles.code}>{phase.kind === 'done' ? phase.code : 'RBX-····'}</span>
          <span className={styles.cardTop}>Opens in the app</span>
        </div>
      </div>
      <div className={styles.controls}>
        <button type="button" className={styles.scan} onClick={scan} disabled={phase.kind === 'scanning'}>
          {phase.kind === 'done' ? 'Scan another box' : 'Scan the code'}
        </button>
        <p className={styles.status} aria-live="polite">
          {phase.kind === 'idle' ? 'Point your phone at the box.' : null}
          {phase.kind === 'scanning' ? 'Scanning…' : null}
          {phase.kind === 'done' ? (
            <>
              Free movie: <em>{phase.code}</em>
            </>
          ) : null}
        </p>
      </div>
    </div>
  );
}
