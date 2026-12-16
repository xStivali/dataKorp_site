// Janelas da navbar. Qualquer link com data-modal="id" abre o <dialog id="id">.
document.querySelectorAll("[data-modal]").forEach((link) => {
  link.addEventListener("click", (e) => {
    e.preventDefault();
    const d = document.getElementById(link.dataset.modal);
    d.showModal();
    document.documentElement.classList.add("modal-aberto");
    d.dispatchEvent(new Event("modal:open"));
  });
});
document.querySelectorAll("dialog.janela").forEach((d) => {
  d.addEventListener("close", () => document.documentElement.classList.remove("modal-aberto"));
  d.addEventListener("click", (e) => { if (e.target === d || e.target.closest("[data-fechar]")) d.close(); });
});
