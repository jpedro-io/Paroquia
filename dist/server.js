"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const express_session_1 = __importDefault(require("express-session"));
const path_1 = __importDefault(require("path"));
const config_1 = require("./config");
const agenda_dados_1 = require("./agenda-dados");
const app = (0, express_1.default)();
// View engine (EJS para renderização de HTML no servidor)
app.set('views', path_1.default.join(process.cwd(), 'src/views'));
app.set('view engine', 'ejs');
// Trust proxy (para cookies atrás de proxy, se necessário)
app.set('trust proxy', 1);
// Middlewares
app.use(express_1.default.json());
app.use(express_1.default.urlencoded({ extended: true }));
app.use(express_1.default.static(path_1.default.join(process.cwd(), 'assets'), { maxAge: '1d' }));
app.use('/assets', express_1.default.static(path_1.default.join(process.cwd(), 'assets')));
// Sessão (substitui PHP sessions)
app.use((0, express_session_1.default)({
    name: 'paroquia_sessao',
    secret: config_1.config.secretSession,
    resave: false,
    saveUninitialized: false,
    cookie: {
        httpOnly: true,
        sameSite: 'lax',
        secure: false, // true em produção com HTTPS
        maxAge: 1000 * 60 * 60 * 24 * 7, // 7 dias
    },
}));
// Middleware de variáveis locais para as views (equivalente a variáveis globais PHP)
const security_1 = require("./security");
app.use((req, res, next) => {
    res.locals.urlBase = config_1.config.urlBase;
    res.locals.session = req.session;
    res.locals.escapar = (texto) => {
        return String(texto)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#039;');
    };
    res.locals.csrfToken = (0, security_1.csrfToken)(req.session);
    next();
});
// Helpers de autenticação para views
function autenticado(req) {
    return !!req.session?.usuario_id;
}
function requerLogin(req, res, next) {
    if (!autenticado(req)) {
        return res.redirect('/gestao/login');
    }
    return next();
}
function ehAdministrador(req) {
    return req.session?.usuario_papel === 'administrador';
}
// Importar helpers
const oracoes_dados_1 = require("./oracoes-dados");
const pastorais_dados_1 = require("./pastorais-dados");
// ==================== ROTAS PÚBLICAS ====================
app.get('/', (req, res) => {
    const semana = (0, agenda_dados_1.semanaAtual)();
    const hoje = new Date();
    hoje.setHours(0, 0, 0, 0);
    res.render('inicio', {
        titulo: 'Início - Paróquia Nossa Senhora do Carmo',
        descricao: 'Bem-vindo à Paróquia Nossa Senhora do Carmo, Divisa Alegre-MG.',
        classeBody: 'inicio',
        cssExtra: '/assets/css/inicio.css',
        semana,
        hojeISO: hoje.toISOString().split('T')[0],
    });
});
app.get('/liturgia', (req, res) => {
    res.render('liturgia', {
        titulo: 'Liturgia - Paróquia Nossa Senhora do Carmo',
        descricao: 'Consulte a liturgia do dia.',
        classeBody: 'liturgia',
        cssExtra: '/assets/css/liturgia.css',
    });
});
app.get('/oracoes', async (req, res) => {
    const categoria = req.query.categoria;
    const busca = req.query.busca;
    let oracao = null;
    let oracoes = [];
    let total = 0;
    // 11 categorias na ordem exata
    const categorias = [
        'Orações Católicas Diárias e Roteiro da Manhã e Noite',
        'A Santa Confissão',
        'Orações Eucarísticas, Comunhão e Adoração',
        'Via Sacra (Estações da Cruz)',
        'Orações às Chagas de Jesus e Santa Cruz',
        'Orações ao Divino Espírito Santo',
        'Orações Marianas',
        'Orações aos Anjos e São Miguel',
        'Orações aos Santos e Doutores da Igreja',
        'Família, Intercessão e Orações Diversas',
        'Novenas',
        'Orações em Latim (Seção Clássica do Site)',
    ];
    // Mapeamento categoria → imagem sugerida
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
        'Novenas': '/assets/images/imagens-oracoes/12-novenas.jpg',
        'Orações em Latim (Seção Clássica do Site)': '/assets/images/imagens-oracoes/11-oracoes-em-latim.jpg',
    };
    const altPorCategoria = {
        'Orações Católicas Diárias e Roteiro da Manhã e Noite': 'Ilustração de livro, terço e vela para orações católicas diárias',
        'A Santa Confissão': 'Imagem devocional para a Santa Confissão',
        'Orações Eucarísticas, Comunhão e Adoração': 'Ilustração eucarística para orações de comunhão e adoração',
        'Via Sacra (Estações da Cruz)': 'Cruz ao amanhecer para a Via Sacra',
        'Orações às Chagas de Jesus e Santa Cruz': 'Imagem devocional do Sagrado Coração para orações às Chagas e Santa Cruz',
        'Orações ao Divino Espírito Santo': 'Pomba e luz em contexto de igreja para orações ao Divino Espírito Santo',
        'Orações Marianas': 'Imagem original de Nossa Senhora do Carmo',
        'Orações aos Anjos e São Miguel': 'Figura angelical genérica para orações a anjos e São Miguel',
        'Orações aos Santos e Doutores da Igreja': 'Imagem ilustrativa para orações a santos e doutores da Igreja',
        'Família, Intercessão e Orações Diversas': 'Cena ilustrativa para orações de família e intercessão',
        'Novenas': 'Imagem devocional com Jesus, Maria e santos para novenas',
        'Orações em Latim (Seção Clássica do Site)': 'Livro de oração em latim sem texto legível',
    };
    if (req.query.id) {
        // Detalhe de uma oração específica — renderiza view própria (que já inclui layout-base)
        const id = parseInt(String(req.query.id), 10);
        oracao = (0, oracoes_dados_1.oracaoBuscarPorId)(id);
        if (!oracao) {
            return res.redirect('/oracoes');
        }
        total = (0, oracoes_dados_1.oracoesContarPorCategoria)(oracao.categoria);
        const _rel = (0, oracoes_dados_1.oracoesListar)({ categoria: oracao.categoria, limite: 4 });
        const oracoesRelacionadas = ((_rel && _rel.dados) || [])
            .filter((o) => o.id !== oracao.id)
            .slice(0, 3);
        return res.render('oracao-detalhe', {
            titulo: `${oracao.titulo} - Orações`,
            descricao: `Oração: ${oracao.titulo}`,
            classeBody: 'oracao-detalhe',
            cssExtra: '/assets/css/oracoes.css',
            oracao,
            oracoesRelacionadas,
            total,
            categoria: categoria ?? null,
            categorias,
            imagemPorCategoria,
            altPorCategoria,
            cabecalhoTransparente: false,
        });
    }
    res.render('oracoes', {
        titulo: 'Orações - Paróquia Nossa Senhora do Carmo',
        descricao: 'Índice de orações da paróquia.',
        classeBody: 'oracoes',
        cssExtra: '/assets/css/oracoes.css',
        buscaInicial: busca ?? null,
        contagemPorCategoria: Object.fromEntries(categorias.map((c) => [c, (0, oracoes_dados_1.oracoesContarPorCategoria)(c)])),
        aveMaria: (0, oracoes_dados_1.oracaoBuscarPorId)(2),
        oracao: null,
        oracoes,
        total: 0,
        categoria: categoria ?? null,
        categorias,
        imagemPorCategoria,
        altPorCategoria,
        cabecalhoTransparente: true,
    });
});
app.get('/catecismo', (req, res) => {
    const pagina = Math.max(1, parseInt(String(req.query.pagina ?? '1'), 10));
    const { catecismoPaginar, catecismoDescricaoNeutra, catecismoCaminhoImagem, ITENS_POR_PAGINA } = require('./catecismo-dados');
    const paginado = catecismoPaginar(pagina);
    res.render('catecismo', {
        titulo: 'Catecismo - Paróquia Nossa Senhora do Carmo',
        descricao: 'Arquivo de catequese com 54 artigos.',
        classeBody: 'catecismo',
        cssExtra: '/assets/css/catecismo.css',
        artigos: paginado.artigos,
        pagina: paginado.pagina,
        total_paginas: paginado.total_paginas,
        total: paginado.total,
        pagina_anterior: paginado.pagina_anterior,
        pagina_proxima: paginado.pagina_proxima,
        descricaoNeutra: catecismoDescricaoNeutra,
        caminhoImagem: catecismoCaminhoImagem,
        itensPorPagina: ITENS_POR_PAGINA,
    });
});
app.get('/catecismo-item', (req, res) => {
    const slug = String(req.query.slug ?? '');
    if (!slug)
        return res.redirect('/catecismo');
    const { catecismoBuscarPorSlug, catecismoRelacionados, catecismoCaminhoImagem, catecismoCreditoImagem, catecismoCarregarArtigos } = require('./catecismo-dados');
    const artigo = catecismoBuscarPorSlug(slug);
    if (!artigo)
        return res.redirect('/catecismo');
    const artigosRelacionados = catecismoRelacionados(artigo.slug);
    res.render('catecismo-item', {
        artigo,
        artigosRelacionados,
        caminhoImagem: catecismoCaminhoImagem,
        creditoImagem: catecismoCreditoImagem(artigo),
        totalArtigos: catecismoCarregarArtigos().length,
        titulo: `${artigo.title} - Catecismo`,
        classeBody: 'catecismo-item',
        cssExtra: '/assets/css/catecismo.css',
    });
});
app.get('/catequese', (req, res) => {
    res.render('catequese', {
        titulo: 'Catequese - Paróquia Nossa Senhora do Carmo',
        descricao: 'Perguntas e respostas de catequese da comunidade. Respostas marcadas como pendentes de revisão pastoral.',
        classeBody: 'catequese',
        cssExtra: '/assets/css/catequese.css',
    });
});
app.get('/pastorais', (req, res) => {
    const pastorais = (0, pastorais_dados_1.pastoraisListarAtivas)();
    res.render('pastorais', {
        titulo: 'Pastorais - Paróquia Nossa Senhora do Carmo',
        descricao: 'Diretório de pastorais da paróquia: Dízimo, Sobriedade, PASCOM, Social e Pessoa Idosa.',
        classeBody: 'pastorais',
        cssExtra: '/assets/css/pastorais.css',
        pastorais,
    });
});
// ==================== API ROTAS ====================
app.use('/api', require('./routes/api/index').default);
// ==================== GESTÃO (PAINEL ADMIN) ====================
app.use('/gestao', require('./routes/gestao/index').default);
// Compatibilidade com a URL acentuada digitada no navegador.
app.use((req, res, next) => {
    let caminho = req.originalUrl.split('?')[0];
    try {
        caminho = decodeURIComponent(caminho);
    }
    catch (_erro) { }
    caminho = caminho.toLowerCase();
    if (caminho === '/gestão') {
        return res.redirect('/gestao/agenda');
    }
    if (caminho === '/gestão/agenda') {
        return res.redirect('/gestao/agenda');
    }
    next();
});
app.get('/404', (req, res) => {
    res.status(404).render('404', {
        titulo: 'Página não encontrada',
        classeBody: 'erro-404',
    });
});
// Middleware 404 para rotas não encontradas (deve ser o último)
app.use((req, res) => {
    res.status(404).render('404', {
        titulo: 'Página não encontrada',
        classeBody: 'erro-404',
    });
});
// Inicialização (apenas quando executado diretamente, não no Vercel serverless)
if (require.main === module) {
    const PORTA = parseInt(process.env.PORT ?? '3000', 10);
    app.listen(PORTA, () => {
        console.log(`Servidor da Paróquia rodando em http://localhost:${PORTA}`);
    });
    process.on('SIGTERM', async () => {
        process.exit(0);
    });
    process.on('SIGINT', async () => {
        process.exit(0);
    });
}
exports.default = app;
//# sourceMappingURL=server.js.map