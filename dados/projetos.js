/*
 * Projetos do portfólio.
 *
 * Para incluir um projeto, adicione um objeto à lista. Nada mais precisa mudar.
 * A ordem da lista é a ordem de exibição dentro de cada área.
 *
 *   area        "backend" (fullstack e backend) ou "frontend"
 *   nome        título do projeto
 *   ano         texto curto, como "2026"
 *   contexto    opcional: "Em desenvolvimento", "Projeto em equipe, UFBA"…
 *   descricao   uma ou duas frases
 *   tecnologias lista de nomes
 *   links       lista de { rotulo, url }
 *
 * Só para backend (opcional):
 *   rotas       lista de "MÉTODO /caminho", até 6 itens
 *
 * Só para frontend (opcional):
 *   imagem      { arquivo, largura, altura, alt }; o arquivo fica em img/projetos
 *               Capturas da página inteira deslizam dentro da moldura.
 */
export const projetos = [
  {
    area: "backend",
    nome: "LostPets v2",
    ano: "2026",
    contexto: "Em desenvolvimento",
    descricao:
      "Aplicação web para divulgar pets perdidos, encontrados e para doação. É um monólito modular: a API em NestJS cuida de anúncios, contas e localização, e a interface é em Next.js.",
    tecnologias: ["TypeScript", "NestJS", "Next.js", "PostgreSQL", "PostGIS", "Docker"],
    rotas: [
      "GET /anuncios",
      "GET /anuncios/:id",
      "POST /anuncios",
      "PUT /conta/anuncios/:id",
      "GET /cidades",
      "POST /entrar/senha",
    ],
    links: [{ rotulo: "Ver código", url: "https://github.com/alissonmds00/LostPets-v2" }],
  },
  {
    area: "backend",
    nome: "Dashboard PGCOMP",
    ano: "2026",
    contexto: "Projeto em equipe, UFBA",
    descricao:
      "Painel com a produção científica da Pós-Graduação em Ciência da Computação da UFBA. Trabalho no módulo de prêmios: cadastro, importação do Lattes, filtros e página pública.",
    tecnologias: ["PHP", "Laravel", "React", "TypeScript", "MySQL", "Redis"],
    rotas: [
      "GET /public/awards",
      "GET /portal/awards",
      "POST /portal/awards",
      "GET /portal/award-categories",
      "GET /portal/award-people",
      "POST /portal/lattes-update",
    ],
    links: [{ rotulo: "Ver código", url: "https://github.com/pgcomp-dashboard/pgcomp-dashboard" }],
  },
  {
    area: "backend",
    nome: "Gestão de clientes",
    ano: "2025",
    descricao:
      "API para cadastro, busca e contagem de clientes, documentada com Swagger e executada em Docker. Uma interface em HTML, CSS e JavaScript consome a API.",
    tecnologias: ["Java 21", "Spring Boot", "PostgreSQL", "Flyway", "Docker", "JavaScript"],
    rotas: [
      "GET /clientes",
      "GET /clientes/{id}",
      "GET /clientes/contagem",
      "POST /clientes",
      "POST /clientes/buscar",
      "PUT /clientes/{id}",
    ],
    links: [
      { rotulo: "Ver código da API", url: "https://github.com/alissonmds00/Pravix-Backend" },
      { rotulo: "Ver código da interface", url: "https://github.com/alissonmds00/Pravix-Front-End" },
    ],
  },
  {
    area: "backend",
    nome: "LostPets",
    ano: "2024",
    descricao:
      "Primeira versão do sistema para anunciar pets perdidos e encontrados. A API tem login com JWT, recuperação de senha por e-mail e busca de anúncios por estado e cidade.",
    tecnologias: ["Java 21", "Spring Boot", "Spring Security", "PostgreSQL", "Flyway"],
    rotas: [
      "POST /registro",
      "POST /login",
      "POST /login/recuperar-senha",
      "POST /pets",
      "GET /pets/{situacao}/{estado}",
      "DELETE /pets/{id}",
    ],
    links: [{ rotulo: "Ver código", url: "https://github.com/alissonmds00/LostPets" }],
  },
  {
    area: "backend",
    nome: "Fórum Hub",
    ano: "2024",
    contexto: "Desafio final do Oracle Next Education",
    descricao:
      "API de um fórum com cursos, tópicos e respostas. O acesso usa token com validade de 2 horas, e a documentação fica no Swagger.",
    tecnologias: ["Java 21", "Spring Boot", "Spring Security", "MySQL", "Flyway"],
    rotas: [
      "POST /registrar",
      "POST /login",
      "GET /topicos",
      "GET /topicos/busca",
      "POST /topicos/{id}/respostas",
      "GET /cursos",
    ],
    links: [{ rotulo: "Ver código", url: "https://github.com/alissonmds00/Forum-Hub" }],
  },
  {
    area: "frontend",
    nome: "Bikcraft",
    ano: "2023",
    descricao:
      "Site completo de uma marca fictícia de bicicletas elétricas, com catálogo, seguros, orçamento e contato. Projeto final do curso de front-end da Origamid.",
    tecnologias: ["HTML", "CSS", "JavaScript"],
    imagem: {
      arquivo: "bikcraft.webp",
      largura: 1200,
      altura: 4985,
      alt: "Página inicial do Bikcraft, com fotos de bicicletas em preto e branco",
    },
    links: [
      { rotulo: "Abrir site", url: "https://alissonmds00-bikcraft.vercel.app/" },
      { rotulo: "Ver código", url: "https://github.com/alissonmds00/Bikcraft-Origamid" },
    ],
  },
  {
    area: "frontend",
    nome: "Farmácia",
    ano: "2022",
    contexto: "Projeto em equipe, TITAN",
    descricao:
      "Interface de uma loja virtual de farmácia, com login, carrinho e controle de estoque. Foi o desafio final do programa trainee da TITAN.",
    tecnologias: ["React", "JavaScript", "CSS"],
    imagem: {
      arquivo: "farmacia.webp",
      largura: 1200,
      altura: 750,
      alt: "Tela de login da loja virtual Farmácia",
    },
    links: [{ rotulo: "Ver código", url: "https://github.com/alissonmds00/Projeto-DEV-TITAN" }],
  },
  {
    area: "frontend",
    nome: "Rocketflix",
    ano: "2022",
    descricao: "Sorteia um filme para quem não sabe o que assistir, com dados da API do TMDB.",
    tecnologias: ["HTML", "CSS", "JavaScript", "API REST"],
    imagem: {
      arquivo: "rocketflix.webp",
      largura: 1200,
      altura: 678,
      alt: "Tela do Rocketflix com a pergunta Não sabe o que assistir? e o botão Encontrar filme",
    },
    links: [
      { rotulo: "Abrir site", url: "https://alissonmds00-rocketflix.vercel.app/" },
      { rotulo: "Ver código", url: "https://github.com/alissonmds00/RocketflixV2" },
    ],
  },
  {
    area: "frontend",
    nome: "Codificador de textos",
    ano: "2024",
    contexto: "Desafio do Oracle Next Education",
    descricao: "Codifica e decodifica textos no navegador e copia o resultado.",
    tecnologias: ["HTML", "CSS", "JavaScript"],
    imagem: {
      arquivo: "codificador.webp",
      largura: 1200,
      altura: 750,
      alt: "Codificador de textos com uma frase já codificada no painel da direita",
    },
    links: [
      { rotulo: "Abrir site", url: "https://alissonmds00-codificador.vercel.app/" },
      { rotulo: "Ver código", url: "https://github.com/alissonmds00/coder-decoder" },
    ],
  },
];
