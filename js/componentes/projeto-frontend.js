import { html } from "../html.js";
import { Links } from "./links.js";
import { Tecnologias } from "./tecnologias.js";

const Moldura = ({ arquivo, largura, altura, alt }, url) => {
  const imagem = html`<img
    src="./img/projetos/${arquivo}"
    width="${largura}"
    height="${altura}"
    alt="${alt}"
    loading="lazy"
    decoding="async"
  />`;
  const classe = altura > largura ? "moldura moldura-longa" : "moldura";
  return url
    ? html`<a class="${classe}" href="${url}" target="_blank" rel="noopener" tabindex="-1" aria-hidden="true"
        >${imagem}</a
      >`
    : html`<div class="${classe}">${imagem}</div>`;
};

export const ProjetoFrontend = ({ nome, ano, contexto, descricao, tecnologias, imagem, links = [] }) => html`
  <li class="tela" data-revela>
    <article>
      ${imagem && Moldura(imagem, links[0]?.url)}
      <div class="tela-texto">
        <h3>${nome}</h3>
        <p class="tela-meta">${ano}${contexto && html`<span>${contexto}</span>`}</p>
        <p>${descricao}</p>
        ${Tecnologias(tecnologias)} ${Links(links, nome)}
      </div>
    </article>
  </li>
`;
