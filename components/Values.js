'use client';

import { FadeUp, StaggerContainer, StaggerItem } from './Animations';
import { KeyIcon, HouseIcon, WrenchIcon, Squiggle } from './icons';

// The three brand pillars. Names stay as written; copy is the site's own.
const values = [
  {
    Icon: KeyIcon,
    title: 'Lasting Relationships',
    description: 'We believe a lease is just the beginning. We build trust through consistent communication, genuine care, and following through on every promise.',
  },
  {
    Icon: HouseIcon,
    title: 'Community Builders',
    description: 'We invest in the neighborhoods we serve. From local partnerships to community events, we help create places where people want to put down roots.',
  },
  {
    Icon: WrenchIcon,
    title: 'White Glove Service',
    description: 'Rapid maintenance responses, proactive property care, and an attention to detail that makes all the difference. Your home deserves the best.',
  },
];

export default function Values() {
  return (
    <section id="values" className="py-20 md:py-24 px-6 md:px-12 bg-spruce text-cream">
      <div className="max-w-7xl mx-auto">
        <FadeUp className="text-center mb-14">
          <p className="eyebrow text-sm text-highlight mb-3">Why Spruce</p>
          <h2 className="text-[clamp(1.9rem,3.4vw,2.6rem)] text-cream mb-4 mx-auto max-w-[18ch]">
            Management that actually feels{' '}
            <span className="relative inline-block italic text-highlight">
              personal
              <Squiggle className="absolute left-0 -bottom-[0.32em] w-full h-[0.45em] text-seaspray" preserveAspectRatio="none" />
            </span>
            .
          </h2>
          <p className="text-base leading-relaxed max-w-xl mx-auto">
            We&apos;re not a faceless corporation. We&apos;re your neighbors, invested in the same communities where we manage homes.
          </p>
        </FadeUp>

        <StaggerContainer className="grid md:grid-cols-3 gap-5">
          {values.map(({ Icon, title, description }) => (
            <StaggerItem key={title} className="h-full">
              <div className="h-full rounded-card border-[1.5px] border-highlight px-7 py-9 text-center flex flex-col items-center gap-4">
                <Icon className="w-9 h-9 text-highlight" />
                <h3 className="text-xl text-highlight">{title}</h3>
                <p className="text-[0.95rem] leading-relaxed text-cream">{description}</p>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
