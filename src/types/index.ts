import type { Lang } from '@/i18n'

export type Localized = Record<Lang, string>

export interface Project {
  slug: string
  year: number
  status: 'github' | 'local'
  tags: string[]
  title: Localized
  summary: Localized
  href: string
}

export interface Item {
  title: string
  text: string
}
