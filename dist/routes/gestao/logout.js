"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const auth_1 = require("../../auth");
const router = express_1.default.Router();
router.get('/', (req, res) => {
    auth_1.Autenticacao.deslogar(req, res);
    res.redirect('/gestao/login');
});
exports.default = router;
//# sourceMappingURL=logout.js.map