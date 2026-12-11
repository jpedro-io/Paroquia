import express from 'express';
import { oracoesListar } from '../../oracoes-dados';

const router = express.Router();

// GET /api/oracoes - lista orações com filtros e paginação (fonte: JSON local)
router.get('/', (req, res) => {
  try {
    const tipo = String(req.query.tipo ?? '');
    const categoria = String(req.query.categoria ?? '');
    const idioma = String(req.query.idioma ?? '');
    const status = String(req.query.status ?? '');
    const ativo = String(req.query.ativo ?? '1');
    const limite = Math.min(Math.max(parseInt(String(req.query.limite ?? '20'), 10), 1), 100);
    const pagina = Math.max(parseInt(String(req.query.pagina ?? '1'), 10), 1);
    const busca = String(req.query.busca ?? '');

    const resultado = oracoesListar({ tipo, categoria, idioma, status, ativo, limite, pagina, busca });

    return res.json(resultado);
  } catch (e) {
    console.error(e);
    return res.status(500).json({ sucesso: false, erro: 'Erro interno do servidor' });
  }
});

export default router;
