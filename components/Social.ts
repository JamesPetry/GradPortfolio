import { LINKS } from '@/lib/content';
import type { ICON_PATHS } from './Icons';

export const SOCIAL: { name: keyof typeof ICON_PATHS; label: string; aria: string; href: string; external: boolean }[] = [
  { name: 'github', label: 'GitHub', aria: 'GitHub, JamesPetry', href: LINKS.github, external: true },
  { name: 'linkedin', label: 'LinkedIn', aria: 'LinkedIn, James Petry', href: LINKS.linkedin, external: true },
  { name: 'email', label: 'Email', aria: `Email ${LINKS.email}`, href: `mailto:${LINKS.email}`, external: false },
];
