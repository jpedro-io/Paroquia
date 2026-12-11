"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.oracoesListar = oracoesListar;
exports.oracaoBuscarPorId = oracaoBuscarPorId;
exports.oracoesCategorias = oracoesCategorias;
exports.oracoesContarPorCategoria = oracoesContarPorCategoria;
const fs_1 = __importDefault(require("fs"));
const path_1 = __importDefault(require("path"));
const CAMINHO_JSON = path_1.default.join(process.cwd(), 'src', 'data', 'oracoes.json');
let cache = null;
function carregar() {
    if (cache)
        return cache;
    const conteudo = fs_1.default.readFileSync(CAMINHO_JSON, 'utf8');
    cache = JSON.parse(conteudo);
    return cache;
}
function invalidaCache() {
    cache = null;
}
/**
 * Lista orações com filtros e paginação (mesma API da rota /api/oracoes).
 */
function oracoesListar({ tipo, categoria, idioma, status, ativo = '1', limite = 20, pagina = 1, busca, }) {
    const itens = carregar();
    let filtrados = itens.filter((o) => {
        if (ativo === '1' && o.ativo !== 1 && o.ativo !== '1')
            return false;
        if (ativo === '0' && o.ativo !== 0 && o.ativo !== '0')
            return false;
        if (tipo && o.tipo !== tipo)
            return false;
        if (categoria && o.categoria !== categoria)
            return false;
        if (idioma && o.idioma !== idioma)
            return false;
        if (status && o.status_editorial !== status)
            return false;
        if (busca) {
            const termo = busca.toLowerCase();
            const tit = String(o.titulo ?? '').toLowerCase();
            const txt = String(o.texto ?? '').toLowerCase();
            if (!tit.includes(termo) && !txt.includes(termo))
                return false;
        }
        return true;
    });
    filtrados.sort((a, b) => {
        const ca = String(a.categoria ?? '').localeCompare(String(b.categoria ?? ''));
        if (ca !== 0)
            return ca;
        const oa = Number(a.ordem_novena ?? 0);
        const ob = Number(b.ordem_novena ?? 0);
        if (oa !== ob)
            return oa - ob;
        return String(a.titulo ?? '').localeCompare(String(b.titulo ?? ''));
    });
    const total = filtrados.length;
    const limiteNum = Math.min(Math.max(limite, 1), 100);
    const paginaNum = Math.max(pagina, 1);
    const offset = (paginaNum - 1) * limiteNum;
    const paginaItems = filtrados.slice(offset, offset + limiteNum);
    return {
        sucesso: true,
        dados: paginaItems,
        paginacao: {
            total,
            pagina: paginaNum,
            limite: limiteNum,
            total_paginas: Math.ceil(total / limiteNum),
        },
    };
}
/**
 * Busca uma oração pelo ID.
 */
function oracaoBuscarPorId(id) {
    const itens = carregar();
    return itens.find((o) => o.id === id) ?? null;
}
/**
 * Lista todas as categorias distintas (para o índice).
 */
function oracoesCategorias() {
    const itens = carregar();
    const cats = [...new Set(itens.map((o) => o.categoria).filter(Boolean))];
    return cats.sort();
}
/**
 * Conta orações de uma categoria.
 */
function oracoesContarPorCategoria(categoria) {
    const itens = carregar();
    return itens.filter((o) => o.categoria === categoria).length;
}
//# sourceMappingURL=oracoes-dados.js.map