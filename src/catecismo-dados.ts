import * as fs from 'fs';
import * as path from 'path';

export const CAMINHO_MANIFEST = path.resolve(process.cwd(), 'pacote_catequese_web/manifest.json');
export const CAMINHO_IMAGENS = '/assets/images/catecismo/';
export const ITENS_POR_PAGINA = 15;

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

export function catecismoCarregarArtigos(): Artigo[] {
  try {
    if (!fs.existsSync(CAMINHO_MANIFEST)) {
      return [];
    }
    const json = fs.readFileSync(CAMINHO_MANIFEST, 'utf-8');
    const dados = JSON.parse(json);
    return dados.articles ?? [];
  } catch {
    return [];
  }
}

export function catecismoBuscarPorSlug(slug: string): Artigo | null {
  const artigos = catecismoCarregarArtigos();
  for (const a of artigos) {
    if ((a.slug ?? '') === slug) {
      return a;
    }
  }
  return null;
}

export function catecismoPaginar(pagina = 1): PaginaArtigos {
  const artigos = catecismoCarregarArtigos();
  const total = artigos.length;
  const totalPaginas = Math.ceil(total / ITENS_POR_PAGINA);
  let paginaAtual = pagina;
  if (paginaAtual < 1) paginaAtual = 1;
  if (paginaAtual > totalPaginas && totalPaginas > 0) paginaAtual = totalPaginas;
  const offset = (paginaAtual - 1) * ITENS_POR_PAGINA;
  const paginaArtigos = artigos.slice(offset, offset + ITENS_POR_PAGINA);

  return {
    artigos: paginaArtigos,
    pagina: paginaAtual,
    total_paginas: totalPaginas,
    total,
    pagina_anterior: paginaAtual > 1 ? paginaAtual - 1 : null,
    pagina_proxima: paginaAtual < totalPaginas ? paginaAtual + 1 : null,
  };
}

const MAPA_DESCRICOES: Record<string, string> = {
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

export function catecismoDescricaoNeutra(titulo: string): string {
  const tituloLower = titulo.toLowerCase();
  for (const [chave, descricao] of Object.entries(MAPA_DESCRICOES)) {
    if (tituloLower.includes(chave)) {
      return descricao;
    }
  }
  return 'Estudo catequético sobre o tema apresentado no título.';
}

export function catecismoCaminhoImagem(imageFile: string): string {
  const nomeArquivo = String(imageFile).replace(/^assets\//, '');
  return `${CAMINHO_IMAGENS}${nomeArquivo}`;
}

export function catecismoCreditoImagem(artigo: Artigo): string {
  const autor = escaparHtml(String(artigo.image_author ?? ''));
  const fonte = artigo.image_source_url ?? null;
  const licenca = artigo.image_license ?? null;

  const partes: string[] = [];
  if (autor) partes.push(`Imagem: ${autor}`);
  if (fonte) partes.push(`<a href="${escaparHtml(String(fonte))}" target="_blank" rel="noopener">Fonte</a>`);
  if (licenca) partes.push(`Licença: ${escaparHtml(String(licenca))}`);

  return partes.join(' · ');
}

export function catecismoEhSvgOriginal(imageFile: string): boolean {
  return String(imageFile).toLowerCase().endsWith('.svg');
}

function escaparHtml(texto: string): string {
  return texto
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

export function catecismoRelacionados(slugAtual: string): Artigo[] {
  const artigos = catecismoCarregarArtigos();
  return artigos
    .filter(a => a.slug !== slugAtual)
    .slice(0, 4);
}
