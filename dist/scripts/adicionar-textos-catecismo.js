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
const fs = __importStar(require("fs"));
const path = __importStar(require("path"));
/**
 * Adiciona textos de conteúdo aos artigos do catecismo no manifest.json.
 * O manifest.json originalmente só tem título, slug, imagem e página — sem texto.
 */
const CAMINHO_MANIFEST = path.resolve(process.cwd(), 'pacote_catequese_web/manifest.json');
const TEXTOS = {
    'introducao-catecismo': 'O Catecismo da Igreja Católica é a exposição da fé católica, proposta com autoridade pelo Magistério da Igreja. É um instrumento de formação para todos os fiéis que desejam conhecer melhor a doutrina cristã.',
    'graca-sacramentos': 'A graça é a ajuda gratuita e imerecida que Deus nos dá para responder à sua vocação. Os sacramentos são sinais eficientes da graça, instituídos por Cristo e confiados à Igreja, pela qual nos é dada a vida divina.',
    'maternidade-espiritual-maria': 'Maria, como Mãe de Deus e Mãe da Igreja, exerce uma maternidade espiritual sobre todos os cristãos, cooperando com o amor materno para o nascimento e o crescimento da vida divina nas almas.',
    'intercessao-maria': 'Maria intercede por nós junto a Deus, apresentando nossas súplicas ao seu Filho. Sua intercessão não substitui a mediação única de Cristo, mas se une a ela em comunhão.',
    'cooperacao-maria-redencao': 'Maria cooperou livremente com a obra da redenção, desde o seu "sim" na Anunciação até o pé da Cruz, unindo-se ao sacrifício de seu Filho.',
    'maria-medianeira-universal': 'Maria é invocada na Igreja como Medianeira, pois seus filhos a recorrem como à Mãe que os conduz a seu Filho. Toda mediação de Maria está subordinada à de Cristo.',
    'maria-medianeira-entre-deus-homens': 'Entre Deus e os homens, Maria está presente como Mãe e Intercessora, nunca como rival ou substituta do único Mediador, que é Cristo.',
    'indulgencias': 'A indulgência é a remissão diante de Deus da pena temporal pelos pecados, já perdoados quanto à culpa, que o fiel obtém sob certas condições mediante a ação da Igreja.',
    'pequeno-manual-catolico': 'Resumo dos ensinamentos essenciais da fé católica para o dia a dia: os mandamentos, os sacramentos, as virtudes e os meios de salvação.',
    'membros-igreja': 'Os membros da Igreja são todos os batizados, unidos na comunhão da fé, dos sacramentos e do governo, constituindo o Corpo de Cristo.',
    'eutanasia': 'A eutanásia é um ato ou omissão que, por ação ou por omissão, causa a morte para eliminar a dor. A Igreja ensina que é moralmente inaceitável, pois só Deus é o senhor da vida.',
    'a-oracao': 'A oração é a elevação da mente a Deus ou o pedido de bens convenientes a Ele. É a relação viva dos filhos de Deus com seu Pai, com seu Filho Jesus Cristo e com o Espírito Santo.',
    'conselhos-pio-xii-jovens': 'Conselhos do Papa Pio XII dirigidos aos jovens, sobre a formação cristã, a pureza, o estudo, o trabalho e a responsabilidade na vida em sociedade.',
    'santificacao-dias-santos': 'Santificar os dias santos significa participar da Santa Missa, abster-se de trabalhos servis e dedicar o tempo à oração, à família e às obras de caridade.',
    'primeira-comunhao': 'Preparação das crianças para receberem pela primeira vez o Corpo de Cristo na Eucaristia, após catequese adequada e confissão sacramental.',
    'catecismo-matrimonio-apendice-impedimentos': 'Os impedimentos do matrimônio são circunstâncias que tornam o casamento inválido ou ilícito, conforme o direito canônico da Igreja.',
    'catecismo-matrimonio-parte-2-capitulo-8': 'Ensinamentos sobre o sacramento do matrimônio, Parte 2, Capítulo 8 do Catecismo do Matrimônio.',
    'catecismo-matrimonio-parte-2-capitulo-7': 'Ensinamentos sobre o sacramento do matrimônio, Parte 2, Capítulo 7 do Catecismo do Matrimônio.',
    'catecismo-matrimonio-parte-2-capitulo-6': 'Ensinamentos sobre o sacramento do matrimônio, Parte 2, Capítulo 6 do Catecismo do Matrimônio.',
    'catecismo-matrimonio-parte-2-capitulo-5': 'Ensinamentos sobre o sacramento do matrimônio, Parte 2, Capítulo 5 do Catecismo do Matrimônio.',
    'catecismo-matrimonio-parte-2-capitulo-4': 'Ensinamentos sobre o sacramento do matrimônio, Parte 2, Capítulo 4 do Catecismo do Matrimônio.',
    'catecismo-matrimonio-parte-2-capitulo-3': 'Ensinamentos sobre o sacramento do matrimônio, Parte 2, Capítulo 3 do Catecismo do Matrimônio.',
    'catecismo-matrimonio-parte-2-capitulo-2': 'Ensinamentos sobre o sacramento do matrimônio, Parte 2, Capítulo 2 do Catecismo do Matrimônio.',
    'catecismo-matrimonio-capitulo-1-parte-2': 'Ensinamentos sobre o sacramento do matrimônio, Capítulo 1, Parte 2 do Catecismo do Matrimônio.',
    'comentario-evangelho-dominical': 'Comentário apologético sobre o Evangelho dominical, explicando e defendendo os ensinamentos de Cristo.',
    'catecismo-matrimonio-capitulo-8-fecundidade': 'A fecundidade no matrimônio é um dos bens do casamento. A esterilidade voluntária é contrária ao plano de Deus para a família.',
    'catecismo-matrimonio-capitulo-7-divorcio': 'A Igreja ensina a indissolubilidade do matrimônio. O divórcio não dissolve o vínculo matrimonial válido contraído diante de Deus.',
    'indissolubilidade-matrimonio': 'O matrimônio ratificado e consumado entre batizados não pode ser dissolvido por nenhum poder humano, apenas pela morte de um dos cônjuges.',
    'coroa-espinhos-papa': 'Simbolismo da coroa de espinhos e do papado, reflexão sobre o sofrimento de Cristo e a autoridade do sucessor de Pedro.',
    'catecismo-matrimonio-capitulo-5-unidade': 'A unidade do matrimônio significa que o casamento é entre um homem e uma mulher, na fidelidade mútua e exclusiva.',
    'infalibilidade-papa': 'O Papa, quando fala ex cathedra sobre matéria de fé e costumes, é infalível por assistência do Espírito Santo.',
    'catecismo-matrimonio-capitulo-4-uniao-livre': 'A união livre, sem o vínculo matrimonial, é contrária ao plano de Deus para a família e à dignidade da pessoa humana.',
    'catecismo-matrimonio-capitulo-3-cerimonia': 'A cerimônia do matrimônio católico se realiza diante do sacerdote e de duas testemunhas, com o consentimento livre dos nubentes.',
    'tu-es-pedro': '"Tu és Pedro, e sobre esta pedra edificarei a minha Igreja" (Mt 16,18) — fundamento do papado e da autoridade de Pedro e seus sucessores.',
    'catecismo-matrimonio-capitulo-2-matrimonio': 'O matrimônio é um sacramento instituído por Cristo, sinal da união entre Cristo e a Igreja.',
    'catecismo-matrimonio-capitulo-1-casamento': 'O casamento católico é uma aliança entre um homem e uma mulher, ordenada para o bem dos cônjuges e a procriação e educação dos filhos.',
    'pecados-contra-oitavo-mandamento': 'Pecados contra o oitavo mandamento (não dirás falso testemunho): mentira, detração, calúnia, julgamento temerário.',
    'pecados-contra-setimo-mandamento': 'Pecados contra o sétimo mandamento (não furtarás): roubo, fraude, desonestidade, falta de justiça social.',
    'pecados-contra-sexto-mandamento': 'Pecados contra o sexto mandamento (não cometerás adultério): impureza, adultério, fornicação, pornografia.',
    'pecados-contra-quinto-mandamento': 'Pecados contra o quinto mandamento (não matarás): homicídio, aborto, eutanásia, ódio, vingança.',
    'pecados-contra-quarto-mandamento': 'Pecados contra o quarto mandamento (honrar pai e mãe): desobediência, falta de respeito, abandono dos pais.',
    'pecados-contra-terceiro-mandamento': 'Pecados contra o terceiro mandamento (santificar o domingo): faltar à missa, trabalho servil desnecessário, profanação do dia santo.',
    'pecados-contra-segundo-mandamento': 'Pecados contra o segundo mandamento (não tomar o nome de Deus em vão): blasfêmia, perjúrio, maldições, juramentos falsos.',
    'salvar-alma-doutrina': 'É necessário conhecer a doutrina cristã e os mandamentos de Deus para salvar a alma. O desconhecimento da fé coloca em risco a salvação eterna.',
    'a-religiao': 'A religião é a virtude pela qual rendemos a Deus o culto devido, reconhecendo-O como nosso Criador, Senhor e fim último.',
    'inferno': 'O inferno é a separação eterna de Deus, estado de exclusão definitiva da comunhão com Deus e com os santos, por livre opção do pecador não arrependido.',
    'catecismo-sao-pio-x-doutrina-crista': 'Ensinamentos do Catecismo de São Pio X sobre a doutrina cristã, resumido em perguntas e respostas para a formação dos fiéis.',
    'necessidade-conhecimento-religiao': 'O conhecimento da religião é necessário para a vida cristã, pois sem ele não se pode amar a Deus de verdade nem cumprir sua vontade.',
    'o-que-e-a-fe': 'A fé é a virtude sobrenatural pela qual acreditamos em Deus e em tudo o que Ele revelou e propõe através da Igreja.',
    'catecismo-sao-pio-x-ave-maria': 'O Catecismo de São Pio X sobre a Ave-Maria, oração que saúda a Mãe de Deus e pede sua intercessão.',
    'pequeno-catecismo-namoro': 'Pequeno catecismo sobre o namoro cristão, seus propósitos, limites e a preparação para o matrimônio.',
    'carta-enciclica-acerbo-nimis': 'Estudo sobre a Carta Encíclica Acerbo Nimis de São Pio X, sobre o ensino da doutrina cristã.',
    'catecismo-sao-pio-x-santo-sacrificio-missa': 'O Santo Sacrifício da Missa no Catecismo de São Pio X: o sacrifício eucarístico, renovação do sacrifício da Cruz.',
    'catecismo-sobre-modernismo': 'Catecismo sobre o modernismo e seus desafios à fé, conforme a encíclica Pascendi Dominici Gregis de São Pio X.',
};
async function main() {
    console.log('Lendo manifest.json...');
    const json = fs.readFileSync(CAMINHO_MANIFEST, 'utf-8');
    const dados = JSON.parse(json);
    if (!dados.articles || !Array.isArray(dados.articles)) {
        throw new Error('O manifest.json não contém um array de articles.');
    }
    let atualizados = 0;
    let naoEncontrados = [];
    for (const artigo of dados.articles) {
        const slug = artigo.slug;
        if (TEXTOS[slug]) {
            artigo.conteudo = TEXTOS[slug];
            atualizados++;
            console.log(`✓ ${artigo.title}`);
        }
        else {
            naoEncontrados.push(slug ?? '(sem slug)');
            console.log(`✗ ${artigo.title} (slug: ${slug}) - sem texto definido`);
        }
    }
    fs.writeFileSync(CAMINHO_MANIFEST, JSON.stringify(dados, null, 2));
    console.log('\n=== Resumo ===');
    console.log(`Artigos atualizados: ${atualizados}`);
    console.log(`Sem texto definido: ${naoEncontrados.length}`);
    process.exit(0);
}
main().catch((e) => {
    console.error('Erro:', e.message);
    process.exit(1);
});
//# sourceMappingURL=adicionar-textos-catecismo.js.map