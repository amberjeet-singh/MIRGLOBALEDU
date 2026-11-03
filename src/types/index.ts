export interface NavItem {
  label: string;
  href: string;
  isButton?: boolean;
}

export interface ServiceDetailItem {
  title: string;
  description: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  activities: string[];
  whatThisIncludes: ServiceDetailItem[];
  image: string;
  imageAlt: string;
  iconName: string;
}

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
  details?: string;
}

export interface FeatureBlock {
  number: string;
  title: string;
  description: string;
  iconName: string;
}

export interface AudienceItem {
  title: string;
  description: string;
  iconName: string;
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

