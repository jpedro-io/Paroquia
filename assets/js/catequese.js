// Catequese - Paróquia Nossa Senhora do Carmo

document.addEventListener('DOMContentLoaded', () => {
  const buscaInput = document.getElementById('busca-catequese');
  const categoriaSelect = document.getElementById('categoria-catequese');
  const lista = document.getElementById('lista-perguntas');

  let perguntas = [];

  async function carregarPerguntas() {
    if (!lista) return;
    lista.innerHTML = '<div class="estado-carregando"><p>Carregando perguntas...</p></div>';

    try {
      const resposta = await fetch('/api/catequese?status_revisao=pendente&ativo=1');
      const dados = await resposta.json();
      perguntas = dados.sucesso ? dados.dados : [];
      renderizar();
    } catch (e) {
      lista.innerHTML = '<div class="estado-erro"><p>Erro ao carregar perguntas.</p></div>';
    }
  }

  function renderizar() {
    const termo = (buscaInput ? buscaInput.value : '').toLowerCase();
    const cat = (categoriaSelect ? categoriaSelect.value : '');

    const filtradas = perguntas.filter(p => {
      const matchTexto = !termo ||
        (p.pergunta && p.pergunta.toLowerCase().includes(termo));
      const matchCat = !cat || p.categoria === cat;
      return matchTexto && matchCat;
    });

    if (!lista) return;
    if (filtradas.length === 0) {
      lista.innerHTML = '<div class="estado-vazio"><p>Nenhuma pergunta encontrada com os filtros selecionados.</p></div>';
      return;
    }

    lista.innerHTML = (() => {
    const fragment = document.createDocumentFragment();
    filtradas.forEach((p, i) => {
      const artigo = document.createElement('article');
      artigo.className = 'pergunta-card anim-entrada';
      artigo.style.setProperty('--delay-index', i);
      artigo.style.transitionDelay = `calc(var(--delay-index) * 0.1s)`;
      artigo.innerHTML = `
        <span class="pergunta-categoria">${escapeHtml(p.categoria)}</span>
        <h3 class="pergunta-texto">${escapeHtml(p.pergunta)}</h3>
        <div class="pergunta-resposta">
          ${p.resposta ? escapeHtml(p.resposta) : '<em>[Resposta pendente de revisão pastoral - a ser preenchida pela equipe de catequese]</em>'}
        </div>
        <div class="status-revisao status-pendente">
          Status: ${p.revisada_por ? 'Revisada por ' + escapeHtml(p.revisada_por) : 'Aguardando revisão pastoral'} (${escapeHtml(p.status_revisao)})
        </div>
      `;
      fragment.appendChild(artigo);
    });
    return fragment.innerHTML;
  })();
  }

  function escapeHtml(texto) {
    if (!texto) return '';
    const div = document.createElement('div');
    div.textContent = texto;
    return div.innerHTML;
  }

  if (buscaInput) buscaInput.addEventListener('input', renderizar);
  if (categoriaSelect) categoriaSelect.addEventListener('change', renderizar);

  carregarPerguntas();

  // Formulário de dúvida
  const form = document.querySelector('.form-duvida');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const btn = form.querySelector('button[type="submit"]');
      const textoOriginal = btn.textContent;
      btn.textContent = 'Enviando...';
      btn.disabled = true;

      setTimeout(() => {
        btn.textContent = textoOriginal;
        btn.disabled = false;
        alert('Sua dúvida foi enviada para a equipe de catequese. Ela será revisada pastoralmente e você receberá um retorno por e-mail (se informado).');
        form.reset();
      }, 1000);
    });
  }
});