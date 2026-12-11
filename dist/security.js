"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.Seguranca = void 0;
exports.csrfToken = csrfToken;
exports.csrfValido = csrfValido;
exports.escapar = escapar;
exports.hashSenha = hashSenha;
exports.verificarSenha = verificarSenha;
const crypto = __importStar(require("crypto"));
const bcrypt = __importStar(require("bcryptjs"));
class Seguranca {
    static gerarTokenCsrf() {
        return crypto.randomBytes(32).toString('hex');
    }
    static validarTokenCsrf(tokenSessao, tokenRecebido) {
        if (!tokenSessao || !tokenRecebido || typeof tokenRecebido !== 'string') {
            return false;
        }
        return this.timingSafeEqual(tokenSessao, tokenRecebido);
    }
    static renovarTokenCsrf() {
        return crypto.randomBytes(32).toString('hex');
    }
    static timingSafeEqual(a, b) {
        if (a.length !== b.length) {
            // Ainda compara para evitar timing attack, mas retornará false
            return false;
        }
        return crypto.timingSafeEqual(Buffer.from(a), Buffer.from(b));
    }
    static escapar(texto) {
        return texto
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#039;');
    }
    static sanitizarEntrada(valor) {
        return valor.trim();
    }
    static validarEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    }
    static async hashSenha(senha) {
        return bcrypt.hash(senha, 10);
    }
    static async verificarSenha(senha, hash) {
        return bcrypt.compare(senha, hash);
    }
    static gerarNomeArquivo(nomeOriginal) {
        const extensao = nomeOriginal.split('.').pop() ?? '';
        return `${crypto.randomBytes(16).toString('hex')}.${extensao}`;
    }
}
exports.Seguranca = Seguranca;
function csrfToken(session) {
    if (!session.csrf_token) {
        session.csrf_token = Seguranca.gerarTokenCsrf();
    }
    return session.csrf_token;
}
function csrfValido(session, token) {
    return Seguranca.validarTokenCsrf(session.csrf_token, token);
}
function escapar(texto) {
    return Seguranca.escapar(texto);
}
async function hashSenha(senha) {
    return Seguranca.hashSenha(senha);
}
async function verificarSenha(senha, hash) {
    return Seguranca.verificarSenha(senha, hash);
}
//# sourceMappingURL=security.js.map