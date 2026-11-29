// OBS esse efeito do scroll parte dele peguei pronto na internet e modifiquei
const elementosParaEsconder = document.querySelectorAll('.Opcoes-de-clicar, h1, .Barra1');

window.addEventListener('scroll', () => {
  elementosParaEsconder.forEach((elemento) => {
    if (window.scrollY > 100) {
      elemento.classList.add('escondido');
    } else {
      elemento.classList.remove('escondido');
    }
  });
});