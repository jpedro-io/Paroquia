"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.ITENS_POR_PAGINA = exports.CAMINHO_IMAGENS = exports.CAMINHO_MANIFEST = void 0;
exports.catecismoCarregarArtigos = catecismoCarregarArtigos;
exports.catecismoBuscarPorSlug = catecismoBuscarPorSlug;
exports.catecismoPaginar = catecismoPaginar;
exports.catecismoDescricaoNeutra = catecismoDescricaoNeutra;
exports.catecismoCaminhoImagem = catecismoCaminhoImagem;
exports.catecismoCreditoImagem = catecismoCreditoImagem;
exports.catecismoEhSvgOriginal = catecismoEhSvgOriginal;
exports.catecismoRelacionados = catecismoRelacionados;
const fs = __importStar(require("fs"));
const path = __importStar(require("path"));
exports.CAMINHO_MANIFEST = path.resolve(process.cwd(), 'pacote_catequese_web/manifest.json');
exports.CAMINHO_IMAGENS = '/assets/images/catecismo/';
exports.ITENS_POR_PAGINA = 15;
function catecismoCarregarArtigos() {
    try {
        if (!fs.existsSync(exports.CAMINHO_MANIFEST)) {
            return [];
        }
        const json = fs.readFileSync(exports.CAMINHO_MANIFEST, 'utf-8');
        const dados = JSON.parse(json);
        return dados.articles ?? [];
    }
    catch {
        return [];
    }
}
function catecismoBuscarPorSlug(slug) {
    const artigos = catecismoCarregarArtigos();
    for (const a of artigos) {
        if ((a.slug ?? '') === slug) {
            return a;
        }
    }
    return null;
}
function catecismoPaginar(pagina = 1) {
    const artigos = catecismoCarregarArtigos();
    const total = artigos.length;
    const totalPaginas = Math.ceil(total / exports.ITENS_POR_PAGINA);
    let paginaAtual = pagina;
    if (paginaAtual < 1)
        paginaAtual = 1;
    if (paginaAtual > totalPaginas && totalPaginas > 0)
        paginaAtual = totalPaginas;
    const offset = (paginaAtual - 1) * exports.ITENS_POR_PAGINA;
    const paginaArtigos = artigos.slice(offset, offset + exports.ITENS_POR_PAGINA);
    return {
        artigos: paginaArtigos,
        pagina: paginaAtual,
        total_paginas: totalPaginas,
        total,
        pagina_anterior: paginaAtual > 1 ? paginaAtual - 1 : null,
        pagina_proxima: paginaAtual < totalPaginas ? paginaAtual + 1 : null,
    };
}
const MAPA_DESCRICOES = {
    introdução: 'Introdução ao estudo do catecismo com perguntas e respostas para compreensão da fé cristã.',
    graça: 'Reflexão sobre a graça, sacramentos, orações e liturgia na vida cristã.',
    'maternidade espiritual de maria': 'Considerações sobre a maternidade espiritual de Maria no plano da redenção.',
    'intercessão atual de maria': 'Estudo sobre a intercessão de Maria no céu junto a Deus.',
    'cooperação de maria': 'Reflexão sobre o papel de Maria na obra da redenção.',
    medianeira: 'Questão sobre Maria como medianeira entre Deus e os homens.',
    indulgências: 'Indulgências concedidas aos que ensinam ou aprendem o catecismo da doutrina cristã.',
    'pequeno manual do católico': 'Manual resumido com ensinamentos essenciais para a vida católica.',
    'membros da igreja': 'Quem são os membros da Igreja e sua comunhão na fé.',
    eutanásia: 'Catecismo resumido sobre a eutanásia à luz da doutrina cristã.',
    'a oração': 'O que é a oração e o que devemos pedir a Deus.',
    'conselhos do papa pio xii': 'Conselhos do Papa Pio XII dirigidos aos jovens.',
    'santificação dos dias santos': 'Como santificar os dias santos conforme a lei de Deus.',
    'primeira comunhão': 'Doutrina resumida para preparar as crianças para a primeira comunhão.',
    matrimônio: 'Ensinamentos sobre o sacramento do matrimônio e seus capítulos.',
    divórcio: 'A visão da Igreja sobre o divórcio e a indissolubilidade do matrimônio.',
    'infalibilidade do papa': 'Estudo sobre a infalibilidade papal no ensino da fé.',
    'união livre': 'Considerações sobre a união livre à luz do sacramento do matrimônio.',
    'casamento civil': 'A cerimônia chamada casamento civil na perspectiva catequética.',
    'pecados contra': 'Quais são os pecados contra os mandamentos da lei de Deus.',
    'salvar a alma': 'A necessidade de conhecer a doutrina e os mandamentos para salvar a alma.',
    'a religião': 'O que é a religião e sua importância na vida do cristão.',
    inferno: 'O inferno como separação eterna de Deus.',
    'catecismo de são pio x': 'Ensinamentos do Catecismo de São Pio X sobre a doutrina cristã.',
    'conhecimento da religião': 'A necessidade do conhecimento da religião para a vida cristã.',
    'o que é a fé': 'O que é a fé e seu papel na vida do cristão.',
    'ave-maria': 'Catecismo de São Pio X sobre a Ave-Maria.',
    namoro: 'Pequeno catecismo sobre o namoro cristão.',
    'carta encíclica': 'Estudo sobre a Carta Encíclica Acerbo Nimis.',
    'santo sacrifício da missa': 'O Santo Sacrifício da Missa no Catecismo de São Pio X.',
    modernismo: 'Catecismo sobre o modernismo e seus desafios à fé.',
    'coroa de espinhos do papa': 'Simbolismo da coroa de espinhos e do papado.',
    'tu és pedro': 'O significado de "Tu és Pedro" na fundação da Igreja.',
    fecundidade: 'A fecundidade no casamento e a esterilidade voluntária.',
    'evangelho dominical': 'Comentário apologético do Evangelho dominical.',
    impedimentos: 'Os impedimentos do casamento no catecismo do matrimônio.',
};
function catecismoDescricaoNeutra(titulo) {
    const tituloLower = titulo.toLowerCase();
    for (const [chave, descricao] of Object.entries(MAPA_DESCRICOES)) {
        if (tituloLower.includes(chave)) {
            return descricao;
        }
    }
    return 'Estudo catequético sobre o tema apresentado no título.';
}
function catecismoCaminhoImagem(imageFile) {
    const nomeArquivo = String(imageFile).replace(/^assets\//, '');
    return `${exports.CAMINHO_IMAGENS}${nomeArquivo}`;
}
function catecismoCreditoImagem(artigo) {
    const autor = escaparHtml(String(artigo.image_author ?? ''));
    const fonte = artigo.image_source_url ?? null;
    const licenca = artigo.image_license ?? null;
    const partes = [];
    if (autor)
        partes.push(`Imagem: ${autor}`);
    if (fonte)
        partes.push(`<a href="${escaparHtml(String(fonte))}" target="_blank" rel="noopener">Fonte</a>`);
    if (licenca)
        partes.push(`Licença: ${escaparHtml(String(licenca))}`);
    return partes.join(' · ');
}
function catecismoEhSvgOriginal(imageFile) {
    return String(imageFile).toLowerCase().endsWith('.svg');
}
function escaparHtml(texto) {
    return texto
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#039;');
}
function catecismoRelacionados(slugAtual) {
    const artigos = catecismoCarregarArtigos();
    return artigos
        .filter(a => a.slug !== slugAtual)
        .slice(0, 4);
}
//# sourceMappingURL=catecismo-dados.js.map