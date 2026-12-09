'use client';

import { SlideIn, StaggerContainer, StaggerItem } from './Animations';
import { TreeIcon, WrenchIcon, DocumentsIcon, HouseIcon, ChatIcon } from './icons';
import { scrollToAnchor } from '@/lib/scroll';

// How we operate, from the brand kit's core values (page 4). Why Spruce above makes the
// promise; this list says what it looks like day to day, so the two sections do not repeat.
const aboutValues = [
  {
    Icon: TreeIcon,
    title: 'Hospitality, not landlording',
    description: 'We treat the people who live in our homes like guests we want to keep, not a signature and a monthly check.',
  },
  {
    Icon: WrenchIcon,
    title: 'Rapid response',
    description: 'Quick service is how we measure care. A maintenance request gets a person, not a queue.',
  },
  {
    Icon: DocumentsIcon,
    title: 'Fixed right, not patched',
    description: 'Long-term solutions over band-aids, so the same problem does not come back next season.',
  },
  {
    Icon: HouseIcon,
    title: 'Design that respects the building',
    description: 'We spruce up older homes with renewed life and good design while staying cost conscious.',
  },
  {
    Icon: ChatIcon,
    title: 'And we have fun doing it',
    description: 'Hands-on, local, honest, and not too serious about ourselves. You will notice.',
  },
];

export default function About() {
  return (
    <section id="about" className="py-20 md:py-24 px-6 md:px-12 bg-forest text-cream">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 md:gap-20 items-center">
        <SlideIn direction="left">
          <p className="eyebrow text-sm text-highlight mb-3">Our story</p>
          <h2 className="text-[clamp(1.9rem,3.4vw,2.6rem)] text-cream mb-6">
            Rooted in Wichita.<br />Invested in you.
          </h2>
          <p className="text-base leading-relaxed mb-6">
            Spruce Residential was founded with a simple belief: that property management should be about people, not just properties. We saw an industry full of impersonal service and decided to do it differently.
          </p>
          <blockquote className="my-8 text-xl italic text-highlight leading-snug max-w-[34ch]">
            &ldquo;We don&apos;t just manage homes. We help build the kind of neighborhoods we&apos;d want to live in ourselves.&rdquo;
          </blockquote>
          <p className="text-base leading-relaxed mb-8">
            We&apos;re a small team of Wichita locals, born and raised right here. We know these neighborhoods because we grew up in them, and we&apos;re committed to seeing every corner of this city thrive. When we manage a home, we&apos;re not just protecting an asset. We&apos;re investing in a community we call our own.
          </p>
          <a
            href="#contact"
            onClick={(e) => scrollToAnchor(e, '#contact')}
            className="inline-flex items-center rounded-full bg-highlight px-7 py-3.5 text-[0.95rem] font-semibold text-spruce transition-transform duration-300 hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-highlight"
          >
            Get in touch
          </a>
        </SlideIn>

        <StaggerContainer className="flex flex-col divide-y divide-cream/20 border-y border-cream/20">
          {aboutValues.map(({ Icon, title, description }) => (
            <StaggerItem key={title}>
              <div className="grid grid-cols-[2.25rem_1fr] gap-4 py-6">
                <Icon className="w-7 h-7 text-highlight mt-0.5" />
                <div>
                  <h3 className="text-lg text-cream mb-1.5">{title}</h3>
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
