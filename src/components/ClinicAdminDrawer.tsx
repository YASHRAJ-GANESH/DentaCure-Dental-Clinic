import { useEffect, useState } from 'react';
import {
  CalendarPlus,
  Check,
  Lock,
  LogOut,
  MessageCircle,
  RefreshCw,
  X,
} from 'lucide-react';
import { motion } from 'framer-motion';
import type {
  AppointmentRecord,
  AppointmentStatus,
  ContactEnquiryRecord,
  IntegrationStatus,
} from '../types/clinic';

interface ClinicAdminDrawerProps {
  onClose: () => void;
}

const STATUS_OPTIONS: AppointmentStatus[] = [
  'Pending',
  'Confirmed',
  'Rescheduled',
  'Completed',
  'Cancelled',
];

function downloadCalendarIcs(appt: AppointmentRecord) {
  const cleanDate = appt.preferredDate.replace(/-/g, '');
  const icsContent = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//DentaCure Dental Clinic//Appointment//EN',
    'BEGIN:VEVENT',
    `UID:${appt.referenceCode}@dentacureclinic.in`,
    `DTSTART;VALUE=DATE:${cleanDate}`,
    `SUMMARY:DentaCure Dental: ${appt.patientName} (${appt.treatment})`,
    `DESCRIPTION:Patient: ${appt.patientName}\\nMobile: ${appt.mobileNumber}\\nSlot: ${appt.preferredTime}\\nNotes: ${appt.message || 'None'}`,
    'LOCATION:DentaCure Dental Clinic, 642 100 Feet Road, Indiranagar, Bengaluru',
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

  const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = `${appt.referenceCode}-${appt.preferredDate}.ics`;
  anchor.click();
  URL.revokeObjectURL(url);
}

