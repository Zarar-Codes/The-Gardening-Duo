import React from 'react';
import { OptimizedImage } from './OptimizedImage';

export const QualificationsSection: React.FC = () => {
  return (
    <section
      id="qualifications"
      aria-labelledby="qualifications-heading"
      className="border-t border-[#cadcd7] bg-white py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="text-sm font-medium text-[#147472]">
              Qualifications &amp; Horticultural Training
            </p>
            <h2
              id="qualifications-heading"
              className="mt-2 font-display text-3xl font-medium tracking-tight text-[#2c344c] sm:text-4xl"
            >
              Knowledge That Goes Beyond Gardening.
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-base leading-relaxed text-[#414e5f]">
              Good garden care takes more than enthusiasm. Matt and Simon have invested in
              horticultural training to better understand plants, soil, garden management and
              the creation of outdoor spaces.
            </p>
          </div>
        </div>

        {/* Two distinct founder credential profiles — accurately differentiated */}
        <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Matt — Horticultural Training */}
          <article className="flex flex-col overflow-hidden rounded-2xl border border-[#cadcd7] bg-[#f7faf9] lg:col-span-6">
            <div className="grid grid-cols-1 sm:grid-cols-12">
              <div className="aspect-[4/4] overflow-hidden bg-[#e4f0ed] sm:col-span-5 sm:aspect-auto sm:h-full">
                <OptimizedImage
                  name="about_matt"
                  alt="Matt Stevens, Gardener and Director at The Gardening Duo"
                  sizes="(max-width: 640px) 100vw, 24vw"
                  className="h-full w-full object-cover object-top"
                />
              </div>
              <div className="p-6 sm:col-span-7 sm:p-7">
                <p className="text-xs font-medium text-[#147472]">
                  Gardener / Director · Horticultural Training
                </p>
                <h3 className="mt-1.5 font-display text-2xl font-medium text-[#2c344c]">
                  Matt Stevens
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#414e5f]">
                  Having loved gardening since childhood, Matt completed formal horticultural
                  training to build grounded practical knowledge in seasonal garden care and
                  helping customers shape their ideas.
                </p>
              </div>
            </div>

            <div className="flex-1 border-t border-[#cadcd7] bg-white p-6 sm:p-7">
              <h4 className="font-sans text-xs font-semibold tracking-wide text-[#2c344c]">
                Training &amp; Background
              </h4>
              <ul className="mt-4 space-y-3 text-sm leading-relaxed text-[#414e5f]">
                <li className="border-b border-[#e4f0ed] pb-3">
                  <strong className="font-medium text-[#2c344c]">
                    Royal Horticultural Society &amp; City &amp; Guilds:
                  </strong>{' '}
                  Trained through the Royal Horticultural Society and City &amp; Guilds to
                  develop practical knowledge of garden care and management.
                </li>
                <li className="border-b border-[#e4f0ed] pb-3">
                  <strong className="font-medium text-[#2c344c]">
                    Seasonal Garden Management:
                  </strong>{' '}
                  Interested in garden design, managing outdoor spaces across the seasons and
                  selecting the right tools and methods for each task.
                </li>
                <li>
                  <strong className="font-medium text-[#2c344c]">
                    Care-Sector Background:
                  </strong>{' '}
                  Brings years of previous experience in care work, having seen first-hand how
                  calm green spaces and sensory gardens support people’s wellbeing.
                </li>
              </ul>
            </div>
          </article>

          {/* Simon — Horticultural Training & Garden Design */}
          <article className="flex flex-col overflow-hidden rounded-2xl border border-[#2c344c]/20 bg-[#182032] text-[#e4f0ed] lg:col-span-6">
            <div className="grid grid-cols-1 sm:grid-cols-12">
              <div className="aspect-[4/4] overflow-hidden bg-[#2c344c] sm:col-span-5 sm:aspect-auto sm:h-full">
                <OptimizedImage
                  name="about_simon"
                  alt="Simon Goodship, Gardener and Director at The Gardening Duo"
                  sizes="(max-width: 640px) 100vw, 24vw"
                  className="h-full w-full object-cover object-top"
                />
              </div>
              <div className="p-6 sm:col-span-7 sm:p-7">
                <p className="text-xs font-medium text-[#22a6a4]">
                  Gardener / Director · Horticulture &amp; Garden Design
                </p>
                <h3 className="mt-1.5 font-display text-2xl font-medium text-white">
                  Simon Goodship
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#c6d8d4]">
                  Simon turned a long-standing passion for gardening and creativity into formal
                  horticultural and garden design study, putting plant and soil knowledge into
                  everyday practice.
                </p>
              </div>
            </div>

            <div className="flex-1 border-t border-[#2c344c] bg-[#212b40] p-6 sm:p-7">
              <h4 className="font-sans text-xs font-semibold tracking-wide text-[#22a6a4]">
                Training &amp; Background
              </h4>
              <ul className="mt-4 space-y-3 text-sm leading-relaxed text-[#d0e2de]">
                <li className="border-b border-[#2c344c] pb-3">
                  <strong className="font-medium text-white">
                    City &amp; Guilds in Horticulture:
                  </strong>{' '}
                  Completed City &amp; Guilds training in Horticulture, building practical
                  knowledge of plants, soil and compost.
                </li>
                <li className="border-b border-[#2c344c] pb-3">
                  <strong className="font-medium text-white">
                    Diploma in Garden Design:
                  </strong>{' '}
                  Holds a Diploma in Garden Design and enjoys working collaboratively with
                  homeowners to create personalised garden spaces.
                </li>
                <li>
                  <strong className="font-medium text-white">
                    Insurance Investigation Background:
                  </strong>{' '}
                  Previously worked as a fraud investigator in the insurance sector, bringing
                  thoroughness, reliability and attention to detail to every project.
                </li>
              </ul>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
};

export const ApproachSection: React.FC = () => {
  return (
    <section
      id="approach"
      aria-labelledby="approach-heading"
      className="border-t border-[#cadcd7] bg-[#e4f0ed] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <p className="text-sm font-medium text-[#147472]">
              Our Approach to Gardening
            </p>
            <h2
              id="approach-heading"
              className="mt-2 font-display text-3xl font-medium tracking-tight text-[#2c344c] sm:text-4xl"
            >
              A More Thoughtful Approach to Outdoor Spaces.
            </h2>
            <p className="mt-5 text-base leading-relaxed text-[#414e5f]">
              Before recommending changes or clearing a space, Matt and Simon look carefully at
              what a garden already has. Wherever practical, they favour reusing suitable
              materials, repurposing existing features and handling green waste responsibly.
            </p>

            <dl className="mt-8 space-y-5 border-t border-[#cadcd7] pt-6">
              <div>
                <dt className="font-display text-lg font-medium text-[#2c344c]">
                  Reuse &amp; Repurpose Where Practical
                </dt>
                <dd className="mt-1 text-sm leading-relaxed text-[#414e5f]">
                  From incorporating existing stone and garden features into refreshed layouts
                  to giving old household ceramics a creative second life as planters, useful
                  materials are kept in play wherever they suit the garden.
                </dd>
              </div>
              <div>
                <dt className="font-display text-lg font-medium text-[#2c344c]">
                  Local Green Waste Recycling
                </dt>
                <dd className="mt-1 text-sm leading-relaxed text-[#414e5f]">
                  During clearances and maintenance visits, green waste is handled through a
                  local recycling company where cuttings are processed into mulch
                  cost-effectively.
                </dd>
              </div>
              <div>
                <dt className="font-display text-lg font-medium text-[#2c344c]">
                  Finding New Homes for Unwanted Plants
                </dt>
                <dd className="mt-1 text-sm leading-relaxed text-[#414e5f]">
                  When healthy plants are overgrown or simply in the wrong spot for a customer’s
                  garden, Matt and Simon look for suitable new homes for them whenever possible.
                </dd>
              </div>
            </dl>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-12 lg:col-span-6">
            <div className="overflow-hidden rounded-2xl border border-[#cadcd7] bg-white sm:col-span-7">
              <div className="aspect-[4/4] overflow-hidden">
                <OptimizedImage
                  name="gal_6"
                  alt="Old white ceramic pedestal bathroom sink repurposed into a planted flower feature"
                  sizes="(max-width: 1024px) 100vw, 30vw"
                  className="h-full w-full object-cover"
                />
              </div>
              <p className="px-4 py-3 text-xs leading-relaxed text-[#414e5f]">
                Repurposed pedestal basin planted with trailing and flowering plants.
              </p>
            </div>

            <div className="flex flex-col gap-4 sm:col-span-5">
              <div className="overflow-hidden rounded-2xl border border-[#cadcd7] bg-white">
                <div className="aspect-[4/3] overflow-hidden">
                  <OptimizedImage
                    name="gal_7_toilet"
                    alt="Old ceramic toilet upcycled into a garden planter holding blue-green ornamental grass"
                    sizes="(max-width: 1024px) 100vw, 22vw"
                    className="h-full w-full object-cover"
                  />
                </div>
                <p className="px-4 py-2.5 text-xs text-[#414e5f]">
                  Creative upcycling: old ceramic fixture planted with ornamental grass.
                </p>
              </div>

              <div className="overflow-hidden rounded-2xl border border-[#cadcd7] bg-white">
                <div className="aspect-[4/3] overflow-hidden">
                  <OptimizedImage
                    name="gal_1"
                    alt="Before and after clearance of an overgrown pond and rockery area into clean gravel"
                    sizes="(max-width: 1024px) 100vw, 22vw"
                    className="h-full w-full object-cover"
                  />
                </div>
                <p className="px-4 py-2.5 text-xs text-[#414e5f]">
                  Careful clearance and preparation of existing garden features.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export const MeetTeamSection: React.FC = () => {
  return (
    <section
      id="team"
      aria-labelledby="team-heading"
      className="border-t border-[#cadcd7] bg-[#f7faf9] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-sm font-medium text-[#147472]">Meet the Founders</p>
          <h2
            id="team-heading"
            className="mt-2 font-display text-3xl font-medium tracking-tight text-[#2c344c] sm:text-4xl"
          >
            Meet the Two Behind The Gardening Duo.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#414e5f]">
            The Gardening Duo is not a large, anonymous contracting firm. When you get in touch,
            you speak with Matt and Simon—two qualified, insured gardeners who care personally
            about the spaces they look after.
          </p>
        </div>

        {/* Founder Story 01 — Matt */}
        <div className="mt-14 grid grid-cols-1 items-center gap-8 border-t border-[#cadcd7] pt-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="aspect-[4/5] overflow-hidden rounded-2xl border border-[#cadcd7] bg-[#e4f0ed]">
              <OptimizedImage
                name="about_matt"
                alt="Portrait of Matt Stevens, Gardener and Director"
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="h-full w-full object-cover object-top"
              />
            </div>
          </div>

          <div className="lg:col-span-7 lg:pl-6">
            <p className="text-xs font-medium text-[#147472]">Gardener / Director</p>
            <h3 className="mt-1.5 font-display text-3xl font-medium text-[#2c344c]">
              Matt Stevens
            </h3>
            <div className="mt-5 space-y-4 text-base leading-relaxed text-[#414e5f]">
              <p>
                Gardening has been a passion of Matt’s since childhood. Before co-founding The
                Gardening Duo, he spent many years working in the care sector, where time spent
                outdoors showed him just how deeply green spaces support people’s wellbeing.
              </p>
              <p>
                From creating calm outdoor spaces for people experiencing mental health
                challenges to helping older residents build sensory memory gardens—and learning
                traditional gardening methods from them along the way—that experience shaped his
                patient, thoughtful approach to every garden he works in today.
              </p>
              <p>
                Keen to ground his enthusiasm in formal horticultural knowledge, Matt trained
                through the Royal Horticultural Society and City &amp; Guilds. He enjoys
                managing gardens through the changing seasons, sharing design ideas and helping
                customers see their own vision come to life.
              </p>
            </div>
            <div className="mt-6 flex flex-wrap items-center gap-4 border-t border-[#cadcd7] pt-5 text-sm">
              <span className="text-[#414e5f]">Speak with Matt directly:</span>
              <a
                href="tel:07725018118"
                className="font-mono font-medium text-[#2c344c] underline-offset-4 hover:text-[#147472] hover:underline tabular-nums"
              >
                07725 018118
              </a>
            </div>
          </div>
        </div>

        {/* Founder Story 02 — Simon (alternating asymmetric layout) */}
        <div className="mt-14 grid grid-cols-1 items-center gap-8 border-t border-[#cadcd7] pt-12 lg:grid-cols-12">
          <div className="order-2 lg:order-1 lg:col-span-7 lg:pr-6">
            <p className="text-xs font-medium text-[#147472]">Gardener / Director</p>
            <h3 className="mt-1.5 font-display text-3xl font-medium text-[#2c344c]">
              Simon Goodship
            </h3>
            <div className="mt-5 space-y-4 text-base leading-relaxed text-[#414e5f]">
              <p>
                Simon’s route into horticulture began in a very different field: a career in
                insurance as a fraud investigator. Alongside that work, gardening had long been
                his favourite way to unwind, stay hands-on and explore creative ideas outdoors.
              </p>
              <p>
                After turning 40 in 2023, Simon decided to turn that long-held interest into
                formal expertise. He enrolled on a City &amp; Guilds course in Horticulture,
                developing practical knowledge of plants, soil and compost, and went on to
                complete a Diploma in Garden Design.
              </p>
              <p>
                Today, Simon loves collaborating directly with homeowners—listening closely to
                how they want to use their space, shaping creative planting and layout ideas,
                and sharing that quiet sense of accomplishment when a garden comes together.
              </p>
            </div>
            <div className="mt-6 flex flex-wrap items-center gap-4 border-t border-[#cadcd7] pt-5 text-sm">
              <span className="text-[#414e5f]">Speak with Simon directly:</span>
              <a
                href="tel:07850446995"
                className="font-mono font-medium text-[#2c344c] underline-offset-4 hover:text-[#147472] hover:underline tabular-nums"
              >
                07850 446995
              </a>
            </div>
          </div>

          <div className="order-1 lg:order-2 lg:col-span-5">
            <div className="aspect-[4/5] overflow-hidden rounded-2xl border border-[#cadcd7] bg-[#e4f0ed]">
              <OptimizedImage
                name="about_simon"
                alt="Portrait of Simon Goodship, Gardener and Director"
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="h-full w-full object-cover object-top"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
