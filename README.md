# Portfólio de Alisson Matias

Site publicado no GitHub Pages em <https://alissonmds00.github.io>. Feito com React, TypeScript e Vite. O build gera a página com todo o conteúdo no HTML, e o React assume os efeitos no navegador.

O protótipo está no [Figma](https://www.figma.com/design/NWP4X9UVnCzxLhDQdyNyGu).

## Incluir um projeto

1. Abra `src/data/projects.ts` e adicione um objeto à lista:

   ```ts
   {
     area: 'backend', // 'frontend' ou 'ai-study'
     name: 'Nome do projeto',
     year: '2027',
     context: 'Em desenvolvimento', // opcional
     description: 'O que o projeto faz e qual foi a sua parte.',
     technologies: ['Python', 'FastAPI'],
     routes: ['GET /itens', 'POST /itens'], // opcional, só no backend
     links: [{ label: 'Ver código', url: 'https://github.com/...' }],
   }
   ```

2. Se for `frontend` ou `ai-study`, salve a captura de tela em `src/assets/projects` e preencha `image`:

   ```ts
   image: { file: 'nome.webp', width: 1200, height: 750, alt: 'O que a captura mostra' },
   ```

   Capturas da página inteira deslizam dentro da moldura.

A área define a seção em que o projeto aparece: `'backend'` reúne os projetos fullstack e backend, e `'ai-study'`, os de IA aplicada aos estudos. As seções `'frontend'` e `'ai-study'` são carrosséis. A ordem da lista é a ordem no site. Um campo errado ou uma imagem que não existe interrompe o build.

## Rodar localmente

Precisa do Node.js na versão do `.nvmrc`.

```sh
npm install
npm run dev
```

| Comando | O que faz |
| --- | --- |
| `npm run dev` | Abre o site em desenvolvimento |
| `npm run lint` | Procura erros com o Oxlint |
| `npm run typecheck` | Confere os tipos |
| `npm run build` | Confere os tipos e gera o site em `dist/` |
| `npm run preview` | Serve o que está em `dist/` |

## Onde fica cada coisa

| Caminho | Conteúdo |
| --- | --- |
| `src/data/` | Projetos, experiências, formação, habilidades, menu e contatos |
| `src/sections/` | As seções da página, na ordem de `src/App.tsx` |
| `src/components/` | Componentes usados pelas seções, cada um com seu CSS Module |
| `src/hooks/` | Efeitos: entrada dos blocos, menu, cabeçalho, ponteiro e copiar e-mail |
| `src/types/` | Formato dos dados |
| `src/utils/` | Funções de apoio |
| `src/styles/` | Cores, tamanhos de texto, espaçamentos e estilo base |
| `src/assets/` | Fontes e imagens importadas pelo código |
| `public/` | Arquivos com endereço fixo: favicon, imagem de compartilhamento e licença das fontes |
| `scripts/prerender.js` | Última etapa do build: coloca o HTML da página em `dist/index.html` |

## Publicação

O workflow `.github/workflows/deploy.yml` confere lint, tipos e build em cada pull request. Em cada push na `main`, também publica o site.

**Antes do primeiro merge na `main`**, abra Settings > Pages e troque Source para **GitHub Actions**. Com a opção antiga, o Pages publica o código-fonte e a página abre em branco.

## Commits

Os commits seguem o [Conventional Commits](https://www.conventionalcommits.org/pt-br/), com a descrição em português e no imperativo:

```
feat(projects): adiciona o projeto LostPets v2
fix(header): corrige a seção marcada no menu
```

Tipos usados: `feat`, `fix`, `refactor`, `style`, `docs`, `build`, `ci` e `chore`.

## Créditos

Fontes [Archivo](https://github.com/Omnibus-Type/Archivo) e [Cascadia Code](https://github.com/microsoft/cascadia-code), esta usada nas rotas das APIs. As duas têm licença SIL Open Font (`public/fonts/OFL.txt`).
