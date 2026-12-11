import { Pool } from 'pg';
import mysql from 'mysql2/promise';
import { config, USE_POSTGRES, DATABASE_URL } from './config';

let pool: any = null;

function buildPostgresConfig(databaseUrl: string): any {
  const url = new URL(databaseUrl);
  return {
    host: url.hostname,
    port: url.port ? parseInt(url.port, 10) : 5432,
    user: url.username || undefined,
    password: url.password || undefined,
    database: url.pathname.replace(/^\//, '') || undefined,
    ssl: url.searchParams.get('sslmode') === 'require' || url.searchParams.get('ssl') === 'true' ? { rejectUnauthorized: false } : false,
    max: 10,
    idleTimeoutMillis: 30000,
    connectionTimeoutMillis: 10000,
  };
}

export async function getPool(): Promise<any> {
  if (pool) return pool;

  if (USE_POSTGRES && DATABASE_URL) {
    pool = new Pool(buildPostgresConfig(DATABASE_URL));
  } else {
    pool = await mysql.createPool({
      host: config.dbHost,
      user: config.dbUser,
      password: config.dbPass,
      database: config.dbName,
      waitForConnections: true,
      connectionLimit: 10,
      queueLimit: 0,
      charset: 'utf8mb4',
    });
  }
  return pool;
}

export async function query(sql: string, params: any[] = []): Promise<any[]> {
  const p = await getPool();
  if (USE_POSTGRES && DATABASE_URL) {
    // Converte placeholders ? do estilo MySQL para $1, $2 do Postgres
    const pgSql = sql.replace(/\?/g, (_, i) => `$${i + 1}`);
    const res = await p.query(pgSql, params);
    return res.rows;
  } else {
    const [rows] = await p.execute(sql, params);
    return rows as any[];
  }
}

export async function queryOne(sql: string, params: any[] = []): Promise<any> {
  const rows = await query(sql, params);
  return rows[0] ?? null;
}

export async function closePool(): Promise<void> {
  if (pool) {
    await pool.end();
    pool = null;
  }
}
