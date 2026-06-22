# Zebvix Exchange

Enterprise crypto trading platform — a full-featured exchange with trading engine, blockchain integration, advanced trading (Futures, Margin, P2P, OTC, Earn, Copy, AI, Launchpad), plus a complete Enterprise CRM, BI, Marketing, and Growth platform.

## Run & Operate

- `pnpm --filter @workspace/api-server run dev` — run the API server (port 8080)
- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from the OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- Required env: `DATABASE_URL` — Postgres connection string, `SESSION_SECRET`

## Stack

- pnpm workspaces, Node.js 24, TypeScript 5.9
- API: Express 5
- DB: PostgreSQL + Drizzle ORM
- Validation: Zod (`zod/v4`), `drizzle-zod`
- API codegen: Orval (from OpenAPI spec)
- Build: esbuild (CJS bundle)
- Frontend: React 19, Vite 7, Tailwind CSS 4, Radix UI, wouter, Recharts, TanStack Query

## Where things live

- `lib/db/src/schema/` — All DB schemas (users, wallets, markets, orders, trading, blockchain, advanced-trading, mobile, enterprise)
- `artifacts/api-server/src/routes/` — Express route handlers (60+ route files)
- `artifacts/zebvix/src/pages/admin/` — Admin panel pages (50+ pages)
- `artifacts/zebvix/src/pages/` — User-facing exchange pages
- `artifacts/zebvix/src/components/layout/AdminLayout.tsx` — Admin sidebar navigation

## Seed Credentials

- Admin: `admin@zebvix.com` / `Admin@123456`
- Demo: `demo@zebvix.com` / `Demo@123456`

## Architecture decisions

- Contract-first API: OpenAPI spec → codegen → React Query hooks + Zod schemas
- All admin routes protected with `requireAdmin` middleware
- Enterprise schema isolated in `lib/db/src/schema/enterprise.ts`
- CRM auto-creates customer profile on user record (userId FK = unique)
- Referral commissions tracked at multi-level with `referral_tree` path array

## Product

**Exchange:** Spot trading, order book, tickers, wallets, deposits, withdrawals, address book, KYC
**Advanced Trading:** Futures, Margin, P2P, OTC, Earn, Staking, Copy Trading, AI Trading, Launchpad, VIP, Institution
**Enterprise CRM:** Customer lifecycle, risk/value scoring, notes, tags, segments
**Business Intelligence:** Executive KPIs, trading analytics, user analytics, wallet analytics
**Campaign Management:** Email, SMS, Push, Banner, Popup campaigns with template library
**Marketing Center:** Banners/popups, announcements, SEO management per page
**Loyalty Program:** Point system with tiers (Bronze→Diamond), achievements, leaderboard
**Referral Engine:** Multi-level MLM referral tree with configurable commission rules
**Promotions:** Promo codes, discount rules, deposit bonus engine
**Support Tickets:** Ticket system with departments, SLA tracking, knowledge base

## User preferences

_Populate as you build — explicit user instructions worth remembering across sessions._

## Gotchas

- After DB schema changes, always run `pnpm --filter @workspace/db run push` then restart the API Server workflow
- Never call service ports directly — always go through proxy at localhost:80
- Do not run `pnpm dev` at workspace root

## Pointers

- See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details
