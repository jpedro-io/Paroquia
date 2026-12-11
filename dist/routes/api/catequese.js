"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const database_1 = require("../../database");
const router = express_1.default.Router();
// GET /api/catequese - lista perguntas de catequese
router.get('/', async (req, res) => {
    try {
        const categoria = req.query.categoria ?? null;
        const statusRevisao = req.query.status_revisao ?? 'pendente';
        let sql = "SELECT id, pergunta, resposta, categoria, revisada_por, status_revisao, ativo FROM perguntas_catequese WHERE ativo = ? AND status_revisao = ?";
        const params = [1, statusRevisao];
        if (categoria !== null) {
            sql += " AND categoria = ?";
            params.push(categoria);
        }
        sql += " ORDER BY id ASC";
        const perguntas = await (0, database_1.query)(sql, params);
        return res.json({ sucesso: true, dados: perguntas });
    }
    catch (e) {
        console.error(e);
        return res.status(500).json({ sucesso: false, erro: 'Erro interno do servidor' });
    }
});
exports.default = router;
//# sourceMappingURL=catequese.js.map