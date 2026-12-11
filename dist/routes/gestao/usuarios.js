"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const auth_1 = require("../../auth");
const database_1 = require("../../database");
const security_1 = require("../../security");
const router = (0, express_1.Router)();
// Middleware de autenticação para todas as rotas
router.use(auth_1.requerLogin);
router.use((req, res, next) => {
    if (!(0, auth_1.ehAdministrador)(req)) {
        return res.status(403).send('Acesso restrito a administradores.');
    }
    next();
});
router.get('/', async (req, res) => {
    let mensagem = '';
    let tipoMensagem = '';
    let usuarioEdicao = null;
    const acao = req.query.acao ?? '';
    if (req.method === 'POST') {
        if (!(0, security_1.csrfValido)(req.session, req.body.csrf_token)) {
            return res.status(403).send('Token CSRF inválido.');
        }
        const acaoPost = req.body.acao ?? '';
        const usuarioIdLogado = auth_1.Autenticacao.usuarioId(req);
        if (acaoPost === 'criar') {
            const nome = (req.body.nome ?? '').trim();
            const email = (req.body.email ?? '').trim();
            const senha = req.body.senha ?? '';
            const papel = req.body.papel ?? 'editor';
            if (nome === '' || email === '' || senha === '') {
                mensagem = 'Preencha nome, e-mail e senha.';
                tipoMensagem = 'erro';
            }
            else if (senha.length < 6) {
                mensagem = 'A senha deve ter pelo menos 6 caracteres.';
                tipoMensagem = 'erro';
            }
            else {
                try {
                    const senhaHash = await auth_1.Autenticacao.hashSenha(senha);
                    await (0, database_1.query)('INSERT INTO usuarios (nome, email, senha_hash, papel, ativo) VALUES ($1, $2, $3, $4, 1)', [nome, email, senhaHash, papel]);
                    mensagem = 'Usuário criado com sucesso.';
                    tipoMensagem = 'sucesso';
                }
                catch (e) {
                    mensagem = 'E-mail já cadastrado.';
                    tipoMensagem = 'erro';
                }
            }
        }
        else if (acaoPost === 'editar') {
            const id = parseInt(String(req.body.id ?? '0'), 10);
            const nome = (req.body.nome ?? '').trim();
            const email = (req.body.email ?? '').trim();
            const papel = req.body.papel ?? 'editor';
            const ativo = req.body.ativo ? 1 : 0;
            if (nome === '' || email === '') {
                mensagem = 'Preencha nome e e-mail.';
                tipoMensagem = 'erro';
            }
            else {
                await (0, database_1.query)('UPDATE usuarios SET nome=$1, email=$2, papel=$3, ativo=$4 WHERE id=$5', [nome, email, papel, ativo, id]);
                mensagem = 'Usuário atualizado com sucesso.';
                tipoMensagem = 'sucesso';
            }
        }
        else if (acaoPost === 'redefinir_senha') {
            const id = parseInt(String(req.body.id ?? '0'), 10);
            const novaSenha = req.body.nova_senha ?? '';
            if (novaSenha.length < 6) {
                mensagem = 'A senha deve ter pelo menos 6 caracteres.';
                tipoMensagem = 'erro';
            }
            else {
                const senhaHash = await auth_1.Autenticacao.hashSenha(novaSenha);
                await (0, database_1.query)('UPDATE usuarios SET senha_hash=$1 WHERE id=$2', [senhaHash, id]);
                mensagem = 'Senha redefinida com sucesso.';
                tipoMensagem = 'sucesso';
            }
        }
        else if (acaoPost === 'excluir') {
            const id = parseInt(String(req.body.id ?? '0'), 10);
            if (id === usuarioIdLogado) {
                mensagem = 'Não é possível excluir o próprio usuário.';
                tipoMensagem = 'erro';
            }
            else {
                await (0, database_1.query)('DELETE FROM usuarios WHERE id=$1', [id]);
                mensagem = 'Usuário excluído com sucesso.';
                tipoMensagem = 'sucesso';
            }
        }
    }
    if (acao === 'editar' && req.query.id) {
        const id = parseInt(String(req.query.id), 10);
        usuarioEdicao = await (0, database_1.queryOne)('SELECT * FROM usuarios WHERE id=$1 LIMIT 1', [id]);
    }
    const usuarios = await (0, database_1.query)('SELECT id, nome, email, papel, ativo, tentativas_login, bloqueado_ate FROM usuarios ORDER BY nome ASC');
    res.render('gestao-usuarios', {
        titulo: 'Usuários - Gestão Paroquial',
        paginaAtiva: 'usuarios',
        ehAdministrador: true,
        mensagem,
        tipoMensagem,
        acao,
        usuarioEdicao,
        usuarios,
        usuarioIdLogado: auth_1.Autenticacao.usuarioId(req),
        csrfToken: res.locals.csrfToken,
    });
});
exports.default = router;
//# sourceMappingURL=usuarios.js.map