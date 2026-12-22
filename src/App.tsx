import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AnimatePresence } from 'framer-motion';
import {
  ArrowRight,
  Award,
  CalendarCheck,
  HeartHandshake,
  Microscope,
  Phone,
  ScanLine,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { AppointmentSection } from './components/AppointmentSection';
import { BeforeAfterGallery } from './components/BeforeAfterGallery';
import { ClinicAdminDrawer } from './components/ClinicAdminDrawer';
import { ContactAndFooter } from './components/ContactAndFooter';
import {
  BlogArticleModal,
  DentistProfileModal,
  LegalPolicyModal,
  TreatmentDetailModal,
} from './components/DetailModals';
import { HeroToothCanvas } from './components/HeroToothCanvas';
import { TreatmentIllustration } from './components/MedicalIllustrations';
import { Navbar } from './components/Navbar';
import {
  BlogSection,
  FaqSection,
  TestimonialsSection,
} from './components/PatientReviewsAndBlog';
import {
  CLINIC_INFO,
  DENTISTS,
  TECHNOLOGIES,
  TREATMENTS,
  TRUST_METRICS,
  WHY_CHOOSE_PILLARS,
} from './data/clinicData';
import type { BlogArticle, DentistProfile, TreatmentItem } from './types/clinic';

gsap.registerPlugin(ScrollTrigger);

function AnimatedCounter({
  target,
  decimals,
  suffix,
}: {
  target: number;
  decimals: number;
  suffix: string;
}) {
  const [display, setDisplay] = useState(target);
  const hasAnimated = useRef(false);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      setDisplay(target);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          const obj = { val: 0 };
          gsap.to(obj, {
            val: target,
            duration: 1.1,
            ease: 'power2.out',
            onUpdate: () => {
              setDisplay(obj.val);
            },
          });
        }
      },
      { threshold: 0.25 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [target]);

  const formatted =
    decimals > 0 ? display.toFixed(decimals) : Math.round(display).toLocaleString('en-IN');

  return (
    <span ref={ref} className="tabular-nums">
      {formatted}
      {suffix}
    </span>
  );
}

const PILLAR_ICONS = [Award, ScanLine, ShieldCheck, HeartHandshake, Sparkles, CalendarCheck];

