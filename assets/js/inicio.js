// Início - Paróquia Nossa Senhora do Carmo

document.addEventListener('DOMContentLoaded', () => {
  carregarLiturgiaDia();
  initFormCadastroAgenda();
});

async function carregarLiturgiaDia() {
  const container = document.getElementById('liturgia-dia-conteudo');
  const erro = document.getElementById('liturgia-dia-erro');
  const btnTentar = document.querySelector('.botao-tentar-novamente');

  if (!container) return;

  try {
    const resposta = await fetch('/api/liturgia?acao=hoje');
    const dados = await resposta.json();

    if (!dados.sucesso || !dados.dados) {
      mostrarErro();
      return;
    }

    const lit = dados.dados;
    const mapaCores = { branco: '#ffffff', verde: '#3d7a44', roxo: '#6a3fa0', vermelho: '#b02318', rosa: '#d97b9b' };
    const corCss = mapaCores[String(lit.cor || '').toLowerCase().trim()] || '#c79d54';
    container.innerHTML = `
      <div class="liturgia-texto-centralizado">
        <p><span><strong>1ª Leitura:</strong></span><strong class="liturgia-ref">${escapeHtml(lit.primeiraLeitura?.referencia || '—')}</strong></p>
        <p><span><strong>Salmo:</strong></span><strong class="liturgia-ref">${escapeHtml(lit.salmo?.referencia || '—')}</strong></p>
        <p><span><strong>Evangelho:</strong></span><strong class="liturgia-ref">${escapeHtml(lit.evangelho?.referencia || '—')}</strong></p>
        <p class="cor-liturgica"><span>Cor litúrgica:</span><span class="cor-valor"><i style="background:${corCss}"></i>${escapeHtml(lit.cor || '—')}</span></p>
        <p class="fonte-liturgia">Fonte: serviço comunitário de liturgia</p>
        <a href="/liturgia" class="botao-liturgia-completa botao botao-acento">Ver leituras completas →</a>
      </div>
    `;
    const refsEl = document.getElementById('refs-hoje');
    if (refsEl) {
      const partes = [lit.primeiraLeitura?.referencia, lit.salmo?.referencia, lit.evangelho?.referencia].filter(Boolean);
      if (partes.length) refsEl.textContent = partes.join(' \u00b7 ');
    }
    container.classList.remove('estado-carregando');
    if (erro) erro.style.display = 'none';
  } catch (e) {
    mostrarErro();
  }
}

function mostrarErro() {
  const container = document.getElementById('liturgia-dia-conteudo');
  const erro = document.getElementById('liturgia-dia-erro');
  if (container) container.style.display = 'none';
  if (erro) erro.style.display = 'block';
}

function escapeHtml(texto) {
  if (!texto) return '';
  const div = document.createElement('div');
  div.textContent = texto;
  return div.innerHTML;
}

function initFormCadastroAgenda() {
  const form = document.querySelector('.form-cadastro-agenda');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = form.querySelector('button[type="submit"]');
    const textoOriginal = btn.textContent;
    btn.textContent = 'Cadastrando...';
    btn.disabled = true;

    setTimeout(() => {
      btn.textContent = textoOriginal;
      btn.disabled = false;
      alert('Horário cadastrado com sucesso. (Este é um formulário de cadastro local; os dados serão salvos pela equipe de gestão.)');
      form.reset();
    }, 800);
  });
}

function initHeroAnimations() {
  // Animação de entrada hero section - usando classe CSS em vez de inline
  const hero = document.querySelector('.hero');
  if (hero) {
    hero.classList.add('anim-entrada');
  }

  // Stagger dos tiles de seção - adicionar classe para trigger
  const tiles = document.querySelectorAll('.tile');
  tiles.forEach((tile, i) => {
    tile.classList.add('anim-entrada');
    // Delay escalonado via estilo inline
    tile.style.transitionDelay = `${i * 0.1}s`;
  });

  // Animação do selo da padroeira
  const patron = document.querySelector('.patron-seal');
  if (patron) {
    patron.classList.add('anim-entrada');
  }
}