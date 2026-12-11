"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const multer_1 = __importDefault(require("multer"));
const fs_1 = __importDefault(require("fs"));
const path_1 = __importDefault(require("path"));
const config_1 = require("../../config");
const router = express_1.default.Router();
const PASTA_UPLOADS = path_1.default.join(process.cwd(), 'assets/uploads');
const ARQUIVOS_PERMITIDOS = ['jpg', 'jpeg', 'png', 'gif', 'webp'];
const TAMANHO_MAXIMO = 5 * 1024 * 1024; // 5 MB
const MIMES_PERMITIDOS = ['image/jpeg', 'image/png', 'image/gif', 'image/webp'];
if (!fs_1.default.existsSync(PASTA_UPLOADS)) {
    fs_1.default.mkdirSync(PASTA_UPLOADS, { recursive: true });
}
const storage = multer_1.default.diskStorage({
    destination: (_req, _file, cb) => cb(null, PASTA_UPLOADS),
    filename: (_req, file, cb) => {
        const ext = file.originalname.split('.').pop() ?? '';
        const nome = `${cryptoRandomBytes()}.${ext}`;
        cb(null, nome);
    },
});
const upload = (0, multer_1.default)({
    storage,
    limits: { fileSize: TAMANHO_MAXIMO },
    fileFilter: (_req, file, cb) => {
        const ext = file.originalname.split('.').pop() ?? '';
        if (!ARQUIVOS_PERMITIDOS.includes(ext.toLowerCase())) {
            return cb(new Error('Extensão não permitida. Use: ' + ARQUIVOS_PERMITIDOS.join(', ')));
        }
        if (!MIMES_PERMITIDOS.includes(file.mimetype)) {
            return cb(new Error('Tipo de arquivo não é uma imagem válida.'));
        }
        cb(null, true);
    },
});
function cryptoRandomBytes() {
    const buf = Buffer.alloc(16);
    for (let i = 0; i < 16; i++)
        buf[i] = Math.floor(Math.random() * 256);
    return buf.toString('hex');
}
// POST /api/upload
router.post('/', upload.single('imagem'), (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ sucesso: false, erro: 'Nenhum arquivo enviado ou erro no upload.' });
        }
        const { originalname, size, filename, path: caminho } = req.file;
        // Validar dimensões da imagem (simples: apenas confirma que existe)
        // Para validação real de dimensões, seria necessário sharp/jimp
        const largura = 0; // placeholder
        const altura = 0; // placeholder
        return res.json({
            sucesso: true,
            arquivo: filename,
            url: `${config_1.config.urlBase}/assets/uploads/${filename}`,
            largura,
            altura,
        });
    }
    catch (e) {
        console.error(e);
        return res.status(500).json({ sucesso: false, erro: 'Erro ao salvar o arquivo.' });
    }
});
exports.default = router;
//# sourceMappingURL=upload.js.map