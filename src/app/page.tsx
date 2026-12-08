import { ScrollDirector } from '@/motion/director';
import { SiteBar } from '@/sections/Brand';
import { Comeback } from '@/sections/Comeback';
import { Ending, Footer } from '@/sections/Ending';
import { Hero } from '@/sections/Hero';
import { Ladder } from '@/sections/Ladder';
import { SnackNight } from '@/sections/SnackNight';
import { TheMath } from '@/sections/TheMath';
import { ThisWeek } from '@/sections/ThisWeek';
import { YourNumbers } from '@/sections/YourNumbers';

/*
 * The order follows the plan: it's back; the kiosk comes back on, how it
 * works, and the same Redbox on your TV and phone (one sequence); what it
 * costs; why it's better; the popcorn deal; what's new; the first-night offer.
 * Surfaces alternate night and paper all the way down.
 */
export default function Page() {
  return (
    <>
      <ScrollDirector />
      <SiteBar />
      <main id="main">
        <Hero />
        <Comeback />
        <Ladder />
        <TheMath />
        <YourNumbers />
        <SnackNight />
        <ThisWeek />
        <Ending />
      </main>
      <Footer />
    </>
  );
}
