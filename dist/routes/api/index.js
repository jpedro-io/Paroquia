"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const oracoes_1 = __importDefault(require("./oracoes"));
const catequese_1 = __importDefault(require("./catequese"));
const pastorais_1 = __importDefault(require("./pastorais"));
const liturgia_1 = __importDefault(require("./liturgia"));
const upload_1 = __importDefault(require("./upload"));
const estatisticas_1 = __importDefault(require("./gestao/estatisticas"));
const router = express_1.default.Router();
router.use('/oracoes', oracoes_1.default);
router.use('/catequese', catequese_1.default);
router.use('/pastorais', pastorais_1.default);
router.use('/liturgia', liturgia_1.default);
router.use('/upload', upload_1.default);
router.use('/gestao', estatisticas_1.default);
router.get('/', (_req, res) => {
    res.json({ sucesso: true, mensagem: 'API da Paróquia Nossa Senhora do Carmo' });
});
exports.default = router;
//# sourceMappingURL=index.js.map