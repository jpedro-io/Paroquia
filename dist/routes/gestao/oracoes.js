"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const auth_1 = require("../../auth");
const database_1 = require("../../database");
const security_1 = require("../../security");
const router = express_1.default.Router();
router.use(auth_1.requerLogin);
const IDIOMAS = {
    'pt-BR': 'Português',
    'latim': 'Latim',
};
const STATUSES = {
    'publicado': 'Publicado',
    'pendente_verificacao': 'Pendente verificação',
    'arquivado': 'Arquivado',
};
// GET /gestao/oracoes - lista orações
router.get('/', async (_req, res) => {
    const oracoes = await (0, database_1.query)('SELECT id, tipo, titulo, texto, categoria, idioma, autoria, fonte, licenca, ordem_novena, status_editorial, data_revisao, ativo FROM oracoes ORDER BY categoria, ordem_novena ASC, titulo ASC');
    res.render('gestao-oracoes', {
        titulo: 'Orações - Gestão',
        paginaAtiva: 'oracoes',
        oracoes,
        usuarioNome: _req.session?.usuario_nome ?? 'Usuário',
        csrfToken: (0, security_1.csrfToken)(_req.session),
        mensagem: null,
        tipoMensagem: null,
        oracaoEdicao: null,
        acao: 'listar',
        idiomas: IDIOMAS,
        statuses: STATUSES,
    });
});
// POST /gestao/oracoes - criar/editar/excluir
router.post('/', async (req, res) => {
    if (!(0, security_1.csrfValido)(req.session, req.body.csrf_token)) {
        return res.status(403).send('Token CSRF inválido.');
    }
    const acao = req.body.acao ?? '';
    let mensagem = '';
    let tipoMensagem = '';
    if (acao === 'criar' || acao === 'editar') {
        const id = parseInt(String(req.body.id ?? '0'), 10);
        const tipo = String(req.body.tipo ?? 'oracao');
        const titulo = String(req.body.titulo ?? '').trim();
        const texto = String(req.body.texto ?? '').trim();
        const categoria = String(req.body.categoria ?? '').trim();
        const idioma = String(req.body.idioma ?? 'pt-BR');
        const autoria = String(req.body.autoria ?? '').trim();
        const fonte = String(req.body.fonte ?? '').trim();
        const licenca = String(req.body.licenca ?? '').trim();
        const ordem_novena = req.body.ordem_novena ? parseInt(String(req.body.ordem_novena), 10) : null;
        const status_editorial = String(req.body.status_editorial ?? 'publicado');
        const data_revisao = req.body.data_revisao ? String(req.body.data_revisao) : null;
        const ativo = req.body.ativo ? 1 : 0;
        if (titulo === '' || texto === '' || categoria === '') {
            mensagem = 'Preencha título, texto e categoria.';
            tipoMensagem = 'erro';
        }
        else {
            if (acao === 'criar') {
                await (0, database_1.query)('INSERT INTO oracoes (tipo, titulo, texto, categoria, idioma, autoria, fonte, licenca, ordem_novena, status_editorial, data_revisao, ativo) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)', [tipo, titulo, texto, categoria, idioma, autoria, fonte, licenca, ordem_novena, status_editorial, data_revisao, ativo]);
                mensagem = 'Oração criada com sucesso.';
            }
            else {
                await (0, database_1.query)('UPDATE oracoes SET tipo=?, titulo=?, texto=?, categoria=?, idioma=?, autoria=?, fonte=?, licenca=?, ordem_novena=?, status_editorial=?, data_revisao=?, ativo=? WHERE id=?', [tipo, titulo, texto, categoria, idioma, autoria, fonte, licenca, ordem_novena, status_editorial, data_revisao, ativo, id]);
                mensagem = 'Oração atualizada com sucesso.';
            }
            tipoMensagem = 'sucesso';
        }
    }
    else if (acao === 'excluir') {
        const id = parseInt(String(req.body.id ?? '0'), 10);
        await (0, database_1.query)('DELETE FROM oracoes WHERE id=?', [id]);
        mensagem = 'Oração excluída com sucesso.';
        tipoMensagem = 'sucesso';
    }
    const oracoes = await (0, database_1.query)('SELECT id, tipo, titulo, texto, categoria, idioma, autoria, fonte, licenca, ordem_novena, status_editorial, data_revisao, ativo FROM oracoes ORDER BY categoria, ordem_novena ASC, titulo ASC');
    res.render('gestao-oracoes', {
        titulo: 'Orações - Gestão',
        paginaAtiva: 'oracoes',
        oracoes,
        usuarioNome: req.session?.usuario_nome ?? 'Usuário',
        csrfToken: (0, security_1.csrfToken)(req.session),
        mensagem,
        tipoMensagem,
        oracaoEdicao: null,
        acao: 'listar',
        idiomas: IDIOMAS,
        statuses: STATUSES,
    });
});
// GET /gestao/oracoes?acao=editar&id=X
router.get('/editar', async (req, res) => {
    const id = parseInt(String(req.query.id ?? '0'), 10);
    const acao = String(req.query.acao ?? 'listar');
    let oracaoEdicao = null;
    if (acao === 'editar' && id > 0) {
        const rows = await (0, database_1.query)('SELECT * FROM oracoes WHERE id=?', [id]);
        oracaoEdicao = rows[0] ?? null;
        if (!oracaoEdicao) {
            return res.redirect('/gestao/oracoes');
        }
    }
    const oracoes = await (0, database_1.query)('SELECT id, tipo, titulo, texto, categoria, idioma, autoria, fonte, licenca, ordem_novena, status_editorial, data_revisao, ativo FROM oracoes ORDER BY categoria, ordem_novena ASC, titulo ASC');
    res.render('gestao-oracoes', {
        titulo: 'Orações - Gestão',
        paginaAtiva: 'oracoes',
        oracoes,
        usuarioNome: req.session?.usuario_nome ?? 'Usuário',
        csrfToken: (0, security_1.csrfToken)(req.session),
        mensagem: null,
        tipoMensagem: null,
        oracaoEdicao,
        acao,
        idiomas: IDIOMAS,
        statuses: STATUSES,
    });
});
exports.default = router;
//# sourceMappingURL=oracoes.js.map