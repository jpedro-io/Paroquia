// Orações - Navegação por categoria, busca e detalhe (11 categorias)

document.addEventListener('DOMContentLoaded', () => {
  const cards = document.querySelectorAll('.categoria-card');
  const listaSection = document.getElementById('lista-oracoes');
  const categoriaCardsSection = document.querySelector('.grade-categorias');
  const tituloLista = document.getElementById('titulo-categoria');
  const contador = document.getElementById('contador-categoria');
  const grade = document.getElementById('grade-oracoes');
  const paginacao = document.getElementById('paginacao');
  const buscaInput = document.getElementById('busca-oracao');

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

  async function carregarCategoria(valor, nomeExibicao, pagina = 1) {
    categoriaAtual = valor;
    buscaAtual = null;
    nomeExibicaoAtual = nomeExibicao;
    paginaAtual = pagina;

    if (tituloLista) tituloLista.textContent = nomeExibicao;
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
        contador.textContent = `${pag.total || 0} Orações`;
      }

      if (itens.length === 0) {
        grade.innerHTML = '<div class="estado-vazio"><p>Nenhuma oração encontrada nesta categoria.</p></div>';
        return;
      }

      grade.innerHTML = itens.map(o => `
        <article class="oracao-card" data-id="${o.id}" data-categoria="${escapeHtml(o.categoria || '')}">
          <h3 class="oracao-titulo">${escapeHtml(o.titulo)}</h3>
          <div class="oracao-categoria">${escapeHtml(o.categoria)}</div>
          <div class="oracao-trecho">${escapeHtml((o.texto || '').substring(0, 200))}${o.texto && o.texto.length > 200 ? '…' : ''}</div>
          <div class="oracao-meta">
            ${o.status_editorial === 'pendente_verificacao' ? '<span class="meta-status"><strong>Texto em preparação</strong></span>' : ''}
            ${o.idioma === 'latim' ? '<span class="meta-idioma"><strong>Latim</strong></span>' : ''}
          </div>
        </article>
      `).join('');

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

      if (itens.length === 0) {
        grade.innerHTML = '<div class="estado-vazio"><p>Nenhuma oração encontrada com esse termo.</p></div>';
        return;
      }

      grade.innerHTML = itens.map(o => `
        <article class="oracao-card" data-id="${o.id}" data-categoria="${escapeHtml(o.categoria || '')}">
          <h3 class="oracao-titulo">${escapeHtml(o.titulo)}</h3>
          <div class="oracao-categoria">${escapeHtml(o.categoria)}</div>
          <div class="oracao-trecho">${escapeHtml((o.texto || '').substring(0, 200))}${o.texto && o.texto.length > 200 ? '…' : ''}</div>
          <div class="oracao-meta">
            ${o.status_editorial === 'pendente_verificacao' ? '<span class="meta-status"><strong>Texto em preparação</strong></span>' : ''}
            ${o.idioma === 'latim' ? '<span class="meta-idioma"><strong>Latim</strong></span>' : ''}
          </div>
        </article>
      `).join('');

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
      html += `<button class="botao-paginacao" data-pagina="${paginaAtual - 1}">← Anterior</button> `;
    }
    if (paginaAtual < totalPaginas) {
      html += `<button class="botao-paginacao" data-pagina="${paginaAtual + 1}">Próxima →</button>`;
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
