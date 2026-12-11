import express from 'express';
import { query, queryOne } from '../../../database';
import { autenticado, requerLogin, ehAdministrador } from '../../../auth';
import { URL_BASE } from '../../../config';

const router = express.Router();

// Middleware de autenticação para todas as rotas de gestão da API
router.use((req, res, next) => {
  if (!autenticado(req)) {
    return res.status(403).json({ sucesso: false, erro: 'Não autenticado' });
  }
  return next();
});

// Estatísticas do dashboard
router.get('/estatisticas', async (_req, res) => {
  try {
    const contar = async (tabela: string, condicao: string, params: any[] = []): Promise<number> => {
      const row = await queryOne(`SELECT COUNT(*) as total FROM ${tabela} WHERE ${condicao}`, params);
      return row ? parseInt(String(row.total), 10) : 0;
    };

    const dados = {
      oracoes: await contar('oracoes', 'ativo = 1'),
      catequese: await contar('perguntas_catequese', 'ativo = 1'),
      pastorais: await contar('pastorais', 'ativo = 1'),
      reflexoes: await contar("reflexoes_parciais", "status = 'publicado'"),
    };
    return res.json({ sucesso: true, dados });
  } catch (e) {
    console.error(e);
    return res.status(500).json({ sucesso: false, erro: 'Erro interno' });
  }
});

export default router;
