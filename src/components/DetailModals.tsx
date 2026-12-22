import { ArrowLeft, Calendar, Check, Clock, ShieldCheck, X } from 'lucide-react';
import { motion } from 'framer-motion';
import { BLOG_ARTICLES, CLINIC_INFO } from '../data/clinicData';
import type { BlogArticle, DentistProfile, TreatmentItem } from '../types/clinic';
import { TreatmentIllustration } from './MedicalIllustrations';

export function TreatmentDetailModal({
  treatment,
  onClose,
  onBookTreatment,
}: {
  treatment: TreatmentItem;
  onClose: () => void;
  onBookTreatment: (title: string) => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 bg-[#102A43]/65 backdrop-blur-sm overflow-y-auto p-4 sm:p-6"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 16 }}
        transition={{ duration: 0.2 }}
        onClick={(e) => e.stopPropagation()}
        className="max-w-4xl mx-auto bg-white rounded-2xl border border-[#DCEAF5] shadow-2xl overflow-hidden my-4"
      >
        <div className="sticky top-0 z-10 bg-white/95 backdrop-blur-sm border-b border-[#EBF2F7] px-6 py-4 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center gap-2 text-sm font-medium text-[#247BA0] hover:text-[#102A43] cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to All Treatments</span>
          </button>
          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 rounded-lg border border-[#DCEAF5] flex items-center justify-center text-[#102A43] hover:bg-[#F3F8FC] cursor-pointer"
            aria-label="Close treatment details"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 sm:p-8 space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
            <div className="md:col-span-5">
              <TreatmentIllustration type={treatment.iconType} />
            </div>
            <div className="md:col-span-7 space-y-3">
              <p className="text-xs text-[#64748B]">
                {treatment.category} · {treatment.duration} · {treatment.anesthesia}
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#102A43]">
                {treatment.title}
              </h2>
              <p className="text-sm sm:text-base text-[#263238] leading-relaxed">
                {treatment.intro}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-[#EBF2F7]">
            <div>
              <h3 className="font-display text-base font-bold text-[#102A43] mb-3">
                Common Dental Problems Addressed
              </h3>
              <ul className="space-y-2.5 text-sm text-[#263238]">
                {treatment.problemsAddressed.map((p) => (
                  <li key={p} className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-[#247BA0] shrink-0 mt-0.5" />
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-display text-base font-bold text-[#102A43] mb-3">
                Clinical Benefits
              </h3>
              <ul className="space-y-2.5 text-sm text-[#263238]">
                {treatment.benefits.map((b) => (
                  <li key={b} className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-[#247BA0] shrink-0 mt-0.5" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="pt-4 border-t border-[#EBF2F7]">
            <h3 className="font-display text-base font-bold text-[#102A43] mb-4">
              Step-by-Step Treatment Procedure
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {treatment.procedureSteps.map((step, index) => (
                <div
                  key={step}
                  className="rounded-xl bg-[#F3F8FC] border border-[#DCEAF5] p-4"
                >
                  <p className="text-xs font-mono font-semibold text-[#247BA0] mb-1 tabular-nums">
                    Step 0{index + 1}
                  </p>
                  <p className="text-sm text-[#263238] leading-relaxed">{step}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-xl bg-[#F8FBFD] border border-[#DCEAF5] p-5 space-y-2">
            <h3 className="font-display text-sm font-bold text-[#102A43]">
              Who May Be Suitable
            </h3>
            <p className="text-sm text-[#64748B] leading-relaxed">{treatment.suitability}</p>
          </div>

          {treatment.faqs.length > 0 && (
            <div className="space-y-3 pt-2">
              <h3 className="font-display text-base font-bold text-[#102A43]">
                Frequently Asked Questions
              </h3>
              <div className="space-y-3">
                {treatment.faqs.map((faq) => (
                  <div
                    key={faq.question}
                    className="rounded-xl border border-[#DCEAF5] p-4"
                  >
                    <p className="font-display text-sm font-semibold text-[#102A43]">
                      {faq.question}
                    </p>
                    <p className="mt-1.5 text-sm text-[#64748B] leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="pt-4 border-t border-[#EBF2F7] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="text-xs text-[#64748B]">
              Final suitability and exact treatment sequence are confirmed after clinical examination
              and digital imaging.
            </p>
            <button
              type="button"
              onClick={() => onBookTreatment(treatment.title)}
              className="px-6 py-3 rounded-xl bg-[#102A43] hover:bg-[#247BA0] text-white text-sm font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer"
            >
              Book {treatment.title} Consult
            </button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export function DentistProfileModal({
  dentist,
  onClose,
  onBookConsult,
}: {
  dentist: DentistProfile;
  onClose: () => void;
  onBookConsult: () => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 bg-[#102A43]/65 backdrop-blur-sm overflow-y-auto p-4 sm:p-6"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 16 }}
        transition={{ duration: 0.2 }}
        onClick={(e) => e.stopPropagation()}
        className="max-w-3xl mx-auto bg-white rounded-2xl border border-[#DCEAF5] shadow-2xl overflow-hidden my-6"
      >
        <div className="px-6 py-4 border-b border-[#EBF2F7] flex items-center justify-between">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center gap-2 text-sm font-medium text-[#247BA0] hover:text-[#102A43] cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Clinical Team</span>
          </button>
          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 rounded-lg border border-[#DCEAF5] flex items-center justify-center text-[#102A43] hover:bg-[#F3F8FC] cursor-pointer"
            aria-label="Close dentist profile"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 sm:p-8 space-y-6">
          <div className="flex flex-col sm:flex-row gap-6 items-start">
            {dentist.image ? (
              <img
                src={dentist.image}
                alt={dentist.name}
                referrerPolicy="no-referrer"
                className="w-32 h-40 rounded-xl object-cover border border-[#DCEAF5] shrink-0"
              />
            ) : (
              <div className="w-32 h-40 rounded-xl bg-[#F3F8FC] border border-[#DCEAF5] flex items-center justify-center shrink-0">
                <span className="font-display text-2xl font-bold text-[#102A43]">
                  {dentist.initials}
                </span>
              </div>
            )}

            <div className="space-y-2">
              <p className="text-xs text-[#64748B]">
                {dentist.qualification} · {dentist.experienceYears} Years Experience
              </p>
              <h2 className="font-display text-2xl font-bold text-[#102A43]">{dentist.name}</h2>
              <p className="text-sm font-medium text-[#247BA0]">{dentist.specialization}</p>
              <p className="text-xs font-mono text-[#64748B]">{dentist.registrationLabel}</p>
              <div className="pt-2 flex flex-wrap gap-4 text-xs text-[#64748B]">
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-[#247BA0]" />
                  {dentist.consultationDays}
                </span>
                <span>Languages: {dentist.languages.join(', ')}</span>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-[#EBF2F7] space-y-4">
            <h3 className="font-display text-base font-bold text-[#102A43]">
              Clinical Background &amp; Philosophy
            </h3>
            <p className="text-sm sm:text-base text-[#263238] leading-relaxed">{dentist.fullBio}</p>
          </div>

          <div className="pt-4 border-t border-[#EBF2F7]">
            <h3 className="font-display text-base font-bold text-[#102A43] mb-3">
              Areas of Clinical Focus
            </h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm text-[#263238]">
              {dentist.clinicalFocus.map((focus) => (
                <li key={focus} className="flex items-start gap-2">
                  <Check className="w-4 h-4 text-[#247BA0] shrink-0 mt-0.5" />
                  <span>{focus}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="pt-4 border-t border-[#EBF2F7] flex flex-wrap items-center justify-between gap-4">
            <span className="text-xs text-[#64748B]">
              Consultation available at {CLINIC_INFO.shortName}, Indiranagar
            </span>
            <button
              type="button"
              onClick={onBookConsult}
              className="px-6 py-3 rounded-xl bg-[#102A43] hover:bg-[#247BA0] text-white text-sm font-semibold transition-colors cursor-pointer"
            >
              Request Consultation with {dentist.name}
            </button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export function BlogArticleModal({
  article,
  onClose,
  onSelectArticle,
  onBookConsult,
}: {
  article: BlogArticle;
  onClose: () => void;
  onSelectArticle: (article: BlogArticle) => void;
  onBookConsult: () => void;
}) {
  const related = BLOG_ARTICLES.filter((a) => article.relatedSlugs.includes(a.slug));

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 bg-[#102A43]/65 backdrop-blur-sm overflow-y-auto p-4 sm:p-6"
      onClick={onClose}
    >
      <motion.article
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 16 }}
        transition={{ duration: 0.2 }}
        onClick={(e) => e.stopPropagation()}
        className="max-w-3xl mx-auto bg-white rounded-2xl border border-[#DCEAF5] shadow-2xl overflow-hidden my-6"
      >
        <div className="sticky top-0 z-10 bg-white/95 backdrop-blur-sm px-6 py-4 border-b border-[#EBF2F7] flex items-center justify-between">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center gap-2 text-sm font-medium text-[#247BA0] hover:text-[#102A43] cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Patient Guides</span>
          </button>
          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 rounded-lg border border-[#DCEAF5] flex items-center justify-center text-[#102A43] hover:bg-[#F3F8FC] cursor-pointer"
            aria-label="Close article"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 sm:p-8 space-y-6">
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#64748B]">
              <span>{article.category}</span>
              <span aria-hidden="true">·</span>
              <span>{article.publishedDate}</span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" />
                {article.readTime}
              </span>
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#102A43]">
              {article.title}
            </h2>
            <p className="text-xs text-[#247BA0] font-medium">
              Reviewed by {article.author} ({article.authorRole})
            </p>
          </div>

          <div className="rounded-xl bg-[#F3F8FC] border border-[#DCEAF5] p-5">
            <h3 className="font-display text-sm font-bold text-[#102A43] mb-2.5">
              Key Patient Takeaways
            </h3>
            <ul className="space-y-2 text-sm text-[#263238]">
              {article.keyTakeaways.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <Check className="w-4 h-4 text-[#247BA0] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-5">
            {article.sections.map((sec) => (
              <section key={sec.heading} className="space-y-2">
                <h3 className="font-display text-lg font-bold text-[#102A43]">{sec.heading}</h3>
                <p className="text-sm sm:text-base text-[#263238] leading-relaxed">{sec.body}</p>
              </section>
            ))}
          </div>

          <div className="rounded-xl border border-[#DCEAF5] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-[#F8FBFD]">
            <p className="text-xs text-[#64748B]">
              Educational content does not replace an in-person clinical exam. Have a tooth concern?
            </p>
            <button
              type="button"
              onClick={onBookConsult}
              className="px-5 py-2.5 rounded-xl bg-[#102A43] text-white text-xs font-semibold hover:bg-[#247BA0] whitespace-nowrap shrink-0 cursor-pointer"
            >
              Book Consultation
            </button>
          </div>

          {related.length > 0 && (
            <div className="pt-4 border-t border-[#EBF2F7]">
              <h3 className="font-display text-sm font-bold text-[#102A43] mb-3">
                Related Dental Guides
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {related.map((rel) => (
                  <button
                    key={rel.slug}
                    type="button"
                    onClick={() => onSelectArticle(rel)}
                    className="text-left p-4 rounded-xl border border-[#DCEAF5] hover:border-[#247BA0] transition-colors cursor-pointer"
                  >
                    <p className="text-xs text-[#64748B] mb-1">
                      {rel.category} · {rel.readTime}
                    </p>
                    <p className="font-display text-sm font-semibold text-[#102A43]">
                      {rel.title}
                    </p>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </motion.article>
    </motion.div>
  );
}

export function LegalPolicyModal({
  topic,
  onClose,
}: {
  topic: 'about' | 'privacy' | 'terms' | 'disclaimer';
  onClose: () => void;
}) {
  const contentMap = {
    about: {
      title: 'Clinic Philosophy & Sterilization Charter',
      body: [
        'DentaCure Dental Clinic was established in Indiranagar, Bengaluru with a simple goal: combining postgraduate specialist dentistry with unhurried, transparent patient communication.',
        'Every operatory follows a 7-step Class-B vacuum autoclave sterilization workflow, sealed instrument pouching, and surface disinfection between patients. Before any treatment begins, our specialists review your digital radiographs or 3D scans together with you so you always understand every option and fee.',
      ],
    },
    privacy: {
      title: 'Patient Privacy Policy',
      body: [
        'DentaCure Dental Clinic respects your medical and personal privacy. Contact details and appointment preferences submitted through our website are used exclusively to coordinate dental consultations and respond to your clinical queries.',
        'We never sell, rent, or share patient contact details with third-party marketers. Clinical records, digital radiographs, and photographs are stored securely and shared externally only with explicit patient consent.',
      ],
    },
    terms: {
      title: 'Terms & Conditions of Website Use',
      body: [
        'Online appointment submissions constitute a consultation request and are confirmed only once our clinic reception desk verifies specialist availability via phone or WhatsApp.',
        'Treatment plans, timelines, and fee estimates provided on this website are indicative educational summaries. Final diagnostic recommendations depend on in-clinic examination and radiographs.',
      ],
    },
    disclaimer: {
      title: 'Medical & Dental Disclaimer',
      body: [
        'All articles, FAQs, 3D tooth visualizations, and clinical case descriptions on this website are intended strictly for general dental education and do not substitute for a professional diagnosis by a registered dental surgeon.',
        'Clinical outcomes vary between patients based on age, bone density, systemic health, and oral hygiene habits. If you are experiencing severe facial swelling, uncontrolled bleeding, or acute dental trauma, please seek immediate in-person dental or emergency medical care.',
      ],
    },
  };

  const active = contentMap[topic];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 bg-[#102A43]/65 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.96 }}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-xl bg-white rounded-2xl border border-[#DCEAF5] p-6 sm:p-7 shadow-xl space-y-4"
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <ShieldCheck className="w-5 h-5 text-[#247BA0] shrink-0" />
            <h3 className="font-display text-lg font-bold text-[#102A43]">{active.title}</h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 rounded-lg border border-[#DCEAF5] flex items-center justify-center text-[#102A43] hover:bg-[#F3F8FC]"
            aria-label="Close modal"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="space-y-3 text-sm text-[#263238] leading-relaxed">
          {active.body.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>

        <div className="pt-2 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2.5 rounded-xl bg-[#102A43] text-white text-xs font-semibold hover:bg-[#247BA0] cursor-pointer"
          >
            Close
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}
