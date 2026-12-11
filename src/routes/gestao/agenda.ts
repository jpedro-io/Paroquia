import { Router, Request, Response } from 'express';
import { agendaParaGestao, agendaEscrever } from '../../agenda-dados';

const router = Router();

router.get('/', async (_req: Request, res: Response) => {
  const agenda = agendaParaGestao();
  res.render('gestao-agenda', {
    titulo: 'Agenda - Gestão Paroquial',
    paginaAtiva: 'agenda',
    agenda,
    erro: undefined,
    sucesso: _req.query.sucesso === '1',
  });
});

router.post('/', async (req: Request, res: Response) => {
  const acao = req.body.acao ?? '';

  if (acao === 'salvar') {
    try {
      const novaAgenda: any[] = [];
      const totalDias = parseInt(req.body.total_dias ?? '0');

      for (let d = 0; d < totalDias; d++) {
        const diaSemana = parseInt(req.body[`dia_dia_semana_${d}`] ?? '0');
        const totalEventos = parseInt(req.body[`total_eventos_${d}`] ?? '0');

        const eventos: any[] = [];
        for (let e = 0; e < totalEventos; e++) {
          const titulo = req.body[`dia_${d}_evento_${e}_titulo`] ?? '';
          const hora = req.body[`dia_${d}_evento_${e}_hora`] ?? '';
          if (titulo || hora) {
            eventos.push({ titulo, hora });
          }
        }

        novaAgenda.push({
          dia_semana: diaSemana,
          eventos,
        });
      }

      agendaEscrever(novaAgenda);
      res.redirect('/gestao/agenda?sucesso=1');
      return;
    } catch (e) {
      const agenda = agendaParaGestao();
      res.render('gestao-agenda', {
        titulo: 'Agenda - Gestão Paroquial',
        paginaAtiva: 'agenda',
        agenda,
        erro: 'Erro ao salvar a agenda.',
      });
      return;
    }
  }

  res.redirect('/gestao/agenda');
});

export default router;
