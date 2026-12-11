import express from 'express';
import oracoesRouter from './oracoes';
import catequeseRouter from './catequese';
import pastoraisRouter from './pastorais';
import liturgiaRouter from './liturgia';
import uploadRouter from './upload';
import gestaoRouter from './gestao/estatisticas';

const router = express.Router();

router.use('/oracoes', oracoesRouter);
router.use('/catequese', catequeseRouter);
router.use('/pastorais', pastoraisRouter);
router.use('/liturgia', liturgiaRouter);
router.use('/upload', uploadRouter);
router.use('/gestao', gestaoRouter);

router.get('/', (_req, res) => {
  res.json({ sucesso: true, mensagem: 'API da Paróquia Nossa Senhora do Carmo' });
});

export default router;
