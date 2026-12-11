import express from 'express';
import { query } from '../../database';

const router = express.Router();

// GET /api/pastorais - lista pastorais ativas
router.get('/', async (_req, res) => {
  try {
    const pastorais = await query(
      "SELECT id, nome, descricao, responsavel, contato, horario_encontro, chamada_participacao, ativo FROM pastorais WHERE ativo = ? ORDER BY nome ASC",
      [1]
    );
    return res.json({ sucesso: true, dados: pastorais });
  } catch (e) {
    console.error(e);
    return res.status(500).json({ sucesso: false, erro: 'Erro interno do servidor' });
  }
});

export default router;
