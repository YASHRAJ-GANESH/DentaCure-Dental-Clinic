import { useEffect, useState } from 'react';
import { Calendar, CheckCircle2, Clock, MessageCircle, Phone } from 'lucide-react';
import { CLINIC_INFO, TREATMENTS } from '../data/clinicData';
import type { AppointmentRecord } from '../types/clinic';

interface AppointmentSectionProps {
  preselectedTreatment?: string;
}

const TIME_SLOTS = [
  '09:30 AM – 11:30 AM',
  '11:30 AM – 01:30 PM',
  '02:30 PM – 05:00 PM',
  '05:00 PM – 07:30 PM',
];

function getTodayDateIso(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function AppointmentSection({ preselectedTreatment }: AppointmentSectionProps) {
  const [patientName, setPatientName] = useState('');
  const [mobileNumber, setMobileNumber] = useState('');
  const [email, setEmail] = useState('');
  const [treatment, setTreatment] = useState(preselectedTreatment || 'General Dental Consultation');
  const [preferredDate, setPreferredDate] = useState(getTodayDateIso());
  const [preferredTime, setPreferredTime] = useState(TIME_SLOTS[0]);
  const [message, setMessage] = useState('');
  const [consent, setConsent] = useState(true);

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [createdRequest, setCreatedRequest] = useState<AppointmentRecord | null>(null);

  useEffect(() => {
    if (preselectedTreatment) {
      setTreatment(preselectedTreatment);
    }
  }, [preselectedTreatment]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    const cleanedDigits = mobileNumber.replace(/\D/g, '');
    const normalizedTen =
      cleanedDigits.length === 12 && cleanedDigits.startsWith('91')
        ? cleanedDigits.slice(2)
        : cleanedDigits;

    if (patientName.trim().length < 2) {
      setErrorMsg('Please enter the patient full name.');
      return;
    }
    if (!/^[6-9]\d{9}$/.test(normalizedTen)) {
      setErrorMsg('Please enter a valid 10-digit Indian mobile number (starting with 6–9).');
      return;
    }
    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setErrorMsg('Please enter a valid email address or leave it blank.');
      return;
    }
    if (!consent) {
      setErrorMsg('Please confirm privacy consent to submit your appointment request.');
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch('/api/appointments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          patientName: patientName.trim(),
          mobileNumber: mobileNumber.trim(),
          email: email.trim(),
          treatment,
          preferredDate,
          preferredTime,
          message: message.trim(),
          consent,
        }),
      });

      const data = (await response.json()) as {
        appointment?: AppointmentRecord;
        error?: string;
      };

      if (!response.ok || !data.appointment) {
        setErrorMsg(data.error || 'Could not submit request. Please try again or call the clinic.');
        return;
      }

      setCreatedRequest(data.appointment);
      setPatientName('');
      setMobileNumber('');
      setEmail('');
      setMessage('');
    } catch {
      setErrorMsg('Network issue while sending request. Please try again or message us on WhatsApp.');
    } finally {
      setSubmitting(false);
    }
  };

  const buildWhatsappConfirmHref = (appt: AppointmentRecord) => {
    const text = encodeURIComponent(
      `Hello DentaCure Clinic, I just submitted appointment request ${appt.referenceCode} for ${appt.treatment} on ${appt.preferredDate} (${appt.preferredTime}). Name: ${appt.patientName}.`,
    );
    return `https://wa.me/${CLINIC_INFO.whatsappNumber}?text=${text}`;
  };

  return (
    <section id="appointment" className="py-20 lg:py-24 bg-[#102A43] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Context & Assurance */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <p className="text-xs font-semibold tracking-wide text-[#8DD9E8] mb-2">
                Appointment Request Desk
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
                Request Your Visit at DentaCure
              </h2>
              <p className="mt-4 text-base text-[#CBD5E1] leading-relaxed">
                Choose your preferred treatment and convenient time window. Submitting this form
                creates an appointment request—our front-desk coordinator will call or WhatsApp you
                to confirm your exact chair slot.
              </p>
            </div>

            <div className="rounded-2xl border border-white/15 bg-white/5 p-6 space-y-4">
              <div className="flex items-start gap-3">
                <Calendar className="w-5 h-5 text-[#8DD9E8] shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-display text-sm font-semibold text-white">
                    Clinic Consultation Hours
                  </h3>
                  <p className="text-sm text-[#CBD5E1] mt-1">{CLINIC_INFO.hoursWeekday}</p>
                  <p className="text-sm text-[#CBD5E1]">{CLINIC_INFO.hoursSunday}</p>
                </div>
              </div>

              <div className="flex items-start gap-3 pt-3 border-t border-white/10">
                <Clock className="w-5 h-5 text-[#8DD9E8] shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-display text-sm font-semibold text-white">
                    Same-Day Urgent Toothache Slots
                  </h3>
                  <p className="text-sm text-[#CBD5E1] mt-1">{CLINIC_INFO.emergencyNote}</p>
                </div>
              </div>

              <div className="pt-3 border-t border-white/10 flex flex-wrap gap-3">
                <a
                  href={CLINIC_INFO.phoneHref}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-sm font-medium transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#8DD9E8]" />
                  <span>{CLINIC_INFO.phoneDisplay}</span>
                </a>
                <a
                  href={`https://wa.me/${CLINIC_INFO.whatsappNumber}?text=${encodeURIComponent(
                    'Hello DentaCure Clinic, I would like to request an appointment.',
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#247BA0] hover:bg-[#1e6887] text-white text-sm font-medium transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>WhatsApp Desk</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Form Card */}
          <div className="lg:col-span-7">
            <div className="bg-white text-[#263238] rounded-2xl p-6 sm:p-8 shadow-xl">
              {createdRequest ? (
                <div className="space-y-6 py-4">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-[#E6F7EE] text-[#0F766E] flex items-center justify-center shrink-0">
                      <CheckCircle2 className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="text-xs font-mono font-medium text-[#247BA0] tabular-nums">
                        Reference · {createdRequest.referenceCode}
                      </p>
                      <h3 className="font-display text-2xl font-bold text-[#102A43] mt-1">
                        Appointment Request Received
                      </h3>
                      <p className="mt-2 text-sm text-[#64748B] leading-relaxed">
                        Thank you, {createdRequest.patientName}. Your request is currently marked as{' '}
                        <strong className="text-[#102A43]">Pending Confirmation</strong>. Our clinic
                        coordinator will contact you on {createdRequest.mobileNumber} to confirm the
                        final consultation slot.
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 rounded-xl bg-[#F3F8FC] border border-[#DCEAF5] p-4 text-sm">
                    <div>
                      <span className="text-xs text-[#64748B] block">Requested Treatment</span>
                      <span className="font-semibold text-[#102A43]">{createdRequest.treatment}</span>
                    </div>
                    <div>
                      <span className="text-xs text-[#64748B] block">Preferred Schedule</span>
                      <span className="font-semibold text-[#102A43] tabular-nums">
                        {createdRequest.preferredDate} · {createdRequest.preferredTime}
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <a
                      href={buildWhatsappConfirmHref(createdRequest)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#102A43] text-white text-sm font-semibold hover:bg-[#247BA0] transition-colors"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>Send Request Ref on WhatsApp</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => setCreatedRequest(null)}
                      className="px-5 py-3 rounded-xl border border-[#DCEAF5] text-sm font-medium text-[#102A43] hover:bg-[#F3F8FC] transition-colors cursor-pointer"
                    >
                      Submit Another Request
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#EBF2F7]">
                    <div>
                      <h3 className="font-display text-xl font-bold text-[#102A43]">
                        Patient Appointment Request Form
                      </h3>
                      <p className="text-xs text-[#64748B] mt-0.5">
                        Request only — confirmed after coordinator verification
                      </p>
                    </div>
                  </div>

                  {errorMsg && (
                    <div
                      role="alert"
                      className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
                    >
                      {errorMsg}
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="appt-name"
                        className="block text-xs font-semibold text-[#102A43] mb-1.5"
                      >
                        Patient Full Name *
                      </label>
                      <input
                        id="appt-name"
                        type="text"
                        required
                        value={patientName}
                        onChange={(e) => setPatientName(e.target.value)}
                        placeholder="e.g., Rohan Kulkarni"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-[#CBD5E1] text-sm text-[#102A43] focus:border-[#247BA0] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="appt-mobile"
                        className="block text-xs font-semibold text-[#102A43] mb-1.5"
                      >
                        Indian Mobile Number *
                      </label>
                      <input
                        id="appt-mobile"
                        type="tel"
                        required
                        value={mobileNumber}
                        onChange={(e) => setMobileNumber(e.target.value)}
                        placeholder="+91 98450 12345"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-[#CBD5E1] text-sm text-[#102A43] tabular-nums focus:border-[#247BA0] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="appt-email"
                        className="block text-xs font-semibold text-[#102A43] mb-1.5"
                      >
                        Email Address (Optional)
                      </label>
                      <input
                        id="appt-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="name@example.com"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-[#CBD5E1] text-sm text-[#102A43] focus:border-[#247BA0] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="appt-treatment"
                        className="block text-xs font-semibold text-[#102A43] mb-1.5"
                      >
                        Select Treatment *
                      </label>
                      <select
                        id="appt-treatment"
                        value={treatment}
                        onChange={(e) => setTreatment(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-[#CBD5E1] text-sm text-[#102A43] bg-white focus:border-[#247BA0] focus:outline-none"
                      >
                        <option value="General Dental Consultation">
                          General Dental Consultation
                        </option>
                        {TREATMENTS.map((item) => (
                          <option key={item.slug} value={item.title}>
                            {item.title}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="appt-date"
                        className="block text-xs font-semibold text-[#102A43] mb-1.5"
                      >
                        Preferred Appointment Date *
                      </label>
                      <input
                        id="appt-date"
                        type="date"
                        min={getTodayDateIso()}
                        required
                        value={preferredDate}
                        onChange={(e) => setPreferredDate(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-[#CBD5E1] text-sm text-[#102A43] tabular-nums focus:border-[#247BA0] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="appt-time"
                        className="block text-xs font-semibold text-[#102A43] mb-1.5"
                      >
                        Preferred Time Window *
                      </label>
                      <select
                        id="appt-time"
                        value={preferredTime}
                        onChange={(e) => setPreferredTime(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-[#CBD5E1] text-sm text-[#102A43] bg-white tabular-nums focus:border-[#247BA0] focus:outline-none"
                      >
                        {TIME_SLOTS.map((slot) => (
                          <option key={slot} value={slot}>
                            {slot}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="appt-message"
                      className="block text-xs font-semibold text-[#102A43] mb-1.5"
                    >
                      Additional Message or Symptoms
                    </label>
                    <textarea
                      id="appt-message"
                      rows={3}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Briefly share any tooth sensitivity, swelling, or preferred doctor..."
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#CBD5E1] text-sm text-[#102A43] focus:border-[#247BA0] focus:outline-none resize-none"
                    />
                  </div>

                  <label className="flex items-start gap-2.5 text-xs text-[#64748B] cursor-pointer">
                    <input
                      type="checkbox"
                      checked={consent}
                      onChange={(e) => setConsent(e.target.checked)}
                      className="mt-0.5 rounded border-[#CBD5E1] text-[#247BA0]"
                    />
                    <span>
                      I consent to DentaCure Dental Clinic contacting me via phone, WhatsApp, or
                      email solely to coordinate this appointment request.
                    </span>
                  </label>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full py-3.5 px-6 rounded-xl bg-[#102A43] hover:bg-[#247BA0] disabled:opacity-60 text-white text-sm font-semibold transition-colors cursor-pointer"
                  >
                    {submitting ? 'Submitting Request...' : 'Submit Appointment Request'}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
