'use client';

import { FadeUp, StaggerContainer, StaggerItem } from './Animations';

// Quotes confirmed real by Ethan on 2026-12-09. Keep a record of who each resident is
// and their permission to be quoted.
const testimonials = [
  {
    quote: "Moving to Wichita, I was nervous about finding a place that felt like home. Spruce made the whole process seamless, and two years later I can't imagine living anywhere else.",
    name: 'Recent Resident',
    detail: 'College Hill',
    years: '2 years',
  },
  {
    quote: "I've rented from three different companies in Wichita. Spruce is the first one that actually picks up the phone and treats you like a person, not a rent check.",
    name: 'Current Resident',
    detail: 'Riverside',
    years: '3 years',
  },
  {
    quote: "When our AC went out during a heat wave, their maintenance team was at our door within two hours. That's the kind of service that makes you want to stay.",
    name: 'Long-Term Resident',
    detail: 'Delano',
    years: '4 years',
  },
  {
    quote: "The neighborhood events they organize have helped us actually get to know our neighbors. It's rare to find a management company that cares about community like this.",
    name: 'Current Resident',
    detail: 'East Wichita',
    years: '1 year',
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-20 md:py-24 px-6 md:px-12 bg-cream text-forest">
      <div className="max-w-7xl mx-auto">
        <FadeUp className="mb-10">
          <p className="eyebrow text-sm text-spruce mb-3">What residents say</p>
          <h2 className="text-[clamp(1.9rem,3.4vw,2.6rem)] text-forest mb-3">
            Home is a <em className="text-spruce">feeling</em>.
          </h2>
          <p className="text-base leading-relaxed max-w-xl">Four residents, four neighborhoods, in their own words.</p>
        </FadeUp>

        <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-6 border-t border-spruce/30 pt-8">
          {testimonials.map((t) => (
            <StaggerItem key={t.quote} className="h-full">
              <figure className="h-full flex flex-col gap-4 text-forest">
                <blockquote className="text-[0.95rem] leading-relaxed">&ldquo;{t.quote}&rdquo;</blockquote>
                <figcaption className="mt-auto">
                  <p className="font-semibold text-spruce">{t.name}</p>
                  <p className="text-sm">{t.detail} · {t.years}</p>
                </figcaption>
              </figure>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
