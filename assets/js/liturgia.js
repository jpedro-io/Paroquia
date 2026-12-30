// Liturgia - Paróquia Nossa Senhora do Carmo

document.addEventListener('DOMContentLoaded', () => {
  const container = document.getElementById('celebracao-container');

  if (!container) return;

  async function consultarLiturgia() {
    container.innerHTML = '<div class="estado-carregando"><p>Consultando liturgia do dia...</p></div>';

    try {
      const resposta = await fetch('/api/liturgia');

      if (!resposta.ok) {
        renderizarErro(`Erro HTTP ${resposta.status} ao consultar o serviço de liturgia.`);
        return;
      }

      let dados;
      try {
        dados = await resposta.json();
      } catch (e) {
        renderizarErro('Resposta do serviço de liturgia inválida.');
        return;
      }

      if (!dados || !dados.sucesso) {
        renderizarErro(dados && dados.erro ? dados.erro : 'Não foi possível carregar a liturgia do dia.');
        return;
      }

      renderizarCelebracao(dados.dados, dados.fonte);
    } catch (e) {
      renderizarErro('Erro ao conectar com o serviço de liturgia.');
    }
  }

  function renderizarErro(mensagem) {
    container.innerHTML = `
      <div class="estado-erro">
        <p>${escapeHtml(mensagem)}</p>
        <button class="botao botao-secundario botao-tentar-novamente">Tentar novamente</button>
      </div>
    `;
    const btn = document.querySelector('.botao-tentar-novamente');
    if (btn) btn.addEventListener('click', consultarLiturgia);
    revelarContainer();
  }

  function renderizarCelebracao(d, fonte) {
    const corClasse = d.corClasse || 'cor-desconhecida';
    const corTexto = d.cor || '—';
    const dataExibicao = d.data ? escapeHtml(d.data) : '';

    let html = '';

    // ===== 1. Cabeçalho: data, celebração, selo da cor litúrgica =====
    html += `
      <div class="cabecalho-celebracao ${corClasse}">
        ${dataExibicao ? `<p class="data-celebracao">${escapeHtml(dataExibicao)}</p>` : ''}
        <h2 class="nome-celebracao">${escapeHtml(d.liturgia || 'Liturgia do Dia')}</h2>
        <div class="selo-cor-liturgica ${corClasse}">
          <span class="cor-indicador"></span>
          <span>Cor litúrgica: ${escapeHtml(corTexto)}</span>
        </div>
      </div>
    `;

    // Separador após cabeçalho
    html += separador(corClasse);

    // ===== Seção principal: Liturgia da Palavra =====
    const palavraItens = [];
    if (d.primeiraLeitura) palavraItens.push({ tipo: '1ª Leitura', dados: d.primeiraLeitura });
    if (d.salmo) palavraItens.push({ tipo: 'Salmo Responsorial', dados: d.salmo, ehSalmo: true });
    if (d.segundaLeitura) palavraItens.push({ tipo: '2ª Leitura', dados: d.segundaLeitura });
    if (d.evangelho) palavraItens.push({ tipo: 'Evangelho', dados: d.evangelho });

    if (palavraItens.length > 0) {
      html += `<section class="liturgia-palavra ${corClasse}">`;

      palavraItens.forEach((item, i) => {
        const dado = item.dados;
        html += `<div class="leitura-cartao ${corClasse} ${item.ehSalmo ? 'salmo-cartao' : ''}">`;
        html += `<span class="etiqueta-leitura">${escapeHtml(item.tipo)}</span>`;

        if (dado.titulo) {
          html += `<h3 class="referencia-leitura">${escapeHtml(dado.titulo)}</h3>`;
        }
        if (dado.referencia) {
          html += `<p class="referencia-leitura referencia-subtil">${escapeHtml(dado.referencia)}</p>`;
        }
        if (item.ehSalmo && dado.refrao) {
          html += `<p class="refrao-salmo"><em>${escapeHtml(dado.refrao)}</em></p>`;
        }
        if (dado.texto) {
          html += `<div class="texto-leitura">${escapeHtml(dado.texto)}</div>`;
        }

        html += `</div>`;
        if (i < palavraItens.length - 1) {
          html += separadorPequeno();
        }
      });

      html += `</section>`;
    }
    const soCabecalho = html.trim() === `
      <div class="cabecalho-celebracao ${corClasse}">
        ${dataExibicao ? `<p class="data-celebracao">${escapeHtml(dataExibicao)}</p>` : ''}
        <h2 class="nome-celebracao">${escapeHtml(d.liturgia || 'Liturgia do Dia')}</h2>
        <div class="selo-cor-liturgica ${corClasse}">
          <span class="cor-indicador"></span>
          <span>Cor litúrgica: ${escapeHtml(corTexto)}</span>
        </div>
      </div>
    `.trim();

    if (soCabecalho) {
      html = `
        <div class="estado-vazio">
          <p>A liturgia de hoje não contém leituras disponíveis no momento.</p>
        </div>
      `;
    }

    // Fonte
    html += `<p class="fonte-celebracao">Fonte: ${escapeHtml(fonte || 'API Liturgia — liturgia.up.railway.app')}</p>`;

    container.innerHTML = html;
    revelarContainer();
  }

  function revelarContainer() {
    // Selecionar blocos de revelação que já existem no container
    const blocos = container.querySelectorAll('.scroll-reveal');
    blocos.forEach((bloco) => {
      if (bloco.classList) bloco.classList.add('revealed');
    });

    // Selecionar todos os elementos de texto e interfaces dentro do container
    const itens = container.querySelectorAll('h1, h2, h3, h4, p, img, .botao, .atalho, .linha, .texto-longo');
    itens.forEach((item, i) => {
      // Evitar erros se item não tiver classList
      if (item.classList) {
        item.classList.add('scroll-reveal-item');
        item.style.transitionDelay = (i * 0.08) + 's';
      }
      // Adicionar classe revealed com pequeno delay para stagger effect
      setTimeout(() => {
        if (item.classList) item.classList.add('revealed');
      }, i * 80);
    });
  }

  function separador(corClasse = 'cor-desconhecida') {
    return `
      <div class="separador-celebracao ${corClasse}">
        <span class="separador-losango"></span>
      </div>
    `;
  }

  function separadorPequeno(corClasse = 'cor-desconhecida') {
    return `
      <div class="separador-pequeno ${corClasse}">
        <span class="separador-losango"></span>
      </div>
    `;
  }

  function escapeHtml(texto) {
    if (!texto) return '';
    const div = document.createElement('div');
    div.textContent = texto;
    return div.innerHTML;
  }

  consultarLiturgia();
});
