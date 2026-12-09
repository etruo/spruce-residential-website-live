'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { site } from '@/lib/site';
import { scrollToAnchor } from '@/lib/scroll';

// Full-screen photo carousel of homes we manage, text in front (Ethan, 2026-12-09).
// A forest gradient scrim keeps the cream text readable on any photo; no bubble.
// Auto-advances every 6 s unless the visitor prefers reduced motion. Each photo
// names its property so Ethan can swap any he does not want shown.
const slides = [
  { src: '/photos/hero-stoneybrook-pool.jpg', alt: 'Community pool at Stoneybrook seen from above', place: 'Stoneybrook' },
  { src: '/photos/hero-155-n-dowell-front.jpg', alt: 'Renovated single-story home with a covered front porch and wide lawn', place: '155 N Dowell' },
  { src: '/photos/hero-6910-mainsgate-front.jpg', alt: 'Renovated grey home with an attached two-car garage under tall trees', place: '6910 E Mainsgate' },
  { src: '/photos/hero-150-s-tyler.jpg', alt: 'Single-story home with a wide lawn and attached garage', place: '150 S Tyler Rd' },
  { src: '/photos/hero-2141-s-erie.jpg', alt: 'Renovated red mid-century home under mature trees', place: '2141 S Erie St' },
  { src: '/photos/hero-6910-mainsgate-kitchen.jpg', alt: 'Renovated kitchen with white cabinets, granite counters and a vaulted ceiling', place: '6910 E Mainsgate' },
  { src: '/photos/hero-155-n-dowell-door.jpg', alt: 'White renovated home with a red front door and fenced yard', place: '155 N Dowell' },
  { src: '/photos/hero-glendale-916.jpg', alt: 'Duplex with a shared front lawn under mature trees', place: 'Glendale' },
  { src: '/photos/hero-1825-park-place.jpg', alt: 'Two-story home with a covered front porch', place: '1825 N Park Place' },
  { src: '/photos/hero-6910-mainsgate-side.jpg', alt: 'Side approach to a renovated grey home with a fenced yard', place: '6910 E Mainsgate' },
  { src: '/photos/hero-stoneybrook-clubhouse.jpg', alt: 'Clubhouse lounge with a beamed ceiling', place: 'Stoneybrook clubhouse' },
];

const INTERVAL_MS = 6000;


export default function HeroCarousel() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  // Restarts whenever the visitor picks a slide, so a chosen photo gets its full time.
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce || paused) return undefined;
    const t = setInterval(() => setIndex((i) => (i + 1) % slides.length), INTERVAL_MS);
    return () => clearInterval(t);
  }, [paused, index]);

  // Pause only for a real mouse hover; touch devices fire enter without leave.
  const onPointerEnter = (e) => { if (e.pointerType === 'mouse') setPaused(true); };
  const onPointerLeave = (e) => { if (e.pointerType === 'mouse') setPaused(false); };

  return (
    <section
      id="home"
      className="relative isolate h-[100svh] min-h-[600px] max-h-[960px] flex items-end md:items-center bg-forest text-cream overflow-hidden"
      onPointerEnter={onPointerEnter}
      onPointerLeave={onPointerLeave}
      aria-roledescription="carousel"
      aria-label="Homes we manage"
    >
      {slides.map((s, i) => (
        <div
          key={s.src}
          className={`absolute inset-0 transition-opacity duration-[1200ms] ease-out motion-reduce:transition-none ${i === index ? 'opacity-100' : 'opacity-0'}`}
          aria-hidden={i !== index}
        >
          <Image
            src={s.src}
            alt={s.alt}
            fill
            sizes="100vw"
            priority={i === 0}
            className="object-cover"
          />
        </div>
      ))}
      {/* Scrim: forest from the bottom-left so the words always read. */}
      <div className="absolute inset-0 bg-gradient-to-t from-forest/85 via-forest/45 to-forest/10 md:bg-gradient-to-r md:from-forest/80 md:via-forest/40 md:to-transparent" aria-hidden="true" />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-12 pt-32 pb-20 md:py-32">
        <h1 className="text-[clamp(2.4rem,5.2vw,4.2rem)] text-cream max-w-[14ch] mb-6 [text-shadow:0_1px_2px_rgba(22,40,2,.4)]">
          A place to call <em className="text-highlight">home</em>, not just a place to live.
        </h1>
        <p className="text-lg leading-relaxed text-cream max-w-lg mb-8">
          {site.name} manages homes across the Wichita metro with a white glove approach, because your comfort and community matter more than anything.
        </p>
        <div className="flex flex-wrap gap-3">
          <a
            href="#listings"
            onClick={(e) => scrollToAnchor(e, '#listings')}
            className="inline-flex items-center rounded-full bg-highlight px-7 py-3.5 text-[0.95rem] font-semibold text-spruce transition-transform duration-300 hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-highlight"
          >
            Browse homes
          </a>
          <a
            href={site.appfolio.portal}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center rounded-full border-[1.5px] border-cream px-7 py-3.5 text-[0.95rem] font-semibold text-cream transition-colors duration-300 hover:bg-cream hover:text-forest focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cream"
          >
            Resident portal
          </a>
        </div>
        {/* Figures vouched by Ethan 2026-12-09. The Google rating was removed the same day at his request. */}
        <p className="mt-6 text-sm text-cream/90">150+ homes · 3 year average stay</p>

        <div className="mt-10 flex items-center gap-3" role="group" aria-label="Choose photo">
          {slides.map((s, i) => (
            <button
              key={s.src}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`${s.place}, photo ${i + 1} of ${slides.length}`}
              aria-pressed={i === index}
              className={`h-2.5 rounded-full transition-all duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cream ${i === index ? 'w-8 bg-highlight' : 'w-2.5 bg-cream/60 hover:bg-cream'}`}
            />
          ))}
          <span className="ml-2 text-xs text-cream/80">{slides[index].place}</span>
        </div>
      </div>
    </section>
  );
}
