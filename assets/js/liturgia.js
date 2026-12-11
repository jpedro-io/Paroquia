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

    // ===== 2. Antífona de Entrada =====
    if (d.antifonas && d.antifonas.entrada) {
      html += `
        <div class="parte-celebracao">
          <span class="etiqueta-parte">Antífona de Entrada</span>
          <div class="texto-parte">${escapeHtml(d.antifonas.entrada)}</div>
        </div>
      `;
      html += separador(corClasse);
    }

    // ===== 3. Oração do Dia / Coleta =====
    if (d.dia) {
      html += `
        <div class="parte-celebracao">
          <span class="etiqueta-parte">Oração do Dia / Coleta</span>
          <div class="texto-parte">${escapeHtml(d.dia)}</div>
        </div>
      `;
      html += separador();
    }

    // ===== 4. Seção principal: Liturgia da Palavra =====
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
      html += separador(corClasse);
    }
    const eucaristicaItens = [];
    if (d.oferendas) eucaristicaItens.push({ tipo: 'Oração sobre as Oferendas', texto: d.oferendas });
    if (d.antifonas && d.antifonas.comunhao) eucaristicaItens.push({ tipo: 'Antífona da Comunhão', texto: d.antifonas.comunhao });
    if (d.comunhao) eucaristicaItens.push({ tipo: 'Oração depois da Comunhão', texto: d.comunhao });

    if (eucaristicaItens.length > 0) {
      html += `<section class="liturgia-eucaristica ${corClasse}">`;
      html += `<h2 class="titulo-secao-eucaristica">Liturgia Eucarística</h2>`;

      eucaristicaItens.forEach((item, i) => {
        html += `<div class="parte-celebracao">`;
        html += `<span class="etiqueta-parte">${escapeHtml(item.tipo)}</span>`;
        html += `<div class="texto-parte">${escapeHtml(item.texto)}</div>`;
        html += `</div>`;
        if (i < eucaristicaItens.length - 1) {
          html += separadorPequeno(corClasse);
        }
      });

      html += `</section>`;
      html += separador(corClasse);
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
          <p>A liturgia de hoje não contém leituras ou orações disponíveis no momento.</p>
        </div>
      `;
    }

    // Fonte
    html += `<p class="fonte-celebracao">Fonte: ${escapeHtml(fonte || 'API Liturgia — liturgia.up.railway.app')}</p>`;

    container.innerHTML = html;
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
