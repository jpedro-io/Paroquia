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
    let perguntaEdicao = null;
    if (req.method === 'POST') {
        if (!(0, security_1.csrfValido)(req.session, req.body.csrf_token)) {
            return res.status(403).send('Token CSRF inválido.');
        }
        const acaoPost = req.body.acao ?? '';
        if (acaoPost === 'criar' || acaoPost === 'editar') {
            const id = parseInt(String(req.body.id ?? '0'), 10);
            const pergunta = (req.body.pergunta ?? '').trim();
            const resposta = (req.body.resposta ?? '').trim();
            const categoria = (req.body.categoria ?? '').trim();
            const revisada_por = (req.body.revisada_por ?? '').trim();
            const status_revisao = req.body.status_revisao ?? 'pendente';
            const ativo = req.body.ativo ? 1 : 0;
            if (pergunta === '' || categoria === '') {
                mensagem = 'Preencha pergunta e categoria.';
                tipoMensagem = 'erro';
            }
            else {
                if (acaoPost === 'criar') {
                    await (0, database_1.query)('INSERT INTO perguntas_catequese (pergunta, resposta, categoria, revisada_por, status_revisao, ativo) VALUES ($1, $2, $3, $4, $5, $6)', [pergunta, resposta, categoria, revisada_por, status_revisao, ativo]);
                    mensagem = 'Pergunta criada com sucesso.';
                }
                else {
                    await (0, database_1.query)('UPDATE perguntas_catequese SET pergunta=$1, resposta=$2, categoria=$3, revisada_por=$4, status_revisao=$5, ativo=$6 WHERE id=$7', [pergunta, resposta, categoria, revisada_por, status_revisao, ativo, id]);
                    mensagem = 'Pergunta atualizada com sucesso.';
                }
                tipoMensagem = 'sucesso';
            }
        }
        else if (acaoPost === 'excluir') {
            const id = parseInt(String(req.body.id ?? '0'), 10);
            await (0, database_1.query)('DELETE FROM perguntas_catequese WHERE id=$1', [id]);
            mensagem = 'Pergunta excluída com sucesso.';
            tipoMensagem = 'sucesso';
        }
    }
    if (acao === 'editar' && req.query.id) {
        const id = parseInt(String(req.query.id), 10);
        perguntaEdicao = await (0, database_1.queryOne)('SELECT * FROM perguntas_catequese WHERE id=$1 LIMIT 1', [id]);
        if (!perguntaEdicao) {
            // Redirecionar para lista se não encontrado
            return res.redirect('/gestao/catequese');
        }
    }
    const perguntas = await (0, database_1.query)('SELECT id, pergunta, resposta, categoria, revisada_por, status_revisao, ativo FROM perguntas_catequese ORDER BY id ASC');
    res.render('gestao-catequese', {
        titulo: 'Catequese - Gestão Paroquial',
        paginaAtiva: 'catequese',
        ehAdministrador: auth_1.Autenticacao.ehAdministrador(req),
        mensagem,
        tipoMensagem,
        acao,
        perguntaEdicao,
        perguntas,
        csrfToken: res.locals.csrfToken,
    });
});
exports.default = router;
//# sourceMappingURL=catequese.js.map