/*
 * Experiência profissional, da mais recente para a mais antiga.
 * "destaque" é opcional: um número, o que vem antes dele e a frase que o explica.
 */
export const experiencias = [
  {
    empresa: "Pravix",
    cargo: "Engenheiro de Software Júnior",
    periodo: "mar. 2026 a jun. 2026",
    nota: "Promoção",
    itens: [
      "Projetei e evoluí microsserviços em Python e Node.js.",
      "Desenvolvi interfaces em Angular integradas a APIs REST, da tela à regra de negócio.",
      "Levei aplicações para Docker e padronizei os ambientes.",
      "Monitorei a produção na AWS, analisei logs e corrigi bugs críticos.",
    ],
  },
  {
    empresa: "Pravix",
    cargo: "Estagiário de Engenharia de Software Backend",
    periodo: "mar. 2025 a fev. 2026",
    destaque: {
      antes: "Mais de",
      valor: "90%",
      texto:
        "de redução no tempo de processamento, com a otimização de consultas, procedures e functions SQL no monolito em .NET",
    },
    itens: [
      "Criei o primeiro microsserviço da empresa, com Python e FastAPI.",
      "Desenvolvi scrapers que extraem mais de 100 mil registros por dia de portais externos.",
      "Criei um bot de alertas e o integrei ao canal de comunicação da equipe.",
      "Encontrei a causa e corrigi bugs em sistemas legados e serviços críticos.",
    ],
  },
  {
    empresa: "TITAN Computação Inteligente",
    cargo: "Desenvolvedor Web, voluntário",
    periodo: "mai. 2022 a dez. 2024",
    nota: "Empresa júnior da UFBA",
    itens: [
      "Desenvolvi o front-end de lojas virtuais a partir de protótipos no Figma.",
      "Entreguei landing pages e blogs institucionais para clientes reais.",
    ],
  },
];
