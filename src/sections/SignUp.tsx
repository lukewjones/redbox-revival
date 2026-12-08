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
      <label htmlFor={id} className="mono">
        Email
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
          Send me the app
        </button>
      </div>
      <p role="status" className={`mono ${styles.status}`}>
        {sent ? 'Check your inbox for the app and your 2-for-1 code. (Demo: nothing was sent.)' : ''}
      </p>
    </form>
  );
}
