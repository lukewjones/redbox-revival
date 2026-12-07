'use client';
/**
 * A section that stops and holds while the scroll plays it out, a beat at a
 * time. It says up front how long it holds, counts the beats, and offers a
 * way past. When pinning isn't allowed (reduced motion, a small or short
 * window) the same markup is an ordinary section and every beat is visible.
 */
import { useCallback, useRef, type CSSProperties, type ReactNode } from 'react';
import { trackHold } from './director';
import styles from './Hold.module.css';

type CSSVars = CSSProperties & { readonly [k: `--${string}`]: string | number };

const WORDS = ['zero', 'one', 'two', 'three', 'four', 'five', 'six'] as const;

export function Hold({
  id,
  beats,
  after,
  label,
  labelledBy,
  className,
  children,
}: {
  id: string;
  beats: 2 | 3 | 4 | 5 | 6;
  /** id of the element to skip to. */
  after: string;
  /** What this section is, for the skip link. */
  label: string;
  labelledBy: string;
  className?: string;
  children: ReactNode;
}) {
  const meter = useRef<HTMLSpanElement>(null);
  const count = useRef<HTMLSpanElement>(null);
  const ref = useCallback(
    (el: HTMLElement | null) => (el ? trackHold(el, beats, meter, count) : undefined),
    [beats],
  );
  const style: CSSVars = { '--beats': beats };

  return (
    <section
      id={id}
      ref={ref}
      aria-labelledby={labelledBy}
      className={className ? `${styles.hold} ${className}` : styles.hold}
      data-beat="0"
      style={style}
    >
      <div className={styles.stage}>
        <p className={styles.meter}>
          <span className={styles.notice}>
            <span className="sr-only">This section holds for {WORDS[beats]} scroll steps.</span>
            <span aria-hidden="true">
              <span ref={count}>1 of {beats}</span>
            </span>
          </span>
          <span className={styles.track} aria-hidden="true">
            <span ref={meter} className={styles.fill} />
          </span>
          <a className={styles.skip} href={`#${after}`}>
            Skip ahead<span className="sr-only"> past {label}</span>
          </a>
        </p>
        {children}
      </div>
    </section>
  );
}
