'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Logo from './Logo';
import { site, navLinks } from '@/lib/site';
import { scrollToAnchor } from '@/lib/scroll';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = (e, href) => {
    setMobileOpen(false);
    const hash = href.startsWith('/#') ? href.slice(1) : href.startsWith('#') ? href : null;
    if (hash && window.location.pathname === '/') scrollToAnchor(e, hash);
  };

  return (
    <motion.nav
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 bg-forest text-cream transition-[padding,box-shadow] duration-300 px-6 md:px-12 ${
        scrolled ? 'py-2.5 shadow-[0_2px_24px_rgba(0,0,0,0.25)]' : 'py-4'
      }`}
      aria-label="Main"
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-6">
        <a href="/" className="flex items-center text-cream">
          <Logo size={44} />
        </a>

        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
              className="eyebrow text-[0.8rem] text-cream/90 hover:text-highlight transition-colors"
            >
              {link.label}
            </a>
          ))}
          <a
            href={site.appfolio.portal}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-highlight px-5 py-2.5 text-sm font-semibold text-spruce transition-transform duration-300 hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-highlight"
          >
            Resident Portal
          </a>
        </div>

        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden flex h-11 w-11 flex-col items-center justify-center gap-1.5 rounded-full"
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={mobileOpen}
        >
          <span className={`block h-0.5 w-6 bg-cream transition-transform ${mobileOpen ? 'translate-y-1 rotate-45' : ''}`} />
          <span className={`block h-0.5 w-6 bg-cream transition-transform ${mobileOpen ? '-translate-y-1 -rotate-45' : ''}`} />
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="md:hidden overflow-hidden"
          >
            <div className="flex flex-col gap-4 pt-6 pb-4">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className="eyebrow text-sm text-cream/90 hover:text-highlight transition-colors"
                >
                  {link.label}
                </a>
              ))}
              <a
                href={site.appfolio.portal}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-highlight px-5 py-2.5 text-center text-sm font-semibold text-spruce"
              >
                Resident Portal
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
