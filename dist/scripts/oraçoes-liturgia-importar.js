"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const dotenv_1 = __importDefault(require("dotenv"));
const path_1 = __importDefault(require("path"));
const fs_1 = __importDefault(require("fs"));
const database_1 = require("../database");
dotenv_1.default.config({ path: path_1.default.resolve(process.cwd(), '../.env') });
const CAMINHO_JSON_PADRAO = path_1.default.resolve(process.cwd(), '../arsenal_catolico_acervo_oracoes.json');
async function main() {
    const args = process.argv.slice(2);
    const caminhoJson = args.find(arg => !arg.startsWith('--')) ?? CAMINHO_JSON_PADRAO;
    const dryRun = args.includes('--dry-run');
    if (!fs_1.default.existsSync(caminhoJson)) {
        console.error(`Arquivo não encontrado: ${caminhoJson}`);
        process.exit(1);
    }
    let json;
    try {
        const conteudo = fs_1.default.readFileSync(caminhoJson, 'utf-8');
        json = JSON.parse(conteudo);
    }
    catch (e) {
        console.error('JSON inválido:', e.message);
        process.exit(1);
    }
    if (!json || !json.records) {
        console.error('JSON inválido ou sem registros.');
        process.exit(1);
    }
    const records = json.records;
    console.log(`Registros encontrados no JSON: ${records.length}`);
    if (!dryRun) {
        // Limpa dados anteriores de importação desta fonte (opcional)
        await (0, database_1.query)("DELETE FROM oracoes WHERE fonte = 'Canção Nova - Liturgia Diária (APK)' OR fonte LIKE '%Canção Nova%'");
    }
    let inseridos = 0;
    let ignorados = 0;
    let erros = 0;
    for (const rec of records) {
        const titulo = rec.title ?? null;
        const texto = rec.content_text ?? null;
        if (!titulo || !texto) {
            ignorados++;
            continue;
        }
        // Categoria amigável baseada nas categorias/tags do registro
        const categorias = rec.categories ?? [];
        const tags = rec.tags ?? [];
        let categoria = 'Orações Canção Nova';
        if (categorias.includes('Novenas')) {
            categoria = 'Novenas';
        }
        else if (categorias.includes('Ladainhas')) {
            categoria = 'Ladainhas';
        }
        else if (categorias.includes('Cantos Católicos')) {
            categoria = 'Cantos Católicos';
        }
        else if (tags.includes('Orações em Latim') || tags.includes('tag:oracoes-em-latim')) {
            categoria = 'Orações em Latim';
        }
        else if (tags.includes('tag:atos-de-consagracao')) {
            categoria = 'Atos de Consagração';
        }
        else if (tags.includes('tag:oracoes-catolicas-diarias')) {
            categoria = 'Orações Católicas Diárias';
        }
        const tipo = categorias.includes('Novenas') ? 'novena' : 'oracao';
        const fonte = 'Canção Nova - Liturgia Diária (APK)';
        const licenca = json.source ?? null;
        try {
            if (dryRun) {
                console.log(`[DRY-RUN] ${titulo} | ${categoria} | ${tipo}`);
                inseridos++;
            }
            else {
                await (0, database_1.query)(`INSERT INTO oracoes (tipo, titulo, texto, categoria, autoria, fonte, licenca, ordem_novena, ativo)
           VALUES ($1, $2, $3, $4, NULL, $5, $6, NULL, 1)`, [tipo, titulo, texto, categoria, fonte, licenca]);
                inseridos++;
            }
        }
        catch (e) {
            erros++;
            console.error(`ERRO em '${titulo}': ${e.message}`);
        }
    }
    console.log('\nConcluído.');
    console.log(`Inseridos: ${inseridos} | Ignorados: ${ignorados} | Erros: ${erros}`);
    if (dryRun) {
        console.log('\n(Modo dry-run: nada foi gravado no banco.)');
    }
}
main().catch((err) => {
    console.error('Erro fatal:', err);
    process.exit(1);
});
//# sourceMappingURL=ora%C3%A7oes-liturgia-importar.js.map