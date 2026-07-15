import pg from "pg";

let pool;

export function getDbPool() {
  if (!pool) {
    pool = new pg.Pool({ connectionString: process.env.DATABASE_URL, max: 10 });
  }
  return pool;
}

export async function query(text, params) {
  return getDbPool().query(text, params);
}
