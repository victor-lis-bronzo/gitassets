// Simples script para alternar estado ativo dos filtros
const filters = document.querySelectorAll(".filter-btn");
filters.forEach((btn) => {
  btn.addEventListener("click", () => {
    filters.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
  });
});
