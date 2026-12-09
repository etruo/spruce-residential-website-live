import Navbar from '@/components/Navbar';
import HeroCarousel from '@/components/HeroCarousel';
import Values from '@/components/Values';
import Listings from '@/components/Listings';
import Testimonials from '@/components/Testimonials';
import ResidentTools from '@/components/ResidentTools';
import Owners from '@/components/Owners';
import About from '@/components/About';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main>
      <Navbar />
      <HeroCarousel />
      <Values />
      <Listings />
      <Testimonials />
      <ResidentTools />
      <Owners />
      <About />
      <Contact />
      <Footer />
    </main>
  );
}
