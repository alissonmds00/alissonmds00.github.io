import { html } from "../html.js";

export const Tecnologias = (itens = []) =>
  itens.length > 0 &&
  html`<ul class="tecnologias" aria-label="Tecnologias" translate="no">
    ${itens.map((item) => html`<li>${item}</li>`)}
  </ul>`;
