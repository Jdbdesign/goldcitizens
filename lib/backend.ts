/** Browser transport: credentials remain on the same origin as the frontend. */
export async function backendRequest<T>(path: string, init?: RequestInit): Promise<T> {
  if (!/^\/[a-zA-Z0-9/_-]+$/.test(path)) throw new Error("Invalid backend API path");
  const response = await fetch(`/api/v1${path}`, { ...init, credentials: "same-origin", cache: "no-store" });
  if (!response.ok) throw new Error(`Backend request failed (${response.status})`);
  return response.json() as Promise<T>;
}
