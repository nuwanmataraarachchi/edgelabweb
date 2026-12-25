# EdgeLab

Premium trading lifestyle essentials. This repository contains an independent Next.js storefront and Express API.

## Requirements

- Node.js 20+
- PostgreSQL 15+ (for persistent API mode)

## Start locally

```sh
npm install
cp edgelab-client/.env.example edgelab-client/.env.local
cp edgelab-server/.env.example edgelab-server/.env
npm run dev
```

The storefront runs at `http://localhost:3000`; the API runs at `http://localhost:5001`. The storefront includes a local catalogue fallback so the shopping experience can be explored without a database. To use PostgreSQL, set `DATABASE_URL`, then run `npm run db:push -w edgelab-server` and `npm run db:seed -w edgelab-server`.

## Useful commands

```sh
npm run dev:web
npm run dev:api
npm run build
npm test
```

Koko is a mock provider (`KOKO_MODE=mock`). Its checkout screens identify the demo and never represent a real payment. Set `KOKO_MOCK_RESULT=failed` to exercise the failure screen. Set real provider credentials only after implementing an approved provider adapter; this project does not contain a live Koko connection.

## Structure

- `edgelab-client`: Next.js App Router, TypeScript, Tailwind, Zustand cart.
- `edgelab-server`: Express REST API, TypeScript, Zod, Prisma/PostgreSQL.

Order pricing, stock checks and mock payment transitions are handled by the API. The browser cart is persisted for convenience; submitted prices are not trusted by the API.
