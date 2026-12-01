import { NextRequest } from "next/server";

async function proxy(request: NextRequest, context: { params: Promise<{ path: string[] }> }) {
  const configuredOrigin = process.env.BACKEND_URL;
  if (!configuredOrigin) return Response.json({ message: "Backend is not configured" }, { status: 503 });
  const { path } = await context.params;
  if (path.some(segment => !/^[a-zA-Z0-9_-]+$/.test(segment))) {
    return Response.json({ message: "Invalid API path" }, { status: 400 });
  }
  // Require same-origin browser writes. Authentication and permissions belong in NestJS.
  const writing = !["GET", "HEAD"].includes(request.method);
  if (writing && request.headers.get("origin") !== request.nextUrl.origin) {
    return Response.json({ message: "Invalid request origin" }, { status: 403 });
  }
  try {
    const origin = new URL(configuredOrigin);
    if (!['http:', 'https:'].includes(origin.protocol) || origin.username || origin.password ||
      (process.env.NODE_ENV === "production" && origin.protocol !== "https:")) throw new Error("Invalid backend origin");
    const url = new URL(`/api/v1/${path.join("/")}`, origin);
    url.search = request.nextUrl.search;
    const headers = new Headers();
    for (const name of ["content-type", "accept", "cookie", "authorization", "x-csrf-token"]) {
      const value = request.headers.get(name);
      if (value) headers.set(name, value);
    }
    const upstream = await fetch(url, {
      method: request.method, headers,
      body: writing ? await request.arrayBuffer() : undefined,
      cache: "no-store", redirect: "manual", signal: AbortSignal.timeout(10000),
    });
    const responseHeaders = new Headers({ "Cache-Control": "no-store" });
    for (const name of ["content-type", "retry-after"]) {
      const value = upstream.headers.get(name);
      if (value) responseHeaders.set(name, value);
    }
    for (const cookie of upstream.headers.getSetCookie()) responseHeaders.append("set-cookie", cookie);
    return new Response(upstream.body, { status: upstream.status, headers: responseHeaders });
  } catch {
    return Response.json({ message: "Backend service is unavailable" }, { status: 502 });
  }
}

export { proxy as GET, proxy as POST, proxy as PUT, proxy as PATCH, proxy as DELETE, proxy as HEAD };
