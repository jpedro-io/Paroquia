"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.pastoraisListarAtivas = pastoraisListarAtivas;
exports.pastoralBuscarPorId = pastoralBuscarPorId;
exports.pastoraisContar = pastoraisContar;
/* Dados de pastorias - armazenamento local em JSON (sem banco de dados) */
const fs_1 = __importDefault(require("fs"));
const path_1 = __importDefault(require("path"));
const PASTORAIS_JSON = path_1.default.join(process.cwd(), 'src/data/pastorais.json');
function pastoraisLer() {
    try {
        const conteudo = fs_1.default.readFileSync(PASTORAIS_JSON, 'utf-8');
        return JSON.parse(conteudo);
    }
    catch (e) {
        return [];
    }
}
function pastoraisListarAtivas() {
    return pastoraisLer().filter(p => p.ativo !== false);
}
function pastoralBuscarPorId(id) {
    const pastorais = pastoraisLer();
    return pastorais.find(p => p.id === id) ?? null;
}
function pastoraisContar() {
    return pastoraisLer().length;
}
//# sourceMappingURL=pastorais-dados.js.map