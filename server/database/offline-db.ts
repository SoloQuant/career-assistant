import { existsSync, mkdirSync, readFileSync, readdirSync } from 'fs';
import { join } from 'path';
import { createClient } from '@libsql/client';
import { drizzle } from 'drizzle-orm/libsql';
import * as schema from './schema.sqlite';

/** 本地 SQLite 数据库注入 token（替代平台 DRIZZLE_DATABASE） */
export const DRIZZLE_DATABASE = 'DRIZZLE_DATABASE';

export type AppDatabase = ReturnType<typeof createDb>;

const DATA_DIR = process.env.DATA_DIR || join(process.cwd(), 'data');
const DB_FILE = process.env.SQLITE_FILE || join(DATA_DIR, 'career.db');

function migrationSql(): string[] {
  const candidates = [
    join(__dirname, 'migrations'),
    join(process.cwd(), 'server/database/migrations'),
    join(process.cwd(), 'migrations'),
  ];
  const dir = candidates.find((d) => existsSync(d));
  if (!dir) return [];
  const file = readdirSync(dir)
    .filter((f) => f.endsWith('.sql'))
    .sort()[0];
  if (!file) return [];
  const raw = readFileSync(join(dir, file), 'utf-8');
  return raw
    .split('--> statement-breakpoint')
    .map((s) => s.trim())
    .filter(Boolean);
}

function createDb() {
  if (!existsSync(DATA_DIR)) mkdirSync(DATA_DIR, { recursive: true });
  const client = createClient({ url: `file:${DB_FILE}` });
  const db = drizzle(client, { schema });
  return db;
}

let instance: AppDatabase | null = null;

export async function getOfflineDb(): Promise<AppDatabase> {
  if (instance) return instance;
  const db = createDb();
  const client = (db as unknown as { $client: { execute: (q: string) => Promise<unknown> } }).$client;
  const res = (await client.execute(
    "SELECT name FROM sqlite_master WHERE type='table' AND name='profile'",
  )) as { rows?: unknown[] };
  const hasSchema = (res?.rows?.length ?? 0) > 0;
  if (!hasSchema) {
    for (const stmt of migrationSql()) {
      await client.execute(stmt);
    }
  }
  instance = db;
  return db;
}

export { schema };
