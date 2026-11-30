import type { Locale, Project, ProjectCopy } from './project-types';
import { pairMailbox } from './projects/pair-mailbox';
import { nyxVox } from './projects/nyx-vox';
import { agentStarterKit } from './projects/agent-starter-kit';
import { clipText } from './projects/cliptext';

export type { Locale, Project, ProjectCopy } from './project-types';

export const projects: Project[] = [pairMailbox, nyxVox, agentStarterKit, clipText];

export const categories: Record<Locale, string[]> = {
  ru: ['Все проекты', 'Агенты и процессы', 'Настольные инструменты', 'Инженерные стандарты'],
  en: ['All projects', 'Agents & workflows', 'Desktop tools', 'Developer standards'],
};

export function copyFor(project: Project, locale: Locale): ProjectCopy {
  return project.copy[locale];
}
