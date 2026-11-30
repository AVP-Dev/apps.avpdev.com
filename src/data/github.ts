import rawSnapshot from './github-snapshot.json';
import { projects } from './projects';
import type { Project } from './projects';

export interface GitHubReleaseAsset {
  name: string;
  url: string;
  size: number;
}

export interface GitHubProjectSnapshot {
  description: string | null;
  htmlUrl: string;
  stars: number;
  forks: number;
  language: string | null;
  license: string | null;
  pushedAt: string;
  updatedAt: string;
  latestRelease: null | {
    tagName: string;
    name: string;
    publishedAt: string;
    url: string;
    body?: string;
    assets: GitHubReleaseAsset[];
  };
}

interface GitHubSnapshot {
  generatedAt: string | null;
  projects: Record<string, GitHubProjectSnapshot>;
}

const snapshot = rawSnapshot as GitHubSnapshot;

export function githubFacts(project: Project): GitHubProjectSnapshot | undefined {
  return snapshot.projects[project.repo];
}

export const listedProjects = snapshot.generatedAt
  ? projects.filter((project) => Boolean(snapshot.projects[project.repo]))
  : projects;

export function formatDate(value: string | undefined, locale: 'ru' | 'en'): string | undefined {
  if (!value) return undefined;
  const date = new Date(value);
  if (Number.isNaN(date.valueOf())) return undefined;
  return new Intl.DateTimeFormat(locale === 'ru' ? 'ru-RU' : 'en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    timeZone: 'UTC',
  }).format(date);
}

export function formatShortDate(value: string | undefined, locale: 'ru' | 'en'): string {
  if (!value) return '';
  const date = new Date(value);
  if (Number.isNaN(date.valueOf())) return '';
  return new Intl.DateTimeFormat(locale === 'ru' ? 'ru-RU' : 'en-US', {
    month: 'short',
    day: 'numeric',
    timeZone: 'UTC',
  }).format(date);
}

export function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}
