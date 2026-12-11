"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const fs_1 = __importDefault(require("fs"));
const path_1 = __importDefault(require("path"));
const diretorioParoquia = path_1.default.resolve(process.cwd(), '../assets-paroquia');
const diretorioImagens = path_1.default.resolve(process.cwd(), '../assets/images');
function listarArquivos(diretorio, padrao) {
    if (!fs_1.default.existsSync(diretorio)) {
        return [];
    }
    return fs_1.default.readdirSync(diretorio)
        .filter(arquivo => padrao.test(arquivo))
        .sort();
}
console.log('=== assets-paroquia (0*.png) ===');
for (const arquivo of listarArquivos(diretorioParoquia, /^0.*\.png$/)) {
    const caminhoCompleto = path_1.default.join(diretorioParoquia, arquivo);
    // Para obter dimensões de imagens, precisaríamos de uma biblioteca como sharp
    // Por enquanto, apenas listamos os arquivos
    console.log(`${arquivo} = [usar sharp ou similar para obter dimensões]`);
}
console.log('\n=== assets/images (*.svg) ===');
for (const arquivo of listarArquivos(diretorioImagens, /\.svg$/)) {
    const caminhoCompleto = path_1.default.join(diretorioImagens, arquivo);
    console.log(`${arquivo} (svg) = [usar biblioteca para obter dimensões]`);
}
console.log('\nNota: Para obter dimensões reais, instale "sharp" e use:');
console.log('  import sharp from "sharp";');
console.log('  const { width, height } = await sharp(caminhoCompleto).metadata();');
//# sourceMappingURL=dimensoes.js.map