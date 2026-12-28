import dotenv from 'dotenv';
import path from 'path';

dotenv.config({ path: path.resolve(process.cwd(), '.env') });

export const CAMINHO_RAIZ = path.resolve(process.cwd(), '..');
export const URL_BASE = process.env.SITE_URL ?? 'http://localhost';
export const DB_HOST = process.env.DB_HOST ?? 'localhost';
export const DB_NAME = process.env.DB_NAME ?? 'paroquia_carmo';
export const DB_USER = process.env.DB_USER ?? '';
export const DB_PASS = process.env.DB_PASS ?? '';
export const SECRET_SESSION = process.env.SESSION_SECRET ?? 'troque-esta-chave';
export const SECRET_CSRF = process.env.CSRF_SECRET ?? 'troque-esta-chave-csrf';
export const API_LITURGIA_URL = process.env.LITURGIA_API_URL ?? 'https://liturgia.up.railway.app/v3';
export const API_LITURGIA_TIMEOUT = parseInt(process.env.LITURGIA_API_TIMEOUT ?? '8', 10);
export const EMAIL_CONTATO = process.env.CONTACT_EMAIL ?? '[A CONFIRMAR]';

export interface AppConfig {
  raiz: string;
  urlBase: string;
  secretSession: string;
  secretCsrf: string;
  apiLiturgiaUrl: string;
  apiLiturgiaTimeout: number;
  emailContato: string;
}

export const config: AppConfig = {
  raiz: CAMINHO_RAIZ,
  urlBase: URL_BASE,
  secretSession: SECRET_SESSION,
  secretCsrf: SECRET_CSRF,
  apiLiturgiaUrl: API_LITURGIA_URL,
  apiLiturgiaTimeout: API_LITURGIA_TIMEOUT,
  emailContato: EMAIL_CONTATO,
};
