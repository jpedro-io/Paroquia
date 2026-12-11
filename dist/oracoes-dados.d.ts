/**
 * Lista orações com filtros e paginação (mesma API da rota /api/oracoes).
 */
export declare function oracoesListar({ tipo, categoria, idioma, status, ativo, limite, pagina, busca, }: {
    tipo?: string | null;
    categoria?: string | null;
    idioma?: string | null;
    status?: string | null;
    ativo?: string;
    limite?: number;
    pagina?: number;
    busca?: string | null;
}): {
    sucesso: boolean;
    dados: any[];
    paginacao: {
        total: number;
        pagina: number;
        limite: number;
        total_paginas: number;
    };
};
/**
 * Busca uma oração pelo ID.
 */
export declare function oracaoBuscarPorId(id: number): any | null;
/**
 * Lista todas as categorias distintas (para o índice).
 */
export declare function oracoesCategorias(): string[];
/**
 * Conta orações de uma categoria.
 */
export declare function oracoesContarPorCategoria(categoria: string): number;
//# sourceMappingURL=oracoes-dados.d.ts.map