export type Locale = 'ru' | 'en';

export interface Capability {
  number: string;
  title: string;
  text: string;
}

export interface InstallDownload {
  label: string;
  sublabel: string;
  url: string;
}

export interface InstallStep {
  number: string;
  title: string;
  description?: string;
  command?: string;
  downloads?: InstallDownload[];
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface ProjectCopy {
  eyebrow: string;
  title: string;
  cardTitle: string;
  summary: string;
  description: string;
  type: string;
  platform: string;
  versionBadge?: string;
  stack: string;
  previewTitle?: string;
  previewSubtitle?: string;
  capabilities: Capability[];
  installTitle: string;
  installSubtitle: string;
  installSteps: InstallStep[];
  faq: FaqItem[];
  primaryAction: string;
  secondaryAction: string;
}

export interface Project {
  slug: string;
  repo: string;
  category: 'Agents & workflows' | 'Desktop tools' | 'Developer standards';
  categoryRu: string;
  accentColor: string;
  symbolText: string;
  iconUrl?: string;
  featured: boolean;
  order: number;
  website?: string;
  docs?: string;
  platforms: string[];
  copy: Record<Locale, ProjectCopy>;
}
