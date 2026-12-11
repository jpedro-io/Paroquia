import { Request, Response, NextFunction } from 'express';
import { queryOne, query } from './database';
import bcrypt from 'bcryptjs';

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

export class Autenticacao {
  public static TEMPO_BLOQUEIO_MINUTOS = 15;
  public static MAX_TENTATIVAS = 5;

  static estaLogado(req: Request): boolean {
    return !!req.session?.usuario_id;
  }

  static usuarioId(req: Request): number | null {
    return req.session?.usuario_id ?? null;
  }

  static usuarioPapel(req: Request): string | null {
    return req.session?.usuario_papel ?? null;
  }

  static ehAdministrador(req: Request): boolean {
    return this.usuarioPapel(req) === 'administrador';
  }

  static requerLogin(req: Request, res: Response, next: NextFunction): void | Response {
    if (!this.estaLogado(req)) {
      return res.redirect('/gestao/login');
    }
    return next();
  }

  static async logar(req: Request, usuarioId: number, nome: string, papel: string): Promise<void> {
    req.session.usuario_id = usuarioId;
    req.session.usuario_nome = nome;
    req.session.usuario_papel = papel;
    req.session.login_em = Date.now();
    // regenerar id da sessão (express-session faz isso via regenerate)
    return new Promise((resolve, reject) => {
      req.session!.regenerate((err) => {
        if (err) reject(err); else resolve();
      });
    });
  }

  static deslogar(req: Request, res: Response): void {
    req.session.destroy(() => {
      res.clearCookie('paroquia_sessao');
    });
  }

  static async registrarTentativaFalha(email: string): Promise<void> {
    await query("UPDATE usuarios SET tentativas_login = tentativas_login + 1 WHERE email = ?", [email]);
    const row = await queryOne("SELECT tentativas_login FROM usuarios WHERE email = ?", [email]);
    const tentativas = row ? parseInt(String(row.tentativas_login), 10) : 0;
    if (tentativas >= this.MAX_TENTATIVAS) {
      const bloqueado = new Date(Date.now() + this.TEMPO_BLOQUEIO_MINUTOS * 60 * 1000).toISOString().slice(0, 19).replace('T', ' ');
      await query("UPDATE usuarios SET bloqueado_ate = ? WHERE email = ?", [bloqueado, email]);
    }
  }

  static async limparTentativas(email: string): Promise<void> {
    await query("UPDATE usuarios SET tentativas_login = 0, bloqueado_ate = NULL WHERE email = ?", [email]);
  }

  static async estaBloqueado(email: string): Promise<boolean> {
    const row = await queryOne("SELECT bloqueado_ate FROM usuarios WHERE email = ?", [email]);
    if (!row || !row.bloqueado_ate) return false;
    return new Date(String(row.bloqueado_ate)).getTime() > Date.now();
  }

  static async buscarPorEmail(email: string): Promise<any> {
    return queryOne("SELECT * FROM usuarios WHERE email = ? LIMIT 1", [email]);
  }

  static async verificarSenha(senha: string, hash: string): Promise<boolean> {
    return bcrypt.compare(senha, hash);
  }

  static async hashSenha(senha: string): Promise<string> {
    return bcrypt.hash(senha, 10);
  }
}

export function autenticado(req: Request): boolean {
  return Autenticacao.estaLogado(req);
}

export function requerLogin(req: Request, res: Response, next: NextFunction): void | Response {
  return Autenticacao.requerLogin(req, res, next);
}

export function ehAdministrador(req: Request): boolean {
  return Autenticacao.ehAdministrador(req);
}
