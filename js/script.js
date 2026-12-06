// Registra o plugin ScrollTrigger no GSAP
gsap.registerPlugin(ScrollTrigger);

// =========================================================================
// 1. MENU QUE SOME AO ROLAR
// =========================================================================
const menu = document.getElementById('menu');

window.addEventListener('scroll', () => {
    // Se rolou mais de 50px, adiciona a classe para esconder o menu
    if (window.scrollY > 50) {
        menu.classList.add('menu-rolado');
    } else {
        menu.classList.remove('menu-rolado');
    }
});

// =========================================================================
// 2. BLOCOS QUE APARECEM AO ROLAR (FADE IN + SLIDE UP)
// =========================================================================
const elementosAparecer = document.querySelectorAll('.aparecer');

const observador = new IntersectionObserver((entradas) => {
    entradas.forEach(entrada => {
        if (entrada.isIntersecting) {
            entrada.target.classList.add('visivel');
        }
    });
}, {
    threshold: 0.2 // Dispara quando 20% do elemento estiver visível na tela
});

elementosAparecer.forEach(elemento => observador.observe(elemento));

// =========================================================================
// 3. VÍDEO DA CAPA CONTROLADO PELO SCROLL (EFEITO SCRUBBER)
// =========================================================================
const videoCapa = document.querySelector('.capa-video');
const capaConteudo = document.querySelector('.capa-conteudo');
const capaBarra = document.querySelector('.capa-barra');
const capaSeta = document.querySelector('.capa-seta');

// Garante que os metadados do vídeo carregaram para calcular a duração exata
videoCapa.addEventListener('loadedmetadata', () => {
    // Linha do tempo GSAP para a animação da capa
    const tlCapa = gsap.timeline({
        scrollTrigger: {
            trigger: '.capa',
            start: 'top top',
            end: '+=200%', // Define a distância do scroll para completar a animação
            scrub: 1,      // Suaviza a transição conforme o scroll do usuário
            pin: true      // Trava a capa na tela enquanto o vídeo é reproduzido
        }
    });

    // Passo A: Esconde os elementos visuais (imagem/caixa, barra e seta) e revela o vídeo
    tlCapa.to([capaConteudo, capaBarra, capaSeta], {
        opacity: 0,
        y: -30,
        duration: 0.5,
        ease: 'power1.out'
    }, 0);

    tlCapa.to(videoCapa, {
        opacity: 1,
        duration: 0.5,
        ease: 'power1.out'
    }, 0);

    // Passo B: Avança o tempo do vídeo proporcionalmente ao scroll
    tlCapa.to(videoCapa, {
        currentTime: videoCapa.duration || 1,
        ease: 'none',
        duration: 2
    }, 0.5);
});