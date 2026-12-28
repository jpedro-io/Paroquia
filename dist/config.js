"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.config = exports.EMAIL_CONTATO = exports.API_LITURGIA_TIMEOUT = exports.API_LITURGIA_URL = exports.SECRET_CSRF = exports.SECRET_SESSION = exports.DB_PASS = exports.DB_USER = exports.DB_NAME = exports.DB_HOST = exports.URL_BASE = exports.CAMINHO_RAIZ = void 0;
const dotenv_1 = __importDefault(require("dotenv"));
const path_1 = __importDefault(require("path"));
dotenv_1.default.config({ path: path_1.default.resolve(process.cwd(), '.env') });
exports.CAMINHO_RAIZ = path_1.default.resolve(process.cwd(), '..');
exports.URL_BASE = process.env.SITE_URL ?? 'http://localhost';
exports.DB_HOST = process.env.DB_HOST ?? 'localhost';
exports.DB_NAME = process.env.DB_NAME ?? 'paroquia_carmo';
exports.DB_USER = process.env.DB_USER ?? '';
exports.DB_PASS = process.env.DB_PASS ?? '';
exports.SECRET_SESSION = process.env.SESSION_SECRET ?? 'troque-esta-chave';
exports.SECRET_CSRF = process.env.CSRF_SECRET ?? 'troque-esta-chave-csrf';
exports.API_LITURGIA_URL = process.env.LITURGIA_API_URL ?? 'https://liturgia.up.railway.app/v3';
exports.API_LITURGIA_TIMEOUT = parseInt(process.env.LITURGIA_API_TIMEOUT ?? '8', 10);
exports.EMAIL_CONTATO = process.env.CONTACT_EMAIL ?? '[A CONFIRMAR]';
exports.config = {
    raiz: exports.CAMINHO_RAIZ,
    urlBase: exports.URL_BASE,
    secretSession: exports.SECRET_SESSION,
    secretCsrf: exports.SECRET_CSRF,
    apiLiturgiaUrl: exports.API_LITURGIA_URL,
    apiLiturgiaTimeout: exports.API_LITURGIA_TIMEOUT,
    emailContato: exports.EMAIL_CONTATO,
};
//# sourceMappingURL=config.js.map