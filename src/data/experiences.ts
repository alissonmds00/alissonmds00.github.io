import type { Experience } from '../types/experience'

/** Experiência profissional, da mais recente para a mais antiga. */
export const experiences: Experience[] = [
  {
    company: 'Pravix',
    role: 'Engenheiro de Software Júnior',
    period: 'mar. 2026 a jun. 2026',
    note: 'Promoção',
    achievements: [
      'Projetei e evoluí microsserviços em Python e Node.js.',
      'Desenvolvi interfaces em Angular integradas a APIs REST, da tela à regra de negócio.',
      'Levei aplicações para Docker e padronizei os ambientes.',
      'Monitorei a produção na AWS, analisei logs e corrigi bugs críticos.',
    ],
  },
  {
    company: 'Pravix',
    role: 'Estagiário de Engenharia de Software Backend',
    period: 'mar. 2025 a fev. 2026',
    highlight: {
      prefix: 'Mais de',
      value: '90%',
      description:
        'de redução no tempo de processamento, com a otimização de consultas, procedures e functions SQL no monolito em .NET',
    },
    achievements: [
      'Criei o primeiro microsserviço da empresa, com Python e FastAPI.',
      'Desenvolvi scrapers que extraem mais de 100 mil registros por dia de portais externos.',
      'Criei um bot de alertas e o integrei ao canal de comunicação da equipe.',
      'Encontrei a causa e corrigi bugs em sistemas legados e serviços críticos.',
    ],
  },
  {
    company: 'TITAN Computação Inteligente',
    role: 'Desenvolvedor Web, voluntário',
    period: 'mai. 2022 a dez. 2024',
    note: 'Empresa júnior da UFBA',
    achievements: [
      'Desenvolvi o front-end de lojas virtuais a partir de protótipos no Figma.',
      'Entreguei landing pages e blogs institucionais para clientes reais.',
    ],
  },
]
