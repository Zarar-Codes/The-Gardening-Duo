import React from 'react';
import { ArrowRight } from 'lucide-react';
import type { ServiceOption } from './EnquiryForm';
import { OptimizedImage } from './OptimizedImage';
import { GardenConcept3D } from './GardenConcept3D';

interface ServicesSectionProps {
  onSelectService: (service: ServiceOption) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onSelectService }) => {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="border-t border-[#cadcd7] bg-[#edf5f3] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Intro */}
        <div className="max-w-3xl">
          <p className="text-sm font-medium text-[#147472]">Our Services</p>
          <h2
            id="services-heading"
            className="mt-2 font-display text-3xl font-medium tracking-tight text-[#2c344c] sm:text-4xl"
          >
            Four Clear Ways We Can Help With Your Garden
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#414e5f]">
            From regular garden maintenance to a complete garden refresh, Matt and Simon can
            help you plan and care for an outdoor space you will enjoy throughout the year.
          </p>
        </div>

        {/* SERVICE 01 — Featured Garden Design & Landscape Planning + Interactive 3D Concept */}
        <article
          id="service-design"
          className="mt-14 overflow-hidden rounded-2xl border border-[#cadcd7] bg-white"
        >
          <div className="grid grid-cols-1 items-stretch lg:grid-cols-12">
            <div className="flex flex-col justify-between p-7 sm:p-10 lg:col-span-5">
              <div>
                <p className="font-mono text-xs font-medium text-[#147472]">01. Garden Design</p>
                <h3 className="mt-2 font-display text-2xl font-medium text-[#2c344c] sm:text-3xl">
                  Garden Design &amp; Landscape Planning
                </h3>
                <p className="mt-4 text-base leading-relaxed text-[#414e5f]">
                  Create an outdoor space that reflects your ideas, preferences and the way you
                  want to enjoy your garden. Matt and Simon help explore planting choices,
                  textures, colours and practical layout improvements suited to your local
                  West Sussex climate and soil conditions.
                </p>

                <ul className="mt-6 space-y-2.5 border-t border-[#e4f0ed] pt-5 text-sm text-[#2c344c]">
                  <li>Bespoke garden ideas developed alongside your own vision</li>
                  <li>Practical garden layout and border improvements</li>
                  <li>Plant, tree and shrub selection for soil and coastal climate</li>
                  <li>Thoughtful combinations of foliage texture, shape and seasonal colour</li>
                </ul>
              </div>

              <div className="mt-8">
                <button
                  type="button"
                  onClick={() => onSelectService('Garden design')}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#2c344c] px-5 py-2.5 text-sm font-medium text-[#e4f0ed] transition-colors duration-150 hover:bg-[#147472] hover:text-white whitespace-nowrap"
                >
                  <span>Discuss Your Garden Design</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3 bg-[#f7faf9] p-4 sm:grid-cols-2 lg:col-span-7 lg:p-6">
              <div className="aspect-[4/3] overflow-hidden rounded-xl sm:col-span-2">
                <OptimizedImage
                  name="svc_design_2"
                  alt="Completed garden featuring a sandstone seating terrace, open green lawn and tidy timber fencing"
                  sizes="(max-width: 1024px) 100vw, 55vw"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="aspect-[4/3] overflow-hidden rounded-xl">
                <OptimizedImage
                  name="svc_design_3"
                  alt="Planted domestic garden with mixed containers, flowering borders and paved pathway"
                  sizes="(max-width: 640px) 100vw, 28vw"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="aspect-[4/3] overflow-hidden rounded-xl">
                <OptimizedImage
                  name="svc_design_4"
                  alt="Courtyard corner planted with ferns, golden gravel inset and a reclaimed chimney pot"
                  sizes="(max-width: 640px) 100vw, 28vw"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* Interactive 3D Garden Design Spatial Visualiser */}
          <div className="border-t border-[#cadcd7] bg-[#f7faf9] p-5 sm:p-8">
            <div className="mb-5 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-xs font-medium text-[#147472]">
                  Interactive Spatial Visualiser
                </p>
                <h4 className="mt-1 font-display text-xl font-medium text-[#2c344c]">
                  Explore Garden Layout Ideas in 3D
                </h4>
              </div>
              <p className="max-w-md text-xs leading-relaxed text-[#414e5f]">
                Drag to orbit and switch between a layered planting border, a native wildflower
                lawn approach or reclaimed timber raised beds.
              </p>
            </div>
            <GardenConcept3D />
          </div>
        </article>

        {/* SERVICE 02 — Visually Distinct Dark-Navy Garden Clearance & Restoration Feature */}
        <article
          id="service-clearance"
          className="mt-10 overflow-hidden rounded-2xl border border-[#2c344c] bg-[#182032] text-[#e4f0ed]"
        >
          <div className="grid grid-cols-1 items-stretch lg:grid-cols-12">
            <div className="grid grid-cols-1 gap-4 p-5 sm:grid-cols-2 lg:col-span-6 lg:p-8">
              <div className="aspect-[4/3] overflow-hidden rounded-xl sm:col-span-2">
                <OptimizedImage
                  name="home_clearance"
                  alt="Before and after garden clearance showing an overgrown thicket cleared to reveal a paved pergola courtyard"
                  sizes="(max-width: 1024px) 100vw, 48vw"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="aspect-[4/3] overflow-hidden rounded-xl">
                <OptimizedImage
                  name="svc_clear_2"
                  alt="Before and after clearance of heavy ivy covering a timber garden fence"
                  sizes="(max-width: 640px) 100vw, 24vw"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="aspect-[4/3] overflow-hidden rounded-xl">
                <OptimizedImage
                  name="svc_clear_1"
                  alt="Overgrown lawn and weeds cleared back to tidy grass and timber borders"
                  sizes="(max-width: 640px) 100vw, 24vw"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>

            <div className="flex flex-col justify-between p-7 sm:p-10 lg:col-span-6">
              <div>
                <p className="font-mono text-xs font-medium text-[#22a6a4]">
                  02. Garden Clearance
                </p>
                <h3 className="mt-2 font-display text-2xl font-medium text-white sm:text-3xl">
                  Garden Clearance &amp; Restoration
                </h3>
                <p className="mt-4 text-base leading-relaxed text-[#d0e2de]">
                  Make a neglected or overgrown garden feel manageable again. The Gardening Duo
                  works closely with you to clear unwanted growth, remove misplaced plants and
                  prepare outdoor spaces for their next stage.
                </p>

                <div className="mt-6 rounded-xl border border-[#405f83]/50 bg-[#2c344c]/60 p-5">
                  <p className="text-sm font-medium text-[#22a6a4]">
                    Reuse, Repurpose &amp; Recycle
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-[#d5e5e1]">
                    We work with a local recycling company to process green waste into mulch as
                    cost-effectively as possible, and wherever we can we find suitable new homes
                    for unwanted or misplaced plants.
                  </p>
                </div>

                <ul className="mt-6 grid grid-cols-1 gap-2 text-sm text-[#c6d8d4] sm:grid-cols-2">
                  <li>Overgrown garden clearance</li>
                  <li>Removal of unwanted plants</li>
                  <li>Responsible green waste removal</li>
                  <li>Preparation for new planting</li>
                </ul>
              </div>

              <div className="mt-8">
                <button
                  type="button"
                  onClick={() => onSelectService('Garden clearance')}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#22a6a4] px-5 py-2.5 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#198c8a] whitespace-nowrap"
                >
                  <span>Arrange a Garden Clearance</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </article>

        {/* SERVICE 03 & SERVICE 04 — Asymmetric Editorial Split Pair */}
        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* SERVICE 03 — Lawn Care & Improvement */}
          <article
            id="service-lawn"
            className="flex flex-col overflow-hidden rounded-2xl border border-[#cadcd7] bg-white lg:col-span-7"
          >
            <div className="grid grid-cols-1 gap-3 bg-[#f7faf9] p-4 sm:grid-cols-12">
              <div className="aspect-[16/10] overflow-hidden rounded-xl sm:col-span-7 sm:aspect-auto sm:h-full">
                <OptimizedImage
                  name="svc_lawn_4"
                  alt="Vibrant native wildflowers and varied grasses growing in a natural meadow border"
                  sizes="(max-width: 1024px) 100vw, 38vw"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="grid grid-cols-2 gap-3 sm:col-span-5 sm:grid-cols-1">
                <div className="aspect-[4/3] overflow-hidden rounded-xl">
                  <OptimizedImage
                    name="svc_lawn_1"
                    alt="Before and after photograph of overgrown grass around a timber garden shed cut back into a neat lawn"
                    sizes="(max-width: 640px) 50vw, 20vw"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="aspect-[4/3] overflow-hidden rounded-xl">
                  <OptimizedImage
                    name="svc_lawn_3"
                    alt="Close-up texture of silvery-blue ornamental grass"
                    sizes="(max-width: 640px) 50vw, 20vw"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            </div>

            <div className="flex flex-1 flex-col justify-between p-7 sm:p-8">
              <div>
                <p className="font-mono text-xs font-medium text-[#147472]">03. Lawn Care</p>
                <h3 className="mt-2 font-display text-2xl font-medium text-[#2c344c]">
                  Lawn Care &amp; Improvement
                </h3>
                <p className="mt-3 text-base leading-relaxed text-[#414e5f]">
                  Whether your lawn needs regular mowing and reseeding or a completely different
                  approach, The Gardening Duo can help maintain existing grass and explore more
                  varied planting options.
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[#414e5f]">
                  Where suited to your garden, we can also incorporate native wildflowers and
                  different grasses to bring natural texture, seasonal colour and a softer
                  alternative to traditional turf.
                </p>
                <div className="mt-5 flex flex-wrap gap-x-4 gap-y-1.5 border-t border-[#e4f0ed] pt-4 text-xs font-medium text-[#2c344c]">
                  <span>Lawn mowing</span>
                  <span aria-hidden="true" className="text-[#cadcd7]">·</span>
                  <span>Grass seeding</span>
                  <span aria-hidden="true" className="text-[#cadcd7]">·</span>
                  <span>Repairing dead patches</span>
                  <span aria-hidden="true" className="text-[#cadcd7]">·</span>
                  <span>Wildflower &amp; alternative lawns</span>
                </div>
              </div>

              <div className="mt-7">
                <button
                  type="button"
                  onClick={() => onSelectService('Lawn care')}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#2c344c] px-5 py-2.5 text-sm font-medium text-[#e4f0ed] transition-colors duration-150 hover:bg-[#147472] hover:text-white whitespace-nowrap"
                >
                  <span>Discuss Lawn Care</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </article>

          {/* SERVICE 04 — Garden Maintenance & Horticultural Care */}
          <article
            id="service-maintenance"
            className="flex flex-col overflow-hidden rounded-2xl border border-[#cadcd7] bg-[#e4f0ed]/70 lg:col-span-5"
          >
            <div className="p-4">
              <div className="aspect-[4/3] overflow-hidden rounded-xl">
                <OptimizedImage
                  name="svc_maint_1"
                  alt="Before and after garden maintenance showing an overgrown block-paved courtyard weeded and tidied"
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>

            <div className="flex flex-1 flex-col justify-between p-7 pt-3 sm:p-8 sm:pt-3">
              <div>
                <p className="font-mono text-xs font-medium text-[#147472]">
                  04. Ongoing Care
                </p>
                <h3 className="mt-2 font-display text-2xl font-medium text-[#2c344c]">
                  Garden Maintenance &amp; Horticultural Care
                </h3>
                <p className="mt-3 text-base leading-relaxed text-[#414e5f]">
                  Keep your outdoor space looking cared for throughout the year with practical
                  garden maintenance, seasonal pruning and regular attention to planting beds.
                </p>

                <div className="mt-5 rounded-xl border border-[#cadcd7] bg-white p-4">
                  <p className="text-xs font-semibold text-[#2c344c]">
                    Thoughtful Seasonal Pruning
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#414e5f]">
                    Pruning involves removing selected dead, damaged or diseased growth to
                    support plant health and encourage appropriate new growth.
                  </p>
                </div>

                <ul className="mt-5 space-y-1.5 text-sm text-[#2c344c]">
                  <li>Regular garden upkeep across the seasons</li>
                  <li>Flower-bed weeding and border care</li>
                  <li>Shrub care and targeted pruning</li>
                </ul>
              </div>

              <div className="mt-7">
                <button
                  type="button"
                  onClick={() => onSelectService('Garden maintenance')}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#2c344c] px-5 py-2.5 text-sm font-medium text-[#e4f0ed] transition-colors duration-150 hover:bg-[#147472] hover:text-white whitespace-nowrap"
                >
                  <span>Arrange Garden Maintenance</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
};
