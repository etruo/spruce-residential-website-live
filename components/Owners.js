'use client';

import { FadeUp, SlideIn } from './Animations';
import { KeyIcon, DocumentsIcon, DollarIcon, WrenchIcon, HouseIcon, PortalIcon } from './icons';
import { scrollToAnchor } from '@/lib/scroll';

// Services list and scope per Ethan, 2026-12-09: full-service residential, single-family
// homes to communities of up to 100 units, Wichita metro. No fee, no guarantee, no
// minimum on the page (the soft ten-unit minimum is internal).
const services = [
  { Icon: KeyIcon, label: 'Leasing and marketing' },
  { Icon: DocumentsIcon, label: 'Tenant screening' },
  { Icon: DollarIcon, label: 'Rent collection and monthly owner statements' },
  { Icon: WrenchIcon, label: 'Maintenance coordination' },
  { Icon: HouseIcon, label: 'Turns and renovations' },
  { Icon: PortalIcon, label: 'Owner portal access' },
];

export function openOwnerInquiry(e) {
  if (typeof window === 'undefined') return;
  window.dispatchEvent(new CustomEvent('spruce:inquiry', { detail: { type: 'owner' } }));
  scrollToAnchor(e, '#contact');
}

export default function Owners() {
  return (
    <section id="owners" className="py-20 md:py-24 px-6 md:px-12 bg-cream text-forest">
      <div className="max-w-7xl mx-auto grid md:grid-cols-[1.1fr_0.9fr] gap-12 md:gap-16 items-start">
        <SlideIn direction="left">
          <p className="eyebrow text-sm mb-3 text-spruce">For property owners</p>
          <h2 className="text-[clamp(1.9rem,3.4vw,2.6rem)] text-forest mb-5">
            Full-service residential management, run like we own it.
          </h2>
          <p className="text-base leading-relaxed max-w-xl mb-8">
            Spruce Residential is a locally rooted owner-operator. We manage everything from single-family homes to communities of up to 100 units across the Wichita metro, the way we manage our own: quick responses, careful upkeep, and honest reporting. Tell us about your property and we will call you.
          </p>
          {/* Figure vouched by Ethan 2026-12-09, same as the hero line. */}
          <p className="text-sm text-spruce mb-8 -mt-4">150+ homes under management across the Wichita metro.</p>
          <a
            href="#contact"
            onClick={openOwnerInquiry}
            className="inline-flex items-center rounded-full bg-spruce px-7 py-3.5 text-[0.95rem] font-semibold text-highlight transition-transform duration-300 hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-spruce"
          >
            Talk to us about management
          </a>
        </SlideIn>

        <FadeUp delay={0.15}>
          <div className="rounded-2xl border-[1.5px] border-spruce p-6 md:p-8">
            <h3 className="eyebrow text-sm text-spruce mb-4">What we handle</h3>
            <ul className="flex flex-col gap-3">
              {services.map(({ Icon, label }) => (
                <li key={label} className="flex items-start gap-3 text-[0.95rem]">
                  <Icon className="mt-0.5 h-5 w-5 flex-none text-spruce" />
                  <span>{label}</span>
                </li>
              ))}
            </ul>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
