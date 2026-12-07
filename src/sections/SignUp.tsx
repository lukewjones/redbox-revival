'use client';
/**
 * A sign-up for the class demo. Nothing typed here leaves the page.
 */
import { useId, useState, type FormEvent } from 'react';
import styles from './Ending.module.css';

export function SignUp() {
  const id = useId();
  const [sent, setSent] = useState(false);

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    e.currentTarget.reset();
    setSent(true);
  };

  return (
    <form className={styles.form} onSubmit={submit} data-sent={sent ? 'yes' : 'no'}>
      <label htmlFor={id} className="lead">
        Get a heads-up when your nearest kiosk is back on.
      </label>
      <div className={styles.row}>
        <input
          id={id}
          name="email"
          type="email"
          required
          autoComplete="email"
          placeholder="you@example.com"
          className={styles.input}
        />
        <button type="submit" className={styles.button}>
          Notify me
        </button>
      </div>
      <p role="status" className={`mono ${styles.status}`}>
        {sent ? 'You’re on the list. (Demo: nothing was sent.)' : ''}
      </p>
    </form>
  );
}
