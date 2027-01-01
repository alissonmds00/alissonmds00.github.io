import type { NavigationItem } from '../types/navigation'

export const navigationItems: NavigationItem[] = [
  {
    label: 'Projetos',
    links: [
      { label: 'Fullstack e backend', sectionId: 'projetos' },
      { label: 'Frontend', sectionId: 'projetos-frontend' },
      { label: 'IA aplicada aos estudos', sectionId: 'projetos-ia' },
    ],
  },
  { label: 'Experiência', sectionId: 'experiencia' },
  { label: 'Formação', sectionId: 'formacao' },
  { label: 'Contato', sectionId: 'contato' },
]
