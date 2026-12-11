import express from 'express';
import { query } from '../../database';

const router = express.Router();

// GET /api/catequese - lista perguntas de catequese
router.get('/', async (req, res) => {
  try {
    const categoria = req.query.categoria ?? null;
    const statusRevisao = req.query.status_revisao ?? 'pendente';

    let sql = "SELECT id, pergunta, resposta, categoria, revisada_por, status_revisao, ativo FROM perguntas_catequese WHERE ativo = ? AND status_revisao = ?";
    const params: any[] = [1, statusRevisao];

    if (categoria !== null) {
      sql += " AND categoria = ?";
      params.push(categoria);
    }

    sql += " ORDER BY id ASC";

    const perguntas = await query(sql, params);

    return res.json({ sucesso: true, dados: perguntas });
  } catch (e) {
    console.error(e);
    return res.status(500).json({ sucesso: false, erro: 'Erro interno do servidor' });
  }
});

export default router;
