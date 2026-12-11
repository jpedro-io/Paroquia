"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const database_1 = require("../database");
const fs_1 = __importDefault(require("fs"));
const path_1 = __importDefault(require("path"));
/**
 * Extrai todas as orações ativas do banco de dados e salva em JSON local.
 * Não altera nem exclui nada do banco.
 */
async function main() {
    console.log('Extraindo orações do banco...');
    const oracoes = await (0, database_1.query)(`SELECT id, tipo, titulo, texto, categoria, idioma, autoria, fonte, licenca, ordem_novena, status_editorial, data_revisao, tags, ativo
     FROM oracoes
     WHERE ativo = 1
     ORDER BY categoria, ordem_novena ASC, titulo ASC`);
    // Normaliza tags (JSON string -> array)
    const normalizadas = oracoes.map((o) => {
        let tags = o.tags;
        if (typeof tags === 'string') {
            try {
                tags = JSON.parse(tags);
            }
            catch {
                tags = [];
            }
        }
        else if (!tags) {
            tags = [];
        }
        return {
            id: o.id,
            tipo: o.tipo,
            titulo: o.titulo,
            texto: o.texto,
            categoria: o.categoria,
            idioma: o.idioma,
            autoria: o.autoria,
            fonte: o.fonte,
            licenca: o.licenca,
            ordem_novena: o.ordem_novena,
            status_editorial: o.status_editorial,
            data_revisao: o.data_revisao,
            tags,
            ativo: o.ativo,
        };
    });
    const outDir = path_1.default.join(process.cwd(), 'src', 'data');
    if (!fs_1.default.existsSync(outDir)) {
        fs_1.default.mkdirSync(outDir, { recursive: true });
    }
    const outFile = path_1.default.join(outDir, 'oracoes.json');
    fs_1.default.writeFileSync(outFile, JSON.stringify(normalizadas, null, 2), 'utf8');
    console.log(`Extraídas ${normalizadas.length} orações para ${outFile}`);
    process.exit(0);
}
main().catch((e) => {
    console.error('Erro:', e.message);
    process.exit(1);
});
//# sourceMappingURL=extrair-oracoes-para-json.js.map