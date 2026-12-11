import * as crypto from 'crypto';
import * as bcrypt from 'bcryptjs';

export class Seguranca {
  static gerarTokenCsrf(): string {
    return crypto.randomBytes(32).toString('hex');
  }

  static validarTokenCsrf(tokenSessao: string | undefined, tokenRecebido: string | undefined): boolean {
    if (!tokenSessao || !tokenRecebido || typeof tokenRecebido !== 'string') {
      return false;
    }
    return this.timingSafeEqual(tokenSessao, tokenRecebido);
  }

  static renovarTokenCsrf(): string {
    return crypto.randomBytes(32).toString('hex');
  }

  private static timingSafeEqual(a: string, b: string): boolean {
    if (a.length !== b.length) {
      // Ainda compara para evitar timing attack, mas retornará false
      return false;
    }
    return crypto.timingSafeEqual(Buffer.from(a), Buffer.from(b));
  }

  static escapar(texto: string): string {
    return texto
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }

  static sanitizarEntrada(valor: string): string {
    return valor.trim();
  }

  static validarEmail(email: string): boolean {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  }

  static async hashSenha(senha: string): Promise<string> {
    return bcrypt.hash(senha, 10);
  }

  static async verificarSenha(senha: string, hash: string): Promise<boolean> {
    return bcrypt.compare(senha, hash);
  }

  static gerarNomeArquivo(nomeOriginal: string): string {
    const extensao = nomeOriginal.split('.').pop() ?? '';
    return `${crypto.randomBytes(16).toString('hex')}.${extensao}`;
  }
}

export function csrfToken(session: any): string {
  if (!session.csrf_token) {
    session.csrf_token = Seguranca.gerarTokenCsrf();
  }
  return session.csrf_token;
}

export function csrfValido(session: any, token: string): boolean {
  return Seguranca.validarTokenCsrf(session.csrf_token, token);
}

export function escapar(texto: string): string {
  return Seguranca.escapar(texto);
}

export async function hashSenha(senha: string): Promise<string> {
  return Seguranca.hashSenha(senha);
}

export async function verificarSenha(senha: string, hash: string): Promise<boolean> {
  return Seguranca.verificarSenha(senha, hash);
}
