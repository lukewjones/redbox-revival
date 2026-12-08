'use client';
/**
 * The machine's working parts: the glass you tap and the slot a case comes
 * out of. The drawing itself arrives as children, rendered on the server;
 * this component only lays the live layer exactly over it.
 *
 * State here changes markup (which page, which phase), so it is real React
 * state. Nothing here listens to scroll.
 */
import { useCallback, useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { KIOSK } from '@/art/Kiosk';
import { DiscCase } from '@/art/primitives';
import type { TierId, TierInk } from '@/content/types';
import { idleTime, noteActivity } from '@/motion/director';
import styles from './KioskControls.module.css';

export type ScreenTitle = {
  readonly slug: string;
  readonly name: string;
  readonly tier: TierId;
  readonly flag: string;
  readonly ink: TierInk;
  readonly price: string;
  readonly window: string;
};

type Phase =
  | { readonly kind: 'browse' }
  | { readonly kind: 'dispensing'; readonly title: ScreenTitle }
  | { readonly kind: 'take'; readonly title: ScreenTitle; readonly due: string }
  | { readonly kind: 'thanks'; readonly title: ScreenTitle }
  | { readonly kind: 'retracted'; readonly title: ScreenTitle }
  | { readonly kind: 'empty' };

const PER_PAGE = 3;
const ATTRACT_AFTER_MS = 45_000;
const DISPENSE_MS = 1_500;
const UNCLAIMED_MS = 20_000;
const MESSAGE_MS = 2_800;

type CSSVars = CSSProperties & { readonly [k: `--${string}`]: string | number };

/** Percentages of the machine's width, so they track the drawing at any size. */
function pct(n: number): string {
  return `${((n / KIOSK.view.w) * 100).toFixed(3)}%`;
}

const GEOMETRY: CSSVars = {
  '--sx': pct(KIOSK.screen.x),
  '--sy': pct(KIOSK.screen.y),
  '--sw': pct(KIOSK.screen.w),
  '--s-ratio': `${KIOSK.screen.w} / ${KIOSK.screen.h}`,
  '--tx': pct(KIOSK.tray.x),
  '--ty': pct(KIOSK.tray.y),
  '--tw': pct(KIOSK.tray.w),
  '--t-ratio': `${KIOSK.tray.w} / ${KIOSK.tray.h}`,
  '--slot-mid': pct(KIOSK.slot.y + KIOSK.slot.h / 2),
};

function dueBack(t: ScreenTitle): string {
  if (t.tier === 'free') return 'No due date';
  const due = new Date(Date.now() + 48 * 60 * 60 * 1000);
  const day = due.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
  return `Due back ${day}, 9 PM`;
}

let greeted = false;

export function KioskControls({ titles, children }: { titles: readonly ScreenTitle[]; children: ReactNode }) {
  const [page, setPage] = useState(0);
  const [phase, setPhase] = useState<Phase>({ kind: 'browse' });
  const screen = useRef<HTMLDivElement>(null);

  const pages = Math.max(1, Math.ceil(titles.length / PER_PAGE));
  const shown = titles.slice(page * PER_PAGE, page * PER_PAGE + PER_PAGE);
  const caseLabel = (phase.kind === 'browse' || phase.kind === 'empty' ? titles[0]?.name : phase.title.name) ?? '';

  /* The machine moves itself along between phases. */
  useEffect(() => {
    let next: (() => Phase) | null = null;
    let after = MESSAGE_MS;
    switch (phase.kind) {
      case 'dispensing': {
        const title = phase.title;
        next = () => ({ kind: 'take', title, due: dueBack(title) });
        after = DISPENSE_MS;
        break;
      }
      case 'take': {
        const title = phase.title;
        next = () => ({ kind: 'retracted', title });
        after = UNCLAIMED_MS;
        break;
      }
      case 'thanks':
      case 'retracted':
      case 'empty':
        next = () => ({ kind: 'browse' });
        break;
      case 'browse':
        break;
    }
    if (!next) return;
    const go = next;
    const id = window.setTimeout(() => setPhase(go()), after);
    return () => window.clearTimeout(id);
  }, [phase]);

  /* Left alone long enough, it does what kiosks do: asks to be touched. */
  useEffect(() => {
    const el = screen.current;
    if (!el) return;
    const wakeUp = () => {
      noteActivity();
      if (el.dataset.attract !== undefined) delete el.dataset.attract;
    };
    const opts = { passive: true } as const;
    window.addEventListener('pointerdown', wakeUp, opts);
    window.addEventListener('pointermove', wakeUp, opts);
    window.addEventListener('keydown', wakeUp, opts);
    const timer = window.setInterval(() => {
      if (idleTime(performance.now()) > ATTRACT_AFTER_MS) el.dataset.attract = '';
    }, 5_000);

    if (!greeted) {
      greeted = true;
      console.info(
        '%cKIOSK 0001  ONLINE\n%d TITLES LOADED\nMEMBERSHIP: NONE\nLATE FEE: NONE\n\nWelcome back.',
        'font-family: monospace; line-height: 1.5',
        titles.length,
      );
    }

    return () => {
      window.removeEventListener('pointerdown', wakeUp);
      window.removeEventListener('pointermove', wakeUp);
      window.removeEventListener('keydown', wakeUp);
      window.clearInterval(timer);
      delete el.dataset.attract;
    };
  }, [titles.length]);

  const choose = useCallback((t: ScreenTitle) => setPhase({ kind: 'dispensing', title: t }), []);

  const pressSlot = useCallback(() => {
    setPhase((p) => {
      if (p.kind === 'take') return { kind: 'thanks', title: p.title };
      if (p.kind === 'browse') return { kind: 'empty' };
      return p;
    });
  }, []);

  const announce = (() => {
    switch (phase.kind) {
      case 'browse':
        return '';
      case 'dispensing':
        return `Getting ${phase.title.name}.`;
      case 'take':
        return `Please take your disc. ${phase.title.name}, ${phase.title.price}. ${phase.due}.`;
      case 'thanks':
        return 'Enjoy the film.';
      case 'retracted':
        return 'Disc not taken. It has gone back into the machine.';
      case 'empty':
        return 'No disc detected.';
    }
  })();

  return (
    <div className={styles.root} style={GEOMETRY} data-phase={phase.kind}>
      <div className={styles.drawing}>{children}</div>

      <div ref={screen} className={styles.screen} data-part="screen" role="group" aria-label="Kiosk screen">
        {phase.kind === 'browse' ? (
          <div className={styles.browse}>
            <p className={styles.head}>
              <span>Tonight</span>
              <span aria-label={`Page ${page + 1} of ${pages}`}>
                {page + 1}/{pages}
              </span>
            </p>
            <ul className={styles.list}>
              {shown.map((t) => (
                <li key={t.slug}>
                  <button type="button" className={styles.row} onClick={() => choose(t)}>
                    <span className={styles.flag} data-ink={t.ink}>
                      {t.flag}
                    </span>
                    <span className={styles.name}>{t.name}</span>
                    <span className={styles.price}>{t.price}</span>
                  </button>
                </li>
              ))}
            </ul>
            <p className={styles.pager}>
              <button
                type="button"
                className={styles.page}
                onClick={() => setPage((n) => (n + pages - 1) % pages)}
                aria-label="Previous page of titles"
              >
                ▲
              </button>
              <button
                type="button"
                className={styles.page}
                onClick={() => setPage((n) => (n + 1) % pages)}
                aria-label="Next page of titles"
              >
                ▼
              </button>
            </p>
          </div>
        ) : (
          <div className={styles.message}>
            {phase.kind === 'dispensing' ? (
              <>
                <p>One moment.</p>
                <p className={styles.dim}>Getting {phase.title.name}.</p>
              </>
            ) : null}
            {phase.kind === 'take' ? (
              <>
                <p>Please take your disc.</p>
                <p className={styles.dim}>
                  {phase.title.name} · {phase.title.price}
                </p>
                <p className={styles.dim}>{phase.due}</p>
              </>
            ) : null}
            {phase.kind === 'thanks' ? <p>Enjoy the film.</p> : null}
            {phase.kind === 'retracted' ? (
              <>
                <p>Disc not taken.</p>
                <p className={styles.dim}>Returned to the machine. You were not charged.</p>
              </>
            ) : null}
            {phase.kind === 'empty' ? (
              <>
                <p>No disc detected.</p>
                <p className={styles.dim}>Insert the case label side up.</p>
              </>
            ) : null}
          </div>
        )}
        <div className={styles.attract} aria-hidden="true">
          <p>Touch the screen</p>
          <p className={styles.dim}>
            Films from $0.00<span className={styles.caret} />
          </p>
        </div>
      </div>

      <div className={styles.tray} aria-hidden="true">
        <svg className={styles.disc} data-part="disc" viewBox={`0 0 ${KIOSK.tray.w} ${KIOSK.tray.h}`} focusable="false">
          <DiscCase x={14} y={0} w={120} label={caseLabel.toUpperCase().slice(0, 16)} />
        </svg>
      </div>

      <button
        type="button"
        className={styles.slot}
        data-part="slot"
        onClick={pressSlot}
        aria-label={phase.kind === 'take' ? 'Take your disc from the slot' : 'Disc slot'}
      />

      <p className="sr-only" aria-live="polite">
        {announce}
      </p>
    </div>
  );
}
