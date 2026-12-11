"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const oracoes_dados_1 = require("../../oracoes-dados");
const router = express_1.default.Router();
// GET /api/oracoes - lista orações com filtros e paginação (fonte: JSON local)
router.get('/', (req, res) => {
    try {
        const tipo = String(req.query.tipo ?? '');
        const categoria = String(req.query.categoria ?? '');
        const idioma = String(req.query.idioma ?? '');
        const status = String(req.query.status ?? '');
        const ativo = String(req.query.ativo ?? '1');
        const limite = Math.min(Math.max(parseInt(String(req.query.limite ?? '20'), 10), 1), 100);
        const pagina = Math.max(parseInt(String(req.query.pagina ?? '1'), 10), 1);
        const busca = String(req.query.busca ?? '');
        const resultado = (0, oracoes_dados_1.oracoesListar)({ tipo, categoria, idioma, status, ativo, limite, pagina, busca });
        return res.json(resultado);
    }
    catch (e) {
        console.error(e);
        return res.status(500).json({ sucesso: false, erro: 'Erro interno do servidor' });
    }
});
exports.default = router;
//# sourceMappingURL=oracoes.js.map