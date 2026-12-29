import { html } from "../html.js";
import { Links } from "./links.js";
import { Tecnologias } from "./tecnologias.js";

/** Permite quebrar a linha antes de cada barra, e não no meio de uma palavra. */
const Caminho = (caminho) =>
  caminho.split(/(?!^)(?=\/)/).map((parte, i) => html`${i > 0 && html`<wbr />`}${parte}`);

const Rota = (rota) => {
  const [metodo, caminho] = rota.split(" ");
  return html`<li><span class="rota-metodo">${metodo}</span> <span>${Caminho(caminho)}</span></li>`;
};

export const ProjetoBackend = ({ nome, ano, contexto, descricao, tecnologias, rotas = [], links }) => html`
  <li class="servico">
    <article class="servico-cartao">
      <div class="servico-texto">
        <h3>${nome}</h3>
        <p class="servico-meta">${ano}${contexto && html`<span>${contexto}</span>`}</p>
        <p class="servico-descricao">${descricao}</p>
        ${Tecnologias(tecnologias)} ${Links(links, nome)}
      </div>
      ${
        rotas.length > 0 &&
        html`<div class="servico-rotas">
          <h4>Algumas rotas da API</h4>
          <ul translate="no">
            ${rotas.map(Rota)}
          </ul>
        </div>`
      }
    </article>
  </li>
`;
