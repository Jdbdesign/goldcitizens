import { spawn } from "node:child_process";
import { fileURLToPath } from "node:url";
import { config } from "dotenv";

const environment = process.argv[2];
if (!["development", "production"].includes(environment)) throw new Error("Invalid environment");
process.env.NODE_ENV = environment;
// Match Next.js precedence. Hosting environment variables always take priority.
const root = fileURLToPath(new URL("../../", import.meta.url));
config({ path: [`.env.${environment}.local`, ".env.local", `.env.${environment}`, ".env"].map(file => root + file), quiet: true });
const watching = process.argv.includes("--watch");
const cwd = fileURLToPath(new URL("../", import.meta.url));
const compiler = fileURLToPath(new URL("../node_modules/typescript/bin/tsc", import.meta.url));
function start() {
  const app = spawn(process.execPath, [...(watching ? ["--watch"] : []), "dist/main.js"], { cwd, stdio: "inherit", env: process.env });
  const watch = watching ? spawn(process.execPath, [compiler, "-p", "tsconfig.json", "--watch", "--preserveWatchOutput"], { cwd, stdio: "inherit" }) : null;
  const stop = () => { app.kill(); watch?.kill(); };
  process.on("SIGINT", stop);
  process.on("SIGTERM", stop);
  app.on("exit", status => { watch?.kill(); process.exitCode = status ?? 0; });
}
if (watching) {
  const build = spawn(process.execPath, [compiler, "-p", "tsconfig.json"], { cwd, stdio: "inherit" });
  build.on("exit", code => {
    if (code !== 0) { process.exitCode = code ?? 1; return; }
    start();
  });
} else {
  // Production runs the prebuilt artifact and needs no development dependencies.
  start();
}
