
const botaoMenu = document.querySelector('.menu-toggle');
const menu = document.querySelector('.menu');

botaoMenu.addEventListener('click', () => {

  const aberto = menu.classList.toggle('aberto');

  botaoMenu.setAttribute('aria-expanded', aberto);

  botaoMenu.textContent = aberto ? '✕' : '☰';

});

document.querySelectorAll('.menu a').forEach(link => {

  link.addEventListener('click', () => {

    menu.classList.remove('aberto');

    botaoMenu.setAttribute('aria-expanded', 'false');

    botaoMenu.textContent = '☰';

  });

});
