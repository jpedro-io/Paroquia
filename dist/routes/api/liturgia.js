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
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const config_1 = require("../../config");
const router = express_1.default.Router();
let fetchMod = null;
// GET /api/liturgia?acao=hoje
router.get('/', async (_req, res) => {
    try {
        if (!fetchMod) {
            fetchMod = await Promise.resolve().then(() => __importStar(require('node-fetch')));
        }
        const fetch = fetchMod.default ?? fetchMod;
        const url = config_1.API_LITURGIA_URL.replace(/\/$/, '') + '/';
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), config_1.API_LITURGIA_TIMEOUT * 1000);
        try {
            const resposta = await fetch(url, {
                signal: controller.signal,
                headers: { Accept: 'application/json' },
            });
            clearTimeout(timeoutId);
            if (!resposta.ok) {
                return res.json({
                    sucesso: false,
                    erro: 'Não foi possível carregar a liturgia do dia.',
                    fonte: 'serviço comunitário de liturgia (indisponível)',
                });
            }
            const dados = await resposta.json();
            if (!dados || typeof dados !== 'object') {
                return res.json({
                    sucesso: false,
                    erro: 'Resposta do serviço de liturgia inválida.',
                    fonte: 'serviço comunitário de liturgia',
                });
            }
            const mapeado = mapearResposta(dados);
            return res.json({
                sucesso: true,
                fonte: 'API Liturgia — liturgia.up.railway.app',
                ...mapeado,
            });
        }
        catch (err) {
            clearTimeout(timeoutId);
            return res.json({
                sucesso: false,
                erro: 'Não foi possível carregar a liturgia do dia.',
                fonte: 'serviço comunitário de liturgia (indisponível)',
            });
        }
    }
    catch (e) {
        console.error(e);
        return res.status(500).json({ sucesso: false, erro: 'Erro interno do servidor' });
    }
});
function classeCor(cor) {
    const mapa = {
        roxo: 'cor-roxo',
        verde: 'cor-verde',
        branco: 'cor-branco',
        vermelho: 'cor-vermelho',
        rosa: 'cor-rosa',
    };
    const chave = String(cor ?? '').toLowerCase().trim();
    return mapa[chave] ?? 'cor-desconhecida';
}
function mapearResposta(dados) {
    return {
        dados: {
            data: dados.data ?? null,
            liturgia: dados.liturgia ?? null,
            cor: dados.cor ?? null,
            corClasse: classeCor(dados.cor ?? null),
            dia: dados.dia ?? null,
            oferendas: dados.oferendas ?? null,
            comunhao: dados.comunhao ?? null,
            primeiraLeitura: dados.primeiraLeitura ?? null,
            salmo: dados.salmo ?? null,
            segundaLeitura: dados.segundaLeitura ?? null,
            evangelho: dados.evangelho ?? null,
            antifonas: dados.antifonas ?? null,
        },
    };
}
exports.default = router;
//# sourceMappingURL=liturgia.js.map