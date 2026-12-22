import { useState } from 'react';
import { Expand, MoveHorizontal, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { BEFORE_AFTER_CASES } from '../data/clinicData';
import type { BeforeAfterCase } from '../types/clinic';
import { ClinicalCaseVisual } from './MedicalIllustrations';

const CATEGORIES = [
  'All',
  'Smile Makeover',
  'Teeth Whitening',
  'Dental Implants',
  'Orthodontics',
  'Restorative Dentistry',
] as const;

function ComparisonSlider({
  item,
  heightClass = 'h-72 sm:h-80',
}: {
  item: BeforeAfterCase;
  heightClass?: string;
}) {
  const [position, setPosition] = useState(52);
  const [imgErrorBefore, setImgErrorBefore] = useState(false);
  const [imgErrorAfter, setImgErrorAfter] = useState(false);

  const usePhotos =
    item.visualType === 'photo' &&
    item.beforeImage &&
    item.afterImage &&
    !imgErrorBefore &&
    !imgErrorAfter;

  return (
    <div className={`relative w-full ${heightClass} rounded-xl overflow-hidden border border-[#DCEAF5] bg-[#F3F8FC] select-none`}>
      {/* After Layer (Full Background) */}
      <div className="absolute inset-0">
        {usePhotos ? (
          <img
            src={item.afterImage}
            alt={item.afterLabel}
            referrerPolicy="no-referrer"
            onError={() => setImgErrorAfter(true)}
            className="w-full h-full object-cover"
          />
        ) : (
          <ClinicalCaseVisual item={item} side="after" />
        )}
      </div>

      {/* Before Layer (Clipped by slider position) */}
      <div
        className="absolute inset-0"
        style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
      >
        {usePhotos ? (
          <img
            src={item.beforeImage}
            alt={item.beforeLabel}
            referrerPolicy="no-referrer"
            onError={() => setImgErrorBefore(true)}
            className="w-full h-full object-cover"
          />
        ) : (
          <ClinicalCaseVisual item={item} side="before" />
        )}
      </div>

      {/* Labels */}
      <span className="absolute top-3 left-3 z-10 px-2.5 py-1 rounded-md bg-[#102A43]/85 text-white text-xs font-medium pointer-events-none">
        Before
      </span>
      <span className="absolute top-3 right-3 z-10 px-2.5 py-1 rounded-md bg-[#247BA0]/90 text-white text-xs font-medium pointer-events-none">
        After
      </span>

      {/* Divider Line & Handle */}
      <div
        className="absolute inset-y-0 z-10 w-0.5 bg-white shadow-[0_0_8px_rgba(16,42,67,0.35)] pointer-events-none"
        style={{ left: `${position}%` }}
      >
        <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-9 h-9 rounded-full bg-white border border-[#247BA0] shadow-md flex items-center justify-center text-[#102A43]">
          <MoveHorizontal className="w-4 h-4" />
        </div>
      </div>

      {/* Accessible Range Input Overlay */}
      <input
        type="range"
        min={5}
        max={95}
        value={position}
        onChange={(e) => setPosition(Number(e.target.value))}
        aria-label={`Compare before and after for ${item.title}`}
        className="absolute inset-0 z-20 w-full h-full opacity-0 cursor-ew-resize"
      />
    </div>
  );
}

export function BeforeAfterGallery() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [lightboxCase, setLightboxCase] = useState<BeforeAfterCase | null>(null);

  const filteredCases =
    selectedCategory === 'All'
      ? BEFORE_AFTER_CASES
      : BEFORE_AFTER_CASES.filter((c) => c.category === selectedCategory);

  return (
    <section id="gallery" className="py-20 lg:py-24 bg-[#F3F8FC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wide text-[#247BA0] mb-2">
              Clinical Case Documentation
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#102A43]">
              Before &amp; After Treatment Gallery
            </h2>
            <p className="mt-3 text-base text-[#64748B] leading-relaxed">
              Drag the interactive slider to compare clinical outcomes. All patient photographs are
              shared with explicit written consent; individual clinical results vary depending on
              enamel health, bone volume, and oral hygiene.
            </p>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div
          className="flex flex-wrap items-center gap-2 mb-10"
          role="tablist"
          aria-label="Filter clinical cases by treatment category"
        >
          {CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#102A43] text-white'
                    : 'bg-white text-[#263238] border border-[#DCEAF5] hover:border-[#247BA0]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Cases Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {filteredCases.map((item) => (
            <article
              key={item.id}
              className="bg-white rounded-2xl border border-[#DCEAF5] p-5 sm:p-6 flex flex-col gap-5"
            >
              <ComparisonSlider item={item} />

              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#64748B] mb-1.5">
                    <span>{item.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{item.duration}</span>
                  </div>
                  <h3 className="font-display text-lg font-bold text-[#102A43]">{item.title}</h3>
                </div>

                <button
                  type="button"
                  onClick={() => setLightboxCase(item)}
                  className="w-10 h-10 rounded-xl border border-[#DCEAF5] bg-[#F3F8FC] hover:bg-[#E2F0FA] flex items-center justify-center text-[#102A43] shrink-0 transition-colors cursor-pointer"
                  aria-label={`Open full view for ${item.title}`}
                >
                  <Expand className="w-4 h-4" />
                </button>
              </div>

              <p className="text-sm text-[#64748B] leading-relaxed">{item.summary}</p>

              <div className="pt-3 border-t border-[#EBF2F7] flex flex-wrap items-center justify-between gap-2 text-xs text-[#64748B]">
                <span>Treated by {item.clinician}</span>
                <span>{item.beforeLabel} → {item.afterLabel}</span>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {lightboxCase && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#102A43]/75 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setLightboxCase(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.18 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-3xl bg-white rounded-2xl border border-[#DCEAF5] p-6 shadow-xl"
            >
              <div className="flex items-start justify-between gap-4 mb-4">
                <div>
                  <p className="text-xs text-[#64748B]">
                    {lightboxCase.category} · {lightboxCase.duration}
                  </p>
                  <h3 className="font-display text-xl font-bold text-[#102A43]">
                    {lightboxCase.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setLightboxCase(null)}
                  className="w-10 h-10 rounded-xl border border-[#DCEAF5] flex items-center justify-center text-[#102A43] hover:bg-[#F3F8FC]"
                  aria-label="Close lightbox"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <ComparisonSlider item={lightboxCase} heightClass="h-80 sm:h-[420px]" />

              <p className="mt-4 text-sm text-[#64748B] leading-relaxed">
                {lightboxCase.summary} Individual outcomes vary based on baseline oral anatomy and
                post-treatment care.
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
