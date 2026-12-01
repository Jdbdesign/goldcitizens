This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## GoldCitizens backend

The `backend/` folder is an independently built NestJS service. Run commands from the repository root:

```bash
npm run backend:install
npm run backend:dev
```

In a second terminal, run `npm run dev` for Next.js. Local ports and the upstream address are configured in the ignored `.env.development.local` using `BACKEND_HOST`, `BACKEND_PORT` and `BACKEND_URL`.

The browser calls `/api/v1/*` on Next.js, which proxies requests to NestJS using the server-only `BACKEND_URL`. `lib/backend.ts` provides `backendRequest` for client components. Existing market API routes continue running in Next.js. Auth screens still use the mock service; this foundation does not yet implement registration, login, MFA, sessions or rate limiting.

Check `/api/v1/health` through the frontend for service connectivity. `/api/v1/health/ready` also checks PostgreSQL and Redis, returning 503 if either is unavailable. Readiness errors never authorize access or bypass security controls. The backend can start with unavailable dependencies so that liveness remains distinguishable from readiness.

The backend loads root environment files in this order: `.env.<environment>.local`, `.env.local`, `.env.<environment>`, `.env`. Existing process environment values take precedence. Development and production scripts set `NODE_ENV` explicitly. Use `.env.example` as a variable reference; do not commit credentials.

For production, build with `npm run backend:build` and start with `npm run backend:start`. Supply production database/Redis credentials, `BACKEND_HOST`, `BACKEND_PORT`, and an HTTPS `BACKEND_URL` through deployment environment variables. The backend must be reachable from the Next.js server. Database and Redis TLS are required in production; configure `DB_SSL_CA` if the database uses a private CA. In containers, set `BACKEND_HOST` to the appropriate listening interface. Restrict backend ingress through deployment networking.

`snaarp-redis-master` must resolve from the machine running NestJS. A container-only hostname will not work for a Windows-hosted backend; use the reachable published hostname and port in local environment settings, or run both services on that container network.

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
