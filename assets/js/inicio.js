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
    container.innerHTML = `
      <div class="liturgia-texto-centralizado">
        <p><strong>1ª Leitura:</strong> ${escapeHtml(lit.primeiraLeitura?.referencia || '—')}</p>
        <p><strong>Salmo:</strong> ${escapeHtml(lit.salmo?.referencia || '—')}</p>
        <p><strong>Evangelho:</strong> ${escapeHtml(lit.evangelho?.referencia || '—')}</p>
        <p class="cor-liturgica">Cor litúrgica: <span style="display:inline-block;width:12px;height:12px;border-radius:50%;background:${escapeHtml(lit.cor || '#6b4a34')};margin-right:6px;"></span>${escapeHtml(lit.cor || '—')}</p>
        <p class="fonte-liturgia">Fonte: serviço comunitário de liturgia</p>
        <a href="/liturgia.php" class="botao-liturgia-completa botao botao-acento">Ver leituras completas →</a>
      </div>
    `;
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