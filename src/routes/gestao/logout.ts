import express from 'express';
import { Autenticacao } from '../../auth';

const router = express.Router();

router.get('/', (req, res) => {
  Autenticacao.deslogar(req, res);
  res.redirect('/gestao/login');
});

export default router;
