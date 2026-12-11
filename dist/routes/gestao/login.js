"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const auth_1 = require("../../auth");
const security_1 = require("../../security");
const router = express_1.default.Router();
router.get('/', (req, res) => {
    if (auth_1.Autenticacao.estaLogado(req)) {
        return res.redirect('/gestao');
    }
    res.render('gestao-login', {
        titulo: 'Login - Gestão Paroquial',
        descricao: 'Acesso à área de gestão da paróquia.',
        classeBody: 'pagina-gestao',
        erro: null,
        csrfToken: (0, security_1.csrfToken)(req.session),
    });
});
router.post('/', async (req, res) => {
    const email = req.body.email?.trim() ?? '';
    const senha = req.body.senha ?? '';
    let erro = '';
    if (!email || !senha) {
        erro = 'Preencha e-mail e senha.';
    }
    else if (await auth_1.Autenticacao.estaBloqueado(email)) {
        erro = 'Conta bloqueada por muitas tentativas. Tente novamente em 15 minutos.';
    }
    else {
        const usuario = await auth_1.Autenticacao.buscarPorEmail(email);
        if (usuario && await auth_1.Autenticacao.verificarSenha(senha, usuario.senha_hash)) {
            if (!usuario.ativo) {
                erro = 'Usuário inativo. Entre em contato com o administrador.';
            }
            else {
                await auth_1.Autenticacao.limparTentativas(email);
                await auth_1.Autenticacao.logar(req, usuario.id, usuario.nome, usuario.papel);
                return res.redirect('/gestao');
            }
        }
        else {
            if (usuario) {
                await auth_1.Autenticacao.registrarTentativaFalha(email);
            }
            erro = 'E-mail ou senha incorretos.';
        }
    }
    res.render('gestao-login', {
        titulo: 'Login - Gestão Paroquial',
        descricao: 'Acesso à área de gestão da paróquia.',
        classeBody: 'pagina-gestao',
        erro,
        csrfToken: (0, security_1.csrfToken)(req.session),
    });
});
exports.default = router;
//# sourceMappingURL=login.js.map