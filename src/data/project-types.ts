export type Locale = 'ru' | 'en';

export interface ProjectCopy {
  eyebrow: string;
  title: string;
  cardTitle: string;
  summary: string;
  description: string;
  type: string;
  platform: string;
  features: string[];
  useCases: { title: string; text: string }[];
  primaryAction: string;
  secondaryAction: string;
}

export interface Project {
  slug: string;
  repo: string;
  category: 'Agents & workflows' | 'Desktop tools' | 'Developer standards';
  categoryRu: string;
  accent: string;
  symbol: 'pair' | 'voice' | 'standard' | 'clip';
  featured: boolean;
  order: number;
  website?: string;
  docs?: string;
  platforms: string[];
  copy: Record<Locale, ProjectCopy>;
}
