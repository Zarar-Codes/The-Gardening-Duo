import React, { useState } from 'react';
import { ArrowDown, ArrowRight, Clock, Mail, MapPin, Phone } from 'lucide-react';
import { Navbar } from './components/Navbar';
import { ServicesSection } from './components/ServicesSection';
import { ProjectGallery } from './components/ProjectGallery';
import {
  ApproachSection,
  MeetTeamSection,
  QualificationsSection,
} from './components/FoundersSections';
import { EnquiryForm, type ServiceOption } from './components/EnquiryForm';
import { Footer } from './components/Footer';
import { OptimizedImage } from './components/OptimizedImage';
import { PROCESS_STEPS, WHY_CHOOSE_POINTS } from './data/siteContent';

export function App() {
  const [selectedService, setSelectedService] = useState<ServiceOption | ''>('');

  const handleSelectService = (service: ServiceOption) => {
    setSelectedService(service);
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div id="top" className="min-h-screen bg-[#f7faf9] text-[#090a0a]">
      <Navbar />

      <main>
        {/* SECTION 01 — HERO: Authentic completed garden photograph with editorial hierarchy */}
        <section
          aria-labelledby="hero-heading"
          className="relative overflow-hidden bg-[#182032] text-white"
        >
          {/* Background genuine finished garden photograph (eager LCP, never lazy-loaded) */}
          <div className="absolute inset-0">
            <OptimizedImage
              name="home_design"
              alt="Finished garden border and neatly edged lawn cared for by The Gardening Duo in West Sussex"
              priority
              sizes="100vw"
              className="h-full w-full object-cover object-center"
            />
            {/* Measured gradient scrim ensuring >= 7:1 text legibility while letting the real garden shine */}
            <div
              className="absolute inset-0 bg-gradient-to-r from-[#131a29]/92 via-[#182032]/78 to-[#182032]/30"
              aria-hidden="true"
            />
            <div
              className="absolute inset-0 bg-gradient-to-t from-[#131a29]/70 via-transparent to-transparent"
              aria-hidden="true"
            />
          </div>

          <div className="relative mx-auto flex min-h-[calc(100vh-4rem)] max-w-7xl flex-col justify-between px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
            <div className="max-w-2xl pt-4 sm:pt-10">
              <p className="text-sm font-medium tracking-wide text-[#7ad6d4]">
                Worthing, West Sussex · Qualified &amp; Insured Horticulturalists
              </p>

              <h1
                id="hero-heading"
                className="mt-4 font-display text-[clamp(2.5rem,5vw,4.25rem)] leading-[1.08] font-medium tracking-tight text-white"
              >
                A Garden That Feels Like Yours.
              </h1>

              <p className="mt-6 max-w-xl text-base leading-relaxed text-[#e4f0ed] sm:text-lg">
                Thoughtful garden design, knowledgeable horticultural care and practical
                maintenance from two qualified gardening professionals in West Sussex.
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-4">
                <a
                  href="#contact"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg bg-[#22a6a4] px-6 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#198c8a] whitespace-nowrap"
                >
                  <span>Discuss Your Garden</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>

                <a
                  href="#services"
                  className="inline-flex min-h-[48px] items-center justify-center rounded-lg border border-[#e4f0ed]/45 bg-[#182032]/55 px-6 py-3 text-sm font-medium text-[#f7faf9] transition-colors duration-150 hover:border-white hover:bg-[#182032]/85 whitespace-nowrap"
                >
                  Explore Our Services
                </a>
              </div>
            </div>

            {/* Quiet grounded bottom bar with direct contact & subtle scroll cue */}
            <div className="mt-16 flex flex-col justify-between gap-4 border-t border-white/15 pt-6 text-xs text-[#d5e5e1] sm:flex-row sm:items-center">
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
                <span>Thoughtful Garden Care. Personalised Outdoor Spaces.</span>
                <span aria-hidden="true" className="hidden text-white/30 sm:inline">
                  ·
                </span>
                <span className="font-mono tabular-nums">
                  Matt:{' '}
                  <a href="tel:07725018118" className="underline-offset-4 hover:text-white hover:underline">
                    07725 018118
                  </a>
                </span>
                <span className="font-mono tabular-nums">
                  Simon:{' '}
                  <a href="tel:07850446995" className="underline-offset-4 hover:text-white hover:underline">
                    07850 446995
                  </a>
                </span>
              </div>

              <a
                href="#introduction"
                className="inline-flex items-center gap-2 text-xs font-medium text-[#e4f0ed] transition-colors hover:text-white whitespace-nowrap"
              >
                <span>Scroll to explore</span>
                <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>

        {/* SECTION 02 — INTRODUCTION */}
        <section
          id="introduction"
          aria-labelledby="intro-heading"
          className="bg-[#f7faf9] py-20 sm:py-28"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
              <div className="lg:col-span-6">
                <p className="text-sm font-medium text-[#147472]">
                  Professional Garden Care with a Personal Approach
                </p>
                <h2
                  id="intro-heading"
                  className="mt-2 font-display text-3xl font-medium tracking-tight text-[#2c344c] sm:text-4xl"
                >
                  Two Gardeners. A Shared Passion for Growing Better Spaces.
                </h2>
                <p className="mt-6 text-base leading-relaxed text-[#414e5f] sm:text-lg">
                  At The Gardening Duo, we believe a garden should be a space you enjoy. From
                  restoring an overgrown garden to developing a more personalised planting
                  scheme, Matt and Simon bring horticultural knowledge, practical care and a
                  shared passion for outdoor spaces to every project.
                </p>
                <p className="mt-4 text-base leading-relaxed text-[#414e5f]">
                  Trained through the Royal Horticultural Society and City &amp; Guilds, we
                  offer a flexible, approachable and insured gardening service across Worthing
                  and West Sussex—combining reliable workmanship with thoughtful ideas shaped
                  around your garden.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-6">
                  <a
                    href="#team"
                    className="inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-[#147472] underline-offset-4 transition-colors hover:text-[#2c344c] hover:underline"
                  >
                    <span>Meet Matt &amp; Simon</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                  <a
                    href="#qualifications"
                    className="inline-flex min-h-[44px] items-center gap-2 text-sm font-medium text-[#405f83] underline-offset-4 transition-colors hover:text-[#2c344c] hover:underline"
                  >
                    <span>View Horticultural Training</span>
                  </a>
                </div>
              </div>

              <div className="lg:col-span-6">
                <figure className="overflow-hidden rounded-2xl border border-[#cadcd7] bg-white">
                  <div className="aspect-[4/3] overflow-hidden bg-[#e4f0ed]">
                    <OptimizedImage
                      name="about_team"
                      alt="Simon Goodship and Matt Stevens, founders of The Gardening Duo, smiling outdoors in a green garden setting"
                      sizes="(max-width: 1024px) 100vw, 48vw"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <figcaption className="flex flex-wrap items-center justify-between gap-2 px-5 py-3.5 text-xs text-[#414e5f]">
                    <span className="font-medium text-[#2c344c]">
                      Simon Goodship &amp; Matt Stevens
                    </span>
                    <span>Founders · Worthing, West Sussex</span>
                  </figcaption>
                </figure>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 03 — OUR SERVICES (4 distinct pathways + Three.js 3D Garden Visualiser) */}
        <ServicesSection onSelectService={handleSelectService} />

        {/* SECTION 04 — THE FOUNDERS' QUALIFICATIONS */}
        <QualificationsSection />

        {/* SECTION 05 — OUR PROJECTS (Asymmetric Editorial Gallery + Lightbox) */}
        <ProjectGallery />

        {/* SECTION 06 — OUR APPROACH TO GARDENING (Reuse, Repurpose, Recycle) */}
        <ApproachSection />

        {/* SECTION 07 — MEET MATT & SIMON */}
        <MeetTeamSection />

        {/* SECTION 08 — WHY CHOOSE THE GARDENING DUO? */}
        <section
          id="why-choose"
          aria-labelledby="why-choose-heading"
          className="border-t border-[#cadcd7] bg-white py-20 sm:py-28"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <p className="text-sm font-medium text-[#147472]">
                  Why Choose The Gardening Duo?
                </p>
                <h2
                  id="why-choose-heading"
                  className="mt-2 font-display text-3xl font-medium tracking-tight text-[#2c344c] sm:text-4xl"
                >
                  Practical Expertise With a Genuine Personal Touch.
                </h2>
                <p className="mt-4 text-base leading-relaxed text-[#414e5f]">
                  Homeowners across Worthing choose Matt and Simon for straightforward
                  communication, horticultural understanding and care that goes further than a
                  quick mow and tidy.
                </p>

                <div className="mt-8 overflow-hidden rounded-2xl border border-[#cadcd7] bg-[#edf5f3]">
                  <div className="aspect-[4/3] overflow-hidden">
                    <OptimizedImage
                      name="svc_clear_4"
                      alt="Before and after front garden hedge clearance restoring light and access to a brick home"
                      sizes="(max-width: 1024px) 100vw, 38vw"
                      className="h-full w-full object-cover"
                    />
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7">
                <ol className="divide-y divide-[#cadcd7] border-y border-[#cadcd7]">
                  {WHY_CHOOSE_POINTS.map((item) => (
                    <li
                      key={item.index}
                      className="grid grid-cols-1 gap-2 py-6 sm:grid-cols-12 sm:gap-6"
                    >
                      <span className="font-mono text-sm font-medium text-[#147472] tabular-nums sm:col-span-2">
                        {item.index}.
                      </span>
                      <div className="sm:col-span-10">
                        <h3 className="font-display text-xl font-medium text-[#2c344c]">
                          {item.title}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-[#414e5f]">
                          {item.body}
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 09 — HOW TO GET STARTED */}
        <section
          id="process"
          aria-labelledby="process-heading"
          className="border-t border-[#cadcd7] bg-[#edf5f3] py-20 sm:py-24"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-[#147472]">How to Get Started</p>
              <h2
                id="process-heading"
                className="mt-2 font-display text-3xl font-medium tracking-tight text-[#2c344c] sm:text-4xl"
              >
                A Straightforward Way to Plan Your Garden Work
              </h2>
            </div>

            <ol className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {PROCESS_STEPS.map((item) => (
                <li
                  key={item.step}
                  className="flex flex-col justify-between rounded-xl border border-[#cadcd7] bg-white p-6"
                >
                  <div>
                    <p className="font-mono text-xs font-medium text-[#147472] tabular-nums">
                      Step {item.step}
                    </p>
                    <h3 className="mt-2 font-display text-xl font-medium text-[#2c344c]">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#414e5f]">
                      {item.description}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* SECTION 11 & 12 — CONTACT, GARDEN ENQUIRY & BUSINESS HOURS */}
        <section
          id="contact"
          aria-labelledby="contact-heading"
          className="border-t border-[#cadcd7] bg-[#f7faf9] py-20 sm:py-28"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
              {/* Contact Information & Published Business Hours */}
              <div className="lg:col-span-5">
                <p className="text-sm font-medium text-[#147472]">Contact &amp; Enquiries</p>
                <h2
                  id="contact-heading"
                  className="mt-2 font-display text-3xl font-medium tracking-tight text-[#2c344c] sm:text-4xl"
                >
                  Let&apos;s Make More of Your Garden.
                </h2>
                <p className="mt-4 text-base leading-relaxed text-[#414e5f]">
                  Whether you need help bringing an overgrown garden back under control, want
                  to improve your lawn or have ideas for a more personalised outdoor space,
                  Matt and Simon would be happy to discuss your requirements.
                </p>

                {/* Direct Contact Details */}
                <div className="mt-8 space-y-4 border-t border-[#cadcd7] pt-6">
                  <div className="flex items-start gap-3.5">
                    <Phone className="mt-0.5 h-5 w-5 text-[#147472] shrink-0" aria-hidden="true" />
                    <div>
                      <p className="text-xs font-medium text-[#414e5f]">Call Matt or Simon</p>
                      <div className="mt-1 flex flex-col gap-1 text-base font-medium text-[#2c344c]">
                        <a
                          href="tel:07725018118"
                          className="font-mono tabular-nums underline-offset-4 hover:text-[#147472] hover:underline"
                        >
                          Matt: 07725 018118
                        </a>
                        <a
                          href="tel:07850446995"
                          className="font-mono tabular-nums underline-offset-4 hover:text-[#147472] hover:underline"
                        >
                          Simon: 07850 446995
                        </a>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <Mail className="mt-0.5 h-5 w-5 text-[#147472] shrink-0" aria-hidden="true" />
                    <div>
                      <p className="text-xs font-medium text-[#414e5f]">Email</p>
                      <a
                        href="mailto:thegardeningduo01@gmail.com"
                        className="mt-1 block text-base font-medium text-[#2c344c] underline-offset-4 hover:text-[#147472] hover:underline break-all"
                      >
                        thegardeningduo01@gmail.com
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <MapPin className="mt-0.5 h-5 w-5 text-[#147472] shrink-0" aria-hidden="true" />
                    <div>
                      <p className="text-xs font-medium text-[#414e5f]">Location</p>
                      <p className="mt-1 text-sm leading-relaxed text-[#2c344c]">
                        Stone Lane, Worthing, West Sussex, BN13 2BD, United Kingdom
                      </p>
                    </div>
                  </div>
                </div>

                {/* SECTION 12 — Published Business Hours (clean, static, no fake real-time open badge) */}
                <div
                  id="hours"
                  className="mt-8 rounded-xl border border-[#cadcd7] bg-[#e4f0ed]/75 p-6"
                >
                  <div className="flex items-center gap-2.5">
                    <Clock className="h-4 w-4 text-[#147472]" aria-hidden="true" />
                    <h3 className="font-display text-lg font-medium text-[#2c344c]">
                      Business Hours
                    </h3>
                  </div>
                  <dl className="mt-4 divide-y divide-[#cadcd7] text-sm">
                    <div className="flex items-center justify-between py-2.5">
                      <dt className="text-[#414e5f]">Monday–Saturday</dt>
                      <dd className="font-mono font-medium text-[#2c344c] tabular-nums">
                        10:00–17:00
                      </dd>
                    </div>
                    <div className="flex items-center justify-between py-2.5">
                      <dt className="text-[#414e5f]">Sunday</dt>
                      <dd className="font-medium text-[#414e5f]">Closed</dd>
                    </div>
                  </dl>
                </div>
              </div>

              {/* Structured Garden Enquiry Form */}
              <div className="lg:col-span-7">
                <EnquiryForm preselectedService={selectedService} />
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default App;
