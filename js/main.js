// ===== MENU MOBILE =====
const hamburger = document.querySelector('.hamburger');
const nav = document.querySelector('nav');

// Abre/fecha menu ao clicar no hamburger
hamburger.addEventListener('click', () => {
    nav.classList.toggle('active');
});

// Fecha o menu ao clicar em qualquer link
document.querySelectorAll('nav ul li a').forEach(link => {
    link.addEventListener('click', () => {
        nav.classList.remove('active');
    });
});

// ===== CARROSSEL =====
const carrossel = document.getElementById('carrossel');
const cards = carrossel.children;
let slideAtual = 0;
const tempoAutomatico = 3000;
let intervalo;

// Função para calcular quantos cards são visíveis
function getCardsVisiveis() {
    const containerLargura = carrossel.parentElement.offsetWidth;
    const larguraCard = cards[0].offsetWidth + 20; // card + gap
    return Math.floor(containerLargura / larguraCard);
}

// Função para mover slide
function mudarSlide(direcao) {
    const totalCards = cards.length;
    const cardsVisiveis = getCardsVisiveis();
    const maxSlide = totalCards - cardsVisiveis;

    slideAtual += direcao;
    if (slideAtual > maxSlide) slideAtual = 0;
    if (slideAtual < 0) slideAtual = maxSlide;

    const larguraCard = cards[0].offsetWidth + 20;
    carrossel.style.transform = `translateX(-${slideAtual * larguraCard}px)`;
}

// Auto-slide
intervalo = setInterval(() => mudarSlide(1), tempoAutomatico);

// Botões manuais
document.querySelectorAll('.carrossel-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        clearInterval(intervalo);
        if (btn.classList.contains('prev')) {
            mudarSlide(-1);
        } else {
            mudarSlide(1);
        }
        intervalo = setInterval(() => mudarSlide(1), tempoAutomatico);
    });
});

// Ajusta carrossel ao redimensionar a tela
window.addEventListener('resize', () => {
    const larguraCard = cards[0].offsetWidth + 20;
    const cardsVisiveis = getCardsVisiveis();
    const totalCards = cards.length;
    const maxSlide = totalCards - cardsVisiveis;

    if (slideAtual > maxSlide) slideAtual = 0;
    carrossel.style.transform = `translateX(-${slideAtual * larguraCard}px)`;
});
