// Pequeno script para interação (efeito Tilt suave no card)
const card = document.getElementById("tilt-card");

document.addEventListener("mousemove", (e) => {
  const x = (window.innerWidth / 2 - e.pageX) / 25;
  const y = (window.innerHeight / 2 - e.pageY) / 25;

  // Aplica rotação sutil baseada na posição do mouse
  if (card) {
    card.style.transform = `perspective(1000px) rotateY(${x}deg) rotateX(${y}deg)`;
  }
});