export function ClinicAdminDrawer({ onClose }: ClinicAdminDrawerProps) {
  const [configured, setConfigured] = useState<boolean | null>(null);
  const [envManaged, setEnvManaged] = useState(false);
  const [passcode, setPasscode] = useState('');
  const [token, setToken] = useState<string | null>(null);
  const [authError, setAuthError] = useState('');
  const [loading, setLoading] = useState(false);

  const [appointments, setAppointments] = useState<AppointmentRecord[]>([]);
  const [enquiries, setEnquiries] = useState<ContactEnquiryRecord[]>([]);
  const [integrations, setIntegrations] = useState<IntegrationStatus | null>(null);
  const [statusFilter, setStatusFilter] = useState<string>('All');
  const [activeTab, setActiveTab] = useState<'appointments' | 'enquiries'>('appointments');
  const [notesDraft, setNotesDraft] = useState<Record<number, string>>({});
  const [savingId, setSavingId] = useState<number | null>(null);

  useEffect(() => {
    fetch('/api/admin/status')
      .then((res) => res.json())
      .then((data: { configured: boolean; envManaged: boolean }) => {
        setConfigured(data.configured);
        setEnvManaged(data.envManaged);
      })
      .catch(() => {
        setConfigured(true);
      });
  }, []);

  const loadRecords = async (authToken: string, filter: string) => {
    setLoading(true);
    try {
      const res = await fetch(
        `/api/admin/appointments?status=${encodeURIComponent(filter)}`,
        {
          headers: { Authorization: `Bearer ${authToken}` },
        },
      );
      if (res.status === 401) {
        setToken(null);
        setAuthError('Session expired. Please sign in again.');
        return;
      }
      const data = (await res.json()) as {
        appointments: AppointmentRecord[];
        enquiries: ContactEnquiryRecord[];
        integrations: IntegrationStatus;
      };
      setAppointments(data.appointments || []);
      setEnquiries(data.enquiries || []);
      setIntegrations(data.integrations || null);
      const draft: Record<number, string> = {};
      (data.appointments || []).forEach((a) => {
        draft[a.id] = a.coordinatorNotes || '';
      });
      setNotesDraft(draft);
    } catch {
      setAuthError('Failed to fetch appointment records.');
    } finally {
      setLoading(false);
    }
  };

  const handleAuthSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    if (!passcode.trim()) {
      setAuthError('Please enter a coordinator passcode.');
      return;
    }

    setLoading(true);
    const endpoint = configured === false ? '/api/admin/setup' : '/api/admin/login';
    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ passcode: passcode.trim() }),
      });
      const data = (await res.json()) as { token?: string; error?: string };
      if (!res.ok || !data.token) {
        setAuthError(data.error || 'Authentication failed.');
        return;
      }
      setToken(data.token);
      setConfigured(true);
      setPasscode('');
      await loadRecords(data.token, statusFilter);
    } catch {
      setAuthError('Could not connect to server.');
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateAppointment = async (
    id: number,
    status: AppointmentStatus,
    coordinatorNotes: string,
  ) => {
    if (!token) return;
    setSavingId(id);
    try {
      const res = await fetch(`/api/admin/appointments/${id}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ status, coordinatorNotes }),
      });
      if (res.ok) {
        await loadRecords(token, statusFilter);
      }
    } finally {
      setSavingId(null);
    }
  };

  const handleFilterChange = async (nextFilter: string) => {
    setStatusFilter(nextFilter);
    if (token) {
      await loadRecords(token, nextFilter);
    }
  };

  const buildPatientWhatsappReply = (appt: AppointmentRecord) => {
    const cleanPhone = appt.mobileNumber.replace(/\D/g, '');
    const waPhone = cleanPhone.startsWith('91') ? cleanPhone : `91${cleanPhone}`;
    const text = encodeURIComponent(
      `Namaste ${appt.patientName}, this is DentaCure Dental Clinic (Indiranagar). Your appointment request (${appt.referenceCode}) for ${appt.treatment} on ${appt.preferredDate} (${appt.preferredTime}) is confirmed. Let us know if you need directions.`,
    );
    return `https://wa.me/${waPhone}?text=${text}`;
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 bg-[#102A43]/70 backdrop-blur-sm overflow-y-auto p-4 sm:p-6"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 18 }}
        onClick={(e) => e.stopPropagation()}
        className="max-w-5xl mx-auto bg-white rounded-2xl border border-[#DCEAF5] shadow-2xl overflow-hidden my-4"
      >
        <div className="px-6 py-4 border-b border-[#EBF2F7] flex items-center justify-between gap-4 bg-[#F3F8FC]">
          <div>
            <p className="text-xs text-[#247BA0] font-semibold">Internal Clinic Operations</p>
            <h2 className="font-display text-lg font-bold text-[#102A43]">
              Coordinator Appointment Desk
            </h2>
          </div>
          <div className="flex items-center gap-2">
            {token && (
              <button
                type="button"
                onClick={() => setToken(null)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#DCEAF5] bg-white text-xs font-medium text-[#102A43] hover:bg-[#F8FBFD] cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>Sign Out</span>
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              className="w-9 h-9 rounded-lg border border-[#DCEAF5] bg-white flex items-center justify-center text-[#102A43] cursor-pointer"
              aria-label="Close staff portal"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {!token ? (
          <div className="p-6 sm:p-10 max-w-md mx-auto">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-[#F3F8FC] border border-[#DCEAF5] flex items-center justify-center text-[#247BA0]">
                <Lock className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-display text-base font-bold text-[#102A43]">
                  {configured === false
                    ? 'Set Initial Coordinator Passcode'
                    : 'Coordinator Sign-In'}
                </h3>
                <p className="text-xs text-[#64748B]">
                  {configured === false
                    ? 'Claim a clinic staff passcode (min 6 characters) to protect patient appointment records.'
                    : envManaged
                      ? 'Enter the configured server ADMIN_PASSCODE.'
                      : 'Enter your clinic coordinator passcode to manage requests.'}
                </p>
              </div>
            </div>

            {authError && (
              <div className="mb-4 rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs text-red-800">
                {authError}
              </div>
            )}

            <form onSubmit={handleAuthSubmit} className="space-y-4">
              <div>
                <label
                  htmlFor="admin-passcode"
                  className="block text-xs font-semibold text-[#102A43] mb-1.5"
                >
                  {configured === false ? 'Create Coordinator Passcode' : 'Coordinator Passcode'}
                </label>
                <input
                  id="admin-passcode"
                  type="password"
                  value={passcode}
                  onChange={(e) => setPasscode(e.target.value)}
                  placeholder="Enter at least 6 characters"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#CBD5E1] text-sm text-[#102A43] focus:border-[#247BA0] focus:outline-none"
                />
              </div>

              <button
                type="submit"
                disabled={loading || configured === null}
                className="w-full py-3 rounded-xl bg-[#102A43] hover:bg-[#247BA0] text-white text-sm font-semibold transition-colors cursor-pointer"
              >
                {loading
                  ? 'Verifying...'
                  : configured === false
                    ? 'Save Passcode & Open Desk'
                    : 'Open Coordinator Desk'}
              </button>
            </form>
          </div>
        ) : (
          <div className="p-6 space-y-6">
            {/* Integration Connections Summary */}
            {integrations && (
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {[
                  {
                    label: 'WhatsApp Hook',
                    state: integrations.whatsappConfigured ? 'Webhook Active' : 'Direct Link Ready',
                  },
                  {
                    label: 'Email Alerts',
                    state: integrations.emailConfigured ? 'Webhook Active' : 'Optional Env Hook',
                  },
                  {
                    label: 'Google Calendar',
                    state: integrations.googleCalendarReady ? '.ICS Export Ready' : 'Standby',
                  },
                  {
                    label: 'Clinic CRM',
                    state: integrations.crmConfigured ? 'Webhook Synced' : 'Optional Env Hook',
                  },
                ].map((hook) => (
                  <div
                    key={hook.label}
                    className="rounded-xl border border-[#DCEAF5] bg-[#F8FBFD] p-3"
                  >
                    <p className="text-xs text-[#64748B]">{hook.label}</p>
                    <p className="text-xs font-semibold text-[#102A43] mt-0.5">{hook.state}</p>
                  </div>
                ))}
              </div>
            )}

            {/* Tabs & Controls */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#EBF2F7] pb-4">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setActiveTab('appointments')}
                  className={`px-4 py-2 rounded-xl text-xs font-semibold cursor-pointer ${
                    activeTab === 'appointments'
                      ? 'bg-[#102A43] text-white'
                      : 'bg-[#F3F8FC] text-[#102A43]'
                  }`}
                >
                  Appointment Requests ({appointments.length})
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('enquiries')}
                  className={`px-4 py-2 rounded-xl text-xs font-semibold cursor-pointer ${
                    activeTab === 'enquiries'
                      ? 'bg-[#102A43] text-white'
                      : 'bg-[#F3F8FC] text-[#102A43]'
                  }`}
                >
                  Contact Enquiries ({enquiries.length})
                </button>
              </div>

              <div className="flex items-center gap-2">
                {activeTab === 'appointments' && (
                  <select
                    value={statusFilter}
                    onChange={(e) => handleFilterChange(e.target.value)}
                    aria-label="Filter appointments by status"
                    className="px-3 py-2 rounded-xl border border-[#DCEAF5] text-xs font-medium text-[#102A43] bg-white"
                  >
                    <option value="All">All Statuses</option>
                    {STATUS_OPTIONS.map((st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    ))}
                  </select>
                )}
                <button
                  type="button"
                  onClick={() => loadRecords(token, statusFilter)}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-[#DCEAF5] text-xs font-medium text-[#102A43] hover:bg-[#F3F8FC] cursor-pointer"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>Refresh</span>
                </button>
              </div>
            </div>

            {activeTab === 'appointments' ? (
              appointments.length === 0 ? (
                <div className="py-12 text-center text-sm text-[#64748B]">
                  No appointment requests found for the selected filter.
                </div>
              ) : (
                <div className="space-y-4">
                  {appointments.map((appt) => (
                    <div
                      key={appt.id}
                      className="rounded-xl border border-[#DCEAF5] p-4 sm:p-5 space-y-4 bg-white"
                    >
                      <div className="flex flex-wrap items-start justify-between gap-4">
                        <div>
                          <p className="text-xs font-mono text-[#247BA0] tabular-nums">
                            {appt.referenceCode} · {appt.preferredDate} · {appt.preferredTime}
                          </p>
                          <h4 className="font-display text-base font-bold text-[#102A43] mt-0.5">
                            {appt.patientName} — {appt.treatment}
                          </h4>
                          <p className="text-xs text-[#64748B] mt-1 tabular-nums">
                            Mobile: {appt.mobileNumber}
                            {appt.email ? ` · Email: ${appt.email}` : ''}
                          </p>
                          {appt.message && (
                            <p className="mt-2 text-xs text-[#263238] bg-[#F3F8FC] rounded-lg px-3 py-2">
                              Patient note: {appt.message}
                            </p>
                          )}
                        </div>

                        <div className="flex flex-wrap items-center gap-2">
                          <a
                            href={buildPatientWhatsappReply(appt)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#DCEAF5] text-xs font-medium text-[#102A43] hover:bg-[#F3F8FC]"
                          >
                            <MessageCircle className="w-3.5 h-3.5 text-[#247BA0]" />
                            <span>WhatsApp</span>
                          </a>
                          <button
                            type="button"
                            onClick={() => downloadCalendarIcs(appt)}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#DCEAF5] text-xs font-medium text-[#102A43] hover:bg-[#F3F8FC] cursor-pointer"
                          >
                            <CalendarPlus className="w-3.5 h-3.5 text-[#247BA0]" />
                            <span>.ICS Invite</span>
                          </button>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 pt-3 border-t border-[#EBF2F7] items-center">
                        <div className="sm:col-span-3">
                          <select
                            value={appt.status}
                            onChange={(e) =>
                              handleUpdateAppointment(
                                appt.id,
                                e.target.value as AppointmentStatus,
                                notesDraft[appt.id] ?? appt.coordinatorNotes,
                              )
                            }
                            aria-label={`Status for ${appt.patientName}`}
                            className="w-full px-3 py-2 rounded-lg border border-[#CBD5E1] text-xs font-semibold text-[#102A43] bg-white"
                          >
                            {STATUS_OPTIONS.map((st) => (
                              <option key={st} value={st}>
                                {st}
                              </option>
                            ))}
                          </select>
                        </div>
                        <div className="sm:col-span-7">
                          <input
                            type="text"
                            value={notesDraft[appt.id] ?? ''}
                            onChange={(e) =>
                              setNotesDraft((prev) => ({ ...prev, [appt.id]: e.target.value }))
                            }
                            placeholder="Add coordinator note (e.g., Assigned Dr. Vikram, Slot 4:30 PM)..."
                            className="w-full px-3 py-2 rounded-lg border border-[#CBD5E1] text-xs text-[#102A43]"
                          />
                        </div>
                        <div className="sm:col-span-2">
                          <button
                            type="button"
                            disabled={savingId === appt.id}
                            onClick={() =>
                              handleUpdateAppointment(
                                appt.id,
                                appt.status,
                                notesDraft[appt.id] ?? '',
                              )
                            }
                            className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-[#102A43] hover:bg-[#247BA0] text-white text-xs font-semibold cursor-pointer"
                          >
                            <Check className="w-3.5 h-3.5" />
                            <span>{savingId === appt.id ? 'Saving' : 'Save'}</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )
            ) : enquiries.length === 0 ? (
              <div className="py-12 text-center text-sm text-[#64748B]">
                No contact enquiries recorded yet.
              </div>
            ) : (
              <div className="space-y-3">
                {enquiries.map((enq) => (
                  <div
                    key={enq.id}
                    className="rounded-xl border border-[#DCEAF5] p-4 bg-white space-y-1.5"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#64748B]">
                      <span>
                        {enq.name} · {enq.mobileNumber}
                        {enq.email ? ` · ${enq.email}` : ''}
                      </span>
                      <span className="tabular-nums">{enq.createdAt.slice(0, 10)}</span>
                    </div>
                    <p className="font-display text-sm font-bold text-[#102A43]">{enq.subject}</p>
                    <p className="text-sm text-[#263238]">{enq.message}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </motion.div>
    </motion.div>
  );
}
