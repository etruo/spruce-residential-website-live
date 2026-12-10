import Navbar from '@/components/Navbar';
import Owners from '@/components/Owners';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import { site } from '@/lib/site';

export const metadata = {
  title: `Property management for owners | ${site.name}`,
  description:
    'Full-service residential property management in the Wichita metro, from single-family homes to communities of up to 100 units. Leasing, screening, rent collection, maintenance, turns and owner reporting.',
  alternates: { canonical: `${site.url}/owners` },
};

// Owner-facing page, kept off the resident home page (Ethan, 2026-12-09).
export default function OwnersPage() {
  return (
    <main>
      <Navbar />
      <div className="pt-20 md:pt-24 bg-cream" aria-hidden="true" />
      <Owners />
      <Contact
        defaultType="owner"
        showChoices={false}
        heading="Tell us about your property."
        intro="Address, unit count and what you need. We call you back, usually the same business day."
      />
      <Footer />
    </main>
  );
}
