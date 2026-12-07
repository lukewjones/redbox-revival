'use client';
/**
 * Your numbers against ours. Slider values are state because they change
 * the markup; everything else is computed from them on render.
 */
import { useId, useState, type CSSProperties } from 'react';
import { compareYear, dollars, price, wholeDollars, type Prices, type Year } from '@/lib/money';
import { Tween } from './Tween';
import styles from './MathBench.module.css';

type CSSVars = CSSProperties & { readonly [k: `--${string}`]: string | number };

function verdictText(y: Year): string {
  switch (y.verdict.kind) {
    case 'rentals':
      return `You’d keep ${wholeDollars(y.verdict.gap)} a year.`;
    case 'subscriptions':
      return `Keep your subscriptions. Renting costs ${wholeDollars(y.verdict.gap)} more.`;
    case 'even':
      return `About even. ${wholeDollars(y.verdict.gap)} apart.`;
  }
}

function breakEvenText(y: Year): string {
  if (y.breakEven === null || y.breakEven === 0) return 'At this bill, renting new films never wins.';
  const films = y.breakEven === 1 ? 'film' : 'films';
  return `Renting wins up to ${y.breakEven} new ${films} a month.`;
}

function Slider({
  label,
  hint,
  value,
  min,
  max,
  shown,
  spoken,
  onChange,
}: {
  label: string;
  hint: string;
  value: number;
  min: number;
  max: number;
  shown: string;
  spoken: string;
  onChange: (n: number) => void;
}) {
  const id = useId();
  const hintId = `${id}-hint`;
  const style: CSSVars = { '--fill': `${(((value - min) / (max - min)) * 100).toFixed(2)}%` };
  return (
    <div className={styles.field}>
      <div className={styles.labelRow}>
        <label htmlFor={id} className={styles.label}>
          {label}
        </label>
        <output htmlFor={id} className={`h3 ${styles.value}`}>
          {shown}
        </output>
      </div>
      <input
        id={id}
        type="range"
        className={styles.range}
        min={min}
        max={max}
        step={1}
        value={value}
        style={style}
        aria-valuetext={spoken}
        aria-describedby={hintId}
        onChange={(e) => onChange(Number(e.currentTarget.value))}
      />
      <p id={hintId} className="mono quiet">
        {hint}
      </p>
    </div>
  );
}

export function MathBench({ prices, startMonthly }: { prices: Prices; startMonthly: number }) {
  const [monthly, setMonthly] = useState(startMonthly);
  const [films, setFilms] = useState(2);
  const [nights, setNights] = useState(1);

  const year = compareYear(
    { monthlyStreaming: dollars(monthly), newFilmsPerMonth: films, openingNightsPerYear: nights },
    prices,
  );
  const top = Math.max(year.subscriptions, year.rentals, 1);
  const subsBar: CSSVars = { '--w': (year.subscriptions / top).toFixed(4) };
  const rentBar: CSSVars = { '--w': (year.rentals / top).toFixed(4) };

  return (
    <div className={styles.bench}>
      <form className={styles.inputs} onSubmit={(e) => e.preventDefault()} aria-label="Your viewing">
        <Slider
          label="Streaming, per month"
          hint="All your services."
          value={monthly}
          min={0}
          max={150}
          shown={`$${monthly}`}
          spoken={`${monthly} dollars a month`}
          onChange={setMonthly}
        />
        <Slider
          label="New films you watch, per month"
          hint={`${price(prices.newRelease)} each`}
          value={films}
          min={0}
          max={20}
          shown={String(films)}
          spoken={`${films} new films a month`}
          onChange={setFilms}
        />
        <Slider
          label="Opening nights, per year"
          hint={`${price(prices.openingNight)} each`}
          value={nights}
          min={0}
          max={12}
          shown={String(nights)}
          spoken={`${nights} opening nights a year`}
          onChange={setNights}
        />
      </form>

      <div className={styles.result}>
        <dl className={styles.bars}>
          <div className={styles.barRow}>
            <dt className="mono">Subscriptions, a year</dt>
            <dd className={styles.barCell}>
              <span className={styles.track}>
                <span className={styles.bar} data-kind="subs" style={subsBar} />
              </span>
              <Tween value={year.subscriptions} className={`h3 ${styles.sum}`} />
            </dd>
          </div>
          <div className={styles.barRow}>
            <dt className="mono">Rentals, a year</dt>
            <dd className={styles.barCell}>
              <span className={styles.track}>
                <span className={styles.bar} data-kind="rent" style={rentBar} />
              </span>
              <Tween value={year.rentals} className={`h3 ${styles.sum}`} />
            </dd>
          </div>
        </dl>
        <p className={`h3 ${styles.verdict}`} aria-live="polite" data-verdict={year.verdict.kind}>
          {verdictText(year)}
        </p>
        <p className="body quiet">{breakEvenText(year)}</p>
      </div>
    </div>
  );
}
