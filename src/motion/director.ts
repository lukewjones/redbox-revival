'use client';
/**
 * The scroll engine. One listener, one animation frame, two phases.
 *
 * Components register the elements they want moved (through ref callbacks)
 * into the sets below. The single passive scroll listener only schedules a
 * frame. Each frame reads every measurement first, then writes every style,
 * so the browser lays out once per frame no matter how many things move.
 *
 * Nothing here touches React state. Writes go straight to the registered
 * elements: a data attribute, a custom property, a transform, some text.
 */
import { useEffect, type RefObject } from 'react';
import { MOTION_QUERY, PIN_QUERY } from './query';

type HoldTrack = {
  readonly el: HTMLElement;
  readonly beats: number;
  readonly meter: RefObject<HTMLElement | null>;
  readonly count: RefObject<HTMLElement | null>;
  beat: number;
  p: number;
};

const holds = new Set<HoldTrack>();
const reveals = new Set<HTMLElement>();

let wake: () => void = () => {};
let lastActivity = 0;

export function trackHold(
  el: HTMLElement,
  beats: number,
  meter: RefObject<HTMLElement | null>,
  count: RefObject<HTMLElement | null>,
): () => void {
  const t: HoldTrack = { el, beats, meter, count, beat: 0, p: -1 };
  holds.add(t);
  wake();
  return () => {
    holds.delete(t);
  };
}

export function trackReveal(el: HTMLElement): () => void {
  if (el.dataset.shown === undefined) reveals.add(el);
  wake();
  return () => {
    reveals.delete(el);
  };
}

/** Milliseconds since the visitor last scrolled, pointed or typed. */
export function idleTime(now: number): number {
  return now - lastActivity;
}

export function noteActivity(): void {
  lastActivity = performance.now();
}

function clamp01(n: number): number {
  return n < 0 ? 0 : n > 1 ? 1 : n;
}

/** Mounted once, near the top of the page. Renders nothing. */
export function ScrollDirector() {
  useEffect(() => {
    const root = document.documentElement;
    const motionMq = window.matchMedia(MOTION_QUERY);
    const pinMq = window.matchMedia(PIN_QUERY);
    let frame = 0;

    const run = () => {
      frame = 0;
      const motion = root.dataset.motion === 'on';
      const pinned = root.dataset.pin === 'on';

      /* ---- read ---------------------------------------------------- */
      const vh = window.innerHeight;
      const revealTops: Array<readonly [HTMLElement, number]> = [];
      if (motion) {
        for (const el of reveals) revealTops.push([el, el.getBoundingClientRect().top]);
      }
      const holdRects: Array<readonly [HoldTrack, number, number]> = [];
      if (pinned) {
        for (const h of holds) {
          const r = h.el.getBoundingClientRect();
          holdRects.push([h, r.top, r.height]);
        }
      }

      /* ---- write --------------------------------------------------- */
      if (!motion) {
        for (const el of reveals) el.dataset.shown = '';
        reveals.clear();
      } else {
        for (const [el, top] of revealTops) {
          if (top < vh * 0.88) {
            el.dataset.shown = '';
            reveals.delete(el);
          }
        }
      }

      if (!pinned) {
        for (const h of holds) {
          if (h.beat !== 0) {
            h.beat = 0;
            h.el.dataset.beat = '0';
          }
          h.p = -1;
        }
      }

      for (const [h, top, height] of holdRects) {
        const travel = height - vh;
        const p = travel > 0 ? clamp01(-top / travel) : 0;
        const beat = Math.min(h.beats - 1, Math.floor(p * h.beats));
        if (Math.abs(p - h.p) > 0.0005) {
          h.p = p;
          h.el.style.setProperty('--p', p.toFixed(4));
          const meter = h.meter.current;
          if (meter) meter.style.transform = `scaleX(${p.toFixed(4)})`;
        }
        if (beat !== h.beat) {
          h.beat = beat;
          h.el.dataset.beat = String(beat);
          const count = h.count.current;
          if (count) count.textContent = `${beat + 1} of ${h.beats}`;
        }
      }
    };

    const schedule = () => {
      if (frame === 0) frame = window.requestAnimationFrame(run);
    };

    const onScroll = () => {
      noteActivity();
      schedule();
    };

    const onMedia = () => {
      root.dataset.motion = motionMq.matches ? 'on' : 'off';
      root.dataset.pin = pinMq.matches ? 'on' : 'off';
      schedule();
    };

    wake = schedule;
    noteActivity();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', schedule, { passive: true });
    motionMq.addEventListener('change', onMedia);
    pinMq.addEventListener('change', onMedia);
    onMedia();

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', schedule);
      motionMq.removeEventListener('change', onMedia);
      pinMq.removeEventListener('change', onMedia);
      if (frame !== 0) window.cancelAnimationFrame(frame);
      frame = 0;
      wake = () => {};
    };
  }, []);

  return null;
}
