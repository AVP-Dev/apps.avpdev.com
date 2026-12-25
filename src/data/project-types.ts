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
  latestReleaseDownloads?: boolean;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface PreviewShot {
  src: string;
  title: string;
  caption: string;
}

export interface SupportSection {
  title: string;
  text?: string;
  items?: string[];
}

export interface ProjectSupport {
  eyebrow: string;
  title: string;
  description: string;
  sections: SupportSection[];
  issuesNotice?: string;
}

export interface ProjectPrivacy {
  eyebrow: string;
  title: string;
  description: string;
  sections: SupportSection[];
  notice?: string;
}

export interface ProjectCopy {
  eyebrow: string;
  title: string;
  cardTitle: string;
  summary: string;
  description: string;
  type: string;
  platform: string;
  capabilityBadge?: string;
  stack: string;
  previewTitle?: string;
  previewSubtitle?: string;
  previewShots?: PreviewShot[];
  support?: ProjectSupport;
  privacy?: ProjectPrivacy;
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
  category: 'Agents & workflows' | 'Desktop tools' | 'Developer standards' | 'Self-hosted apps';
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
