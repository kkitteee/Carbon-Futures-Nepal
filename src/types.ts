export type PageId = 'home' | 'about' | 'what-we-do' | 'how-we-work' | 'insights' | 'contact';

export interface ServiceArea {
  id: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  iconName: string;
  image: string;
  imageAlt: string;
  keyAspects: string[];
  coBenefits: string[];
  sdgs: { number: number; label: string }[];
  methodologies: string[];
}

export interface OperatingPillar {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  iconName: string;
  image?: string;
  imageAlt?: string;
  bulletPoints: string[];
}

export interface LifecycleStep {
  step: number;
  phase: string;
  title: string;
  description: string;
  deliverables: string[];
  standards: string;
}

export interface CareerTimelineItem {
  period: string;
  role: string;
  organization: string;
  description: string;
}

export interface TeamMember {
  name: string;
  title: string;
  initials: string;
  image?: string;
  experience: string;
  bio: string;
  expertise: string[];
  timeline: CareerTimelineItem[];
}

export interface InsightArticle {
  id: string;
  title: string;
  slug: string;
  category: 'Carbon Markets' | 'Policy & NDCs' | 'Clean Energy' | 'Founding Vision';
  author: string;
  authorRole: string;
  date: string;
  readTime: string;
  featuredImage: string;
  summary: string;
  content: string[];
  tags: string[];
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'Reforestation' | 'Agriculture' | 'Clean Energy' | 'Community' | 'Landscapes';
  location: string;
  image: string;
  caption: string;
  aspectRatio?: 'standard' | 'tall' | 'wide';
}

export interface ContactFormData {
  name: string;
  organization: string;
  email: string;
  interest: 'Funding partnership' | 'Technical collaboration' | 'Government/PPP engagement' | 'Other';
  message: string;
}
