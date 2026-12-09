'use client';

import { FadeUp, StaggerContainer, StaggerItem } from './Animations';
import { DollarIcon, WrenchIcon, PortalIcon, DocumentsIcon } from './icons';
import { site, residentLinks } from '@/lib/site';

const icons = {
  pay: DollarIcon,
  maintenance: WrenchIcon,
  portal: PortalIcon,
  apply: DocumentsIcon,
};

export default function ResidentTools() {
  return (
    <section id="residents" className="py-20 md:py-24 px-6 md:px-12 bg-forest text-cream">
      <div className="max-w-7xl mx-auto">
        <FadeUp>
          <p className="eyebrow text-sm mb-3 text-highlight">Already a resident</p>
          <h2 className="text-[clamp(1.9rem,3.4vw,2.6rem)] text-cream mb-4">
            Everything for your home, in one place.
          </h2>
          <p className="text-base leading-relaxed max-w-xl">
            Pay rent, send a maintenance request with photos, and read your lease documents any time through the resident portal.
          </p>
        </FadeUp>

        <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-10">
          {residentLinks.map((link) => {
            const Icon = icons[link.key];
            return (
              <StaggerItem key={link.key}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex h-full flex-col gap-3 rounded-2xl bg-cream p-6 text-forest transition-transform duration-300 hover:-translate-y-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-highlight"
                >
                  <Icon className="w-8 h-8 text-spruce" />
                  <span className="font-semibold text-forest text-lg leading-tight">{link.label}</span>
                  <span className="text-sm">{link.blurb}</span>
                  <span className="mt-auto text-xs text-spruce">Opens AppFolio</span>
                </a>
              </StaggerItem>
            );
          })}
        </StaggerContainer>

        <p className="mt-8 text-sm">
          Office hours {site.hours.display} ·{' '}
          <a href={site.phone.tel} className="underline underline-offset-2">{site.phone.display}</a>
        </p>
      </div>
    </section>
  );
}
