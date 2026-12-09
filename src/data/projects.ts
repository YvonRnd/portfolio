import type { Project } from '@/types'
import { profile } from './profile'

// Projets réels (en local et sur GitHub). Ajuste les descriptions et les tags,
// et remplace `href` par le lien exact de chaque dépôt quand tu l'auras.
export const projects: Project[] = [
  {
    slug: 'topo',
    year: 2026,
    status: 'github',
    href: profile.github,
    tags: ['Web app', 'Personal project'],
    title: { fr: 'Foragelink', en: 'Foragelink' },
    summary: {
      fr: 'Un projet personnel pensé, designé et développé de A à Z.',
      en: 'A personal project designed and built from scratch, end to end.',
    },
  },
  {
    slug: 'todo',
    year: 2026,
    status: 'github',
    href: profile.github,
    tags: ['ios app', 'android app'],
    title: { fr: 'Priority', en: 'Priority' },
    summary: {
      fr: 'Un gestionnaire de tâches simple, rapide et agréable à utiliser.',
      en: 'A simple, fast and pleasant task manager.',
    },
  },
  {
    slug: 'management',
    year: 2026,
    status: 'github',
    href: profile.github,
    tags: ['Gestion', 'Local app'],
    title: { fr: 'Management', en: 'Management' },
    summary: {
      fr: 'Un outil de gestion pour organiser, suivre et piloter une activité.',
      en: 'A management tool to organise, track and run an activity.',
    },
  },
]
