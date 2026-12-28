import express from 'express';
import { API_LITURGIA_URL, API_LITURGIA_TIMEOUT } from '../../config';

const router = express.Router();

// GET /api/liturgia?acao=hoje
router.get('/', async (_req, res) => {
  try {
    const url = API_LITURGIA_URL.replace(/\/$/, '') + '/';
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), API_LITURGIA_TIMEOUT * 1000);

    try {
      const resposta = await fetch(url, {
        signal: controller.signal,
        headers: { Accept: 'application/json' },
      });
      clearTimeout(timeoutId);

      if (!resposta.ok) {
        return res.json({
          sucesso: false,
          erro: 'Não foi possível carregar a liturgia do dia.',
          fonte: 'serviço comunitário de liturgia (indisponível)',
        });
      }

      const dados = await resposta.json();
      if (!dados || typeof dados !== 'object') {
        return res.json({
          sucesso: false,
          erro: 'Resposta do serviço de liturgia inválida.',
          fonte: 'serviço comunitário de liturgia',
        });
      }

      const mapeado = mapearResposta(dados);
      return res.json({
        sucesso: true,
        fonte: 'API Liturgia — liturgia.up.railway.app',
        ...mapeado,
      });
    } catch (err) {
      clearTimeout(timeoutId);
      return res.json({
        sucesso: false,
        erro: 'Não foi possível carregar a liturgia do dia.',
        fonte: 'serviço comunitário de liturgia (indisponível)',
      });
    }
  } catch (e) {
    console.error(e);
    return res.status(500).json({ sucesso: false, erro: 'Erro interno do servidor' });
  }
});

function classeCor(cor: string | null): string {
  const mapa: Record<string, string> = {
    roxo: 'cor-roxo',
    verde: 'cor-verde',
    branco: 'cor-branco',
    vermelho: 'cor-vermelho',
    rosa: 'cor-rosa',
  };
  const chave = String(cor ?? '').toLowerCase().trim();
  return mapa[chave] ?? 'cor-desconhecida';
}

function mapearResposta(dados: any): any {
  const celebracao = dados.celebracoes?.[0] ?? {};
  const leituras = celebracao.leituras ?? [];

  const encontrarLeitura = (tipo: string, ordem?: number) => {
    return leituras.find((l: any) => l.tipo === tipo && (ordem === undefined || l.ordem === ordem))?.opcoes?.[0] ?? null;
  };

  const primeiraLeitura = encontrarLeitura('leitura', 1);
  const segundaLeitura = encontrarLeitura('leitura', 2);
  const salmo = encontrarLeitura('salmo');
  const evangelho = encontrarLeitura('evangelho');

  const oracoes = celebracao.oracoes ?? {};
  const antifonas = celebracao.antifonas ?? {};

  return {
    dados: {
      data: dados.data ?? null,
      liturgia: celebracao.liturgia ?? null,
      cor: celebracao.cor ?? null,
      corClasse: classeCor(celebracao.cor ?? null),
      dia: oracoes.coleta ?? null,
      oferendas: oracoes.oferendas ?? null,
      comunhao: oracoes.comunhao ?? null,
      primeiraLeitura,
      salmo,
      segundaLeitura,
      evangelho,
      antifonas: {
        entrada: antifonas.entrada ?? null,
        comunhao: antifonas.comunhao ?? null,
      },
    },
  };
}

export default router;
