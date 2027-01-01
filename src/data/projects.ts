import type { Project } from '../types/project'

/*
 * Projetos do portfólio.
 *
 * Para incluir um projeto, adicione um objeto à lista. Nada mais precisa mudar.
 * A ordem da lista é a ordem de exibição dentro de cada área.
 *
 *   area          'backend' (fullstack e backend), 'frontend' ou 'ai-study' (IA aplicada aos estudos)
 *   name          título do projeto
 *   year          texto curto, como '2026'
 *   context       opcional: 'Em desenvolvimento', 'Projeto em equipe, UFBA'…
 *   description   uma ou duas frases
 *   technologies  lista de nomes
 *   links         lista de { label, url }
 *
 * Só para backend (opcional):
 *   routes        lista de 'MÉTODO /caminho', até 6 itens
 *
 * Só para frontend e ai-study (opcional):
 *   image         { file, width, height, alt }; o arquivo fica em src/assets/projects
 *                 Capturas da página inteira deslizam dentro da moldura.
 */
export const projects: Project[] = [
  {
    area: 'backend',
    name: 'LostPets v2',
    year: '2026',
    context: 'Em desenvolvimento',
    description:
      'Aplicação web para divulgar pets perdidos, encontrados e para doação. É um monólito modular: a API em NestJS cuida de anúncios, contas e localização, e a interface é em Next.js.',
    technologies: ['TypeScript', 'NestJS', 'Next.js', 'PostgreSQL', 'PostGIS', 'Docker'],
    routes: [
      'GET /anuncios',
      'GET /anuncios/:id',
      'POST /anuncios',
      'PUT /conta/anuncios/:id',
      'GET /cidades',
      'POST /entrar/senha',
    ],
    links: [{ label: 'Ver código', url: 'https://github.com/alissonmds00/LostPets-v2' }],
  },
  {
    area: 'backend',
    name: 'Dashboard PGCOMP',
    year: '2026',
    context: 'Projeto em equipe, UFBA',
    description:
      'Painel com a produção científica da Pós-Graduação em Ciência da Computação da UFBA. Trabalho no módulo de prêmios: cadastro, importação do Lattes, filtros e página pública.',
    technologies: ['PHP', 'Laravel', 'React', 'TypeScript', 'MySQL', 'Redis'],
    routes: [
      'GET /public/awards',
      'GET /portal/awards',
      'POST /portal/awards',
      'GET /portal/award-categories',
      'GET /portal/award-people',
      'POST /portal/lattes-update',
    ],
    links: [{ label: 'Ver código', url: 'https://github.com/pgcomp-dashboard/pgcomp-dashboard' }],
  },
  {
    area: 'backend',
    name: 'Gestão de clientes',
    year: '2025',
    description:
      'API para cadastro, busca e contagem de clientes, documentada com Swagger e executada em Docker. Uma interface em HTML, CSS e JavaScript consome a API.',
    technologies: ['Java 21', 'Spring Boot', 'PostgreSQL', 'Flyway', 'Docker', 'JavaScript'],
    routes: [
      'GET /clientes',
      'GET /clientes/{id}',
      'GET /clientes/contagem',
      'POST /clientes',
      'POST /clientes/buscar',
      'PUT /clientes/{id}',
    ],
    links: [
      { label: 'Ver código da API', url: 'https://github.com/alissonmds00/Pravix-Backend' },
      { label: 'Ver código da interface', url: 'https://github.com/alissonmds00/Pravix-Front-End' },
    ],
  },
  {
    area: 'backend',
    name: 'LostPets',
    year: '2024',
    description:
      'Primeira versão do sistema para anunciar pets perdidos e encontrados. A API tem login com JWT, recuperação de senha por e-mail e busca de anúncios por estado e cidade.',
    technologies: ['Java 21', 'Spring Boot', 'Spring Security', 'PostgreSQL', 'Flyway'],
    routes: [
      'POST /registro',
      'POST /login',
      'POST /login/recuperar-senha',
      'POST /pets',
      'GET /pets/{situacao}/{estado}',
      'DELETE /pets/{id}',
    ],
    links: [{ label: 'Ver código', url: 'https://github.com/alissonmds00/LostPets' }],
  },
  {
    area: 'backend',
    name: 'Fórum Hub',
    year: '2024',
    context: 'Desafio final do Oracle Next Education',
    description:
      'API de um fórum com cursos, tópicos e respostas. O acesso usa token com validade de 2 horas, e a documentação fica no Swagger.',
    technologies: ['Java 21', 'Spring Boot', 'Spring Security', 'MySQL', 'Flyway'],
    routes: [
      'POST /registrar',
      'POST /login',
      'GET /topicos',
      'GET /topicos/busca',
      'POST /topicos/{id}/respostas',
      'GET /cursos',
    ],
    links: [{ label: 'Ver código', url: 'https://github.com/alissonmds00/Forum-Hub' }],
  },
  {
    area: 'frontend',
    name: 'Bikcraft',
    year: '2023',
    description:
      'Site completo de uma marca fictícia de bicicletas elétricas, com catálogo, seguros, orçamento e contato. Projeto final do curso de front-end da Origamid.',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    image: {
      file: 'bikcraft.webp',
      width: 1200,
      height: 4985,
      alt: 'Página inicial do Bikcraft, com fotos de bicicletas em preto e branco',
    },
    links: [
      { label: 'Abrir site', url: 'https://alissonmds00-bikcraft.vercel.app/' },
      { label: 'Ver código', url: 'https://github.com/alissonmds00/Bikcraft-Origamid' },
    ],
  },
  {
    area: 'frontend',
    name: 'Farmácia',
    year: '2022',
    context: 'Projeto em equipe, TITAN',
    description:
      'Interface de uma loja virtual de farmácia, com login, carrinho e controle de estoque. Foi o desafio final do programa trainee da TITAN.',
    technologies: ['React', 'JavaScript', 'CSS'],
    image: {
      file: 'farmacia.webp',
      width: 1200,
      height: 750,
      alt: 'Tela de login da loja virtual Farmácia',
    },
    links: [{ label: 'Ver código', url: 'https://github.com/alissonmds00/Projeto-DEV-TITAN' }],
  },
  {
    area: 'frontend',
    name: 'Rocketflix V2',
    year: '2022',
    description: 'Sorteia um filme para quem não sabe o que assistir, com dados da API do TMDB.',
    technologies: ['HTML', 'CSS', 'JavaScript', 'API REST'],
    image: {
      file: 'rocketflix.webp',
      width: 1200,
      height: 750,
      alt: 'Tela do Rocketflix V2 com a pergunta Não sabe o que assistir? e o botão Encontrar filme',
    },
    links: [
      { label: 'Abrir site', url: 'https://alissonmds00-rocketflix.vercel.app/' },
      { label: 'Ver código', url: 'https://github.com/alissonmds00/RocketflixV2' },
    ],
  },
  {
    area: 'frontend',
    name: 'Codificador de textos',
    year: '2024',
    context: 'Desafio do Oracle Next Education',
    description: 'Codifica e decodifica textos no navegador e copia o resultado.',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    image: {
      file: 'codificador.webp',
      width: 1200,
      height: 750,
      alt: 'Codificador de textos com uma frase já codificada no painel da direita',
    },
    links: [
      { label: 'Abrir site', url: 'https://alissonmds00-codificador.vercel.app/' },
      { label: 'Ver código', url: 'https://github.com/alissonmds00/coder-decoder' },
    ],
  },
  {
    area: 'ai-study',
    name: 'Software Architecture Builder',
    year: '2026',
    description:
      'Ferramenta didática de decisões arquiteturais: compara alternativas e trade-offs em cada etapa, alerta sobre inconsistências e gera ADRs em Markdown.',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    image: {
      file: 'software-architecture-builder.webp',
      width: 1200,
      height: 2084,
      alt: 'Página inicial do Software Architecture Builder, com a jornada de decisões e o contexto do projeto',
    },
    links: [{ label: 'Abrir site', url: 'https://software-architecture-builder.vercel.app/' }],
  },
  {
    area: 'ai-study',
    name: 'CodeLab',
    year: '2026',
    description:
      'Guia interativo de arquitetura de software: compara 14 arquiteturas, mostra onde cada arquivo deve ficar e propõe trechos de código para revisar.',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    image: {
      file: 'codelab.webp',
      width: 1200,
      height: 3695,
      alt: 'Página de arquiteturas do CodeLab, com o diagrama do MVC e a estrutura de diretórios',
    },
    links: [{ label: 'Abrir site', url: 'https://codelab-swart.vercel.app/' }],
  },
]
