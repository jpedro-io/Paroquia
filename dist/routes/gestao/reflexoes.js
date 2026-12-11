"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const auth_1 = require("../../auth");
const database_1 = require("../../database");
const security_1 = require("../../security");
const router = (0, express_1.Router)();
// Middleware de autenticação para todas as rotas
router.use(auth_1.requerLogin);
router.get('/', async (req, res) => {
    let mensagem = '';
    let tipoMensagem = '';
    let reflexaoEdicao = null;
    const acao = req.query.acao ?? '';
    if (req.method === 'POST') {
        if (!(0, security_1.csrfValido)(req.session, req.body.csrf_token)) {
            return res.status(403).send('Token CSRF inválido.');
        }
        const acaoPost = req.body.acao ?? '';
        if (acaoPost === 'criar' || acaoPost === 'editar') {
            const id = parseInt(String(req.body.id ?? '0'), 10);
            const data_reflexao = req.body.data_reflexao ?? '';
            const titulo = (req.body.titulo ?? '').trim();
            const texto = (req.body.texto ?? '').trim();
            const autor = (req.body.autor ?? '').trim();
            const revisado_por = (req.body.revisado_por ?? '').trim();
            const status = req.body.status ?? 'rascunho';
            if (data_reflexao === '' || texto === '') {
                mensagem = 'Preencha data e texto da reflexão.';
                tipoMensagem = 'erro';
            }
            else {
                if (acaoPost === 'criar') {
                    await (0, database_1.query)('INSERT INTO reflexoes_parciais (data_reflexao, titulo, texto, autor, revisado_por, status) VALUES ($1, $2, $3, $4, $5, $6)', [data_reflexao, titulo, texto, autor, revisado_por, status]);
                    mensagem = 'Reflexão criada com sucesso.';
                }
                else {
                    await (0, database_1.query)('UPDATE reflexoes_parciais SET data_reflexao=$1, titulo=$2, texto=$3, autor=$4, revisado_por=$5, status=$6 WHERE id=$7', [data_reflexao, titulo, texto, autor, revisado_por, status, id]);
                    mensagem = 'Reflexão atualizada com sucesso.';
                }
                tipoMensagem = 'sucesso';
            }
        }
        else if (acaoPost === 'excluir') {
            const id = parseInt(String(req.body.id ?? '0'), 10);
            await (0, database_1.query)('DELETE FROM reflexoes_parciais WHERE id=$1', [id]);
            mensagem = 'Reflexão excluída com sucesso.';
            tipoMensagem = 'sucesso';
        }
    }
    if (acao === 'editar' && req.query.id) {
        const id = parseInt(String(req.query.id), 10);
        reflexaoEdicao = await (0, database_1.queryOne)('SELECT * FROM reflexoes_parciais WHERE id=$1 LIMIT 1', [id]);
    }
    const reflexoes = await (0, database_1.query)('SELECT id, data_reflexao, titulo, texto, autor, revisado_por, status FROM reflexoes_parciais ORDER BY data_reflexao DESC');
    res.render('gestao-reflexoes', {
        titulo: 'Reflexões - Gestão Paroquial',
        paginaAtiva: 'reflexoes',
        ehAdministrador: auth_1.Autenticacao.ehAdministrador(req),
        mensagem,
        tipoMensagem,
        acao,
        reflexaoEdicao,
        reflexoes,
        csrfToken: res.locals.csrfToken,
    });
});
exports.default = router;
//# sourceMappingURL=reflexoes.js.map