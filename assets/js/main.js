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
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const heroBg = document.querySelector('.hero-bg');
  const hero = document.querySelector('.hero');
  // Orbes decorativos das seções: cada um se move numa velocidade (fator por índice)
  const orbs = Array.from(document.querySelectorAll('.orb')).map((el, i) => ({
    el,
    fator: 0.07 + (i % 3) * 0.035,
  }));
  const layers = Array.from(document.querySelectorAll('[data-parallax]'));
  if (!heroBg && !orbs.length && !layers.length) return;

  let ticking = false;

  const update = () => {
    const scroll = window.scrollY || window.pageYOffset;
    const vh = window.innerHeight;

    // Fundo do hero: desloca mais devagar que a rolagem (sensação de profundidade)
    if (heroBg && hero) {
      const altura = hero.offsetHeight || vh;
      const progresso = Math.min(Math.max(scroll / altura, 0), 1);
      heroBg.style.transform = `translateY(${(progresso * 84).toFixed(1)}px) scale(1.1)`;
    }

    // Orbes: velocidade diferente conforme a posição na tela
    orbs.forEach(({ el, fator }) => {
      const r = el.getBoundingClientRect();
      if (r.bottom < -120 || r.top > vh + 120) return;
      const delta = (r.top + r.height / 2 - vh / 2) * -fator;
      const limitado = Math.max(-100, Math.min(100, delta));
      el.style.transform = `translateY(${limitado.toFixed(1)}px)`;
    });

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
  }, { passive: true });

  update();
}

function initScrollReveal() {
  const reduzMovimento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Blocos: os que já têm .scroll-reveal + todas as seções do site público e o rodapé
  const blocos = new Set(document.querySelectorAll('.scroll-reveal'));
  if (!document.body.classList.contains('pagina-gestao')) {
    document.querySelectorAll('main section, footer').forEach((el) => blocos.add(el));
  }

  const seletorItens = 'h1, h2, h3, h4, p, img, .botao, .btn, .atalho, .linha, .texto-longo, .scroll-hint, .mini-card, .card-sec, .tile, .agenda-dia, .stats-card, .rel-card, .art-card, .cat-card';

  function preparar(block) {
    if (block.dataset.revealPreparado) return;
    block.dataset.revealPreparado = '1';
    block.classList.add('scroll-reveal');
    const candidatos = Array.from(block.querySelectorAll(seletorItens)).filter((item) => {
      const dono = item.closest('.scroll-reveal');
      return !dono || dono === block;
    });
    // Cartão como unidade: se um item está dentro de outro item, anima só o de fora
    const itens = candidatos.filter((item) => !candidatos.some((outro) => outro !== item && outro.contains(item)));
    itens.forEach((item, i) => {
      item.classList.add('scroll-reveal-item');
      item.style.setProperty('--delay-index', Math.min(i, 6));
      // Atraso e duração diferentes por elemento (os últimos esperam no máximo 420ms)
      item.style.transitionDelay = (Math.min(i * 110, 660) / 1000) + 's';
      item.style.transitionDuration = (0.85 + (i % 3) * 0.18) + 's';
      item.style.setProperty('--reveal-y', (30 + (i % 3) * 10) + 'px');
    });
  }

  function revelar(block) {
    block.classList.add('revealed');
    block.querySelectorAll('.scroll-reveal-item').forEach((item) => {
      const dono = item.closest('.scroll-reveal');
      if (!dono || dono === block) item.classList.add('revealed');
    });
    // Libera o atraso/duração inline para hovers responderem na hora depois da entrada
    window.setTimeout(() => {
      block.querySelectorAll('.scroll-reveal-item').forEach((item) => {
        item.style.transitionDelay = '';
        item.style.transitionDuration = '';
      });
    }, 2400);
  }

  blocos.forEach(preparar);

  // Revela só depois de o estado escondido ter sido pintado uma vez;
  // sem isso, o navegador pula a transição dos blocos que já nascem visíveis (hero).
  function revelarAposPintar(block) {
    void block.offsetHeight;
    window.setTimeout(() => {
      window.requestAnimationFrame(() => window.requestAnimationFrame(() => revelar(block)));
    }, 60);
  }

  if (reduzMovimento || !('IntersectionObserver' in window)) {
    // Mesmo com "reduzir movimento": aparece com fade suave (o CSS remove o deslocamento)
    blocos.forEach(revelarAposPintar);
  } else {
    const observador = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          revelarAposPintar(entry.target);
          observador.unobserve(entry.target);
        }
      });
    }, { threshold: 0, rootMargin: '0px 0px -18% 0px' });
    blocos.forEach((block) => observador.observe(block));
  }

  // Conteúdo injetado dinamicamente (ex.: Liturgia do Dia) aparece na hora, sem ficar invisível
  const mutObserver = new MutationObserver((mutations) => {
    for (const mutation of mutations) {
      for (const node of mutation.addedNodes) {
        if (node.nodeType !== 1) continue;
        const el = node;
        if (el.classList && el.classList.contains('scroll-reveal-item') && !el.classList.contains('revealed')) {
          el.classList.add('revealed');
        }
        (el.querySelectorAll ? el.querySelectorAll('.scroll-reveal-item') : []).forEach((item) => {
          if (!item.classList.contains('revealed')) item.classList.add('revealed');
        });
      }
    }
  });
  mutObserver.observe(document.body, { childList: true, subtree: true });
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