import { html } from "../html.js";

export const Experiencia = ({ empresa, cargo, periodo, nota, destaque, itens }) => html`
  <li class="elo">
    <div class="elo-cabeca">
      <h3>${cargo}</h3>
      <p class="elo-empresa">${empresa}${nota && html`<span>${nota}</span>`}</p>
      <p class="elo-periodo">${periodo}</p>
    </div>
    <div class="elo-corpo" data-revela>
      ${
        destaque &&
        html`<p class="elo-destaque">
          <span>${destaque.antes}</span> <strong>${destaque.valor}</strong> <span>${destaque.texto}</span>
        </p>`
      }
      <ul>
        ${itens.map((item) => html`<li>${item}</li>`)}
      </ul>
    </div>
  </li>
`;
