import Image from 'next/image';
import Logo from './Logo';
import { site, addressLine, mapsUrl, residentLinks } from '@/lib/site';

const columns = {
  Residents: residentLinks.map((l) => ({ label: l.label, href: l.href, external: true })),
  Company: [
    { label: 'About', href: '#about' },
    { label: 'For property owners', href: '#owners' },
    { label: 'Contact', href: '#contact' },
    { label: 'Privacy policy', href: '/privacy' },
  ],
  Contact: [
    { label: addressLine, href: mapsUrl, external: true },
    { label: site.phone.display, href: site.phone.tel },
    { label: site.email, href: `mailto:${site.email}` },
    { label: site.hours.display },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-forest text-cream px-6 md:px-12 pt-16 pb-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr] gap-10 pb-12 border-b border-cream/15">
          <div>
            <a href="#home" className="inline-flex text-cream mb-5" aria-label={`${site.name} home`}>
              <Logo size={44} />
            </a>
            <p className="text-sm leading-relaxed max-w-[300px] text-cream/85">{site.description}</p>
          </div>

          {Object.entries(columns).map(([heading, links]) => (
            <div key={heading}>
              <h4 className="eyebrow text-xs text-highlight mb-4">{heading}</h4>
              <ul className="flex flex-col gap-2.5">
                {links.map((link) => (
                  <li key={link.label} className="text-sm text-cream/85">
                    {link.href ? (
                      <a
                        href={link.href}
                        target={link.external ? '_blank' : undefined}
                        rel={link.external ? 'noopener noreferrer' : undefined}
                        className="hover:text-highlight transition-colors"
                      >
                        {link.label}
                      </a>
                    ) : (
                      link.label
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 py-8 border-b border-cream/15">
          <Image
            src="/equal-housing-logowhite-1000.png"
            alt="Equal Housing Opportunity"
            width={48}
            height={48}
            className="opacity-80 flex-shrink-0"
          />
          <p className="text-xs text-cream/70 leading-relaxed max-w-2xl">
            We are pledged to the letter and spirit of U.S. policy for the achievement of equal housing opportunity throughout the nation. We encourage and support an affirmative advertising and marketing program in which there are no barriers to obtaining housing because of race, color, religion, sex, handicap, familial status, or national origin.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row justify-between items-center pt-8 gap-2 text-xs text-cream/70">
          <span>&copy; 2026 {site.legalName}. All rights reserved.</span>
          <div className="flex gap-4">
            <a href="/privacy" className="hover:text-highlight transition-colors">Privacy Policy</a>
            <span>Made with care in Wichita.</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
