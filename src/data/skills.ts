import type { SkillGroup } from '../types/skill'

export const skillGroups: SkillGroup[] = [
  { name: 'Linguagens', skills: ['Python', 'C#', 'SQL', 'Java', 'JavaScript', 'TypeScript'] },
  { name: 'Frameworks e APIs', skills: ['FastAPI', 'ASP.NET', 'Node.js', 'Spring Boot', 'Angular', 'APIs REST'] },
  { name: 'Dados e infraestrutura', skills: ['PostgreSQL', 'Docker', 'AWS', 'CI/CD', 'Web scraping'] },
  {
    name: 'Práticas',
    skills: ['Microsserviços', 'Clean Architecture', 'SOLID', 'Design patterns', 'Testes automatizados'],
  },
  { name: 'IA no desenvolvimento', skills: ['Claude Code'] },
]
