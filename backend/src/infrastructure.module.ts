import { Injectable, Logger, Module, OnApplicationShutdown } from "@nestjs/common";
import { Pool } from "pg";
import { createClient } from "redis";
import { integer, required, tls } from "./config";

@Injectable()
export class DatabaseService implements OnApplicationShutdown {
  readonly pool = new Pool({
    host: required("DB_HOST"), port: integer("DB_PORT", 1, 65535),
    database: required("DB_NAME"), user: required("DB_USER"), password: required("DB_PASSWORD"),
    ssl: tls("DB_SSL") ? { rejectUnauthorized: true, ...(process.env.DB_SSL_CA ? { ca: process.env.DB_SSL_CA.replace(/\\n/g, "\n") } : {}) } : false,
    max: 5, connectionTimeoutMillis: 3000, statement_timeout: 3000, query_timeout: 4000,
  });
  constructor() { this.pool.on("error", () => Logger.error("Idle database connection failed", "Database")); }
  async healthy() { try { await this.pool.query("SELECT 1"); return true; } catch { return false; } }
  async onApplicationShutdown() { await this.pool.end(); }
}

@Injectable()
export class RedisService implements OnApplicationShutdown {
  readonly client = createClient({
    socket: {
      host: required("REDIS_HOST"), port: integer("REDIS_PORT", 1, 65535),
      connectTimeout: 3000, reconnectStrategy: false,
      ...(tls("REDIS_TLS") ? { tls: true as const, rejectUnauthorized: true } : {}),
    },
    username: process.env.REDIS_USERNAME || undefined,
    password: required("REDIS_PASSWORD"), database: integer("REDIS_DB", 0, 15),
    disableOfflineQueue: true,
  });
  private connecting?: Promise<unknown>;
  constructor() { this.client.on("error", () => Logger.warn("Redis connection unavailable", "Redis")); }
  async healthy() {
    try {
      if (!this.client.isOpen) {
        this.connecting ??= this.client.connect().finally(() => { this.connecting = undefined; });
        await this.connecting;
      }
      const response = await this.client.withCommandOptions({ timeout: 3000 }).ping();
      return response === "PONG";
    } catch { return false; }
  }
  onApplicationShutdown() { if (this.client.isOpen) this.client.destroy(); }
}

@Module({ providers: [DatabaseService, RedisService], exports: [DatabaseService, RedisService] })
export class InfrastructureModule {}
