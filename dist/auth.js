"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Autenticacao = void 0;
exports.autenticado = autenticado;
exports.requerLogin = requerLogin;
exports.ehAdministrador = ehAdministrador;
const database_1 = require("./database");
const bcryptjs_1 = __importDefault(require("bcryptjs"));
class Autenticacao {
    static TEMPO_BLOQUEIO_MINUTOS = 15;
    static MAX_TENTATIVAS = 5;
    static estaLogado(req) {
        return !!req.session?.usuario_id;
    }
    static usuarioId(req) {
        return req.session?.usuario_id ?? null;
    }
    static usuarioPapel(req) {
        return req.session?.usuario_papel ?? null;
    }
    static ehAdministrador(req) {
        return this.usuarioPapel(req) === 'administrador';
    }
    static requerLogin(req, res, next) {
        if (!this.estaLogado(req)) {
            return res.redirect('/gestao/login');
        }
        return next();
    }
    static async logar(req, usuarioId, nome, papel) {
        req.session.usuario_id = usuarioId;
        req.session.usuario_nome = nome;
        req.session.usuario_papel = papel;
        req.session.login_em = Date.now();
        // regenerar id da sessão (express-session faz isso via regenerate)
        return new Promise((resolve, reject) => {
            req.session.regenerate((err) => {
                if (err)
                    reject(err);
                else
                    resolve();
            });
        });
    }
    static deslogar(req, res) {
        req.session.destroy(() => {
            res.clearCookie('paroquia_sessao');
        });
    }
    static async registrarTentativaFalha(email) {
        await (0, database_1.query)("UPDATE usuarios SET tentativas_login = tentativas_login + 1 WHERE email = ?", [email]);
        const row = await (0, database_1.queryOne)("SELECT tentativas_login FROM usuarios WHERE email = ?", [email]);
        const tentativas = row ? parseInt(String(row.tentativas_login), 10) : 0;
        if (tentativas >= this.MAX_TENTATIVAS) {
            const bloqueado = new Date(Date.now() + this.TEMPO_BLOQUEIO_MINUTOS * 60 * 1000).toISOString().slice(0, 19).replace('T', ' ');
            await (0, database_1.query)("UPDATE usuarios SET bloqueado_ate = ? WHERE email = ?", [bloqueado, email]);
        }
    }
    static async limparTentativas(email) {
        await (0, database_1.query)("UPDATE usuarios SET tentativas_login = 0, bloqueado_ate = NULL WHERE email = ?", [email]);
    }
    static async estaBloqueado(email) {
        const row = await (0, database_1.queryOne)("SELECT bloqueado_ate FROM usuarios WHERE email = ?", [email]);
        if (!row || !row.bloqueado_ate)
            return false;
        return new Date(String(row.bloqueado_ate)).getTime() > Date.now();
    }
    static async buscarPorEmail(email) {
        return (0, database_1.queryOne)("SELECT * FROM usuarios WHERE email = ? LIMIT 1", [email]);
    }
    static async verificarSenha(senha, hash) {
        return bcryptjs_1.default.compare(senha, hash);
    }
    static async hashSenha(senha) {
        return bcryptjs_1.default.hash(senha, 10);
    }
}
exports.Autenticacao = Autenticacao;
function autenticado(req) {
    return Autenticacao.estaLogado(req);
}
function requerLogin(req, res, next) {
    return Autenticacao.requerLogin(req, res, next);
}
function ehAdministrador(req) {
    return Autenticacao.ehAdministrador(req);
}
//# sourceMappingURL=auth.js.map