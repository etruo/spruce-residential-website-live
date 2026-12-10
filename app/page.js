import Navbar from '@/components/Navbar';
import HeroCarousel from '@/components/HeroCarousel';
import Values from '@/components/Values';
import About from '@/components/About';
import Listings from '@/components/Listings';
import ResidentTools from '@/components/ResidentTools';
import Testimonials from '@/components/Testimonials';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

// Resident-facing page. Owner management lives at /owners (Ethan, 2026-12-09).
export default function Home() {
  return (
    <main>
      <Navbar />
      <HeroCarousel />
      <Values />
      <About />
      <Listings />
      <ResidentTools />
      <Testimonials />
      <Contact />
      <Footer />
    </main>
  );
}
