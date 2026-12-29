const semMovimento = matchMedia("(prefers-reduced-motion: reduce)");
const ponteiroFino = matchMedia("(hover: hover) and (pointer: fine)");

/** Mostra cada bloco [data-revela] uma vez, quando ele entra na tela. */
const revelar = () => {
  const observador = new IntersectionObserver(
    (entradas) => {
      for (const { isIntersecting, target } of entradas) {
        if (!isIntersecting) continue;
        target.classList.add("visivel");
        observador.unobserve(target);
      }
    },
    { rootMargin: "0px 0px -12% 0px" },
  );
  document.querySelectorAll("[data-revela]").forEach((el) => observador.observe(el));
};

/** O cabeçalho ganha fundo quando a abertura sai de trás dele. */
const cabecalho = () => {
  const topo = document.querySelector(".topo");
  const abertura = document.querySelector(".sobre");
  new IntersectionObserver(
    ([{ boundingClientRect }]) => topo.classList.toggle("topo-solido", boundingClientRect.top <= 80),
    { rootMargin: "-80px 0px 0px 0px", threshold: [0, 0.01] },
  ).observe(abertura);
};

/** Marca no menu a seção que está na tela. */
const secaoAtual = () => {
  const links = new Map(
    [...document.querySelectorAll(".topo-menu a")].map((a) => [a.getAttribute("href").slice(1), a]),
  );
  const observador = new IntersectionObserver(
    (entradas) => {
      for (const { isIntersecting, target } of entradas) {
        const link = links.get(target.dataset.menu);
        if (isIntersecting) link?.setAttribute("aria-current", "true");
        else link?.removeAttribute("aria-current");
      }
    },
    { rootMargin: "-50% 0px -50% 0px" },
  );
  document.querySelectorAll("[data-menu]").forEach((el) => observador.observe(el));
};

/** Na abertura, o retrato e o nome se deslocam em sentidos opostos ao ponteiro. */
const profundidade = () => {
  const abertura = document.querySelector(".abertura");
  let quadro = 0;
  abertura.addEventListener("pointermove", ({ clientX, clientY }) => {
    if (semMovimento.matches || !ponteiroFino.matches) return;
    cancelAnimationFrame(quadro);
    quadro = requestAnimationFrame(() => {
      abertura.style.setProperty("--px", (clientX / innerWidth - 0.5).toFixed(3));
      abertura.style.setProperty("--py", (clientY / innerHeight - 0.5).toFixed(3));
    });
  });
  abertura.addEventListener("pointerleave", () => {
    cancelAnimationFrame(quadro);
    abertura.style.setProperty("--px", 0);
    abertura.style.setProperty("--py", 0);
  });
};

export const iniciarMovimento = () => {
  revelar();
  cabecalho();
  secaoAtual();
  profundidade();
};
