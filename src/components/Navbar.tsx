import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { OptimizedImage } from './OptimizedImage';

const NAV_LINKS = [
  { label: 'Services', href: '#services' },
  { label: 'Qualifications', href: '#qualifications' },
  { label: 'Projects', href: '#projects' },
  { label: 'Approach', href: '#approach' },
  { label: 'Team', href: '#team' },
];

export const Navbar: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 transition-colors duration-200 ${
        scrolled
          ? 'border-b border-[#cadcd7] bg-[#f7faf9]/95 shadow-[0_1px_8px_rgba(24,32,50,0.06)]'
          : 'border-b border-[#cadcd7]/70 bg-[#f7faf9]'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single-line brand mark + wordmark */}
        <a
          href="#top"
          className="inline-flex items-center gap-3 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4"
          aria-label="The Gardening Duo — return to top"
        >
          <span className="h-10 w-10 overflow-hidden rounded-full border border-[#cadcd7] bg-white shrink-0">
            <OptimizedImage
              name="logo"
              alt="The Gardening Duo logo"
              isLogo
              priority
              width={40}
              height={40}
              className="h-full w-full object-contain p-0.5"
            />
          </span>
          <span className="font-display text-lg font-medium tracking-tight text-[#2c344c]">
            The Gardening Duo
          </span>
        </a>

        {/* Zone 2: 5 concise single-line text navigation links */}
        <nav
          className="hidden items-center gap-7 md:flex"
          aria-label="Primary navigation"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-1 text-sm font-medium text-[#2c344c] transition-colors duration-150 hover:text-[#147472] whitespace-nowrap shrink-0 after:absolute after:inset-x-0 after:-bottom-0.5 after:h-[1.5px] after:origin-left after:scale-x-0 after:bg-[#22a6a4] after:transition-transform after:duration-200 hover:after:scale-x-100"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary action CTA + mobile drawer toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#contact"
            className="hidden min-h-[40px] items-center justify-center rounded-lg bg-[#2c344c] px-4 py-2 text-sm font-medium text-[#e4f0ed] transition-colors duration-150 hover:bg-[#147472] hover:text-white whitespace-nowrap shrink-0 sm:inline-flex"
          >
            Discuss Your Garden
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-[#cadcd7] text-[#2c344c] transition-colors hover:bg-[#e4f0ed] md:hidden"
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Refined mobile navigation drawer */}
      {mobileOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="border-t border-[#cadcd7] bg-[#f7faf9] px-4 pt-3 pb-5 md:hidden"
        >
          <div className="flex flex-col space-y-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[44px] items-center rounded-lg px-3 text-base font-medium text-[#2c344c] transition-colors hover:bg-[#e4f0ed] hover:text-[#147472]"
              >
                {link.label}
              </a>
            ))}
            <div className="pt-3">
              <a
                href="#contact"
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[44px] w-full items-center justify-center rounded-lg bg-[#2c344c] px-4 py-2.5 text-sm font-medium text-[#e4f0ed] transition-colors hover:bg-[#147472]"
              >
                Discuss Your Garden
              </a>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
};
