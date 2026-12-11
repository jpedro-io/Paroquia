export declare const CAMINHO_MANIFEST: string;
export declare const CAMINHO_IMAGENS = "/assets/images/catecismo/";
export declare const ITENS_POR_PAGINA = 15;
interface Artigo {
    order?: number;
    title?: string;
    slug?: string;
    image_file?: string;
    image_alt?: string;
    image_author?: string;
    image_source_url?: string;
    image_license?: string;
    page?: number;
    [key: string]: any;
}
export interface PaginaArtigos {
    artigos: Artigo[];
    pagina: number;
    total_paginas: number;
    total: number;
    pagina_anterior: number | null;
    pagina_proxima: number | null;
}
export declare function catecismoCarregarArtigos(): Artigo[];
export declare function catecismoBuscarPorSlug(slug: string): Artigo | null;
export declare function catecismoPaginar(pagina?: number): PaginaArtigos;
export declare function catecismoDescricaoNeutra(titulo: string): string;
export declare function catecismoCaminhoImagem(imageFile: string): string;
export declare function catecismoCreditoImagem(artigo: Artigo): string;
export declare function catecismoEhSvgOriginal(imageFile: string): boolean;
export declare function catecismoRelacionados(slugAtual: string): Artigo[];
export {};
//# sourceMappingURL=catecismo-dados.d.ts.map