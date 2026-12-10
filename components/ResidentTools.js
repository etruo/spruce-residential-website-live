'use client';

import { FadeUp, StaggerContainer, StaggerItem } from './Animations';
import { DollarIcon, WrenchIcon, PortalIcon, DocumentsIcon, ArrowUpIcon } from './icons';
import { site, residentLinks } from '@/lib/site';

const icons = {
  pay: DollarIcon,
  maintenance: WrenchIcon,
  portal: PortalIcon,
  apply: DocumentsIcon,
};

export default function ResidentTools() {
  return (
    <section id="residents" className="py-20 md:py-24 px-6 md:px-12 bg-seaspray text-forest">
      <div className="max-w-7xl mx-auto">
        <FadeUp>
          <p className="eyebrow text-sm mb-3 text-forest">Already a resident</p>
          <h2 className="text-[clamp(1.9rem,3.4vw,2.6rem)] text-forest mb-4">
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
                  className="group flex h-full flex-col gap-3 rounded-2xl bg-cream p-6 text-forest border-2 border-forest/15 shadow-[0_2px_0_rgba(22,40,2,0.25)] transition-all duration-300 hover:-translate-y-1 hover:border-forest hover:shadow-[0_6px_0_rgba(22,40,2,0.25)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest"
                >
                  <span className="flex items-start justify-between">
                    <Icon className="w-8 h-8 text-spruce" />
                    <ArrowUpIcon className="w-5 h-5 rotate-90 text-spruce opacity-70 transition-opacity group-hover:opacity-100" />
                  </span>
                  <span className="font-semibold text-forest text-lg leading-tight">{link.label}</span>
                  <span className="text-sm">{link.blurb}</span>
                  <span className="mt-auto inline-flex w-fit items-center rounded-full bg-spruce px-3.5 py-1.5 text-xs font-semibold text-highlight">Open in AppFolio</span>
                </a>
              </StaggerItem>
            );
          })}
        </StaggerContainer>

        <p className="mt-8 text-sm">
          Office hours {site.hours.display} ·{' '}
          <a href={site.phone.tel} className="underline underline-offset-2">{site.phone.display}</a>
          {' '}· Emergencies any hour: call and press 4.
        </p>
      </div>
    </section>
  );
}
