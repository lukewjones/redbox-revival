import { LivingRoom } from '@/art/Room';
import { APP_PICKS, TIERS, titleBySlug } from '@/content/data';
import { price } from '@/lib/money';
import { Reveal } from '@/motion/Reveal';
import { AppDemo, type AppTitle } from './AppDemo';
import { Steps } from './Steps';
import styles from './App.module.css';

const STEPS = [
  'Open Redbox on your phone, laptop or TV.',
  'Watch older movies free, with a few ads.',
  'Rent a new one once. No subscription.',
] as const;

export function App() {
  const titles: AppTitle[] = APP_PICKS.map((slug) => {
    const t = titleBySlug(slug);
    const tier = TIERS[t.tier];
    return {
      slug,
      name: t.name,
      tag: tier.adSupported ? 'Free' : price(tier.price),
      free: tier.adSupported,
      poster: t.poster,
    };
  });

  return (
    <section id="app" className="night section" aria-labelledby="app-title">
      <div className={`wrap ${styles.grid}`}>
        <Reveal className={styles.copy}>
          <p className="mono quiet">How it works</p>
          <h2 id="app-title" className="h2">
            Pick a movie. Pay once. <em>Watch anywhere.</em>
          </h2>
          <Steps steps={STEPS} />
        </Reveal>
        <AppDemo titles={titles}>
          <LivingRoom className={styles.roomArt} />
        </AppDemo>
      </div>
    </section>
  );
}
