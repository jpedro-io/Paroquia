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
const ARQUIVO_JSON = path_1.default.resolve(process.cwd(), '../arsenal_catolico_acervo_oracoes.json');
const CHAVE_ORIGEM = 'url';
async function garantirTabela() {
    await (0, database_1.query)(`
    CREATE TABLE IF NOT EXISTS acervo_oracoes (
      id SERIAL PRIMARY KEY,
      origem_id VARCHAR(191) NOT NULL,
      slug VARCHAR(200) DEFAULT NULL,
      titulo VARCHAR(200) NOT NULL,
      conteudo_texto TEXT DEFAULT NULL,
      conteudo_html TEXT DEFAULT NULL,
      data_publicacao TIMESTAMP DEFAULT NULL,
      categorias JSON DEFAULT NULL,
      tags JSON DEFAULT NULL,
      url_origem VARCHAR(500) DEFAULT NULL,
      criado_em TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
      atualizado_em TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
      UNIQUE (origem_id)
    )
  `);
}
function lerRegistros() {
    if (!fs_1.default.existsSync(ARQUIVO_JSON)) {
        throw new Error(`Arquivo JSON não encontrado: ${ARQUIVO_JSON}`);
    }
    const json = fs_1.default.readFileSync(ARQUIVO_JSON, 'utf-8');
    const dados = JSON.parse(json);
    if (!dados.records || !Array.isArray(dados.records)) {
        throw new Error("O JSON não contém um array 'records'.");
    }
    return dados.records;
}
function valorOpcional(registro, campo) {
    return Object.prototype.hasOwnProperty.call(registro, campo) && registro[campo] !== null
        ? String(registro[campo])
        : null;
}
function valorArrayJson(registro, campo) {
    if (!Object.prototype.hasOwnProperty.call(registro, campo) || registro[campo] === null) {
        return null;
    }
    return JSON.stringify(registro[campo]);
}
function dataParaDateTime(data) {
    if (!data)
        return null;
    const dateTime = new Date(data);
    if (isNaN(dateTime.getTime()))
        return null;
    return dateTime.toISOString().slice(0, 19).replace('T', ' ');
}
async function importar(dryRun) {
    const registros = lerRegistros();
    const total = registros.length;
    console.log(`Registros encontrados no JSON: ${total}`);
    console.log(`Modo ${dryRun ? 'DRY-RUN (sem gravar)' : 'IMPORTAÇÃO REAL'}\n`);
    let inseridos = 0;
    let atualizados = 0;
    let falhados = 0;
    const erros = [];
    await garantirTabela();
    for (let indice = 0; indice < total; indice++) {
        const registro = registros[indice];
        try {
            const origemId = valorOpcional(registro, CHAVE_ORIGEM) ?? valorOpcional(registro, 'id');
            if (!origemId) {
                throw new Error(`Registro ${indice} sem ${CHAVE_ORIGEM} nem id.`);
            }
            const titulo = valorOpcional(registro, 'title');
            if (!titulo) {
                throw new Error(`Registro ${indice} sem título.`);
            }
            const params = {
                origem_id: origemId,
                slug: valorOpcional(registro, 'slug'),
                titulo: titulo,
                conteudo_texto: valorOpcional(registro, 'content_text'),
                conteudo_html: valorOpcional(registro, 'content_html'),
                data_publicacao: dataParaDateTime(valorOpcional(registro, 'date')),
                categorias: valorArrayJson(registro, 'categories'),
                tags: valorArrayJson(registro, 'tags'),
                url_origem: valorOpcional(registro, 'url'),
            };
            const existente = await (0, database_1.queryOne)('SELECT 1 FROM acervo_oracoes WHERE origem_id = $1 LIMIT 1', [origemId]);
            const jaExiste = !!existente;
            if (!dryRun) {
                if (jaExiste) {
                    await (0, database_1.query)(`
            UPDATE acervo_oracoes
            SET slug = $1, titulo = $2, conteudo_texto = $3, conteudo_html = $4,
                data_publicacao = $5, categorias = $6, tags = $7, url_origem = $8,
                atualizado_em = CURRENT_TIMESTAMP
            WHERE origem_id = $9
          `, [params.slug, params.titulo, params.conteudo_texto, params.conteudo_html,
                        params.data_publicacao, params.categorias, params.tags, params.url_origem, params.origem_id]);
                    atualizados++;
                }
                else {
                    await (0, database_1.query)(`
            INSERT INTO acervo_oracoes (origem_id, slug, titulo, conteudo_texto, conteudo_html, data_publicacao, categorias, tags, url_origem)
            VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
          `, [params.origem_id, params.slug, params.titulo, params.conteudo_texto, params.conteudo_html,
                        params.data_publicacao, params.categorias, params.tags, params.url_origem]);
                    inseridos++;
                }
            }
            else {
                if (jaExiste)
                    atualizados++;
                else
                    inseridos++;
            }
            console.log(`  [${indice + 1}/${total}] OK - ${titulo}`);
        }
        catch (e) {
            falhados++;
            erros.push(`Registro ${indice}: ${e.message}`);
            console.log(`  [${indice + 1}/${total}] FALHA - ${e.message}`);
        }
    }
    return { total, inseridos, atualizados, falhados, erros, dryRun };
}
function exibirResultado(resultado) {
    console.log('\n========================================');
    console.log('RESULTADO DA IMPORTAÇÃO');
    console.log('========================================');
    console.log(`Total de registros no JSON: ${resultado.total}`);
    console.log(`Inseridos:                  ${resultado.inseridos}`);
    console.log(`Atualizados:                ${resultado.atualizados}`);
    console.log(`Falhas:                     ${resultado.falhados}`);
    console.log(`Modo:                       ${resultado.dryRun ? 'DRY-RUN (sem gravar)' : 'IMPORTAÇÃO REAL'}`);
    if (resultado.erros.length > 0) {
        console.log('\nErros:');
        for (const erro of resultado.erros) {
            console.log(`  - ${erro}`);
        }
    }
    console.log('\n========================================');
    if (resultado.dryRun) {
        console.log('COMANDOS EXATOS PARA TESTAR E IMPORTAR:');
        console.log('  1. Teste sem gravar:');
        console.log('     npx tsx src/scripts/importar-acervo.ts --dry-run');
        console.log('  2. Importar de verdade:');
        console.log('     npx tsx src/scripts/importar-acervo.ts');
    }
    else {
        console.log('Importação concluída. Para reimportar (idempotente):');
        console.log('  npx tsx src/scripts/importar-acervo.ts');
    }
    console.log('========================================');
}
async function main() {
    const dryRun = process.argv.includes('--dry-run') || process.argv.includes('-n');
    try {
        const resultado = await importar(dryRun);
        exibirResultado(resultado);
        process.exit(resultado.falhados > 0 ? 1 : 0);
    }
    catch (e) {
        console.error('Erro fatal:', e.message);
        process.exit(1);
    }
}
main();
//# sourceMappingURL=importar-acervo.js.map