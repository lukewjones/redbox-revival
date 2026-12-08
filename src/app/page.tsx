import { ScrollDirector } from '@/motion/director';
import { App } from '@/sections/App';
import { BackOn } from '@/sections/BackOn';
import { SiteBar } from '@/sections/Brand';
import { Ending, Footer } from '@/sections/Ending';
import { Hero } from '@/sections/Hero';
import { Ladder } from '@/sections/Ladder';
import { Machine } from '@/sections/Machine';
import { SnackNight } from '@/sections/SnackNight';
import { TheMath } from '@/sections/TheMath';
import { ThisWeek } from '@/sections/ThisWeek';
import { YourNumbers } from '@/sections/YourNumbers';

/*
 * The order follows the plan: what's back, how it works (the app first),
 * what it costs, why it's better, the kiosk for anyone who misses it, the
 * popcorn deal, what's new, and the first-night offer.
 */
export default function Page() {
  return (
    <>
      <ScrollDirector />
      <SiteBar />
      <main id="main">
        <Hero />
        <BackOn />
        <App />
        <Ladder />
        <TheMath />
        <YourNumbers />
        <Machine />
        <SnackNight />
        <ThisWeek />
        <Ending />
      </main>
      <Footer />
    </>
  );
}
