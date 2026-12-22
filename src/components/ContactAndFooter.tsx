import { useState } from 'react';
import {
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  Shield,
} from 'lucide-react';
import { CLINIC_INFO, TREATMENTS } from '../data/clinicData';

interface ContactAndFooterProps {
  onNavigateSection: (id: string) => void;
  onSelectTreatmentSlug: (slug: string) => void;
  onOpenLegal: (topic: 'privacy' | 'terms' | 'disclaimer') => void;
  onOpenAdmin: () => void;
  onBookClick: () => void;
}

export function ContactAndFooter({
  onNavigateSection,
  onSelectTreatmentSlug,
  onOpenLegal,
  onOpenAdmin,
  onBookClick,
}: ContactAndFooterProps) {
  const [name, setName] = useState('');
  const [mobileNumber, setMobileNumber] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('Treatment Query');
  const [message, setMessage] = useState('');
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');

  const handleEnquirySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const digits = mobileNumber.replace(/\D/g, '');
    const tenDigit = digits.length === 12 && digits.startsWith('91') ? digits.slice(2) : digits;

    if (name.trim().length < 2) {
      setError('Please enter your name.');
      return;
    }
    if (!/^[6-9]\d{9}$/.test(tenDigit)) {
      setError('Please enter a valid 10-digit Indian mobile number.');
      return;
    }
    if (message.trim().length < 5) {
      setError('Please include a brief enquiry message.');
      return;
    }

    setSending(true);
    try {
      const res = await fetch('/api/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          mobileNumber: mobileNumber.trim(),
          email: email.trim(),
          subject,
          message: message.trim(),
        }),
      });
      const data = (await res.json()) as { error?: string };
      if (!res.ok) {
        setError(data.error || 'Could not send enquiry.');
        return;
      }
      setSent(true);
      setName('');
      setMobileNumber('');
      setEmail('');
      setMessage('');
    } catch {
      setError('Network error while sending message.');
    } finally {
      setSending(false);
    }
  };

  return (
    <>
      <section id="contact" className="py-20 lg:py-24 bg-[#F3F8FC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-semibold tracking-wide text-[#247BA0] mb-2">
              Visit Indiranagar Clinic
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#102A43]">
              Contact &amp; Directions
            </h2>
            <p className="mt-3 text-base text-[#64748B]">
              Conveniently located on 100 Feet Road, Indiranagar with dedicated basement parking
              and ground-floor wheelchair access.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Clinic Details & Map */}
            <div className="lg:col-span-6 flex flex-col gap-6">
              <div className="bg-white rounded-2xl border border-[#DCEAF5] p-6 sm:p-8 space-y-5">
                <h3 className="font-display text-xl font-bold text-[#102A43]">
                  {CLINIC_INFO.name}
                </h3>

                <div className="space-y-4 text-sm text-[#263238]">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-[#247BA0] shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-[#102A43]">Clinic Address</p>
                      <p className="text-[#64748B] mt-0.5">
                        {CLINIC_INFO.addressLine1}
                        <br />
                        {CLINIC_INFO.addressLine2}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Phone className="w-5 h-5 text-[#247BA0] shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-[#102A43]">Phone &amp; WhatsApp</p>
                      <p className="text-[#64748B] mt-0.5 tabular-nums">
                        Landline:{' '}
                        <a href={CLINIC_INFO.phoneHref} className="text-[#247BA0] hover:underline">
                          {CLINIC_INFO.phoneDisplay}
                        </a>
                        <br />
                        WhatsApp:{' '}
                        <a
                          href={`https://wa.me/${CLINIC_INFO.whatsappNumber}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[#247BA0] hover:underline"
                        >
                          {CLINIC_INFO.whatsappDisplay}
                        </a>
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Mail className="w-5 h-5 text-[#247BA0] shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-[#102A43]">Email</p>
                      <a
                        href={`mailto:${CLINIC_INFO.email}`}
                        className="text-[#247BA0] hover:underline"
                      >
                        {CLINIC_INFO.email}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Clock className="w-5 h-5 text-[#247BA0] shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-[#102A43]">Opening Hours &amp; Urgent Care</p>
                      <p className="text-[#64748B] mt-0.5">{CLINIC_INFO.hoursWeekday}</p>
                      <p className="text-[#64748B]">{CLINIC_INFO.hoursSunday}</p>
                      <p className="text-xs text-[#247BA0] mt-1.5">{CLINIC_INFO.emergencyNote}</p>
                    </div>
                  </div>
                </div>

                <div className="pt-2 flex flex-wrap gap-3">
                  <a
                    href={CLINIC_INFO.directionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#102A43] hover:bg-[#247BA0] text-white text-sm font-semibold transition-colors"
                  >
                    <Navigation className="w-4 h-4" />
                    <span>Get Directions</span>
                  </a>
                  <a
                    href={CLINIC_INFO.phoneHref}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-[#DCEAF5] text-[#102A43] text-sm font-semibold hover:bg-[#F3F8FC] transition-colors"
                  >
                    <Phone className="w-4 h-4 text-[#247BA0]" />
                    <span>Call Reception</span>
                  </a>
                </div>
              </div>

              {/* Google Maps Embed */}
              <div className="rounded-2xl overflow-hidden border border-[#DCEAF5] bg-white h-64 lg:flex-1 min-h-[240px]">
                <iframe
                  title="DentaCure Dental Clinic Location Map - Indiranagar, Bengaluru"
                  src="https://maps.google.com/maps?q=100%20Feet%20Road%2C%20Indiranagar%2C%20Bengaluru%2C%20Karnataka%20560038&t=&z=15&ie=UTF8&iwloc=&output=embed"
                  className="w-full h-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>

            {/* Contact Enquiry Form */}
            <div className="lg:col-span-6 bg-white rounded-2xl border border-[#DCEAF5] p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <h3 className="font-display text-xl font-bold text-[#102A43]">
                  Send a General Clinic Enquiry
                </h3>
                <p className="mt-1.5 text-sm text-[#64748B]">
                  Have a question about dental treatments, insurance invoices, or wheelchair access?
                  Write to our front desk.
                </p>

                {sent ? (
                  <div className="mt-8 rounded-2xl bg-[#F3F8FC] border border-[#DCEAF5] p-6 space-y-4">
                    <div className="flex items-center gap-3 text-[#0F766E]">
                      <CheckCircle2 className="w-6 h-6 shrink-0" />
                      <h4 className="font-display text-lg font-bold text-[#102A43]">
                        Enquiry Sent Successfully
                      </h4>
                    </div>
                    <p className="text-sm text-[#64748B] leading-relaxed">
                      Thank you for writing to DentaCure Dental Clinic. Our coordinator will respond
                      by phone or email during clinic hours.
                    </p>
                    <button
                      type="button"
                      onClick={() => setSent(false)}
                      className="px-4 py-2 rounded-xl bg-[#102A43] text-white text-xs font-semibold cursor-pointer"
                    >
                      Send Another Message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleEnquirySubmit} className="mt-6 space-y-4" noValidate>
                    {error && (
                      <div
                        role="alert"
                        className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs text-red-800"
                      >
                        {error}
                      </div>
                    )}

                    <div>
                      <label
                        htmlFor="enq-name"
                        className="block text-xs font-semibold text-[#102A43] mb-1.5"
                      >
                        Full Name *
                      </label>
                      <input
                        id="enq-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Your name"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-[#CBD5E1] text-sm text-[#102A43] focus:border-[#247BA0] focus:outline-none"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="enq-mobile"
                          className="block text-xs font-semibold text-[#102A43] mb-1.5"
                        >
                          Mobile Number *
                        </label>
                        <input
                          id="enq-mobile"
                          type="tel"
                          required
                          value={mobileNumber}
                          onChange={(e) => setMobileNumber(e.target.value)}
                          placeholder="+91 98450 12345"
                          className="w-full px-3.5 py-2.5 rounded-xl border border-[#CBD5E1] text-sm text-[#102A43] tabular-nums focus:border-[#247BA0] focus:outline-none"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="enq-email"
                          className="block text-xs font-semibold text-[#102A43] mb-1.5"
                        >
                          Email (Optional)
                        </label>
                        <input
                          id="enq-email"
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="name@example.com"
                          className="w-full px-3.5 py-2.5 rounded-xl border border-[#CBD5E1] text-sm text-[#102A43] focus:border-[#247BA0] focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="enq-subject"
                        className="block text-xs font-semibold text-[#102A43] mb-1.5"
                      >
                        Topic
                      </label>
                      <select
                        id="enq-subject"
                        value={subject}
                        onChange={(e) => setSubject(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-[#CBD5E1] text-sm text-[#102A43] bg-white focus:border-[#247BA0] focus:outline-none"
                      >
                        <option value="Treatment Query">Treatment Query</option>
                        <option value="Fee & Payment Options">Fee &amp; Payment Options</option>
                        <option value="Second Opinion / Scan Review">
                          Second Opinion / Scan Review
                        </option>
                        <option value="Urgent Toothache Assistance">
                          Urgent Toothache Assistance
                        </option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="enq-message"
                        className="block text-xs font-semibold text-[#102A43] mb-1.5"
                      >
                        Your Message *
                      </label>
                      <textarea
                        id="enq-message"
                        rows={4}
                        required
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="How can our dental team assist you?"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-[#CBD5E1] text-sm text-[#102A43] focus:border-[#247BA0] focus:outline-none resize-none"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={sending}
                      className="w-full py-3.5 rounded-xl bg-[#102A43] hover:bg-[#247BA0] disabled:opacity-60 text-white text-sm font-semibold transition-colors cursor-pointer"
                    >
                      {sending ? 'Sending Enquiry...' : 'Send Enquiry'}
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Comprehensive Footer */}
      <footer className="bg-[#102A43] text-white pt-16 pb-20 lg:pb-12 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
            {/* Brand Column */}
            <div className="lg:col-span-4 space-y-4">
              <div className="flex items-center gap-2.5">
                <span className="w-8 h-8 rounded-lg bg-white flex items-center justify-center">
                  <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" aria-hidden="true">
                    <path
                      d="M7 8.5C7 5.8 9 5 12 6C15 5 17 5.8 17 8.5C17 11 15.6 12.6 15.2 15.5L14.5 19.5C14.3 20.3 13.4 20.3 13.1 19.4L12 15.8L10.9 19.4C10.6 20.3 9.7 20.3 9.5 19.5L8.8 15.5C8.4 12.6 7 11 7 8.5Z"
                      fill="#102A43"
                      stroke="#247BA0"
                      strokeWidth="1.4"
                    />
                  </svg>
                </span>
                <span className="font-display text-lg font-bold text-white">
                  {CLINIC_INFO.name}
                </span>
              </div>
              <p className="text-sm text-[#CBD5E1] leading-relaxed max-w-sm">
                Multi-specialty dental care in Indiranagar, Bengaluru combining 3D diagnostics,
                MDS specialists, and gentle patient-first clinical protocols.
              </p>
              <div className="flex flex-wrap gap-3 pt-1 text-xs text-[#8DD9E8]">
                <a
                  href="https://www.instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  Instagram
                </a>
                <span aria-hidden="true">·</span>
                <a
                  href="https://www.linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  LinkedIn
                </a>
                <span aria-hidden="true">·</span>
                <a
                  href="https://www.youtube.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  YouTube
                </a>
              </div>
            </div>

            {/* Quick Navigation */}
            <div className="lg:col-span-2 space-y-3">
              <h3 className="font-display text-sm font-bold text-white">Quick Links</h3>
              <ul className="space-y-2 text-sm text-[#CBD5E1]">
                {[
                  { id: 'about', label: 'About Clinic' },
                  { id: 'dentists', label: 'Our Dentists' },
                  { id: 'technology', label: 'Technology' },
                  { id: 'gallery', label: 'Smile Gallery' },
                  { id: 'faq', label: 'Dental FAQs' },
                  { id: 'blog', label: 'Patient Guides' },
                ].map((link) => (
                  <li key={link.id}>
                    <button
                      type="button"
                      onClick={() => onNavigateSection(link.id)}
                      className="hover:text-[#8DD9E8] transition-colors cursor-pointer"
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Dental Treatments */}
            <div className="lg:col-span-3 space-y-3">
              <h3 className="font-display text-sm font-bold text-white">Key Treatments</h3>
              <ul className="grid grid-cols-1 gap-2 text-sm text-[#CBD5E1]">
                {TREATMENTS.slice(0, 6).map((t) => (
                  <li key={t.slug}>
                    <button
                      type="button"
                      onClick={() => onSelectTreatmentSlug(t.slug)}
                      className="hover:text-[#8DD9E8] transition-colors text-left cursor-pointer"
                    >
                      {t.title}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact & Hours */}
            <div className="lg:col-span-3 space-y-3">
              <h3 className="font-display text-sm font-bold text-white">Clinic Hours &amp; Contact</h3>
              <div className="space-y-2 text-sm text-[#CBD5E1]">
                <p>{CLINIC_INFO.addressLine1}</p>
                <p>{CLINIC_INFO.addressLine2}</p>
                <p className="tabular-nums text-white font-medium">{CLINIC_INFO.phoneDisplay}</p>
                <p className="text-xs text-[#94A3B8] pt-1">{CLINIC_INFO.hoursWeekday}</p>
                <p className="text-xs text-[#94A3B8]">{CLINIC_INFO.hoursSunday}</p>
              </div>
            </div>
          </div>

          {/* Bottom Legal Row */}
          <div className="pt-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-xs text-[#94A3B8]">
            <p>© {new Date().getFullYear()} {CLINIC_INFO.name}. All rights reserved.</p>
            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onOpenLegal('privacy')}
                className="hover:text-white transition-colors cursor-pointer"
              >
                Privacy Policy
              </button>
              <button
                type="button"
                onClick={() => onOpenLegal('terms')}
                className="hover:text-white transition-colors cursor-pointer"
              >
                Terms &amp; Conditions
              </button>
              <button
                type="button"
                onClick={() => onOpenLegal('disclaimer')}
                className="hover:text-white transition-colors cursor-pointer"
              >
                Medical Disclaimer
              </button>
              <button
                type="button"
                onClick={onOpenAdmin}
                className="inline-flex items-center gap-1.5 text-[#8DD9E8] hover:text-white transition-colors cursor-pointer"
              >
                <Shield className="w-3.5 h-3.5" />
                <span>Clinic Staff Portal</span>
              </button>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating Desktop WhatsApp & Call Actions */}
      <div className="hidden md:flex fixed bottom-6 right-6 z-30 flex-col items-end gap-3">
        <a
          href={CLINIC_INFO.phoneHref}
          aria-label={`Call ${CLINIC_INFO.name}`}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white text-[#102A43] border border-[#DCEAF5] shadow-lg hover:border-[#247BA0] text-xs font-semibold transition-transform hover:-translate-y-0.5"
        >
          <Phone className="w-4 h-4 text-[#247BA0]" />
          <span className="tabular-nums">{CLINIC_INFO.phoneDisplay}</span>
        </a>

        <a
          href={`https://wa.me/${CLINIC_INFO.whatsappNumber}?text=${encodeURIComponent(
            'Hello DentaCure Dental Clinic, I would like to enquire about an appointment.',
          )}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Message DentaCure Dental Clinic on WhatsApp"
          className="inline-flex items-center gap-2 px-4 py-3 rounded-full bg-[#15803D] hover:bg-[#166534] text-white shadow-lg text-xs font-semibold transition-transform hover:-translate-y-0.5"
        >
          <MessageCircle className="w-4 h-4" />
          <span>WhatsApp Appointment</span>
        </a>
      </div>

      {/* Compact Mobile Sticky Action Bar (Strict <= 56px height to respect 15% mobile cap) */}
      <div className="md:hidden fixed bottom-0 inset-x-0 z-30 h-14 bg-white border-t border-[#DCEAF5] px-3 flex items-center justify-between gap-2 shadow-[0_-2px_12px_rgba(16,42,67,0.08)]">
        <a
          href={CLINIC_INFO.phoneHref}
          className="flex-1 h-10 rounded-xl border border-[#DCEAF5] flex items-center justify-center gap-1.5 text-xs font-semibold text-[#102A43]"
        >
          <Phone className="w-3.5 h-3.5 text-[#247BA0]" />
          <span>Call</span>
        </a>
        <a
          href={`https://wa.me/${CLINIC_INFO.whatsappNumber}?text=${encodeURIComponent(
            'Hello DentaCure Dental Clinic, I would like to request a dental appointment.',
          )}`}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 h-10 rounded-xl bg-[#15803D] text-white flex items-center justify-center gap-1.5 text-xs font-semibold"
        >
          <MessageCircle className="w-3.5 h-3.5" />
          <span>WhatsApp</span>
        </a>
        <button
          type="button"
          onClick={onBookClick}
          className="flex-[1.3] h-10 rounded-xl bg-[#102A43] text-white text-xs font-semibold whitespace-nowrap"
        >
          Book Visit
        </button>
      </div>
    </>
  );
}
