'use client';

import { SlideIn, StaggerContainer, StaggerItem } from './Animations';
import { TreeIcon, HouseIcon, KeyIcon, PropertyIcon } from './icons';

const aboutValues = [
  {
    Icon: TreeIcon,
    title: 'Locally Rooted',
    description: 'Born and raised in Wichita. We know this city inside and out: its neighborhoods, its people, and what makes it home.',
  },
  {
    Icon: HouseIcon,
    title: 'Home-First Mindset',
    description: 'Every decision we make starts with one question: does this make our residents feel more at home?',
  },
  {
    Icon: KeyIcon,
    title: 'Relationships Over Rent Checks',
    description: 'We measure success by how long residents stay, not how fast we can turn a unit. Lasting relationships are the whole point.',
  },
  {
    Icon: PropertyIcon,
    title: 'Neighborhood Success',
    description: "We believe that when we take care of our homes and residents, entire neighborhoods get better. That's the ripple effect we're after.",
  },
];

export default function About() {
  return (
    <section id="about" className="py-20 md:py-24 px-6 md:px-12 bg-cream text-forest">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 md:gap-20 items-center">
        <SlideIn direction="left">
          <p className="eyebrow text-sm text-bark mb-3">Our story</p>
          <h2 className="text-[clamp(1.9rem,3.4vw,2.6rem)] text-mahogany mb-6">
            Rooted in Wichita.<br />Invested in you.
          </h2>
          <p className="text-base leading-relaxed mb-6">
            Spruce Residential was founded with a simple belief: that property management should be about people, not just properties. We saw an industry full of impersonal service and decided to do it differently.
          </p>
          <blockquote className="my-8 text-xl italic text-mahogany leading-snug max-w-[34ch]">
            &ldquo;We don&apos;t just manage homes. We help build the kind of neighborhoods we&apos;d want to live in ourselves.&rdquo;
          </blockquote>
          <p className="text-base leading-relaxed mb-8">
            We&apos;re a small team of Wichita locals, born and raised right here. We know these neighborhoods because we grew up in them, and we&apos;re committed to seeing every corner of this city thrive. When we manage a home, we&apos;re not just protecting an asset. We&apos;re investing in a community we call our own.
          </p>
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="inline-flex items-center rounded-full bg-spruce px-7 py-3.5 text-[0.95rem] font-semibold text-highlight transition-transform duration-300 hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-spruce"
          >
            Get in touch
          </a>
        </SlideIn>

        <StaggerContainer className="flex flex-col divide-y divide-bark/20 border-y border-bark/20">
          {aboutValues.map(({ Icon, title, description }) => (
            <StaggerItem key={title}>
              <div className="grid grid-cols-[2.25rem_1fr] gap-4 py-6">
                <Icon className="w-7 h-7 text-bark mt-0.5" />
                <div>
                  <h3 className="text-lg text-mahogany mb-1.5">{title}</h3>
                  <p className="text-[0.95rem] leading-relaxed max-w-[52ch]">{description}</p>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
