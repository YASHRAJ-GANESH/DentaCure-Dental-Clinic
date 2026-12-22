import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ChevronDown,
  ExternalLink,
  Play,
  Search,
  Star,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  BLOG_ARTICLES,
  CLINIC_FAQS,
  CLINIC_INFO,
  TESTIMONIALS,
} from '../data/clinicData';
import type { BlogArticle, TestimonialItem } from '../types/clinic';

const BLOG_CATEGORIES = [
  'All',
  'Dental Care Tips',
  'Oral Hygiene',
  'Teeth Whitening',
  'Dental Implants',
  "Children's Dental Care",
  'Common Dental Problems',
] as const;

export function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [videoModal, setVideoModal] = useState<TestimonialItem | null>(null);

  const visibleTestimonials = [
    TESTIMONIALS[activeIndex % TESTIMONIALS.length],
    TESTIMONIALS[(activeIndex + 1) % TESTIMONIALS.length],
  ];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  return (
    <section id="testimonials" className="py-20 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wide text-[#247BA0] mb-2">
              Patient Stories &amp; Feedback
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#102A43]">
              Trusted by Bengaluru Families
            </h2>
            <p className="mt-3 text-base text-[#64748B] leading-relaxed">
              Verified clinic reviews shared with patient consent. Individual experiences and
              healing timelines differ based on dental health and procedure scope.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <div className="rounded-xl border border-[#DCEAF5] bg-[#F3F8FC] px-4 py-3 flex items-center gap-3">
              <div className="flex items-center gap-1 text-[#247BA0]">
                {[1, 2, 3, 4, 5].map((n) => (
                  <Star key={n} className="w-4 h-4 fill-[#247BA0]" />
                ))}
              </div>
              <div className="text-xs">
                <span className="font-bold text-[#102A43] tabular-nums">4.9 / 5.0</span>
                <span className="text-[#64748B]"> · 1,420+ Google Reviews</span>
              </div>
            </div>

            <a
              href={CLINIC_INFO.googleReviewsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-3 rounded-xl border border-[#DCEAF5] text-sm font-semibold text-[#102A43] hover:border-[#247BA0] transition-colors whitespace-nowrap shrink-0"
            >
              <span>Read More Reviews</span>
              <ExternalLink className="w-4 h-4 text-[#247BA0]" />
            </a>
          </div>
        </div>

        {/* Carousel Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {visibleTestimonials.map((item) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0.4, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25 }}
              className="rounded-2xl border border-[#DCEAF5] bg-[#F8FBFD] p-6 sm:p-8 flex flex-col justify-between gap-6"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-1 text-[#247BA0]" aria-label="5 out of 5 rating">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Star key={s} className="w-4 h-4 fill-[#247BA0]" />
                    ))}
                  </div>
                  {item.hasVideoStory && (
                    <button
                      type="button"
                      onClick={() => setVideoModal(item)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#247BA0] hover:text-[#102A43] cursor-pointer"
                    >
                      <Play className="w-3.5 h-3.5 fill-current" />
                      <span>Video Story · {item.videoDuration}</span>
                    </button>
                  )}
                </div>

                <blockquote className="text-base text-[#263238] leading-relaxed">
                  “{item.quote}”
                </blockquote>
              </div>

              <div className="pt-4 border-t border-[#E2ECF4] flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="font-display text-sm font-bold text-[#102A43]">
                    {item.patientName}
                  </p>
                  <p className="text-xs text-[#64748B]">
                    {item.cityArea} · {item.treatment} · {item.visitDate}
                  </p>
                </div>
                <span className="text-xs text-[#247BA0] font-medium">{item.outcome}</span>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Carousel Navigation */}
        <div className="mt-8 flex items-center justify-between">
          <div className="flex items-center gap-2">
            {TESTIMONIALS.map((t, idx) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`Show testimonial ${idx + 1}`}
                className={`h-2 rounded-full transition-all cursor-pointer ${
                  idx === activeIndex ? 'w-8 bg-[#102A43]' : 'w-2 bg-[#CBD5E1]'
                }`}
              />
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous testimonial"
              className="w-10 h-10 rounded-xl border border-[#DCEAF5] flex items-center justify-center text-[#102A43] hover:bg-[#F3F8FC] cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next testimonial"
              className="w-10 h-10 rounded-xl border border-[#DCEAF5] flex items-center justify-center text-[#102A43] hover:bg-[#F3F8FC] cursor-pointer"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Video Story Modal */}
      <AnimatePresence>
        {videoModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#102A43]/70 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setVideoModal(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-xl bg-white rounded-2xl border border-[#DCEAF5] p-6 shadow-xl space-y-4"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs text-[#247BA0] font-semibold">
                    Patient Video Story · {videoModal.videoDuration}
                  </p>
                  <h3 className="font-display text-lg font-bold text-[#102A43]">
                    {videoModal.patientName} — {videoModal.treatment}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setVideoModal(null)}
                  className="w-9 h-9 rounded-lg border border-[#DCEAF5] flex items-center justify-center text-[#102A43]"
                  aria-label="Close video story"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="rounded-xl bg-[#102A43] text-white p-6 space-y-3">
                <p className="text-xs uppercase tracking-wider text-[#8DD9E8]">
                  Recorded Patient Consent Summary
                </p>
                <p className="text-sm text-[#E2E8F0] leading-relaxed">{videoModal.videoSummary}</p>
                <blockquote className="text-sm italic text-white/90 pt-2 border-t border-white/15">
                  “{videoModal.quote}”
                </blockquote>
              </div>

              <p className="text-xs text-[#64748B]">
                Shared with written patient consent at DentaCure Dental Clinic, Indiranagar.
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-20 lg:py-24 bg-[#F3F8FC]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <p className="text-xs font-semibold tracking-wide text-[#247BA0] mb-2">
            Patient Guidance
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#102A43]">
            Frequently Asked Dental Questions
          </h2>
          <p className="mt-3 text-base text-[#64748B]">
            Medically reviewed answers by our MDS clinical team to help you plan your visit.
          </p>
        </div>

        <div className="space-y-3">
          {CLINIC_FAQS.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={faq.question}
                className="rounded-2xl bg-white border border-[#DCEAF5] overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 cursor-pointer"
                >
                  <span className="font-display text-base font-semibold text-[#102A43]">
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-[#247BA0] shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.2 }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-5 text-sm sm:text-base text-[#64748B] leading-relaxed border-t border-[#F1F5F9] pt-4">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function BlogSection({
  onSelectArticle,
}: {
  onSelectArticle: (article: BlogArticle) => void;
}) {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredArticles = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return BLOG_ARTICLES.filter((article) => {
      const catMatch = selectedCategory === 'All' || article.category === selectedCategory;
      const textMatch =
        !q ||
        article.title.toLowerCase().includes(q) ||
        article.excerpt.toLowerCase().includes(q) ||
        article.category.toLowerCase().includes(q);
      return catMatch && textMatch;
    });
  }, [selectedCategory, searchQuery]);

  return (
    <section id="blog" className="py-20 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wide text-[#247BA0] mb-2">
              Dental Health Education
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#102A43]">
              Patient Guides &amp; Oral Care Articles
            </h2>
            <p className="mt-3 text-base text-[#64748B]">
              Practical, doctor-reviewed reading on oral hygiene, dental implants, whitening, and
              children’s dental milestones.
            </p>
          </div>

          <div className="w-full lg:w-80 relative">
            <Search className="w-4 h-4 text-[#64748B] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search dental topics..."
              aria-label="Search dental health articles"
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-[#DCEAF5] text-sm text-[#102A43] focus:border-[#247BA0] focus:outline-none"
            />
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center gap-2 mb-10">
          {BLOG_CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`px-3.5 py-2 rounded-xl text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#102A43] text-white'
                    : 'bg-[#F3F8FC] text-[#263238] hover:bg-[#E2F0FA]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {filteredArticles.length === 0 ? (
          <div className="rounded-2xl border border-[#DCEAF5] bg-[#F3F8FC] p-10 text-center">
            <p className="text-sm text-[#64748B]">
              No articles matched “{searchQuery}”. Try clearing the search or choosing another topic.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredArticles.map((article) => (
              <article
                key={article.slug}
                className="rounded-2xl border border-[#DCEAF5] bg-white p-6 flex flex-col justify-between gap-5 hover:border-[#247BA0] transition-colors"
              >
                <div className="space-y-3">
                  <p className="text-xs text-[#64748B]">
                    {article.category} · {article.publishedDate} · {article.readTime}
                  </p>
                  <h3 className="font-display text-lg font-bold text-[#102A43] leading-snug">
                    {article.title}
                  </h3>
                  <p className="text-sm text-[#64748B] leading-relaxed">{article.excerpt}</p>
                </div>

                <div className="pt-4 border-t border-[#EBF2F7] flex items-center justify-between gap-3">
                  <span className="text-xs text-[#263238] font-medium">{article.author}</span>
                  <button
                    type="button"
                    onClick={() => onSelectArticle(article)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#247BA0] hover:text-[#102A43] whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>Read Article</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
