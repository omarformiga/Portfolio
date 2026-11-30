const topo = document.querySelector('.topo');
let ultimoScroll = 0;

window.addEventListener('scroll', () => {
  const atual = window.scrollY;
  const descendo = atual > ultimoScroll;

  topo.classList.toggle('escondido', descendo && atual > 100);

  ultimoScroll = atual;
});