export interface NavItem {
  label: string;
  href: string;
}

export interface ServiceDetailItem {
  title: string;
  description: string;
}

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  /** Short name for compact UI (chips, footer). */
  shortTitle: string;
  /** One-line summary used on the home page and services page. */
  summary: string;
  /** Three supporting points for the home page overview. */
  highlights: string[];
  /** Scope of activities, shown as compact tags on the services page. */
  activities: string[];
  whatThisIncludes: ServiceDetailItem[];
  image: string;
  imageAlt: string;
  /** CSS object-position for the image crop. */
  imagePosition?: string;
}

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
}

export interface AudienceItem {
  title: string;
  description: string;
}

export interface ValueItem {
  title: string;
  description: string;
}

export interface ContactFormData {
  fullName: string;
  email: string;
  institution: string;
  designation: string;
  interestArea: string;
  message: string;
}
