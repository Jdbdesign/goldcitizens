import nextEnv from "@next/env";
import pg from "pg";
import { getDatabaseConfig } from "../lib/database/config.mjs";

const production = process.argv.includes("--production");
process.env.NODE_ENV = production ? "production" : "development";
nextEnv.loadEnvConfig(process.cwd(), !production);

let client;
try {
  client = new pg.Client(getDatabaseConfig());
  await client.connect();
  await client.query("SELECT 1");
  console.log(`Database connection successful (${process.env.NODE_ENV}).`);
} catch (error) {
  // Avoid logging connection strings, credentials, or server error details.
  console.error(`Database connection failed (${error.code ?? "configuration error"}). Check environment settings and PostgreSQL access.`);
  process.exitCode = 1;
} finally {
  if (client) await client.end();
}
