import { html } from "../html.js";

export const Links = (links = [], projeto) =>
  links.length > 0 &&
  html`<ul class="links">
    ${links.map(
      ({ rotulo, url }) =>
        html`<li>
          <a class="link" href="${url}" target="_blank" rel="noopener">
            ${rotulo}<span class="so-leitor"> de ${projeto} (abre em nova aba)</span>
          </a>
        </li>`,
    )}
  </ul>`;
