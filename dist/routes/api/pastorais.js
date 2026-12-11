"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const database_1 = require("../../database");
const router = express_1.default.Router();
// GET /api/pastorais - lista pastorais ativas
router.get('/', async (_req, res) => {
    try {
        const pastorais = await (0, database_1.query)("SELECT id, nome, descricao, responsavel, contato, horario_encontro, chamada_participacao, ativo FROM pastorais WHERE ativo = ? ORDER BY nome ASC", [1]);
        return res.json({ sucesso: true, dados: pastorais });
    }
    catch (e) {
        console.error(e);
        return res.status(500).json({ sucesso: false, erro: 'Erro interno do servidor' });
    }
});
exports.default = router;
//# sourceMappingURL=pastorais.js.map