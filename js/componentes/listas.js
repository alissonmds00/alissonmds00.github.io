import { html } from "../html.js";

export const Habilidade = ({ grupo, itens }) => html`
  <div class="habilidade" data-revela>
    <dt>${grupo}</dt>
    <dd translate="no">${itens.map((item) => html`<span>${item}</span> `)}</dd>
  </div>
`;

export const Formacao = ({ curso, instituicao, periodo }) => html`
  <li>
    <h3>${curso}</h3>
    <p>${instituicao}</p>
    <p class="suave">${periodo}</p>
  </li>
`;

export const Cursos = ({ ano, itens }) => html`
  <div class="cursos-ano">
    <dt>${ano}</dt>
    ${itens.map((item) => html`<dd>${item}</dd>`)}
  </div>
`;

export const Idioma = ({ nome, nivel }) => html`<li><strong>${nome}</strong>, ${nivel}</li>`;
