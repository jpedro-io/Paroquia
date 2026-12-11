"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const agenda_dados_1 = require("../../agenda-dados");
const router = (0, express_1.Router)();
router.get('/', async (_req, res) => {
    const agenda = (0, agenda_dados_1.agendaParaGestao)();
    res.render('gestao-agenda', {
        titulo: 'Agenda - Gestão Paroquial',
        paginaAtiva: 'agenda',
        agenda,
        erro: undefined,
        sucesso: _req.query.sucesso === '1',
    });
});
router.post('/', async (req, res) => {
    const acao = req.body.acao ?? '';
    if (acao === 'salvar') {
        try {
            const novaAgenda = [];
            const totalDias = parseInt(req.body.total_dias ?? '0');
            for (let d = 0; d < totalDias; d++) {
                const diaSemana = parseInt(req.body[`dia_dia_semana_${d}`] ?? '0');
                const totalEventos = parseInt(req.body[`total_eventos_${d}`] ?? '0');
                const eventos = [];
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
            (0, agenda_dados_1.agendaEscrever)(novaAgenda);
            res.redirect('/gestao/agenda?sucesso=1');
            return;
        }
        catch (e) {
            const agenda = (0, agenda_dados_1.agendaParaGestao)();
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
exports.default = router;
//# sourceMappingURL=agenda.js.map