export default function App() {
  const rootRef = useRef<HTMLDivElement>(null);

  const [selectedTreatment, setSelectedTreatment] = useState<TreatmentItem | null>(null);
  const [selectedDentist, setSelectedDentist] = useState<DentistProfile | null>(null);
  const [selectedArticle, setSelectedArticle] = useState<BlogArticle | null>(null);
  const [legalTopic, setLegalTopic] = useState<'about' | 'privacy' | 'terms' | 'disclaimer' | null>(
    null,
  );
  const [adminOpen, setAdminOpen] = useState(false);
  const [preselectedTreatment, setPreselectedTreatment] = useState<string>('');

  const [clinicImgError, setClinicImgError] = useState(false);
  const [techImgError, setTechImgError] = useState(false);
  const [dentistImgErrors, setDentistImgErrors] = useState<Record<string, boolean>>({});

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || !rootRef.current) return;

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.gsap-reveal').forEach((section) => {
        gsap.from(section, {
          y: 22,
          opacity: 0,
          duration: 0.65,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: section,
            start: 'top 86%',
            once: true,
          },
        });
      });

      gsap.utils.toArray<HTMLElement>('.gsap-stagger-grid').forEach((grid) => {
        const cards = grid.querySelectorAll(':scope > *');
        if (cards.length === 0) return;
        gsap.from(cards, {
          y: 18,
          opacity: 0,
          duration: 0.5,
          stagger: 0.05,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: grid,
            start: 'top 86%',
            once: true,
          },
        });
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  const scrollToSection = (sectionId: string) => {
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleBookWithTreatment = (treatmentTitle?: string) => {
    if (treatmentTitle) {
      setPreselectedTreatment(treatmentTitle);
    }
    setSelectedTreatment(null);
    setSelectedDentist(null);
    setSelectedArticle(null);
    scrollToSection('appointment');
  };

  const handleSelectTreatmentSlug = (slug: string) => {
    const found = TREATMENTS.find((t) => t.slug === slug);
    if (found) setSelectedTreatment(found);
  };

  const featuredTech = TECHNOLOGIES.find((t) => t.featured);
  const secondaryTech = TECHNOLOGIES.filter((t) => !t.featured);

  return (
    <div ref={rootRef} className="min-h-screen bg-white text-[#263238]">
      <Navbar
        onBookClick={() => handleBookWithTreatment()}
        onNavigateSection={scrollToSection}
      />

      {/* 1. HERO SECTION WITH 3D TOOTH */}
      <section
        id="home"
        className="relative pt-24 pb-14 lg:pt-28 lg:pb-20 bg-gradient-to-b from-[#F3F8FC] via-white to-white overflow-hidden"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <p className="text-xs font-semibold tracking-wide text-[#247BA0]">
                Indiranagar, Bengaluru · Multi-Specialty Dental Clinic
              </p>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-extrabold tracking-tight text-[#102A43] leading-[1.1]">
                Your Smile Deserves Expert Care.
              </h1>

              <p className="text-base sm:text-lg text-[#64748B] leading-relaxed max-w-xl">
                Experience advanced dental care, personalized treatments and a comfortable journey
                towards a healthier, more confident smile.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => handleBookWithTreatment()}
                  className="px-6 py-3.5 rounded-xl bg-[#102A43] hover:bg-[#247BA0] text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Book Your Appointment
                </button>

                <button
                  type="button"
                  onClick={() => scrollToSection('treatments')}
                  className="px-6 py-3.5 rounded-xl border border-[#DCEAF5] bg-white hover:border-[#247BA0] text-[#102A43] text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Explore Treatments
                </button>

                <a
                  href={CLINIC_INFO.phoneHref}
                  className="inline-flex items-center gap-2 px-4 py-3.5 rounded-xl text-sm font-semibold text-[#247BA0] hover:text-[#102A43] transition-colors whitespace-nowrap shrink-0"
                >
                  <Phone className="w-4 h-4" />
                  <span>Call Now</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <HeroToothCanvas />
            </div>
          </div>
        </div>
      </section>

      {/* 2. TRUST AND CREDIBILITY HORIZONTAL BAR */}
      <section aria-label="Verified clinic credentials" className="border-y border-[#E2ECF4] bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6 lg:gap-8">
            {TRUST_METRICS.map((metric) => (
              <div key={metric.label} className="space-y-1">
                <p className="font-display text-2xl sm:text-3xl font-extrabold text-[#102A43] tabular-nums">
                  <AnimatedCounter
                    target={metric.value}
                    decimals={metric.decimals}
                    suffix={metric.suffix}
                  />
                </p>
                <p className="text-sm font-semibold text-[#263238]">{metric.label}</p>
                <p className="text-xs text-[#64748B]">{metric.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. ABOUT THE CLINIC */}
      <section id="about" className="py-20 lg:py-24 bg-white gsap-reveal">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
            <div className="lg:col-span-6">
              <div className="h-full min-h-[320px] rounded-2xl overflow-hidden border border-[#DCEAF5] bg-[#F3F8FC]">
                {!clinicImgError ? (
                  <img
                    src={CLINIC_INFO.images.clinicInterior}
                    alt="DentaCure Dental Clinic sunlit operatory in Indiranagar, Bengaluru"
                    referrerPolicy="no-referrer"
                    onError={() => setClinicImgError(true)}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center">
                    <ShieldCheck className="w-12 h-12 text-[#247BA0] mb-3" />
                    <p className="font-display text-lg font-bold text-[#102A43]">
                      DentaCure Indiranagar Studio
                    </p>
                    <p className="text-sm text-[#64748B] mt-1">
                      Class-B sterilized operatories with natural daylight
                    </p>
                  </div>
                )}
              </div>
            </div>

            <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
              <div>
                <p className="text-xs font-semibold tracking-wide text-[#247BA0] mb-2">
                  About DentaCure Dental Clinic
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#102A43]">
                  Creating Healthy Smiles, Building Confidence.
                </h2>
              </div>

              <p className="text-base text-[#263238] leading-relaxed">
                Founded in 2012 on 100 Feet Road, Indiranagar, DentaCure brings together six
                postgraduate MDS specialists under one calm roof—delivering preventive,
                restorative, and implant dentistry grounded in clinical evidence.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-2">
                <div className="rounded-xl bg-[#F3F8FC] border border-[#DCEAF5] p-5 space-y-1.5">
                  <h3 className="font-display text-sm font-bold text-[#102A43]">Our Mission</h3>
                  <p className="text-sm text-[#64748B] leading-relaxed">
                    Preserve natural teeth first through conservative diagnosis, gentle pain control,
                    and transparent treatment conversations.
                  </p>
                </div>

                <div className="rounded-xl bg-[#F3F8FC] border border-[#DCEAF5] p-5 space-y-1.5">
                  <h3 className="font-display text-sm font-bold text-[#102A43]">
                    Patient-First Philosophy
                  </h3>
                  <p className="text-sm text-[#64748B] leading-relaxed">
                    Unhurried consultations, visual 3D scan walkthroughs, and strict Class-B
                    sterilization protocols at every single chairside visit.
                  </p>
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => setLegalTopic('about')}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#102A43] hover:bg-[#247BA0] text-white text-sm font-semibold transition-colors cursor-pointer"
                >
                  <span>Learn More About Our Clinic</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. DENTAL TREATMENTS & SERVICES (12 TREATMENTS) */}
      <section id="treatments" className="py-20 lg:py-24 bg-[#F3F8FC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-wide text-[#247BA0] mb-2">
                Comprehensive Specialties
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#102A43]">
                Dental Treatments &amp; Services
              </h2>
              <p className="mt-3 text-base text-[#64748B] leading-relaxed">
                Select any treatment to review step-by-step procedures, clinical suitability, and
                frequently asked questions before scheduling your visit.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 gsap-stagger-grid">
            {TREATMENTS.map((treatment) => (
              <article
                key={treatment.slug}
                className="group rounded-2xl bg-white border border-[#DCEAF5] p-6 flex flex-col justify-between gap-5 hover:border-[#247BA0] hover:-translate-y-1 transition-all duration-200"
              >
                <div className="space-y-4">
                  <TreatmentIllustration type={treatment.iconType} />
                  <div>
                    <p className="text-xs text-[#64748B] mb-1">
                      {treatment.category} · {treatment.duration}
                    </p>
                    <h3 className="font-display text-lg font-bold text-[#102A43]">
                      {treatment.title}
                    </h3>
                    <p className="mt-2 text-sm text-[#64748B] leading-relaxed">
                      {treatment.shortDescription}
                    </p>
                  </div>
                </div>

                <div className="pt-3 border-t border-[#EBF2F7] flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => setSelectedTreatment(treatment)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#247BA0] hover:text-[#102A43] transition-colors cursor-pointer"
                  >
                    <span>Learn More</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. WHY CHOOSE OUR CLINIC */}
      <section className="py-20 lg:py-24 bg-white gsap-reveal">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-semibold tracking-wide text-[#247BA0] mb-2">
              Standards of Clinical Care
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#102A43]">
              Why Families Choose DentaCure
            </h2>
            <p className="mt-3 text-base text-[#64748B]">
              Every appointment is designed around clinical accuracy, transparent communication, and
              calm comfort.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 gsap-stagger-grid">
            {WHY_CHOOSE_PILLARS.map((pillar, idx) => {
              const Icon = PILLAR_ICONS[idx % PILLAR_ICONS.length];
              return (
                <div
                  key={pillar.number}
                  className="rounded-2xl border border-[#DCEAF5] bg-[#F8FBFD] p-6 space-y-3 hover:border-[#247BA0] transition-colors"
                >
                  <div className="flex items-center justify-between">
                    <div className="w-10 h-10 rounded-xl bg-white border border-[#DCEAF5] flex items-center justify-center text-[#247BA0]">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="font-mono text-xs font-semibold text-[#64748B] tabular-nums">
                      {pillar.number}
                    </span>
                  </div>
                  <h3 className="font-display text-lg font-bold text-[#102A43]">{pillar.title}</h3>
                  <p className="text-sm text-[#64748B] leading-relaxed">{pillar.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. MEET OUR DENTISTS */}
      <section id="dentists" className="py-20 lg:py-24 bg-[#F3F8FC] gsap-reveal">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-semibold tracking-wide text-[#247BA0] mb-2">
              MDS Clinical Specialists
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#102A43]">
              Meet Our Dentists
            </h2>
            <p className="mt-3 text-base text-[#64748B]">
              Dedicated postgraduate specialists registered with the Karnataka State Dental Council.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 gsap-stagger-grid">
            {DENTISTS.map((dentist) => {
              const showPhoto = dentist.image && !dentistImgErrors[dentist.slug];
              return (
                <article
                  key={dentist.slug}
                  className="rounded-2xl bg-white border border-[#DCEAF5] overflow-hidden flex flex-col justify-between hover:border-[#247BA0] transition-colors"
                >
                  <div>
                    <div className="h-64 bg-[#EBF4FA] overflow-hidden">
                      {showPhoto ? (
                        <img
                          src={dentist.image}
                          alt={`${dentist.name} — ${dentist.specialization}`}
                          referrerPolicy="no-referrer"
                          onError={() =>
                            setDentistImgErrors((prev) => ({ ...prev, [dentist.slug]: true }))
                          }
                          className="w-full h-full object-cover object-top"
                        />
                      ) : (
                        <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#F3F8FC] to-[#E2F0FA]">
                          <div className="w-20 h-20 rounded-full bg-white border border-[#DCEAF5] flex items-center justify-center mb-3">
                            <span className="font-display text-2xl font-bold text-[#102A43]">
                              {dentist.initials}
                            </span>
                          </div>
                          <p className="text-xs font-medium text-[#247BA0]">
                            {dentist.registrationLabel}
                          </p>
                        </div>
                      )}
                    </div>

                    <div className="p-5 space-y-2">
                      <p className="text-xs text-[#64748B]">
                        {dentist.experienceYears} Yrs Experience · {dentist.qualification.split('(')[0].trim()}
                      </p>
                      <h3 className="font-display text-lg font-bold text-[#102A43]">
                        {dentist.name}
                      </h3>
                      <p className="text-xs font-semibold text-[#247BA0]">
                        {dentist.specialization}
                      </p>
                      <p className="text-sm text-[#64748B] leading-relaxed pt-1">
                        {dentist.shortBio}
                      </p>
                    </div>
                  </div>

                  <div className="px-5 pb-5 pt-2">
                    <button
                      type="button"
                      onClick={() => setSelectedDentist(dentist)}
                      className="w-full py-2.5 rounded-xl border border-[#DCEAF5] hover:border-[#247BA0] hover:bg-[#F3F8FC] text-xs font-semibold text-[#102A43] transition-colors cursor-pointer"
                    >
                      View Profile
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7. ADVANCED TECHNOLOGY AND FACILITIES */}
      <section id="technology" className="py-20 lg:py-24 bg-white gsap-reveal">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-semibold tracking-wide text-[#247BA0] mb-2">
              In-House Clinical Equipment
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#102A43]">
              Advanced Technology &amp; Sterilization Facilities
            </h2>
            <p className="mt-3 text-base text-[#64748B]">
              Diagnostic imaging and hygiene systems installed inside our Indiranagar facility for
              accurate planning and safe patient care.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {featuredTech && (
              <div className="lg:col-span-6 rounded-2xl border border-[#DCEAF5] bg-[#F3F8FC] overflow-hidden flex flex-col justify-between">
                <div className="h-72 sm:h-80 bg-[#EBF4FA] overflow-hidden">
                  {!techImgError && featuredTech.image ? (
                    <img
                      src={featuredTech.image}
                      alt="3D CBCT dental radiology and wireless intraoral scanner suite"
                      referrerPolicy="no-referrer"
                      onError={() => setTechImgError(true)}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <Microscope className="w-12 h-12 text-[#247BA0]" />
                    </div>
                  )}
                </div>
                <div className="p-6 sm:p-8 space-y-2">
                  <p className="text-xs font-semibold text-[#247BA0]">{featuredTech.subtitle}</p>
                  <h3 className="font-display text-2xl font-bold text-[#102A43]">
                    {featuredTech.title}
                  </h3>
                  <p className="text-sm sm:text-base text-[#64748B] leading-relaxed">
                    {featuredTech.description}
                  </p>
                </div>
              </div>
            )}

            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {secondaryTech.map((tech, idx) => (
                <div
                  key={tech.id}
                  className={`rounded-2xl border border-[#DCEAF5] bg-white p-5 space-y-2 hover:border-[#247BA0] transition-colors ${
                    idx === secondaryTech.length - 1 ? 'sm:col-span-2' : ''
                  }`}
                >
                  <p className="text-xs font-medium text-[#247BA0]">{tech.subtitle}</p>
                  <h3 className="font-display text-base font-bold text-[#102A43]">{tech.title}</h3>
                  <p className="text-sm text-[#64748B] leading-relaxed">{tech.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 8. BEFORE AND AFTER GALLERY */}
      <BeforeAfterGallery />

      {/* 9. PATIENT TESTIMONIALS & GOOGLE REVIEWS */}
      <TestimonialsSection />

      {/* 10. APPOINTMENT REQUEST SYSTEM */}
      <AppointmentSection preselectedTreatment={preselectedTreatment} />

      {/* 11. FAQ ACCORDION */}
      <FaqSection />

      {/* 12. BLOG & DENTAL HEALTH EDUCATION */}
      <BlogSection onSelectArticle={setSelectedArticle} />

      {/* 13. CONTACT, GOOGLE MAPS, FOOTER & FLOATING CONTROLS */}
      <ContactAndFooter
        onNavigateSection={scrollToSection}
        onSelectTreatmentSlug={handleSelectTreatmentSlug}
        onOpenLegal={(topic) => setLegalTopic(topic)}
        onOpenAdmin={() => setAdminOpen(true)}
        onBookClick={() => handleBookWithTreatment()}
      />

      {/* MODALS & DETAIL PAGES */}
      <AnimatePresence>
        {selectedTreatment && (
          <TreatmentDetailModal
            treatment={selectedTreatment}
            onClose={() => setSelectedTreatment(null)}
            onBookTreatment={(title) => handleBookWithTreatment(title)}
          />
        )}

        {selectedDentist && (
          <DentistProfileModal
            dentist={selectedDentist}
            onClose={() => setSelectedDentist(null)}
            onBookConsult={() => handleBookWithTreatment(`Consultation with ${selectedDentist.name}`)}
          />
        )}

        {selectedArticle && (
          <BlogArticleModal
            article={selectedArticle}
            onClose={() => setSelectedArticle(null)}
            onSelectArticle={(article) => setSelectedArticle(article)}
            onBookConsult={() => handleBookWithTreatment()}
          />
        )}

        {legalTopic && (
          <LegalPolicyModal topic={legalTopic} onClose={() => setLegalTopic(null)} />
        )}

        {adminOpen && <ClinicAdminDrawer onClose={() => setAdminOpen(false)} />}
      </AnimatePresence>
    </div>
  );
}
