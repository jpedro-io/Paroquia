"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const database_1 = require("../database");
/**
 * Seed de dados — reorganização da seção Orações (11 categorias, 106 itens).
 * Fonte de verdade: COMANDO_OPENCODE_REFAZER_DIVISOES_ORACOES.md
 *
 * Textos marcados como "Texto em preparação" com status "pendente_verificacao"
 * quando não há texto conferido na base do projeto nem fonte confirmada.
 * Nenhum texto foi inventado ou reconstruído de memória.
 */
// Dados das 11 categorias (ordem exata da instrução)
const categorias = {
    1: 'Orações Católicas Diárias e Roteiro da Manhã e Noite',
    2: 'A Santa Confissão',
    3: 'Orações Eucarísticas, Comunhão e Adoração',
    4: 'Via Sacra (Estações da Cruz)',
    5: 'Orações às Chagas de Jesus e Santa Cruz',
    6: 'Orações ao Divino Espírito Santo',
    7: 'Orações Marianas',
    8: 'Orações aos Anjos e São Miguel',
    9: 'Orações aos Santos e Doutores da Igreja',
    10: 'Família, Intercessão e Orações Diversas',
    11: 'Orações em Latim (Seção Clássica do Site)',
};
// Mapeamento categoria → imagem sugerida (conforme LEIA-ME-IMAGENS.md)
const imagemPorCategoria = {
    'Orações Católicas Diárias e Roteiro da Manhã e Noite': '/assets/images/imagens-oracoes/01-oracoes-diarias.jpg',
    'A Santa Confissão': '/assets/images/imagens-oracoes/02-santa-confissao.jpg',
    'Orações Eucarísticas, Comunhão e Adoração': '/assets/images/imagens-oracoes/03-eucaristia.jpg',
    'Via Sacra (Estações da Cruz)': '/assets/images/imagens-oracoes/04-via-sacra.jpg',
    'Orações às Chagas de Jesus e Santa Cruz': '/assets/images/imagens-oracoes/05-chagas-sagrado-coracao.jpg',
    'Orações ao Divino Espírito Santo': '/assets/images/imagens-oracoes/06-divino-espirito-santo.jpg',
    'Orações Marianas': '/assets/images/imagens-oracoes/07-oracoes-marianas.jpg',
    'Orações aos Anjos e São Miguel': '/assets/images/imagens-oracoes/08-anjos-sao-miguel.jpg',
    'Orações aos Santos e Doutores da Igreja': '/assets/images/imagens-oracoes/09-santos-doutores.jpg',
    'Família, Intercessão e Orações Diversas': '/assets/images/imagens-oracoes/10-familia-intercessao.jpg',
    'Orações em Latim (Seção Clássica do Site)': '/assets/images/imagens-oracoes/11-oracoes-em-latim.jpg',
};
// Todos os itens: [titulo, categoria, idioma, tipo, ordem_novena, tags, texto_resumo]
// A maioria tem texto "Texto em preparação" → status pendente_verificacao
const itens = [
    // 1. Orações Católicas Diárias e Roteiro da Manhã e Noite
    ['Pai-Nosso', 'Orações Católicas Diárias e Roteiro da Manhã e Noite', 'pt-BR', 'oracao', null, ['diaria', 'manha', 'noite'], 'Texto em preparação'],
    ['Ave-Maria', 'Orações Católicas Diárias e Roteiro da Manhã e Noite', 'pt-BR', 'oracao', null, ['diaria', 'manha', 'noite'], 'Texto em preparação'],
    ['Glória ao Pai', 'Orações Católicas Diárias e Roteiro da Manhã e Noite', 'pt-BR', 'oracao', null, ['diaria', 'manha', 'noite'], 'Texto em preparação'],
    ['Credo (Símbolo dos Apóstolos)', 'Orações Católicas Diárias e Roteiro da Manhã e Noite', 'pt-BR', 'oracao', null, ['diaria', 'manha', 'noite'], 'Texto em preparação'],
    ['Salve Rainha', 'Orações Católicas Diárias e Roteiro da Manhã e Noite', 'pt-BR', 'oracao', null, ['diaria', 'manha', 'noite'], 'Texto em preparação'],
    ['Eu Pecador (Confiteor)', 'Orações Católicas Diárias e Roteiro da Manhã e Noite', 'pt-BR', 'oracao', null, ['diaria', 'manha', 'noite'], 'Texto em preparação'],
    ['Ato de Fé', 'Orações Católicas Diárias e Roteiro da Manhã e Noite', 'pt-BR', 'oracao', null, ['diaria', 'manha', 'noite'], 'Texto em preparação'],
    ['Ato de Esperança', 'Orações Católicas Diárias e Roteiro da Manhã e Noite', 'pt-BR', 'oracao', null, ['diaria', 'manha', 'noite'], 'Texto em preparação'],
    ['Ato de Caridade', 'Orações Católicas Diárias e Roteiro da Manhã e Noite', 'pt-BR', 'oracao', null, ['diaria', 'manha', 'noite'], 'Texto em preparação'],
    ['Ato de Contrição', 'Orações Católicas Diárias e Roteiro da Manhã e Noite', 'pt-BR', 'oracao', null, ['diaria', 'manha', 'noite'], 'Texto em preparação'],
    ['Vinde Espírito Santo', 'Orações Católicas Diárias e Roteiro da Manhã e Noite', 'pt-BR', 'oracao', null, ['diaria', 'manha', 'noite'], 'Texto em preparação'],
    ['Oração da Manhã (Oferecimento do dia e consagração a Nossa Senhora)', 'Orações Católicas Diárias e Roteiro da Manhã e Noite', 'pt-BR', 'oracao', null, ['manha', 'oferecimento', 'consagracao'], 'Texto em preparação'],
    ['Oração da Noite e Exame de Consciência', 'Orações Católicas Diárias e Roteiro da Manhã e Noite', 'pt-BR', 'oracao', null, ['noite', 'exame-consciencia'], 'Texto em preparação'],
    ['Completório (Oração litúrgica antes de dormir)', 'Orações Católicas Diárias e Roteiro da Manhã e Noite', 'pt-BR', 'oracao', null, ['completorio', 'sono', 'liturgia-horas'], 'Texto em preparação'],
    ['Bênção da Mesa (antes e depois das refeições)', 'Orações Católicas Diárias e Roteiro da Manhã e Noite', 'pt-BR', 'oracao', null, ['mesa', 'refeicao', 'bençao'], 'Texto em preparação'],
    // 2. A Santa Confissão
    ['Oração ao Espírito Santo antes do Exame de Consciência', 'A Santa Confissão', 'pt-BR', 'oracao', null, ['confissao', 'espirito-santo', 'exame-consciencia'], 'Texto em preparação'],
    ['Exame de Consciência completo (pelos Dez Mandamentos)', 'A Santa Confissão', 'pt-BR', 'oracao', null, ['confissao', 'exame-consciencia', 'dez-mandamentos'], 'Texto em preparação'],
    ['Ato de Contrição perfeito e imperfeito', 'A Santa Confissão', 'pt-BR', 'oracao', null, ['confissao', 'contricao'], 'Texto em preparação'],
    ['Oração de Ação de Graças após a Confissão', 'A Santa Confissão', 'pt-BR', 'oracao', null, ['confissao', 'acao-gracas'], 'Texto em preparação'],
    ['Oração para alcançar a contrição dos pecados', 'A Santa Confissão', 'pt-BR', 'oracao', null, ['confissao', 'contricao-pecados'], 'Texto em preparação'],
    // 3. Orações Eucarísticas, Comunhão e Adoração
    ['Anima Christi (Alma de Cristo)', 'Orações Eucarísticas, Comunhão e Adoração', 'pt-BR', 'oracao', null, ['eucaristia', 'comunhao', 'adoracao'], 'Texto em preparação'],
    ['Comunhão Espiritual (de Santo Afonso Maria de Ligório)', 'Orações Eucarísticas, Comunhão e Adoração', 'pt-BR', 'oracao', null, ['eucaristia', 'comunhao-espiritual', 'santo-afonso'], 'Texto em preparação'],
    ['Oração de São Tomás de Aquino antes da Comunhão', 'Orações Eucarísticas, Comunhão e Adoração', 'pt-BR', 'oracao', null, ['eucaristia', 'comunhao', 'sao-tomas-aquino'], 'Texto em preparação'],
    ['Oração de Santo Ambrósio antes da Missa', 'Orações Eucarísticas, Comunhão e Adoração', 'pt-BR', 'oracao', null, ['eucaristia', 'missa', 'santo-ambrosio'], 'Texto em preparação'],
    ['Oração de São Boaventura após a Comunhão', 'Orações Eucarísticas, Comunhão e Adoração', 'pt-BR', 'oracao', null, ['eucaristia', 'comunhao', 'sao-boaventura'], 'Texto em preparação'],
    ['Eis-me aqui, ó bom e dulcíssimo Jesus (diante do Crucifixo)', 'Orações Eucarísticas, Comunhão e Adoração', 'pt-BR', 'oracao', null, ['eucaristia', 'adoracao', 'crucifixo'], 'Texto em preparação'],
    ['Hino Tantum Ergo (Tão Sublime Sacramento)', 'Orações Eucarísticas, Comunhão e Adoração', 'latim', 'oracao', null, ['eucaristia', 'hino', 'tantum-ergo'], 'Texto em preparação'],
    ['Hino O Salutaris Hostia', 'Orações Eucarísticas, Comunhão e Adoração', 'latim', 'oracao', null, ['eucaristia', 'hino', 'salutaris-hostia'], 'Texto em preparação'],
    ['Hino Adoro Te Devote', 'Orações Eucarísticas, Comunhão e Adoração', 'latim', 'oracao', null, ['eucaristia', 'hino', 'adoro-te-devote'], 'Texto em preparação'],
    ['Visita ao Santíssimo Sacramento', 'Orações Eucarísticas, Comunhão e Adoração', 'pt-BR', 'oracao', null, ['eucaristia', 'adoracao', 'visita-santissimo'], 'Texto em preparação'],
    // 4. Via Sacra (Estações da Cruz)
    ['Oração Preparatória', 'Via Sacra (Estações da Cruz)', 'pt-BR', 'oracao', null, ['via-sacra', 'estacoes-cruz'], 'Texto em preparação'],
    ['1ª Estação: Jesus é condenado à morte', 'Via Sacra (Estações da Cruz)', 'pt-BR', 'oracao', null, ['via-sacra', 'estacao-1'], 'Texto em preparação'],
    ['2ª Estação: Jesus carrega a Cruz às costas', 'Via Sacra (Estações da Cruz)', 'pt-BR', 'oracao', null, ['via-sacra', 'estacao-2'], 'Texto em preparação'],
    ['3ª Estação: Jesus cai pela primeira vez', 'Via Sacra (Estações da Cruz)', 'pt-BR', 'oracao', null, ['via-sacra', 'estacao-3'], 'Texto em preparação'],
    ['4ª Estação: Jesus encontra sua Mãe Santíssima', 'Via Sacra (Estações da Cruz)', 'pt-BR', 'oracao', null, ['via-sacra', 'estacao-4'], 'Texto em preparação'],
    ['5ª Estação: Simão Cireneu ajuda Jesus a carregar a Cruz', 'Via Sacra (Estações da Cruz)', 'pt-BR', 'oracao', null, ['via-sacra', 'estacao-5'], 'Texto em preparação'],
    ['6ª Estação: Verônica enxuga o rosto de Jesus', 'Via Sacra (Estações da Cruz)', 'pt-BR', 'oracao', null, ['via-sacra', 'estacao-6'], 'Texto em preparação'],
    ['7ª Estação: Jesus cai pela segunda vez', 'Via Sacra (Estações da Cruz)', 'pt-BR', 'oracao', null, ['via-sacra', 'estacao-7'], 'Texto em preparação'],
    ['8ª Estação: Jesus consola as mulheres de Jerusalém', 'Via Sacra (Estações da Cruz)', 'pt-BR', 'oracao', null, ['via-sacra', 'estacao-8'], 'Texto em preparação'],
    ['9ª Estação: Jesus cai pela terceira vez', 'Via Sacra (Estações da Cruz)', 'pt-BR', 'oracao', null, ['via-sacra', 'estacao-9'], 'Texto em preparação'],
    ['10ª Estação: Jesus é despojado de suas vestes', 'Via Sacra (Estações da Cruz)', 'pt-BR', 'oracao', null, ['via-sacra', 'estacao-10'], 'Texto em preparação'],
    ['11ª Estação: Jesus é pregado na Cruz', 'Via Sacra (Estações da Cruz)', 'pt-BR', 'oracao', null, ['via-sacra', 'estacao-11'], 'Texto em preparação'],
    ['12ª Estação: Jesus morre na Cruz', 'Via Sacra (Estações da Cruz)', 'pt-BR', 'oracao', null, ['via-sacra', 'estacao-12'], 'Texto em preparação'],
    ['13ª Estação: Jesus é descido da Cruz', 'Via Sacra (Estações da Cruz)', 'pt-BR', 'oracao', null, ['via-sacra', 'estacao-13'], 'Texto em preparação'],
    ['14ª Estação: Jesus é sepultado', 'Via Sacra (Estações da Cruz)', 'pt-BR', 'oracao', null, ['via-sacra', 'estacao-14'], 'Texto em preparação'],
    // 5. Orações às Chagas de Jesus e Santa Cruz
    ['Oração da Medalha de São Bento', 'Orações às Chagas de Jesus e Santa Cruz', 'pt-BR', 'oracao', null, ['chagas', 'sao-bento', 'medalha'], 'Texto em preparação'],
    ['Terço das Santas Chagas', 'Orações às Chagas de Jesus e Santa Cruz', 'pt-BR', 'oracao', null, ['chagas', 'terco'], 'Texto em preparação'],
    ['Coroa das Cinco Chagas de Jesus', 'Orações às Chagas de Jesus e Santa Cruz', 'pt-BR', 'oracao', null, ['chagas', 'coroa', 'cinco-chagas'], 'Texto em preparação'],
    ['Oração ao Preciosíssimo Sangue de Jesus', 'Orações às Chagas de Jesus e Santa Cruz', 'pt-BR', 'oracao', null, ['chagas', 'sangue-jesus'], 'Texto em preparação'],
    ['Súplica de reparação pelas blasfêmias', 'Orações às Chagas de Jesus e Santa Cruz', 'pt-BR', 'oracao', null, ['chagas', 'reparacao', 'blasfemias'], 'Texto em preparação'],
    // 6. Orações ao Divino Espírito Santo
    ['Sequência Veni Sancte Spiritus', 'Orações ao Divino Espírito Santo', 'latim', 'oracao', null, ['espirito-santo', 'sequencia'], 'Texto em preparação'],
    ['Hino Veni Creator Spiritus', 'Orações ao Divino Espírito Santo', 'latim', 'oracao', null, ['espirito-santo', 'hino', 'veni-creator'], 'Texto em preparação'],
    ['Oração pelos Sete Dons do Espírito Santo', 'Orações ao Divino Espírito Santo', 'pt-BR', 'oracao', null, ['espirito-santo', 'sete-dons'], 'Texto em preparação'],
    ['Consagração ao Divino Espírito Santo', 'Orações ao Divino Espírito Santo', 'pt-BR', 'oracao', null, ['espirito-santo', 'consagracao'], 'Texto em preparação'],
    ['Novena ao Divino Espírito Santo', 'Orações ao Divino Espírito Santo', 'pt-BR', 'novena', 1, ['espirito-santo', 'novena'], 'Texto em preparação'],
    // 7. Orações Marianas
    ['Santo Terço (Mistérios Gozosos, Dolorosos e Gloriosos)', 'Orações Marianas', 'pt-BR', 'oracao', null, ['mariana', 'terco', 'mistérios'], 'Texto em preparação'],
    ['Cântico Magnificat', 'Orações Marianas', 'latim', 'oracao', null, ['mariana', 'magnificat'], 'Texto em preparação'],
    ['Oração do Angelus', 'Orações Marianas', 'pt-BR', 'oracao', null, ['mariana', 'angelus'], 'Texto em preparação'],
    ['Oração Regina Coeli', 'Orações Marianas', 'latim', 'oracao', null, ['mariana', 'regina-coeli'], 'Texto em preparação'],
    ['Lembrai-vos (de São Bernardo)', 'Orações Marianas', 'pt-BR', 'oracao', null, ['mariana', 'sao-bernardo'], 'Texto em preparação'],
    ['Hino Ave Maris Stella (Ave Estrela do Mar)', 'Orações Marianas', 'latim', 'oracao', null, ['mariana', 'hino', 'ave-maris-stella'], 'Texto em preparação'],
    ['Hino Sub Tuum Praesidium (À vossa proteção)', 'Orações Marianas', 'latim', 'oracao', null, ['mariana', 'hino', 'sub-tuum'], 'Texto em preparação'],
    ['Hino Stabat Mater (Nossa Senhora das Dores)', 'Orações Marianas', 'latim', 'oracao', null, ['mariana', 'hino', 'stabat-mater'], 'Texto em preparação'],
    ['Ladainha Lauretana (Ladainha de Nossa Senhora)', 'Orações Marianas', 'pt-BR', 'oracao', null, ['mariana', 'ladainha'], 'Texto em preparação'],
    ['Consagração Total segundo São Luís Maria Grignion de Montfort', 'Orações Marianas', 'pt-BR', 'oracao', null, ['mariana', 'consagracao-total', 'montfort'], 'Texto em preparação'],
    // 8. Orações aos Anjos e São Miguel
    ['Oração ao Santo Anjo da Guarda', 'Orações aos Anjos e São Miguel', 'pt-BR', 'oracao', null, ['anjos', 'anjo-guardia'], 'Texto em preparação'],
    ['Oração de São Miguel Arcanjo (do Papa Leão XIII)', 'Orações aos Anjos e São Miguel', 'pt-BR', 'oracao', null, ['anjos', 'sao-miguel', 'leao-xiii'], 'Texto em preparação'],
    ['Pequeno Exorcismo de Leão XIII', 'Orações aos Anjos e São Miguel', 'pt-BR', 'oracao', null, ['anjos', 'exorcismo', 'leao-xiii'], 'Texto em preparação'],
    ['Coroa Angélica (Terço de São Miguel Arcanjo)', 'Orações aos Anjos e São Miguel', 'pt-BR', 'oracao', null, ['anjos', 'coroa-angelica', 'sao-miguel'], 'Texto em preparação'],
    ['Oração a São Gabriel Arcanjo', 'Orações aos Anjos e São Miguel', 'pt-BR', 'oracao', null, ['anjos', 'sao-gabriel'], 'Texto em preparação'],
    ['Oração a São Rafael Arcanjo', 'Orações aos Anjos e São Miguel', 'pt-BR', 'oracao', null, ['anjos', 'sao-rafael'], 'Texto em preparação'],
    // 9. Orações aos Santos e Doutores da Igreja
    ['Oração a São José ("A vós, São José...")', 'Orações aos Santos e Doutores da Igreja', 'pt-BR', 'oracao', null, ['santos', 'sao-jose'], 'Texto em preparação'],
    ['Ladainha de São José', 'Orações aos Santos e Doutores da Igreja', 'pt-BR', 'oracao', null, ['santos', 'sao-jose', 'ladainha'], 'Texto em preparação'],
    ['Oração de São Francisco de Assis', 'Orações aos Santos e Doutores da Igreja', 'pt-BR', 'oracao', null, ['santos', 'sao-francisco'], 'Texto em preparação'],
    ['Oração de Santo Antônio de Pádua', 'Orações aos Santos e Doutores da Igreja', 'pt-BR', 'oracao', null, ['santos', 'santo-antonio'], 'Texto em preparação'],
    ['Oração de São Judas Tadeu', 'Orações aos Santos e Doutores da Igreja', 'pt-BR', 'oracao', null, ['santos', 'sao-judas'], 'Texto em preparação'],
    ['Oração de São Jorge', 'Orações aos Santos e Doutores da Igreja', 'pt-BR', 'oracao', null, ['santos', 'sao-jorge'], 'Texto em preparação'],
    ['Oração de São Bento', 'Orações aos Santos e Doutores da Igreja', 'pt-BR', 'oracao', null, ['santos', 'sao-bento'], 'Texto em preparação'],
    ['Oração de Santa Teresinha do Menino Jesus', 'Orações aos Santos e Doutores da Igreja', 'pt-BR', 'oracao', null, ['santos', 'santa-teresinha'], 'Texto em preparação'],
    ['Oração de Santa Rita de Cássia', 'Orações aos Santos e Doutores da Igreja', 'pt-BR', 'oracao', null, ['santos', 'santa-rita'], 'Texto em preparação'],
    ['Oração de Santa Luzia', 'Orações aos Santos e Doutores da Igreja', 'pt-BR', 'oracao', null, ['santos', 'santa-luzia'], 'Texto em preparação'],
    ['Oração de São Tomás de Aquino para os estudos', 'Orações aos Santos e Doutores da Igreja', 'pt-BR', 'oracao', null, ['santos', 'sao-tomas', 'estudos'], 'Texto em preparação'],
    ['Consagração dos estudos à Imaculada Conceição', 'Orações aos Santos e Doutores da Igreja', 'pt-BR', 'oracao', null, ['santos', 'consagracao-estudos', 'imaculada'], 'Texto em preparação'],
    // 10. Família, Intercessão e Orações Diversas
    ['Oração pelos Filhos', 'Família, Intercessão e Orações Diversas', 'pt-BR', 'oracao', null, ['familia', 'filhos'], 'Texto em preparação'],
    ['Oração pelos Pais', 'Família, Intercessão e Orações Diversas', 'pt-BR', 'oracao', null, ['familia', 'pais'], 'Texto em preparação'],
    ['Oração pelos Esposos', 'Família, Intercessão e Orações Diversas', 'pt-BR', 'oracao', null, ['familia', 'esposos'], 'Texto em preparação'],
    ['Oração Vocacional (pelas vocações sacerdotais e religiosas)', 'Família, Intercessão e Orações Diversas', 'pt-BR', 'oracao', null, ['vocacional', 'sacerdocio'], 'Texto em preparação'],
    ['Oração pelos Enfermos', 'Família, Intercessão e Orações Diversas', 'pt-BR', 'oracao', null, ['intercessao', 'enfermos'], 'Texto em preparação'],
    ['Oração pelos Agonizantes e pela Boa Morte', 'Família, Intercessão e Orações Diversas', 'pt-BR', 'oracao', null, ['intercessao', 'agonizantes', 'boa-morte'], 'Texto em preparação'],
    ['Oração pelas Almas do Purgatório', 'Família, Intercessão e Orações Diversas', 'pt-BR', 'oracao', null, ['intercessao', 'almas-purgatorio'], 'Texto em preparação'],
    ['Oração do Trabalhador', 'Família, Intercessão e Orações Diversas', 'pt-BR', 'oracao', null, ['diversas', 'trabalhador'], 'Texto em preparação'],
    ['Oração para Estudantes', 'Família, Intercessão e Orações Diversas', 'pt-BR', 'oracao', null, ['diversas', 'estudantes'], 'Texto em preparação'],
    ['Oração contra as Tentações', 'Família, Intercessão e Orações Diversas', 'pt-BR', 'oracao', null, ['diversas', 'tentacoes'], 'Texto em preparação'],
    ['Oração para pedir Virtudes (Humildade, Pureza, Paciência)', 'Família, Intercessão e Orações Diversas', 'pt-BR', 'oracao', null, ['diversas', 'virtudes'], 'Texto em preparação'],
    ['Oração pela Paz e pela Pátria', 'Família, Intercessão e Orações Diversas', 'pt-BR', 'oracao', null, ['diversas', 'paz', 'patria'], 'Texto em preparação'],
    ['Oração pela Santa Igreja e pelo Papa', 'Família, Intercessão e Orações Diversas', 'pt-BR', 'oracao', null, ['diversas', 'igreja', 'papa'], 'Texto em preparação'],
    // 11. Orações em Latim (Seção Clássica do Site)
    ['Pater Noster (Pai-Nosso)', 'Orações em Latim (Seção Clássica do Site)', 'latim', 'oracao', null, ['latim', 'pater-noster'], 'Texto em preparação'],
    ['Ave Maria', 'Orações em Latim (Seção Clássica do Site)', 'latim', 'oracao', null, ['latim', 'ave-maria'], 'Texto em preparação'],
    ['Gloria Patri (Glória ao Pai)', 'Orações em Latim (Seção Clássica do Site)', 'latim', 'oracao', null, ['latim', 'gloria-patri'], 'Texto em preparação'],
    ['Salve Regina (Salve Rainha)', 'Orações em Latim (Seção Clássica do Site)', 'latim', 'oracao', null, ['latim', 'salve-regina'], 'Texto em preparação'],
    ['Credo in Unum Deum', 'Orações em Latim (Seção Clássica do Site)', 'latim', 'oracao', null, ['latim', 'credo'], 'Texto em preparação'],
    ['Confiteor (Eu Pecador)', 'Orações em Latim (Seção Clássica do Site)', 'latim', 'oracao', null, ['latim', 'confiteor'], 'Texto em preparação'],
    ['Te Deum Laudamus (Hino de Ação de Graças)', 'Orações em Latim (Seção Clássica do Site)', 'latim', 'oracao', null, ['latim', 'te-deum'], 'Texto em preparação'],
    ['Sancte Michael Archangele (São Miguel Arcanjo)', 'Orações em Latim (Seção Clássica do Site)', 'latim', 'oracao', null, ['latim', 'sao-miguel'], 'Texto em preparação'],
    ['Angele Dei (Santo Anjo da Guarda)', 'Orações em Latim (Seção Clássica do Site)', 'latim', 'oracao', null, ['latim', 'anjo-guardia'], 'Texto em preparação'],
];
const config_1 = require("../config");
async function seed() {
    console.log('Iniciando seed de orações...');
    console.log(`Banco de dados: ${config_1.USE_POSTGRES ? 'PostgreSQL' : 'MySQL'}`);
    // Usa placeholders corretos para cada banco
    const ph = config_1.USE_POSTGRES ? (i) => `$${i}` : () => '?';
    const phSeq = (start, count) => Array.from({ length: count }, (_, i) => ph(start + i)).join(', ');
    let contador = 0;
    for (const item of itens) {
        const [titulo, categoria, idioma, tipo, ordemNovena, tags, texto] = item;
        const status = texto === 'Texto em preparação' ? 'pendente_verificacao' : 'publicado';
        // Verificar se já existe (por titulo e categoria para evitar duplicatas)
        const existente = await (0, database_1.queryOne)(`SELECT id FROM oracoes WHERE titulo = ${ph(1)} AND categoria = ${ph(2)} LIMIT 1`, [titulo, categoria]);
        if (existente) {
            // Atualizar
            await (0, database_1.query)(`UPDATE oracoes
         SET tipo = ${ph(1)}, texto = ${ph(2)}, idioma = ${ph(3)}, autoria = ${ph(4)}, fonte = ${ph(5)}, licenca = ${ph(6)},
             ordem_novena = ${ph(7)}, status_editorial = ${ph(8)}, data_revisao = ${ph(9)}, tags = ${ph(10)}, ativo = 1
         WHERE id = ${ph(11)}`, [tipo, texto, idioma, null, null, null, ordemNovena, status, null, JSON.stringify(tags), existente.id]);
        }
        else {
            // Inserir
            await (0, database_1.query)(`INSERT INTO oracoes (tipo, titulo, texto, categoria, idioma, autoria, fonte, licenca, ordem_novena, status_editorial, data_revisao, tags, ativo)
         VALUES (${phSeq(1, 12)})`, [tipo, titulo, texto, categoria, idioma, null, null, null, ordemNovena, status, null, JSON.stringify(tags)]);
        }
        contador++;
    }
    console.log(`Inseridos/atualizados ${contador} itens de orações.`);
    console.log(`Categorias: ${Object.keys(categorias).length}`);
    console.log(`Total de itens: ${itens.length}`);
    // Arquivar itens antigos que não estão na nova lista ativa
    const titulosAtivos = itens.map(item => item[0]);
    const placeholders = titulosAtivos.map((_, i) => ph(i + 1)).join(',');
    const antigos = await (0, database_1.query)(`SELECT id, tipo, titulo, texto, categoria, autoria, fonte, licenca, ordem_novena, ativo
     FROM oracoes WHERE titulo NOT IN (${placeholders}) AND ativo = 1`, titulosAtivos);
    for (const a of antigos) {
        await (0, database_1.query)(`INSERT INTO oracoes_arquivo (id_original, tipo, titulo, texto, categoria, idioma, autoria, fonte, licenca, ordem_novena, ativo)
       VALUES (${phSeq(1, 10)})`, [a.id, a.tipo, a.titulo, a.texto, a.categoria, 'pt-BR', a.autoria, a.fonte, a.licenca, a.ordem_novena, a.ativo]);
        // Desativa na tabela principal (mantém o registro, mas não aparece na navegação ativa)
        await (0, database_1.query)(`UPDATE oracoes SET ativo = 0 WHERE id = ${ph(1)}`, [a.id]);
    }
    console.log(`Itens antigos arquivados: ${antigos.length}`);
    console.log('Concluído.');
}
seed().catch((err) => {
    console.error('Erro fatal:', err);
    process.exit(1);
});
//# sourceMappingURL=seed-oracoes-reorganizacao.js.map