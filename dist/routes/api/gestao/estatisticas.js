"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const database_1 = require("../../../database");
const auth_1 = require("../../../auth");
const router = express_1.default.Router();
// Middleware de autenticação para todas as rotas de gestão da API
router.use((req, res, next) => {
    if (!(0, auth_1.autenticado)(req)) {
        return res.status(403).json({ sucesso: false, erro: 'Não autenticado' });
    }
    return next();
});
// Estatísticas do dashboard
router.get('/estatisticas', async (_req, res) => {
    try {
        const contar = async (tabela, condicao, params = []) => {
            const row = await (0, database_1.queryOne)(`SELECT COUNT(*) as total FROM ${tabela} WHERE ${condicao}`, params);
            return row ? parseInt(String(row.total), 10) : 0;
        };
        const dados = {
            oracoes: await contar('oracoes', 'ativo = 1'),
            catequese: await contar('perguntas_catequese', 'ativo = 1'),
            pastorais: await contar('pastorais', 'ativo = 1'),
            reflexoes: await contar("reflexoes_parciais", "status = 'publicado'"),
        };
        return res.json({ sucesso: true, dados });
    }
    catch (e) {
        console.error(e);
        return res.status(500).json({ sucesso: false, erro: 'Erro interno' });
    }
});
exports.default = router;
//# sourceMappingURL=estatisticas.js.map