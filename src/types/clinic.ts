export type AppointmentStatus =
  | 'Pending'
  | 'Confirmed'
  | 'Rescheduled'
  | 'Completed'
  | 'Cancelled';

export interface AppointmentRequestPayload {
  patientName: string;
  mobileNumber: string;
  email?: string;
  treatment: string;
  preferredDate: string;
  preferredTime: string;
  message?: string;
  consent: boolean;
}

export interface AppointmentRecord {
  id: number;
  referenceCode: string;
  patientName: string;
  mobileNumber: string;
  email: string;
  treatment: string;
  preferredDate: string;
  preferredTime: string;
  message: string;
  status: AppointmentStatus;
  coordinatorNotes: string;
  notifyWhatsapp: boolean;
  notifyEmail: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface ContactEnquiryPayload {
  name: string;
  mobileNumber: string;
  email?: string;
  subject: string;
  message: string;
}

export interface ContactEnquiryRecord {
  id: number;
  name: string;
  mobileNumber: string;
  email: string;
  subject: string;
  message: string;
  status: 'New' | 'Reviewed';
  createdAt: string;
}

export interface IntegrationStatus {
  whatsappConfigured: boolean;
  emailConfigured: boolean;
  googleCalendarReady: boolean;
  crmConfigured: boolean;
}

export interface TreatmentItem {
  slug: string;
  title: string;
  category: string;
  shortDescription: string;
  duration: string;
  anesthesia: string;
  intro: string;
  problemsAddressed: string[];
  procedureSteps: string[];
  benefits: string[];
  suitability: string;
  faqs: { question: string; answer: string }[];
  iconType:
    | 'implant'
    | 'rootcanal'
    | 'whitening'
    | 'braces'
    | 'aligners'
    | 'smiledesign'
    | 'crown'
    | 'extraction'
    | 'pediatric'
    | 'scaling'
    | 'gum'
    | 'denture';
}

export interface DentistProfile {
  slug: string;
  name: string;
  qualification: string;
  specialization: string;
  experienceYears: number;
  registrationLabel: string;
  shortBio: string;
  fullBio: string;
  clinicalFocus: string[];
  languages: string[];
  consultationDays: string;
  image?: string;
  initials: string;
}

export interface BeforeAfterCase {
  id: string;
  title: string;
  category:
    | 'Smile Makeover'
    | 'Teeth Whitening'
    | 'Dental Implants'
    | 'Orthodontics'
    | 'Restorative Dentistry';
  duration: string;
  summary: string;
  clinician: string;
  beforeLabel: string;
  afterLabel: string;
  beforeImage?: string;
  afterImage?: string;
  visualType: 'photo' | 'implant-arch' | 'whitening-shade' | 'ortho-bite' | 'crown-restoration';
}

export interface TestimonialItem {
  id: string;
  patientName: string;
  cityArea: string;
  treatment: string;
  visitDate: string;
  quote: string;
  outcome: string;
  hasVideoStory: boolean;
  videoDuration?: string;
  videoSummary?: string;
}

export interface BlogArticle {
  slug: string;
  title: string;
  category:
    | 'Dental Care Tips'
    | 'Oral Hygiene'
    | 'Teeth Whitening'
    | 'Dental Implants'
    | "Children's Dental Care"
    | 'Common Dental Problems';
  author: string;
  authorRole: string;
  publishedDate: string;
  readTime: string;
  excerpt: string;
  sections: { heading: string; body: string }[];
  keyTakeaways: string[];
  relatedSlugs: string[];
}
