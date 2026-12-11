// Orações e Novenas - Paróquia Nossa Senhora do Carmo

document.addEventListener('DOMContentLoaded', () => {
  const buscaInput = document.getElementById('busca-oracao');
  const categoriaSelect = document.getElementById('categoria-oracao');
  const botaoLimpar = document.getElementById('botao-limpar-filtro');
  const lista = document.getElementById('lista-oracoes');
  const contador = document.getElementById('contador-oracoes');
  const detalhe = document.getElementById('detalhe-oracao');
  const botaoVoltar = document.getElementById('botao-voltar-indice');
  const conteudoDetalhe = document.getElementById('conteudo-detalhe');

  let oracoes = [];

  async function carregarOracao() {
    if (!lista) return;
    lista.innerHTML = '<div class="estado-carregando"><p>Carregando orações...</p></div>';

    try {
      const resposta = await fetch('/api/oracoes?ativo=1');
      const dados = await resposta.json();
      oracoes = dados.sucesso ? dados.dados : [];
      renderizar();
    } catch (e) {
      lista.innerHTML = '<div class="estado-erro"><p>Erro ao carregar orações.</p></div>';
    }
  }

  function renderizar() {
    const termo = (buscaInput ? buscaInput.value : '').toLowerCase();
    const cat = (categoriaSelect ? categoriaSelect.value : '');

    const filtradas = oracoes.filter(o => {
      const matchTexto = !termo ||
        (o.titulo && o.titulo.toLowerCase().includes(termo)) ||
        (o.texto && o.texto.toLowerCase().includes(termo));
      const matchCat = !cat || o.categoria === cat;
      return matchTexto && matchCat;
    });

    if (contador) {
      contador.textContent = `${filtradas.length} oração${filtradas.length !== 1 ? 's' : ''} encontrada${filtradas.length !== 1 ? 's' : ''}`;
    }

    if (!lista) return;
    if (filtradas.length === 0) {
      lista.innerHTML = '<div class="estado-vazio"><p>Nenhuma oração encontrada com os filtros selecionados.</p></div>';
      return;
    }

    lista.innerHTML = filtradas.map(o => `
      <article class="oracao-card" data-id="${o.id}">
        <h3 class="oracao-titulo">${escapeHtml(o.titulo)}</h3>
        <div class="oracao-categoria">${escapeHtml(o.categoria)}</div>
        <div class="oracao-texto">${escapeHtml(o.texto)}</div>
        <div class="oracao-meta">
          ${o.autoria ? `<span><strong>Autoria:</strong> ${escapeHtml(o.autoria)}</span>` : ''}
          ${o.fonte ? `<span><strong>Fonte:</strong> ${escapeHtml(o.fonte)}</span>` : ''}
          ${o.licenca ? `<span><strong>Licença:</strong> ${escapeHtml(o.licenca)}</span>` : ''}
        </div>
      </article>
    `).join('');

    lista.querySelectorAll('.oracao-card').forEach(card => {
      card.addEventListener('click', () => {
        const id = parseInt(card.getAttribute('data-id'));
        const oracao = oracoes.find(o => o.id === id);
        if (oracao) mostrarDetalhe(oracao);
      });
    });
  }

  function mostrarDetalhe(o) {
    if (!detalhe || !conteudoDetalhe) return;
    conteudoDetalhe.innerHTML = `
      <h2 class="detalhe-titulo">${escapeHtml(o.titulo)}</h2>
      <div class="detalhe-meta">
        <span><strong>Tipo:</strong> ${escapeHtml(o.tipo)}</span>
        <span><strong>Categoria:</strong> ${escapeHtml(o.categoria)}</span>
        ${o.ordem_novena ? `<span><strong>Etapa da novena:</strong> ${escapeHtml(o.ordem_novena)}</span>` : ''}
      </div>
      <div class="detalhe-texto">${escapeHtml(o.texto)}</div>
      <div class="detalhe-fonte">
        ${o.autoria ? `<p><strong>Autoria:</strong> ${escapeHtml(o.autoria)}</p>` : ''}
        ${o.fonte ? `<p><strong>Fonte:</strong> ${escapeHtml(o.fonte)}</p>` : ''}
        ${o.licenca ? `<p><strong>Licença/autorização:</strong> ${escapeHtml(o.licenca)}</p>` : ''}
      </div>
    `;
    lista.style.display = 'none';
    if (contador) contador.style.display = 'none';
    detalhe.style.display = 'block';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function voltarIndice() {
    if (!detalhe || !lista) return;
    detalhe.style.display = 'none';
    lista.style.display = 'grid';
    if (contador) contador.style.display = 'block';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function escapeHtml(texto) {
    if (!texto) return '';
    const div = document.createElement('div');
    div.textContent = texto;
    return div.innerHTML;
  }

  if (buscaInput) buscaInput.addEventListener('input', renderizar);
  if (categoriaSelect) categoriaSelect.addEventListener('change', renderizar);
  if (botaoLimpar) botaoLimpar.addEventListener('click', () => {
    if (buscaInput) buscaInput.value = '';
    if (categoriaSelect) categoriaSelect.value = '';
    renderizar();
  });
  if (botaoVoltar) botaoVoltar.addEventListener('click', voltarIndice);

  carregarOracao();
});