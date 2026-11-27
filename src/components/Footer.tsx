import React from 'react';
import { OptimizedImage } from './OptimizedImage';

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-[#cadcd7] bg-[#182032] text-[#e4f0ed]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Summary */}
          <div className="lg:col-span-4">
            <a href="#top" className="inline-flex items-center gap-3">
              <span className="h-11 w-11 overflow-hidden rounded-full border border-[#405f83] bg-white shrink-0">
                <OptimizedImage
                  name="logo"
                  alt="The Gardening Duo logo"
                  isLogo
                  width={44}
                  height={44}
                  className="h-full w-full object-contain p-0.5"
                />
              </span>
              <span className="font-display text-xl font-medium text-white">
                The Gardening Duo
              </span>
            </a>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#c6d8d4]">
              Thoughtful garden care and personalised outdoor spaces from qualified, insured
              horticulturalists Matt Stevens and Simon Goodship in Worthing, West Sussex.
            </p>
            <p className="mt-4 text-xs text-[#9cb4b0]">
              The Gardening Duo Ltd · Companies House No. 15789878
            </p>
          </div>

          {/* Services Links */}
          <div className="lg:col-span-2">
            <h2 className="font-sans text-xs font-semibold tracking-wider text-[#22a6a4]">
              Services
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-[#d5e5e1]">
              <li>
                <a href="#service-design" className="transition-colors hover:text-white">
                  Garden Design
                </a>
              </li>
              <li>
                <a href="#service-clearance" className="transition-colors hover:text-white">
                  Garden Clearance
                </a>
              </li>
              <li>
                <a href="#service-lawn" className="transition-colors hover:text-white">
                  Lawn Care
                </a>
              </li>
              <li>
                <a href="#service-maintenance" className="transition-colors hover:text-white">
                  Maintenance &amp; Pruning
                </a>
              </li>
            </ul>
          </div>

          {/* Explore Links */}
          <div className="lg:col-span-2">
            <h2 className="font-sans text-xs font-semibold tracking-wider text-[#22a6a4]">
              Explore
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-[#d5e5e1]">
              <li>
                <a href="#qualifications" className="transition-colors hover:text-white">
                  Qualifications
                </a>
              </li>
              <li>
                <a href="#projects" className="transition-colors hover:text-white">
                  Our Projects
                </a>
              </li>
              <li>
                <a href="#approach" className="transition-colors hover:text-white">
                  Reuse &amp; Recycle
                </a>
              </li>
              <li>
                <a href="#team" className="transition-colors hover:text-white">
                  Meet Matt &amp; Simon
                </a>
              </li>
              <li>
                <a href="#contact" className="transition-colors hover:text-white">
                  Contact Us
                </a>
              </li>
            </ul>
          </div>

          {/* Contact & Business Hours */}
          <div className="lg:col-span-4">
            <h2 className="font-sans text-xs font-semibold tracking-wider text-[#22a6a4]">
              Contact &amp; Hours
            </h2>
            <dl className="mt-4 space-y-2 text-sm text-[#d5e5e1]">
              <div className="flex flex-wrap gap-x-2">
                <dt className="text-[#9cb4b0]">Matt:</dt>
                <dd>
                  <a
                    href="tel:07725018118"
                    className="font-mono tabular-nums transition-colors hover:text-white"
                  >
                    07725 018118
                  </a>
                </dd>
              </div>
              <div className="flex flex-wrap gap-x-2">
                <dt className="text-[#9cb4b0]">Simon:</dt>
                <dd>
                  <a
                    href="tel:07850446995"
                    className="font-mono tabular-nums transition-colors hover:text-white"
                  >
                    07850 446995
                  </a>
                </dd>
              </div>
              <div className="flex flex-wrap gap-x-2">
                <dt className="text-[#9cb4b0]">Email:</dt>
                <dd>
                  <a
                    href="mailto:thegardeningduo01@gmail.com"
                    className="transition-colors hover:text-white"
                  >
                    thegardeningduo01@gmail.com
                  </a>
                </dd>
              </div>
              <div className="pt-1 text-xs leading-relaxed text-[#9cb4b0]">
                Stone Lane, Worthing, West Sussex, BN13 2BD
              </div>
              <div className="pt-2 text-xs text-[#c6d8d4] tabular-nums">
                Monday–Saturday: 10:00–17:00 · Sunday: Closed
              </div>
            </dl>

            <div className="mt-5 flex items-center gap-5 text-sm font-medium text-[#d5e5e1]">
              <a
                href="https://www.facebook.com/thegardeningduo"
                target="_blank"
                rel="noopener noreferrer"
                className="underline-offset-4 transition-colors hover:text-[#22a6a4] hover:underline"
              >
                Facebook
              </a>
              <span aria-hidden="true" className="text-[#405f83]">
                ·
              </span>
              <a
                href="https://www.instagram.com/the_gardeningduo/"
                target="_blank"
                rel="noopener noreferrer"
                className="underline-offset-4 transition-colors hover:text-[#22a6a4] hover:underline"
              >
                Instagram
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-[#2c344c] pt-6 text-xs text-[#9cb4b0] sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} The Gardening Duo Ltd. All rights reserved.</p>
          <p>
            Official website:{' '}
            <a
              href="https://www.thegardeningduo.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#c6d8d4] underline-offset-4 hover:text-white hover:underline"
            >
              thegardeningduo.com
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
};
