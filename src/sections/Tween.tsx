'use client';
/**
 * A dollar figure that rolls to its new value instead of jumping.
 *
 * React renders the first value once and never touches the text again; the
 * roll writes textContent through a ref on animation frames. No state is set
 * per frame. Under reduced motion it simply jumps.
 */
import { useEffect, useRef, useState } from 'react';
import { cents, wholeDollars, type Cents } from '@/lib/money';

const DURATION = 520;

export function Tween({ value, className }: { value: Cents; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const shown = useRef<number>(value);
  const [first] = useState(() => wholeDollars(value));

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const from = shown.current;
    const to = value;
    if (from === to) return;
    if (document.documentElement.dataset.motion !== 'on') {
      shown.current = to;
      el.textContent = wholeDollars(to);
      return;
    }
    const start = performance.now();
    let frame = 0;
    const step = (now: number) => {
      const t = Math.min(1, (now - start) / DURATION);
      const eased = 1 - Math.pow(1 - t, 3);
      const v = Math.round(from + (to - from) * eased);
      shown.current = v;
      el.textContent = wholeDollars(cents(v));
      if (t < 1) frame = window.requestAnimationFrame(step);
    };
    frame = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(frame);
  }, [value]);

  return (
    <span ref={ref} className={className}>
      {first}
    </span>
  );
}
