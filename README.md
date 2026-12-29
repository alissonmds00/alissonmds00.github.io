# Portfólio de Alisson Matias

Site estático publicado no GitHub Pages em <https://alissonmds00.github.io>. Usa HTML, CSS e módulos JavaScript nativos, sem etapa de build: o que está na branch principal é o que vai ao ar.

O protótipo está no [Figma](https://www.figma.com/design/NWP4X9UVnCzxLhDQdyNyGu).

## Incluir um projeto

1. Abra `dados/projetos.js` e adicione um objeto à lista:

   ```js
   {
     area: "backend", // ou "frontend"
     nome: "Nome do projeto",
     ano: "2027",
     contexto: "Em desenvolvimento", // opcional
     descricao: "O que o projeto faz e qual foi a sua parte.",
     tecnologias: ["Python", "FastAPI"],
     rotas: ["GET /itens", "POST /itens"], // opcional, só no backend
     links: [{ rotulo: "Ver código", url: "https://github.com/..." }],
   }
   ```

2. Se for frontend, salve a captura de tela em `img/projetos` e preencha `imagem` com `arquivo`, `largura`, `altura` e `alt`. Capturas da página inteira deslizam dentro da moldura.

A área define a seção em que o projeto aparece. A ordem da lista é a ordem no site.

## Onde fica cada coisa

| Pasta | Conteúdo |
| --- | --- |
| `dados/` | Projetos, experiências, formação e habilidades |
| `js/componentes/` | Um componente por tipo de item |
| `js/movimento.js` | Efeitos de entrada, menu e profundidade da abertura |
| `css/tokens.css` | Cores, tamanhos de texto e espaçamentos |
| `css/componentes/` | O estilo de cada componente |
| `fontes/` | Fontes do site e a licença delas |

## Rodar localmente

Os módulos JavaScript precisam de um servidor:

```sh
python3 -m http.server 8000
```

Depois, abra <http://localhost:8000>.

## Créditos

Fontes [Archivo](https://github.com/Omnibus-Type/Archivo) e [Cascadia Code](https://github.com/microsoft/cascadia-code), esta usada nas rotas das APIs. As duas têm licença SIL Open Font (`fontes/OFL.txt`).
