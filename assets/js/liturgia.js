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
    // Hero "Hoje na paróquia" em estado de erro (nunca card em branco)
    const hojeNome = document.getElementById('hoje-nome');
    if (hojeNome) hojeNome.textContent = 'Liturgia do Dia';
    const hojeData = document.getElementById('hoje-data');
    if (hojeData) hojeData.textContent = 'Indisponível no momento';
    const hojeRows = document.getElementById('hoje-rows');
    if (hojeRows) hojeRows.innerHTML = '<div class="hoje-row"><span>Leituras</span><b>indisponível</b></div>';
    revelarContainer();
  }

  function analisarData(valor) {
    if (!valor) return null;
    const m = String(valor).match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})/);
    if (m) return new Date(+m[3], +m[2] - 1, +m[1], 12, 0, 0);
    const iso = String(valor).match(/^(\d{4})-(\d{2})-(\d{2})/);
    if (iso) return new Date(+iso[1], +iso[2] - 1, +iso[3], 12, 0, 0);
    const dt = new Date(valor);
    return isNaN(dt.getTime()) ? null : dt;
  }

  function capitalizar(txt) {
    return txt ? txt.charAt(0).toUpperCase() + txt.slice(1) : txt;
  }

  function paragrafos(texto) {
    if (!texto) return '';
    return String(texto)
      .split(/\n\s*\n/)
      .map((p) => p.trim())
      .filter(Boolean)
      .map((p) => `<p>${escapeHtml(p).replace(/\n/g, ' ')}</p>`)
      .join('');
  }

  function separador() {
    return `<div class="sep"><i></i></div>`;
  }

  function renderizarCelebracao(d, fonte) {
    const corClasse = d.corClasse || 'cor-desconhecida';
    const corTexto = d.cor || '—';
    const liturgiaNome = d.liturgia || 'Liturgia do Dia';
    const dt = analisarData(d.data);
    const dataLonga = dt
      ? capitalizar(dt.toLocaleDateString('pt-BR', { weekday: 'long' })) + ' · ' +
        dt.toLocaleDateString('pt-BR', { day: '2-digit', month: 'long', year: 'numeric' })
      : (d.data ? String(d.data) : '');
    const dataCurta = dt
      ? capitalizar(dt.toLocaleDateString('pt-BR', { weekday: 'long' })) + ' · ' +
        String(dt.getDate()).padStart(2, '0') + '/' + String(dt.getMonth() + 1).padStart(2, '0') + '/' + dt.getFullYear()
      : (d.data ? String(d.data) : '');

    const itens = [];
    if (d.primeiraLeitura) itens.push({ tipo: '1ª Leitura', rotulo: '1ª Leitura', id: 'leitura-1', dados: d.primeiraLeitura, kind: 'leitura' });
    if (d.salmo) itens.push({ tipo: 'Salmo', rotulo: 'Salmo', id: 'salmo', dados: d.salmo, kind: 'salmo' });
    if (d.segundaLeitura) itens.push({ tipo: '2ª Leitura', rotulo: '2ª Leitura', id: 'leitura-2', dados: d.segundaLeitura, kind: 'leitura2' });
    if (d.evangelho) itens.push({ tipo: 'Evangelho', rotulo: 'Evangelho', id: 'evangelho', dados: d.evangelho, kind: 'evangelho' });

    // ===== Hero "Hoje na paróquia" + índice =====
    const kicker = document.getElementById('hero-kicker');
    if (kicker) kicker.innerHTML = `<i></i> ${escapeHtml(dataLonga || 'Liturgia diária')}`;
    const hojeData = document.getElementById('hoje-data');
    if (hojeData) hojeData.textContent = dataCurta || 'Liturgia diária';
    const hojeNome = document.getElementById('hoje-nome');
    if (hojeNome) hojeNome.textContent = liturgiaNome;
    const hojeRows = document.getElementById('hoje-rows');
    if (hojeRows) {
      hojeRows.innerHTML = itens.map((item) =>
        `<div class="hoje-row"><span>${escapeHtml(item.rotulo)}</span><b>${escapeHtml(item.dados.referencia || item.dados.titulo || '—')}</b></div>`
      ).join('');
    }
    const hojeCor = document.getElementById('hoje-cor');
    if (hojeCor) hojeCor.innerHTML = `<i></i> Cor litúrgica · ${escapeHtml(corTexto)}`;

    const indiceNav = document.getElementById('indice-celebracao');
    const indiceLinks = document.getElementById('indice-links');
    const indiceCor = document.getElementById('indice-cor');
    if (indiceNav && indiceLinks) {
      indiceLinks.innerHTML = itens.map((item, i) =>
        `<a href="#${item.id}"><b>${String(i + 1).padStart(2, '0')}</b> ${escapeHtml(item.rotulo)}</a>`
      ).join('');
      if (indiceCor) indiceCor.innerHTML = `<i></i> ${escapeHtml(corTexto)}${liturgiaNome && liturgiaNome.length <= 42 ? ' — ' + escapeHtml(liturgiaNome) : ''}`;
      indiceNav.style.display = itens.length ? 'flex' : 'none';
    }

    if (!itens.length) {
      container.innerHTML = `
        <div class="estado-vazio">
          <p>A liturgia de hoje não contém leituras disponíveis no momento.</p>
        </div>
      `;
      revelarContainer();
      return;
    }

    // ===== Cabeçalho da celebração =====
    let html = `
      <article class="celebracao-head glass ${escapeHtml(corClasse)}" id="celebracao">
        <div>
          <span class="mini-rotulo">Celebração do dia</span>
          <h2>${escapeHtml(liturgiaNome)}</h2>
          ${dataLonga ? `<p class="data-grande">${escapeHtml(dataLonga)}</p>` : ''}
        </div>
        <div class="selo-cor">
          <div class="selo-circulo"><i></i></div>
          <span>Cor litúrgica · ${escapeHtml(corTexto)}</span>
        </div>
      </article>
    `;

    itens.forEach((item, i) => {
      const dado = item.dados;
      const pos = String(i + 1).padStart(2, '0');
      html += separador();

      if (item.kind === 'salmo') {
        const versos = dado.texto
          ? String(dado.texto).split(/\n+/).map((l) => l.trim()).filter(Boolean)
              .map((l) => `<p>${escapeHtml(l)}</p>`).join('')
          : '';
        html += `
          <article class="salmo-painel glass-dark" id="salmo">
            <div class="salmo-orb"></div><div class="salmo-orb2"></div>
            <div class="salmo-inner">
              <span class="etiqueta">Salmo Responsorial</span>
              ${dado.referencia ? `<br><span class="salmo-ref">${escapeHtml(dado.referencia)}</span>` : ''}
              ${dado.refrao ? `<p class="refrao">${escapeHtml(dado.refrao)}</p>` : ''}
              ${versos ? `<div class="versos">${versos}</div>` : ''}
            </div>
          </article>
        `;
      } else if (item.kind === 'leitura2') {
        html += `
          <article class="leitura2 glass" id="leitura-2">
            <span class="ghost2">${pos}</span>
            <span class="etiqueta">2ª Leitura</span>
            ${dado.titulo ? `<h3>${escapeHtml(dado.titulo)}</h3>` : ''}
            ${dado.referencia ? `<span class="ref2">${escapeHtml(dado.referencia)}</span>` : ''}
            <div class="texto-leitura">${paragrafos(dado.texto)}</div>
          </article>
        `;
      } else if (item.kind === 'evangelho') {
        html += `
          <article class="evangelho-painel glass" id="evangelho">
            <div class="evangelho-topo"></div>
            <div class="evangelho-corpo">
              <div class="ev-head">
                <div class="cruz">✠</div>
                <div>
                  <span class="etiqueta">Evangelho</span>
                  ${dado.titulo ? `<h3>${escapeHtml(dado.titulo)}</h3>` : ''}
                  ${dado.referencia ? `<span class="ev-ref">${escapeHtml(dado.referencia)}</span>` : ''}
                </div>
              </div>
              ${paragrafos(dado.texto).replace(/<p>/g, '<p class="ev-texto">')}
              <p class="fonte">Fonte: ${escapeHtml(fonte || 'API Liturgia — liturgia.up.railway.app')}</p>
            </div>
          </article>
        `;
      } else {
        html += `
          <article class="leitura-ed" id="leitura-1">
            <span class="ghost">${pos}</span>
            <span class="etiqueta">1ª Leitura</span>
            ${dado.titulo ? `<h3>${escapeHtml(dado.titulo)}</h3>` : ''}
            ${dado.referencia ? `<p class="ref">${escapeHtml(dado.referencia)}</p>` : ''}
            <div class="texto-leitura">${paragrafos(dado.texto)}</div>
          </article>
        `;
      }
    });

    container.innerHTML = html;
    revelarContainer();
  }

  function revelarContainer() {
    const blocos = container.querySelectorAll('.scroll-reveal');
    blocos.forEach((bloco) => {
      if (bloco.classList) bloco.classList.add('revealed');
    });

    const itens = container.querySelectorAll('h1, h2, h3, h4, p, img, .botao, .atalho, .linha, .texto-longo');
    itens.forEach((item, i) => {
      if (item.classList) {
        item.classList.add('scroll-reveal-item');
        item.style.transitionDelay = (i * 0.08) + 's';
      }
      setTimeout(() => {
        if (item.classList) item.classList.add('revealed');
      }, i * 80);
    });
  }

  function escapeHtml(texto) {
    if (!texto) return '';
    const div = document.createElement('div');
    div.textContent = texto;
    return div.innerHTML;
  }

  consultarLiturgia();
});
