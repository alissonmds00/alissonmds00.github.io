import { projetos } from "../dados/projetos.js";
import { experiencias } from "../dados/experiencias.js";
import { cursos, formacao, idiomas } from "../dados/formacao.js";
import { habilidades } from "../dados/habilidades.js";
import { desenhar } from "./html.js";
import { ProjetoBackend } from "./componentes/projeto-backend.js";
import { ProjetoFrontend } from "./componentes/projeto-frontend.js";
import { Experiencia } from "./componentes/experiencia.js";
import { Cursos, Formacao, Habilidade, Idioma } from "./componentes/listas.js";
import { iniciarMovimento } from "./movimento.js";
import { iniciarContato } from "./contato.js";

const daArea = (area) => projetos.filter((projeto) => projeto.area === area);

desenhar("#lista-backend", daArea("backend"), ProjetoBackend);
desenhar("#lista-frontend", daArea("frontend"), ProjetoFrontend);
desenhar("#lista-experiencias", experiencias, Experiencia);
desenhar("#lista-habilidades", habilidades, Habilidade);
desenhar("#lista-formacao", formacao, Formacao);
desenhar("#lista-cursos", cursos, Cursos);
desenhar("#lista-idiomas", idiomas, Idioma);

iniciarMovimento();
iniciarContato();

// As listas mudam a altura da página, então o destino do link precisa ser recalculado.
if (location.hash) {
  document.getElementById(decodeURIComponent(location.hash.slice(1)))?.scrollIntoView({ behavior: "instant" });
}
