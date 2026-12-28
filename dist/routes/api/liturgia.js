"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const config_1 = require("../../config");
const router = express_1.default.Router();
// GET /api/liturgia?acao=hoje
router.get('/', async (_req, res) => {
    try {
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
    const celebracao = dados.celebracoes?.[0] ?? {};
    const leituras = celebracao.leituras ?? [];
    const encontrarLeitura = (tipo, ordem) => {
        return leituras.find((l) => l.tipo === tipo && (ordem === undefined || l.ordem === ordem))?.opcoes?.[0] ?? null;
    };
    const primeiraLeitura = encontrarLeitura('leitura', 1);
    const segundaLeitura = encontrarLeitura('leitura', 2);
    const salmo = encontrarLeitura('salmo');
    const evangelho = encontrarLeitura('evangelho');
    const oracoes = celebracao.oracoes ?? {};
    const antifonas = celebracao.antifonas ?? {};
    return {
        dados: {
            data: dados.data ?? null,
            liturgia: celebracao.liturgia ?? null,
            cor: celebracao.cor ?? null,
            corClasse: classeCor(celebracao.cor ?? null),
            dia: oracoes.coleta ?? null,
            oferendas: oracoes.oferendas ?? null,
            comunhao: oracoes.comunhao ?? null,
            primeiraLeitura,
            salmo,
            segundaLeitura,
            evangelho,
            antifonas: {
                entrada: antifonas.entrada ?? null,
                comunhao: antifonas.comunhao ?? null,
            },
        },
    };
}
exports.default = router;
//# sourceMappingURL=liturgia.js.map