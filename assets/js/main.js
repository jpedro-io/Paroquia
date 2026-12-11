// JavaScript principal - Paróquia Nossa Senhora do Carmo

document.addEventListener('DOMContentLoaded', () => {
  initMenuMobile();
  initParallax();
  initScrollReveal();
});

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
  if (!blocks.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        revealBlock(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });

  blocks.forEach((block) => {
    const rect = block.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.92 && rect.bottom >= 0) {
      revealBlock(block);
    } else {
      observer.observe(block);
    }
  });

  // Fallback: garante que nenhum bloco fique invisível se o observer falhar
  setTimeout(() => {
    blocks.forEach((block) => {
      if (!block.classList.contains('revealed')) {
        revealBlock(block);
      }
    });
  }, 1000);
}

function revealBlock(block) {
  block.classList.add('revealed');

  // Todos os títulos, imagens e textos dentro da seção aparecem um por um, com stagger
  const items = block.querySelectorAll('h1, h2, h3, h4, p, img, .botao, .atalho, .linha, .texto-longo');
  items.forEach((item, i) => {
    item.classList.add('scroll-reveal-item');
    item.style.transitionDelay = (i * 0.08) + 's';
    setTimeout(() => {
      item.classList.add('revealed');
    }, i * 80);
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