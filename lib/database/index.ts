import "server-only";
import { Pool } from "pg";
import { getDatabaseConfig } from "./config.mjs";

const databaseGlobal = globalThis as typeof globalThis & { databasePool?: Pool };

/** Lazily connect, so public pages and builds do not require a database. */
export function getDatabase(): Pool {
  if (!databaseGlobal.databasePool) {
    const pool = new Pool(getDatabaseConfig());
    pool.on("error", () => {
      console.error("An idle database connection failed");
    });
    databaseGlobal.databasePool = pool;
  }
  return databaseGlobal.databasePool;
}
