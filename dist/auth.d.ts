import { Request, Response, NextFunction } from 'express';
export interface SessaoUsuario {
    usuario_id: number;
    usuario_nome: string;
    usuario_papel: string;
    login_em: number;
}
declare module 'express-session' {
    interface SessionData {
        usuario_id?: number;
        usuario_nome?: string;
        usuario_papel?: string;
        login_em?: number;
        csrf_token?: string;
    }
}
export declare class Autenticacao {
    static TEMPO_BLOQUEIO_MINUTOS: number;
    static MAX_TENTATIVAS: number;
    static estaLogado(req: Request): boolean;
    static usuarioId(req: Request): number | null;
    static usuarioPapel(req: Request): string | null;
    static ehAdministrador(req: Request): boolean;
    static requerLogin(req: Request, res: Response, next: NextFunction): void | Response;
    static logar(req: Request, usuarioId: number, nome: string, papel: string): Promise<void>;
    static deslogar(req: Request, res: Response): void;
    static registrarTentativaFalha(email: string): Promise<void>;
    static limparTentativas(email: string): Promise<void>;
    static estaBloqueado(email: string): Promise<boolean>;
    static buscarPorEmail(email: string): Promise<any>;
    static verificarSenha(senha: string, hash: string): Promise<boolean>;
    static hashSenha(senha: string): Promise<string>;
}
export declare function autenticado(req: Request): boolean;
export declare function requerLogin(req: Request, res: Response, next: NextFunction): void | Response;
export declare function ehAdministrador(req: Request): boolean;
//# sourceMappingURL=auth.d.ts.map