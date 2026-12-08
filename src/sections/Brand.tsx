import styles from './Brand.module.css';

/** The name in its box. One of the few places red is allowed. */
export function Wordmark({ size = 'small' }: { size?: 'small' | 'large' }) {
  return <span className={`${styles.wordmark} ${size === 'large' ? styles.large : ''}`}>redbox</span>;
}

export function SiteBar() {
  return (
    <header className={`night ${styles.bar}`}>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <div className={`wrap ${styles.inner}`}>
        <Wordmark />
        <nav aria-label="Sections">
          <ul className={styles.nav}>
            <li>
              <a href="#everywhere">How it works</a>
            </li>
            <li>
              <a href="#prices">Prices</a>
            </li>
            <li>
              <a href="#snacks">Free movie night</a>
            </li>
            <li>
              <a href="#kiosk">Kiosks</a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
