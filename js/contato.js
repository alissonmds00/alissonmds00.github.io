export const iniciarContato = () => {
  const botao = document.querySelector("[data-copiar]");
  const aviso = document.querySelector("[data-copiar-aviso]");
  if (!botao || !navigator.clipboard) return;

  botao.hidden = false;
  botao.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(botao.dataset.copiar);
      aviso.textContent = "E-mail copiado.";
    } catch {
      aviso.textContent = "Não foi possível copiar. Selecione o e-mail acima.";
    }
    setTimeout(() => (aviso.textContent = ""), 4000);
  });
};
