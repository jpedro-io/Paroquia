"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const agenda_1 = __importDefault(require("./agenda"));
const login_1 = __importDefault(require("./login"));
const logout_1 = __importDefault(require("./logout"));
const router = express_1.default.Router();
// GET /gestao - dashboard
router.get('/', (_req, res) => {
    res.redirect('/gestao/agenda');
});
router.use('/login', login_1.default);
router.use('/logout', logout_1.default);
router.use('/agenda', agenda_1.default);
exports.default = router;
//# sourceMappingURL=index.js.map