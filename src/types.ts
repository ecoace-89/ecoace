export type Language = 'en' | 'vi';

export interface TournamentFormat {
  id: string;
  index: string;
  title: {
    en: string;
    vi: string;
  };
  description: {
    en: string;
    vi: string;
  };
  tag: {
    en: string;
    vi: string;
  };
  iconName: string;
  idealFor: {
    en: string;
    vi: string;
  };
}

export interface WorkflowStep {
  step: string;
  title: {
    en: string;
    vi: string;
  };
  subtitle: {
    en: string;
    vi: string;
  };
  details: {
    en: string[];
    vi: string[];
  };
  icon: string;
}

export interface FeatureItem {
  icon: string;
  title: {
    en: string;
    vi: string;
  };
  description: {
    en: string;
    vi: string;
  };
  badge: {
    en: string;
    vi: string;
  };
  highlight?: boolean;
}

export interface ComparisonRow {
  aspect: {
    en: string;
    vi: string;
  };
  traditional: {
    en: string;
    vi: string;
  };
  ecoace: {
    en: string;
    vi: string;
  };
}

export interface Testimonial {
  id: string;
  quote: {
    en: string;
    vi: string;
  };
  author: string;
  role: {
    en: string;
    vi: string;
  };
  organization: string;
  tournamentType: {
    en: string;
    vi: string;
  };
  stats: string;
  avatar: string;
}

export interface FaqItem {
  question: {
    en: string;
    vi: string;
  };
  answer: {
    en: string;
    vi: string;
  };
}

export interface DemoFormData {
  fullName: string;
  phone: string;
  email: string;
  organization: string;
  tournamentType: string;
  estimatedPlayers: string;
  tournamentDate: string;
  notes: string;
}
