'use client';
/**
 * The phone and the TV. Tap a movie on the phone and it plays on the TV:
 * the two screens are the live layer over a server-rendered room. Selection
 * is state because it changes the markup; nothing here listens to scroll.
 */
import { useState, type CSSProperties, type ReactNode } from 'react';
import { PosterArt } from '@/art/Poster';
import { ROOM } from '@/art/Room';
import type { PosterSpec } from '@/content/types';
import styles from './App.module.css';

export type AppTitle = {
  readonly slug: string;
  readonly name: string;
  readonly tag: string;
  readonly free: boolean;
  readonly poster: PosterSpec;
};

type CSSVars = CSSProperties & { readonly [k: `--${string}`]: string | number };

function pct(n: number): string {
  return `${((n / ROOM.view.w) * 100).toFixed(3)}%`;
}

const GEOMETRY: CSSVars = {
  '--tx': pct(ROOM.tv.x),
  '--ty': pct(ROOM.tv.y),
  '--tw': pct(ROOM.tv.w),
  '--t-ratio': `${ROOM.tv.w} / ${ROOM.tv.h}`,
};

export function AppDemo({ titles, children }: { titles: readonly AppTitle[]; children: ReactNode }) {
  const [slug, setSlug] = useState<string | null>(null);
  const playing = titles.find((t) => t.slug === slug) ?? null;

  return (
    <div className={styles.demo} style={GEOMETRY} data-playing={playing ? 'yes' : 'no'}>
      <div className={styles.room}>{children}</div>

      <div className={styles.tv} aria-hidden="true">
        {playing ? (
          <div key={playing.slug} className={styles.now}>
            <svg viewBox="0 0 100 150" className={styles.poster} focusable="false">
              <PosterArt spec={playing.poster} box={{ x: 0, y: 0, w: 100, h: 150 }} />
            </svg>
            <div className={styles.nowText}>
              <span className={styles.nowLabel}>{playing.free ? 'Free · with ads' : 'Rented · 48 hours'}</span>
              <span className={styles.nowTitle}>{playing.name}</span>
            </div>
          </div>
        ) : (
          <div className={styles.idle}>
            <span className={styles.mark}>redbox</span>
            <span className={styles.nowLabel}>Pick a movie on your phone</span>
          </div>
        )}
      </div>

      <div className={styles.phone} role="group" aria-label="Redbox app">
        <p className={styles.appHead}>
          <span className={styles.mark}>redbox</span>
          <span className={styles.appSub}>No subscription</span>
        </p>
        <ul className={styles.list}>
          {titles.map((t) => (
            <li key={t.slug}>
              <button
                type="button"
                className={styles.row}
                aria-pressed={t.slug === slug}
                onClick={() => setSlug((s) => (s === t.slug ? null : t.slug))}
              >
                <span className={styles.rowName}>{t.name}</span>
                <span className={styles.tag} data-free={t.free ? 'yes' : 'no'}>
                  {t.tag}
                </span>
              </button>
            </li>
          ))}
        </ul>
        <p className={styles.appFoot}>{playing ? '▶ Playing on Living room TV' : 'Tap a movie'}</p>
      </div>

      <p className="sr-only" aria-live="polite">
        {playing ? `Playing ${playing.name} on the TV.` : ''}
      </p>
    </div>
  );
}
