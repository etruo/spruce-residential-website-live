'use client';

import { FadeUp } from './Animations';
import { site } from '@/lib/site';

export default function Listings() {
  return (
    <section id="listings" className="py-20 md:py-24 px-6 md:px-12 bg-cream text-forest">
      <div className="max-w-7xl mx-auto">
        <FadeUp>
          <p className="eyebrow text-sm mb-3 text-spruce">Available homes</p>
          <h2 className="text-[clamp(1.9rem,3.4vw,2.6rem)] text-forest mb-4">
            Find your next <em className="text-spruce">home</em>.
          </h2>
          <p className="text-base leading-relaxed max-w-xl mb-8">
            Browse our currently available rentals across the Wichita metro. Listings update automatically, so what you see is what is available right now.
          </p>
        </FadeUp>

        <FadeUp delay={0.15}>
          <div className="relative overflow-hidden rounded-2xl bg-white border border-spruce/20">
            <p className="absolute inset-x-0 top-10 text-center text-sm text-forest" aria-hidden="true">
              Loading available homes from AppFolio...
            </p>
            <iframe
              src={site.appfolio.listings}
              className="appfolio-iframe"
              title="Spruce Residential available listings"
              loading="lazy"
            />
          </div>
          <div className="mt-6 flex flex-wrap items-center gap-4">
            <a
              href={site.appfolio.listings}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center rounded-full bg-spruce px-7 py-3.5 text-[0.95rem] font-semibold text-highlight transition-transform duration-300 hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-spruce"
            >
              View all listings
            </a>
            <p className="text-sm">Each listing has its own Contact Us and Apply Now.</p>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
