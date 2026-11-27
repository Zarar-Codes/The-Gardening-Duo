import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import {
  PORTFOLIO_PROJECTS,
  type ProjectCategory,
  type ProjectItem,
} from '../data/siteContent';
import { OptimizedImage } from './OptimizedImage';

const FILTER_TABS: { id: ProjectCategory; label: string }[] = [
  { id: 'all', label: 'All Work' },
  { id: 'design', label: 'Design & Planting' },
  { id: 'clearance', label: 'Clearance & Care' },
  { id: 'upcycling', label: 'Creative Reuse' },
];

export const ProjectGallery: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const visibleProjects =
    activeCategory === 'all'
      ? PORTFOLIO_PROJECTS
      : PORTFOLIO_PROJECTS.filter((p) => p.category === activeCategory);

  const activeItem: ProjectItem | null =
    lightboxIndex !== null && visibleProjects[lightboxIndex]
      ? visibleProjects[lightboxIndex]
      : null;

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxIndex(null);
      } else if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % visibleProjects.length,
        );
      } else if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + visibleProjects.length) % visibleProjects.length,
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIndex, visibleProjects.length]);

  const handleCategoryChange = (cat: ProjectCategory) => {
    setActiveCategory(cat);
    setLightboxIndex(null);
  };

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="border-t border-[#cadcd7] bg-[#f7faf9] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#147472]">Our Projects</p>
            <h2
              id="projects-heading"
              className="mt-2 font-display text-3xl font-medium tracking-tight text-[#2c344c] sm:text-4xl"
            >
              Genuine Garden Work Across Worthing &amp; West Sussex
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#414e5f]">
              Every photograph below shows real gardening work completed by Matt and Simon—from
              overgrown clearances and shaped borders to imaginative reuse of old household
              items. Select any photograph to view it in full detail.
            </p>
          </div>

          {/* Interactive category filter segmented control */}
          <div
            className="inline-flex flex-wrap items-center gap-1 self-start rounded-lg border border-[#cadcd7] bg-[#e4f0ed] p-1 lg:self-end"
            role="tablist"
            aria-label="Filter projects by work type"
          >
            {FILTER_TABS.map((tab) => {
              const selected = activeCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => handleCategoryChange(tab.id)}
                  className={`min-h-[38px] rounded-md px-3.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    selected
                      ? 'bg-[#2c344c] text-[#e4f0ed] shadow-xs'
                      : 'text-[#2c344c] hover:bg-white/70'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetric editorial grid — varied spans instead of repetitive identical thumbnails */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-12">
          {visibleProjects.map((project, idx) => {
            const spanClass =
              activeCategory === 'all'
                ? project.layoutSpan === 'featured'
                  ? 'md:col-span-7'
                  : project.layoutSpan === 'wide'
                    ? 'md:col-span-5'
                    : idx === 2 || idx === 3 || idx === 4
                      ? 'md:col-span-4'
                      : idx === 5
                        ? 'md:col-span-7'
                        : idx === 6
                          ? 'md:col-span-5'
                          : 'md:col-span-4'
                : idx === 0
                  ? 'md:col-span-7'
                  : idx === 1
                    ? 'md:col-span-5'
                    : 'md:col-span-4';

            const aspectClass =
              spanClass === 'md:col-span-7'
                ? 'aspect-[16/11]'
                : spanClass === 'md:col-span-5'
                  ? 'aspect-[4/3]'
                  : 'aspect-[4/4] sm:aspect-[4/3]';

            return (
              <figure
                key={project.id}
                className={`group flex flex-col overflow-hidden rounded-xl border border-[#cadcd7] bg-white transition-colors duration-200 hover:border-[#22a6a4] ${spanClass}`}
              >
                <button
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  className={`relative block w-full overflow-hidden bg-[#edf5f3] text-left focus-visible:outline-2 focus-visible:outline-offset-[-2px] ${aspectClass}`}
                  aria-label={`Open full photograph: ${project.title}`}
                >
                  <OptimizedImage
                    name={project.imageName}
                    alt={project.alt}
                    sizes={
                      spanClass === 'md:col-span-7'
                        ? '(max-width: 768px) 100vw, 58vw'
                        : '(max-width: 768px) 100vw, 35vw'
                    }
                    className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                  <span
                    className="pointer-events-none absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-md bg-[#182032]/85 px-2.5 py-1 text-xs font-medium text-[#e4f0ed] opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100"
                    aria-hidden="true"
                  >
                    <Expand className="h-3.5 w-3.5" />
                    <span>View</span>
                  </span>
                </button>

                <figcaption className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <p className="text-xs font-medium text-[#147472]">
                      {project.categoryLabel}
                    </p>
                    <h3 className="mt-1 font-display text-lg font-medium text-[#2c344c]">
                      {project.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#414e5f]">
                      {project.caption}
                    </p>
                  </div>
                </figcaption>
              </figure>
            );
          })}
        </div>
      </div>

      {/* Accessible Lightbox Modal (loads 1400w full-resolution WebP only when opened) */}
      {activeItem && lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0d131f]/90 p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-title"
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-xl border border-[#405f83]/40 bg-[#182032] text-[#e4f0ed] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 border-b border-[#2c344c] px-5 py-3.5">
              <div className="min-w-0">
                <p className="text-xs font-medium text-[#22a6a4]">
                  {activeItem.categoryLabel} ·{' '}
                  <span className="tabular-nums">
                    {lightboxIndex + 1} / {visibleProjects.length}
                  </span>
                </p>
                <h3
                  id="lightbox-title"
                  className="truncate font-display text-lg font-medium text-white"
                >
                  {activeItem.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-lg border border-[#405f83]/50 text-[#e4f0ed] transition-colors hover:bg-[#2c344c] hover:text-white shrink-0"
                aria-label="Close photograph viewer"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="relative flex min-h-0 flex-1 items-center justify-center bg-[#0f1522] p-3 sm:p-6">
              <div className="max-h-[62vh] w-full overflow-hidden">
                <OptimizedImage
                  name={activeItem.imageName}
                  alt={activeItem.alt}
                  fullResolution
                  priority
                  sizes="90vw"
                  className="mx-auto max-h-[62vh] w-auto rounded object-contain"
                />
              </div>

              {visibleProjects.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex(
                        (lightboxIndex - 1 + visibleProjects.length) %
                          visibleProjects.length,
                      )
                    }
                    className="absolute left-3 inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border border-[#405f83]/60 bg-[#182032]/90 text-white transition-colors hover:bg-[#22a6a4]"
                    aria-label="Previous project photograph"
                  >
                    <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex((lightboxIndex + 1) % visibleProjects.length)
                    }
                    className="absolute right-3 inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border border-[#405f83]/60 bg-[#182032]/90 text-white transition-colors hover:bg-[#22a6a4]"
                    aria-label="Next project photograph"
                  >
                    <ChevronRight className="h-5 w-5" aria-hidden="true" />
                  </button>
                </>
              )}
            </div>

            <div className="border-t border-[#2c344c] px-5 py-4 text-sm leading-relaxed text-[#c6d8d4]">
              {activeItem.detail}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
