import express from 'express';
import agendaRouter from './agenda';
import loginRouter from './login';
import logoutRouter from './logout';

const router = express.Router();

// GET /gestao - dashboard
router.get('/', (_req, res) => {
  res.redirect('/gestao/agenda');
});

router.use('/login', loginRouter);
router.use('/logout', logoutRouter);
router.use('/agenda', agendaRouter);

export default router;
