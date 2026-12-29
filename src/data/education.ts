import type { CourseYear, Degree, Language } from '../types/education'

export const degrees: Degree[] = [
  {
    course: 'Sistemas de Informação',
    institution: 'Universidade Federal da Bahia (UFBA)',
    period: '2023 a 2028, em andamento',
  },
  {
    course: 'Técnico em Eletrotécnica',
    institution: 'Instituto Federal da Bahia (IFBA)',
    period: '2016 a 2020',
  },
]

export const courseYears: CourseYear[] = [
  { year: '2026', courses: ['Claude Code (Anthropic)', 'Fundamentos de Arquitetura de Software (livro)'] },
  { year: '2025', courses: ['Clean Architecture (Udemy)', 'Web API ASP.NET (Udemy)', 'Docker (Alura)'] },
  { year: '2024', courses: ['Java e Spring (Oracle)', 'SQL com MySQL (Oracle)', 'JavaScript ES6 (Origamid)'] },
]

export const languages: Language[] = [
  { name: 'Português', level: 'nativo' },
  { name: 'Inglês', level: 'intermediário (B1/B2)' },
]
