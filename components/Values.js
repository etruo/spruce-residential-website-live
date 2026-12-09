'use client';

import { FadeUp, StaggerContainer, StaggerItem } from './Animations';
import { KeyIcon, HouseIcon, WrenchIcon, Squiggle } from './icons';

// The three brand pillars. Names stay as written; copy is the site's own.
// Each card carries one of the kit's alternate colors (Ethan 12/9): seaspray, sand, highlight.
const values = [
  {
    Icon: KeyIcon,
    tone: 'bg-seaspray text-forest',
    title: 'Lasting Relationships',
    description: 'We believe a lease is just the beginning. We build trust through consistent communication, genuine care, and following through on every promise.',
  },
  {
    Icon: HouseIcon,
    tone: 'bg-sand text-bark',
    title: 'Community Builders',
    description: 'We invest in the neighborhoods we serve. From local partnerships to community events, we help create places where people want to put down roots.',
  },
  {
    Icon: WrenchIcon,
    tone: 'bg-highlight text-spruce',
    title: 'White Glove Service',
    description: 'Rapid maintenance responses, proactive property care, and an attention to detail that makes all the difference. Your home deserves the best.',
  },
];

export default function Values() {
  return (
    <section id="values" className="py-20 md:py-24 px-6 md:px-12 bg-cream text-forest">
      <div className="max-w-7xl mx-auto">
        <FadeUp className="text-center mb-14">
          <p className="eyebrow text-sm text-spruce mb-3">Why Spruce</p>
          <h2 className="text-[clamp(1.9rem,3.4vw,2.6rem)] text-forest mb-4 mx-auto max-w-[18ch]">
            Management that actually feels{' '}
            <span className="relative inline-block italic text-spruce">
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
          {values.map(({ Icon, tone, title, description }) => (
            <StaggerItem key={title} className="h-full">
              <div className={`h-full rounded-card px-7 py-9 text-center flex flex-col items-center gap-4 ${tone}`}>
                <Icon className="w-9 h-9" />
                <h3 className="text-xl">{title}</h3>
                <p className="text-[0.95rem] leading-relaxed">{description}</p>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
