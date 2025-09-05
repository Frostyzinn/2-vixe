// Função para as animações de rolagem
const revealElements = document.querySelectorAll('.reveal');

const revealOnScroll = () => {
    const windowHeight = window.innerHeight;
    for (let i = 0; i < revealElements.length; i++) {
        const elementTop = revealElements[i].getBoundingClientRect().top;
        const elementVisible = 100; // Distância do fundo da tela para o elemento aparecer

        if (elementTop < windowHeight - elementVisible) {
            revealElements[i].classList.add('active');
        } else {
            // Opcional: remover a classe para re-animar ao rolar para cima
            // revealElements[i].classList.remove('active');
        }
    }
};

window.addEventListener('scroll', revealOnScroll);
revealOnScroll(); // Para verificar elementos já visíveis no carregamento

// Bônus: Mudar a cor do header ao rolar
const header = document.querySelector('header');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        header.style.backgroundColor = 'rgba(18, 18, 18, 0.8)';
        header.style.backdropFilter = 'blur(5px)';
    } else {
        header.style.backgroundColor = 'transparent';
        header.style.backdropFilter = 'none';
    }
});