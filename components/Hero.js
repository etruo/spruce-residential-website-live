'use client';

import Image from 'next/image';
import { FadeUp } from './Animations';
import { site } from '@/lib/site';

const scrollTo = (e, href) => {
  e.preventDefault();
  document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
};

export default function Hero() {
  return (
    <section id="home" className="bg-cream px-6 md:px-12 pt-32 pb-16 md:pt-40 md:pb-24">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-10 md:gap-16 items-center">
        <FadeUp>
          <h1 className="text-[clamp(2.4rem,5vw,4rem)] text-mahogany mb-6 max-w-[14ch]">
            A place to call <em className="text-bark">home</em>, not just a place to live.
          </h1>
          <p className="text-lg leading-relaxed text-forest mb-8 max-w-lg">
            {site.name} manages homes across the Wichita metro with a white glove approach, because your comfort and community matter more than anything.
          </p>
          <div className="flex flex-wrap gap-3">
            <a
              href="#listings"
              onClick={(e) => scrollTo(e, '#listings')}
              className="inline-flex items-center rounded-full bg-spruce px-7 py-3.5 text-[0.95rem] font-semibold text-highlight transition-transform duration-300 hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-spruce"
            >
              Browse homes
            </a>
            <a
              href={site.appfolio.portal}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center rounded-full bg-sand px-7 py-3.5 text-[0.95rem] font-semibold text-bark transition-transform duration-300 hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bark"
            >
              Resident portal
            </a>
          </div>
          {/* Figures vouched by Ethan 2026-12-09. The Google rating is checked at each release. */}
          <p className="mt-6 text-sm text-bark">150+ homes · 4.9 stars on Google · 3 year average stay</p>
        </FadeUp>

        <FadeUp delay={0.15}>
          <div className="grid grid-cols-[1.3fr_1fr] grid-rows-2 gap-3 aspect-[1.15]">
            <div className="relative row-span-2 overflow-hidden rounded-2xl">
              <Image src="/photos/stoneybrook-front.jpg" alt="Two-story brick and siding apartment building with balconies under a clear sky" fill sizes="(max-width: 768px) 60vw, 30vw" className="object-cover" priority />
            </div>
            <div className="relative overflow-hidden rounded-2xl">
              <Image src="/photos/stoneybrook-pool.jpg" alt="Community pool seen from above" fill sizes="(max-width: 768px) 40vw, 20vw" className="object-cover" />
            </div>
            <div className="relative overflow-hidden rounded-2xl">
              <Image src="/photos/stoneybrook-clubhouse.jpg" alt="Clubhouse lounge with beamed ceiling" fill sizes="(max-width: 768px) 40vw, 20vw" className="object-cover" />
            </div>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
