const ENTIDADES = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };

class Marcacao extends String {}

const paraTexto = (valor) => {
  if (valor === null || valor === undefined || valor === false) return "";
  if (Array.isArray(valor)) return valor.map(paraTexto).join("");
  if (valor instanceof Marcacao) return valor.toString();
  return String(valor).replace(/[&<>"']/g, (c) => ENTIDADES[c]);
};

/** Monta HTML a partir de um template e escapa todo valor que não veio de outro `html`. */
export const html = (partes, ...valores) =>
  new Marcacao(partes.reduce((saida, parte, i) => saida + paraTexto(valores[i - 1]) + parte));

/** Desenha uma lista de dados em um elemento, com um componente por item. */
export const desenhar = (seletor, itens, componente) => {
  const alvo = document.querySelector(seletor);
  if (alvo) alvo.innerHTML = itens.map((item, i) => componente(item, i)).join("");
};
