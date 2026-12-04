/** Server-side configuration shared by the app and the connection check. */
export function getDatabaseConfig(env = process.env) {
  const production = env.NODE_ENV === "production";
  const required = (name) => {
    if (!env[name]) throw new Error(`Missing database configuration: ${name}`);
    return env[name];
  };
  const port = Number(required("DB_PORT"));
  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    throw new Error("DB_PORT must be a valid TCP port");
  }
  const sslMode = env.DB_SSL ?? (production ? "true" : "false");
  if (!["true", "false"].includes(sslMode)) {
    throw new Error("DB_SSL must be true or false");
  }
  if (production && sslMode !== "true") {
    throw new Error("Production database connections require TLS");
  }
  return {
    host: required("DB_HOST"),
    port,
    database: required("DB_NAME"),
    user: required("DB_USER"),
    password: required("DB_PASSWORD"),
    ssl: sslMode === "true"
      ? { rejectUnauthorized: true, ...(env.DB_SSL_CA ? { ca: env.DB_SSL_CA.replace(/\\n/g, "\n") } : {}) }
      : false,
    max: 5,
    connectionTimeoutMillis: 5000,
    idleTimeoutMillis: 30000,
  };
}
