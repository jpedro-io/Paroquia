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
    const acao = req.query.acao ?? 'listar';
    let mensagem = '';
    let tipoMensagem = '';
    let pastoralEdicao = null;
    if (req.method === 'POST') {
        if (!(0, security_1.csrfValido)(req.session, req.body.csrf_token)) {
            return res.status(403).send('Token CSRF inválido.');
        }
        const acaoPost = req.body.acao ?? '';
        if (acaoPost === 'criar' || acaoPost === 'editar') {
            const id = parseInt(String(req.body.id ?? '0'), 10);
            const nome = (req.body.nome ?? '').trim();
            const descricao = (req.body.descricao ?? '').trim();
            const responsavel = (req.body.responsavel ?? '').trim();
            const contato = (req.body.contato ?? '').trim();
            const horario_encontro = (req.body.horario_encontro ?? '').trim();
            const chamada_participacao = (req.body.chamada_participacao ?? '').trim();
            const ativo = req.body.ativo ? 1 : 0;
            if (nome === '') {
                mensagem = 'Preencha o nome da pastoral.';
                tipoMensagem = 'erro';
            }
            else {
                if (acaoPost === 'criar') {
                    await (0, database_1.query)('INSERT INTO pastorais (nome, descricao, responsavel, contato, horario_encontro, chamada_participacao, ativo) VALUES ($1, $2, $3, $4, $5, $6, $7)', [nome, descricao, responsavel, contato, horario_encontro, chamada_participacao, ativo]);
                    mensagem = 'Pastoral criada com sucesso.';
                }
                else {
                    await (0, database_1.query)('UPDATE pastorais SET nome=$1, descricao=$2, responsavel=$3, contato=$4, horario_encontro=$5, chamada_participacao=$6, ativo=$7 WHERE id=$8', [nome, descricao, responsavel, contato, horario_encontro, chamada_participacao, ativo, id]);
                    mensagem = 'Pastoral atualizada com sucesso.';
                }
                tipoMensagem = 'sucesso';
            }
        }
        else if (acaoPost === 'excluir') {
            const id = parseInt(String(req.body.id ?? '0'), 10);
            await (0, database_1.query)('DELETE FROM pastorais WHERE id=$1', [id]);
            mensagem = 'Pastoral excluída com sucesso.';
            tipoMensagem = 'sucesso';
        }
    }
    if (acao === 'editar' && req.query.id) {
        const id = parseInt(String(req.query.id), 10);
        pastoralEdicao = await (0, database_1.queryOne)('SELECT * FROM pastorais WHERE id=$1 LIMIT 1', [id]);
        if (!pastoralEdicao) {
            return res.redirect('/gestao/pastorais');
        }
    }
    const pastorais = await (0, database_1.query)('SELECT id, nome, descricao, responsavel, contato, horario_encontro, chamada_participacao, ativo FROM pastorais ORDER BY nome ASC');
    res.render('gestao-pastorais', {
        titulo: 'Pastorais - Gestão Paroquial',
        paginaAtiva: 'pastorais',
        ehAdministrador: auth_1.Autenticacao.ehAdministrador(req),
        mensagem,
        tipoMensagem,
        acao,
        pastoralEdicao,
        pastorais,
        csrfToken: res.locals.csrfToken,
    });
});
exports.default = router;
//# sourceMappingURL=pastorais.js.map