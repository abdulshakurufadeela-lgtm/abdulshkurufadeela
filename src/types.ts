export type ProjectCategory = 'all' | 'website' | 'flyer' | 'video' | 'branding';

export interface PortfolioProject {
  id: string;
  title: string;
  category: 'website' | 'flyer' | 'video' | 'branding';
  client: string;
  location: string;
  description: string;
  fullCaseStudy?: string;
  image: string;
  videoUrl?: string;
  liveUrl?: string;
  tags: string[];
  metrics?: {
    label: string;
    value: string;
  }[];
  deliverables: string[];
  toolsUsed: string[];
}

export interface ServiceItem {
  id: string;
  title: string;
  tagline: string;
  iconName: string;
  description: string;
  whyInDemand: string;
  deliverables: string[];
  targetClients: string[];
  turnaround: string;
  startingPriceGHS: number;
  startingPriceUSD: number;
}

export interface PricingPlan {
  id: string;
  name: string;
  tagline: string;
  popular?: boolean;
  priceGHS: number;
  priceUSD: number;
  timeline: string;
  features: string[];
  bestFor: string;
}

export interface UserProfile {
  name: string;
  title: string;
  location: string;
  email: string;
  phone: string;
  whatsapp: string;
  websiteUrl: string;
  bio: string;
  skills: string[];
}

export interface QuoteItem {
  id: string;
  name: string;
  category: 'website' | 'flyer' | 'video' | 'addon';
  priceGHS: number;
  priceUSD: number;
  description: string;
}
