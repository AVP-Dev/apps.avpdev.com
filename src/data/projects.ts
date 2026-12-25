import type { Locale, Project, ProjectCopy } from './project-types';
import { nyxVox } from './projects/nyx-vox';
import { talos } from './projects/talos';
import { pairMailbox } from './projects/pair-mailbox';
import { agentStarterKit } from './projects/agent-starter-kit';
import { obol } from './projects/obol';

export type {
  Locale,
  Project,
  ProjectCopy,
  Capability,
  InstallStep,
  InstallDownload,
  FaqItem,
} from './project-types';

export const projects: Project[] = [nyxVox, obol, talos, pairMailbox, agentStarterKit];

export const categories: Record<Locale, string[]> = {
  ru: ['Все проекты', 'Агенты и процессы', 'Настольные инструменты', 'Инженерные стандарты', 'Self-hosted сервисы'],
  en: ['All projects', 'Agents & workflows', 'Desktop tools', 'Developer standards', 'Self-hosted apps'],
};

export function copyFor(project: Project, locale: Locale): ProjectCopy {
  return project.copy[locale];
}
