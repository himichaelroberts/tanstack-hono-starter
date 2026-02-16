# tanstack-hono-starter

Fullstack starter template: **Hono + tRPC + TanStack Router + React 19 + Tailwind CSS + Radix UI**

A pnpm monorepo with two services:

- `services/api` — Hono server with tRPC endpoints, optional Drizzle/Postgres
- `services/web` — React 19 SPA with TanStack Router (file-based routing), Tailwind CSS 4, Radix UI primitives

## Quick Start

```bash
pnpm install
pnpm dev
```

- API: http://localhost:8000
- Web: http://localhost:3000
- Health: http://localhost:8000/health

## Stack

| Layer | Technology |
|-------|-----------|
| Runtime | Node.js 22+ |
| Package Manager | pnpm 9+ (workspaces) |
| API Framework | Hono 4 |
| API Layer | tRPC 11 (end-to-end typesafe) |
| Database | Drizzle ORM + Postgres (opt-in via `DATABASE_URL`) |
| Frontend | React 19 |
| Routing | TanStack Router (file-based via Vite plugin) |
| Styling | Tailwind CSS 4.1 |
| UI Primitives | Radix UI |
| Testing | Vitest |

## Adding a tRPC Endpoint

1. Create a router in `services/api/src/trpc/routers/my-feature.ts`:

```ts
import { publicProcedure, router } from '../trpc';
import { z } from 'zod';

export const myFeatureRouter = router({
  hello: publicProcedure
    .input(z.object({ name: z.string() }))
    .query(({ input }) => `Hello, ${input.name}!`),
});
```

2. Wire it into `services/api/src/trpc/router.ts`:

```ts
import { myFeatureRouter } from './routers/my-feature';

export const appRouter = router({
  myFeature: myFeatureRouter,
});
```

3. Use it in the frontend:

```tsx
const { data } = trpc.myFeature.hello.useQuery({ name: 'World' });
```

## Database (Optional)

Set `DATABASE_URL` to enable Postgres:

```bash
DATABASE_URL=postgres://user:pass@localhost:5432/mydb pnpm dev
```

Without `DATABASE_URL`, the server starts fine — `db` is `null` and DB-dependent features are skipped.

## Project Structure

```
tanstack-hono-starter/
├── services/
│   ├── api/
│   │   └── src/
│   │       ├── index.ts          # Hono server entry
│   │       ├── db/               # Drizzle ORM (opt-in)
│   │       ├── lib/              # Shared utilities
│   │       └── trpc/             # tRPC routers + context
│   └── web/
│       └── src/
│           ├── main.tsx          # React entry
│           ├── providers.tsx     # tRPC + Query + Theme providers
│           ├── routes/           # File-based routes (TanStack Router)
│           ├── components/ui/    # Radix UI primitives
│           └── lib/              # Utilities + tRPC client
├── package.json
├── pnpm-workspace.yaml
└── tsconfig.json
```
