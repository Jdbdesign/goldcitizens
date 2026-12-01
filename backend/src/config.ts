export function required(name: string): string {
  const value = process.env[name];
  if (!value) throw new Error(`Missing environment variable: ${name}`);
  return value;
}

export function integer(name: string, minimum: number, maximum: number): number {
  const value = Number(required(name));
  if (!Number.isInteger(value) || value < minimum || value > maximum) throw new Error(`Invalid ${name}`);
  return value;
}

export function tls(name: string): boolean {
  const value = process.env[name] || (process.env.NODE_ENV === "production" ? "true" : "false");
  if (!["true", "false"].includes(value)) throw new Error(`Invalid ${name}`);
  if (process.env.NODE_ENV === "production" && value !== "true") throw new Error(`${name} must be true in production`);
  return value === "true";
}
