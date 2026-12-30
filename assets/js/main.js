// JavaScript principal - Paróquia Nossa Senhora do Carmo

function inicializar() {
  initMenuMobile();
  initParallax();
  initScrollReveal();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', inicializar);
} else {
  // DOM já pronto (script carregado no rodapé): executa imediatamente
  inicializar();
}

function initParallax() {
  const layers = document.querySelectorAll('[data-parallax]');
  if (!layers.length) return;

  let ticking = false;

  const update = () => {
    const scroll = window.scrollY || window.pageYOffset;
    layers.forEach((layer) => {
      const speed = parseFloat(layer.getAttribute('data-parallax-speed') || '0.4');
      const y = -(scroll * speed * 0.35);
      layer.style.transform = `translateY(${y}px)`;
    });
    ticking = false;
  };

  window.addEventListener('scroll', () => {
    if (!ticking) {
      window.requestAnimationFrame(update);
      ticking = true;
    }
  });

  update();
}

function initScrollReveal() {
  const blocks = document.querySelectorAll('.scroll-reveal');
  blocks.forEach((block) => {
    revealBlock(block);
  });

  // MutationObserver: detecta elementos injetados dinamicamente (via innerHTML)
  // e aplica scroll-reveal para que botões e conteúdo não fiquem invisíveis (opacity: 0).
  // Usamos um conjunto de "já processados" para evitar duplicatas e conflitos com revelarContainer().
  const processed = new Set();

  const mutObserver = new MutationObserver((mutations) => {
    for (const mutation of mutations) {
      for (const node of mutation.addedNodes) {
        if (node.nodeType !== 1) continue;
        const el = node;

        // Evitar processar o mesmo elemento duas vezes
        if (processed.has(el)) continue;

        if (el.classList && el.classList.contains('scroll-reveal') && !el.classList.contains('revealed')) {
          revealBlock(el);
          processed.add(el);
        }
        const internos = el.querySelectorAll ? el.querySelectorAll('.scroll-reveal-item') : [];
        internos.forEach((item) => {
          if (item.classList && !item.classList.contains('revealed') && !processed.has(item)) {
            item.classList.add('revealed');
            processed.add(item);
          }
        });
      }
    }
  });

  mutObserver.observe(document.body, { childList: true, subtree: true });
}

function revealBlock(block) {
  // Adiciona classe de animação de entrada para o bloco
  block.classList.add('anim-entrada');

  // Todos os títulos, imagens e textos dentro da seção aparecem um por um, com stagger
  const items = block.querySelectorAll('h1, h2, h3, h4, p, img, .botao, .atalho, .linha, .texto-longo');
  items.forEach((item, i) => {
    item.classList.add('scroll-reveal-item');
    // Animação de entrada com stagger usando variável CSS
    item.style.setProperty('--delay-index', i);
    item.style.transitionDelay = 'calc(var(--delay-index) * 0.08s)';
    // Adiciona classe para trigger the animation
    item.classList.add('revealed');
  });
}

function initMenuMobile() {
  const botao = document.getElementById('botao-menu-mobile');
  const navegacao = document.getElementById('navegacao-principal');
  const fundo = document.getElementById('fundo-menu-mobile');
  const fechar = document.getElementById('botao-fechar-menu');

  if (!botao || !navegacao) return;

  const fecharMenu = () => {
    navegacao.classList.remove('aberto');
    navegacao.style.removeProperty('display');
    document.body.classList.remove('menu-mobile-aberto');
    botao.setAttribute('aria-expanded', 'false');
  };

  const abrirMenu = () => {
    navegacao.classList.add('aberto');
    navegacao.style.display = 'flex';
    document.body.classList.add('menu-mobile-aberto');
    botao.setAttribute('aria-expanded', 'true');
  };

  botao.addEventListener('click', () => {
    if (navegacao.classList.contains('aberto')) fecharMenu();
    else abrirMenu();
  });

  if (fechar) {
    fechar.addEventListener('click', (e) => {
      e.stopPropagation();
      fecharMenu();
    });
  }

  fundo?.addEventListener('click', fecharMenu);

  // Fecha o menu ao clicar em um link
  const links = navegacao.querySelectorAll('.lista-navegacao a');
  links.forEach((link) => {
    link.addEventListener('click', fecharMenu);
  });

  // Fecha o menu ao clicar fora
  document.addEventListener('click', (event) => {
    if (!botao.contains(event.target) && !navegacao.contains(event.target)) {
      fecharMenu();
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') fecharMenu();
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth > 768) fecharMenu();
  });
}