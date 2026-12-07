import { ScrollDirector } from '@/motion/director';
import { BackOn } from '@/sections/BackOn';
import { SiteBar } from '@/sections/Brand';
import { Ending, Footer } from '@/sections/Ending';
import { FindOne } from '@/sections/FindOne';
import { Hero } from '@/sections/Hero';
import { Ladder } from '@/sections/Ladder';
import { Machine } from '@/sections/Machine';
import { SnackNight } from '@/sections/SnackNight';
import { ThisWeek } from '@/sections/ThisWeek';
import { TheMath } from '@/sections/TheMath';
import { YourNumbers } from '@/sections/YourNumbers';

export default function Page() {
  return (
    <>
      <ScrollDirector />
      <SiteBar />
      <main id="main">
        <Hero />
        <BackOn />
        <Machine />
        <Ladder />
        <TheMath />
        <YourNumbers />
        <SnackNight />
        <ThisWeek />
        <FindOne />
        <Ending />
      </main>
      <Footer />
    </>
  );
}
