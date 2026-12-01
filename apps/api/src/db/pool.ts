import { Pool, type QueryResultRow } from "pg";
import { env } from "../config/env";

let pool: Pool | null = null;

export function getPool(): Pool {
  if (!pool) pool = new Pool({ connectionString: env.databaseUrl, max: 10 });
  return pool;
}

export async function query<T extends QueryResultRow>(
  text: string,
  params: unknown[] = [],
): Promise<T[]> {
  const result = await getPool().query<T>(text, params);
  return result.rows;
}

export async function closePool(): Promise<void> {
  await pool?.end();
  pool = null;
}
