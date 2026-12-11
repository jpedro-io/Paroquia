export declare class Seguranca {
    static gerarTokenCsrf(): string;
    static validarTokenCsrf(tokenSessao: string | undefined, tokenRecebido: string | undefined): boolean;
    static renovarTokenCsrf(): string;
    private static timingSafeEqual;
    static escapar(texto: string): string;
    static sanitizarEntrada(valor: string): string;
    static validarEmail(email: string): boolean;
    static hashSenha(senha: string): Promise<string>;
    static verificarSenha(senha: string, hash: string): Promise<boolean>;
    static gerarNomeArquivo(nomeOriginal: string): string;
}
export declare function csrfToken(session: any): string;
export declare function csrfValido(session: any, token: string): boolean;
export declare function escapar(texto: string): string;
export declare function hashSenha(senha: string): Promise<string>;
export declare function verificarSenha(senha: string, hash: string): Promise<boolean>;
//# sourceMappingURL=security.d.ts.map