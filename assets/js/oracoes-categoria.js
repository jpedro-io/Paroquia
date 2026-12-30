// Orações - Navegação por categoria, busca e detalhe (11 categorias)

document.addEventListener('DOMContentLoaded', () => {
  const cards = document.querySelectorAll('.categoria-card');
  const listaSection = document.getElementById('lista-oracoes');
  const categoriaCardsSection = document.querySelector('.grade-categorias');
  const tituloLista = document.getElementById('titulo-categoria');
  const contador = document.getElementById('contador-categoria');
  const grade = document.getElementById('grade-oracoes');
  const paginacao = document.getElementById('paginacao');
  const buscaInput = document.getElementById('busca-oracao-lista');
  const heroListagem = document.getElementById('oracoes-hero');
  const secaoCategorias = document.getElementById('categorias');

  if (!cards || !listaSection || !grade) return;

  let paginaAtual = 1;
  const limitePorPagina = 12;
  let categoriaAtual = null;
  let nomeExibicaoAtual = null;
  let buscaAtual = null;

  // Detecta parâmetros na URL
  const urlParams = new URLSearchParams(window.location.search);
  const buscaUrl = urlParams.get('busca');
  const categoriaUrl = urlParams.get('categoria');

  if (buscaUrl && buscaInput) {
    buscaInput.value = buscaUrl;
    carregarBusca(buscaUrl, 1);
    return;
  }

  if (categoriaUrl) {
    carregarCategoria(categoriaUrl, categoriaUrl, 1);
    return;
  }


  function montarLinha(o, idx) {
    const pos = String((paginaAtual - 1) * limitePorPagina + idx + 1).padStart(2, '0');
    const trecho = escapeHtml((o.texto || '').replace(/\s+/g, ' ').substring(0, 160));
    return `<article class="oracao-card oracao-linha" data-id="${o.id}" data-categoria="${escapeHtml(o.categoria || '')}">
      <span class="num">${pos}</span>
      <span class="miolo"><h3 class="oracao-titulo">${escapeHtml(o.titulo)}</h3><p class="oracao-trecho">${trecho}${o.texto && o.texto.length > 160 ? '…' : ''}</p></span>
      <span class="meta-or">${o.idioma === 'latim' ? '<span class="badge-or badge-latim meta-idioma">Latim</span>' : ''}${o.status_editorial === 'pendente_verificacao' ? '<span class="badge-or badge-pendente meta-status">Em preparação</span>' : ''}<span class="seta-linha"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg></span></span>
    </article>`;
  }

  function atualizarHeroCategoria(valor, nomeExibicao) {
    let fonte = null;
    document.querySelectorAll('.side-glass a[data-categoria]').forEach((a) => {
      const ativo = a.getAttribute('data-categoria') === valor;
      a.classList.toggle('on', ativo);
      if (ativo) fonte = a;
    });
    const tituloEl = document.getElementById('cat-hero-titulo');
    if (tituloEl) tituloEl.textContent = nomeExibicao;
    const atualEl = document.getElementById('cat-hero-atual');
    if (atualEl) atualEl.textContent = nomeExibicao;
    const descEl = document.getElementById('cat-hero-desc');
    if (descEl && fonte && fonte.dataset.desc) descEl.textContent = fonte.dataset.desc;
    const img = fonte && fonte.dataset.imagem;
    if (img) {
      const heroImg = document.getElementById('cat-hero-img');
      if (heroImg) heroImg.src = img;
      const heroBg = document.getElementById('cat-hero-bg');
      if (heroBg) heroBg.style.backgroundImage = `url('${img}')`;
      const posicao = fonte && fonte.dataset.posicao;
      if (posicao) {
        if (heroBg) heroBg.style.backgroundPosition = posicao;
        if (heroImg) heroImg.style.objectPosition = posicao;
      }
    }
  }

  function mostrarLista() {
    if (heroListagem) heroListagem.style.display = 'none';
    if (secaoCategorias) secaoCategorias.style.display = 'none';
  }

  async function carregarCategoria(valor, nomeExibicao, pagina = 1) {
    categoriaAtual = valor;
    buscaAtual = null;
    nomeExibicaoAtual = nomeExibicao;
    paginaAtual = pagina;

    if (tituloLista) tituloLista.textContent = nomeExibicao;
    mostrarLista();
    atualizarHeroCategoria(valor, nomeExibicao);
    listaSection.style.display = 'block';
    if (categoriaCardsSection) categoriaCardsSection.style.display = 'none';
    listaSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    grade.innerHTML = '<div class="estado-carregando"><p>Carregando orações...</p></div>';
    if (contador) contador.textContent = '';
    if (paginacao) paginacao.innerHTML = '';

    const params = new URLSearchParams();
    if (categoriaAtual) params.set('categoria', categoriaAtual);
    params.set('limite', limitePorPagina);
    params.set('pagina', pagina);

    try {
      const resposta = await fetch(`/api/oracoes?${params.toString()}`);
      const dados = await resposta.json();

      if (!dados.sucesso) {
        grade.innerHTML = '<div class="estado-erro"><p>Erro ao carregar orações desta categoria.</p></div>';
        return;
      }

      const itens = dados.dados || [];
      const pag = dados.paginacao || {};

      if (contador) {
        contador.textContent = `${pag.total || 0} Orações · Página ${paginaAtual} de ${pag.total_paginas || 1}`;
      }
      const heroCount = document.getElementById('cat-hero-count');
      if (heroCount) heroCount.textContent = pag.total || 0;

      if (itens.length === 0) {
        grade.innerHTML = '<div class="estado-vazio"><p>Nenhuma oração encontrada nesta categoria.</p></div>';
        return;
      }

      grade.innerHTML = itens.map((o, idx) => montarLinha(o, idx)).join('');

      grade.querySelectorAll('.oracao-card').forEach(card => {
        card.addEventListener('click', () => {
          const id = card.getAttribute('data-id');
          window.location.href = `/oracoes?id=${id}`;
        });
      });

      renderizarPaginacao(pag);
    } catch (e) {
      grade.innerHTML = '<div class="estado-erro"><p>Erro ao carregar orações desta categoria.</p></div>';
    }
  }

  async function carregarBusca(termo, pagina = 1) {
    buscaAtual = termo;
    categoriaAtual = null;
    nomeExibicaoAtual = `Busca: "${termo}"`;
    paginaAtual = pagina;

    if (tituloLista) tituloLista.textContent = nomeExibicaoAtual;
    mostrarLista();
    atualizarHeroCategoria(null, nomeExibicaoAtual);
    listaSection.style.display = 'block';
    if (categoriaCardsSection) categoriaCardsSection.style.display = 'none';
    listaSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    grade.innerHTML = '<div class="estado-carregando"><p>Buscando orações...</p></div>';
    if (contador) contador.textContent = '';
    if (paginacao) paginacao.innerHTML = '';

    const params = new URLSearchParams();
    params.set('busca', termo);
    params.set('limite', limitePorPagina);
    params.set('pagina', pagina);

    try {
      const resposta = await fetch(`/api/oracoes?${params.toString()}`);
      const dados = await resposta.json();

      if (!dados.sucesso) {
        grade.innerHTML = '<div class="estado-erro"><p>Erro ao buscar orações.</p></div>';
        return;
      }

      const itens = dados.dados || [];
      const pag = dados.paginacao || {};

      if (contador) {
        const total = pag.total || 0;
        const plural = total !== 1 ? 's' : '';
        contador.textContent = `${total} oração${plural} encontrada${plural}`;
      }
      const heroCountB = document.getElementById('cat-hero-count');
      if (heroCountB) heroCountB.textContent = pag.total || 0;

      if (itens.length === 0) {
        grade.innerHTML = '<div class="estado-vazio"><p>Nenhuma oração encontrada com esse termo.</p></div>';
        return;
      }

      grade.innerHTML = itens.map((o, idx) => montarLinha(o, idx)).join('');

      grade.querySelectorAll('.oracao-card').forEach(card => {
        card.addEventListener('click', () => {
          const id = card.getAttribute('data-id');
          window.location.href = `/oracoes?id=${id}`;
        });
      });

      renderizarPaginacao(pag);
    } catch (e) {
      grade.innerHTML = '<div class="estado-erro"><p>Erro ao buscar orações.</p></div>';
    }
  }

  function renderizarPaginacao(pag) {
    if (!paginacao) return;
    const totalPaginas = pag.total_paginas || 1;
    if (totalPaginas <= 1) {
      paginacao.innerHTML = '';
      return;
    }

    let html = `<p class="info-paginacao">Página ${paginaAtual} de ${totalPaginas}</p> `;
    if (paginaAtual > 1) {
      html += `<button class="botao-paginacao botao-anterior" data-pagina="${paginaAtual - 1}">← Anterior</button> `;
    }
    if (paginaAtual < totalPaginas) {
      html += `<button class="botao-paginacao botao-proxima" data-pagina="${paginaAtual + 1}">Próxima →</button>`;
    }
    paginacao.innerHTML = html;

    paginacao.querySelectorAll('.botao-paginacao').forEach(btn => {
      btn.addEventListener('click', () => {
        const p = parseInt(btn.getAttribute('data-pagina'));
        if (buscaAtual) {
          carregarBusca(buscaAtual, p);
        } else {
          carregarCategoria(categoriaAtual, nomeExibicaoAtual, p);
        }
      });
    });
  }

  function voltarCategorias() {
    listaSection.style.display = 'none';
    if (heroListagem) heroListagem.style.display = '';
    if (secaoCategorias) secaoCategorias.style.display = '';
    if (categoriaCardsSection) categoriaCardsSection.style.display = 'grid';
    if (contador) contador.textContent = '';
    if (grade) grade.innerHTML = '';
    if (paginacao) paginacao.innerHTML = '';
    categoriaAtual = null;
    buscaAtual = null;
    paginaAtual = 1;
  }

  cards.forEach(card => {
    card.addEventListener('click', () => {
      const cat = card.getAttribute('data-categoria');
      const nome = card.querySelector('.categoria-nome')?.textContent || cat;
      carregarCategoria(cat, nome);
    });
  });

  document.addEventListener('click', (e) => {
    if (e.target.classList.contains('botao-voltar-categorias')) {
      e.preventDefault();
      voltarCategorias();
    }
  });

  if (buscaInput) {
    buscaInput.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        const termo = buscaInput.value.trim();
        if (termo) {
          window.location.href = `/oracoes?busca=${encodeURIComponent(termo)}`;
        }
      }
    });
  }

  function escapeHtml(texto) {
    if (!texto) return '';
    const div = document.createElement('div');
    div.textContent = texto;
    return div.innerHTML;
  }
});
