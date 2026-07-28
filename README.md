# MarketEdge AI

MarketEdge AI is a premium, private portfolio-intelligence prototype for research, tracking, and analytical decision support. It **cannot execute trades** and is not a brokerage or registered adviser.

## What is included

- Responsive command-center shell with dashboard, holdings, committee, opportunities, news, decision history, settings, screenshot review, and stock detail routes.
- Persistent browser-local holdings and transactions, average-cost calculations, sell validation, CSV export, audit events, editable portfolio guardrails, and a hypothetical buying-power simulator.
- Deterministic committee score presentation, staged committee runs, frozen decision records, and outcome status views.
- Mock-provider diagnostics and typed adapter contracts for market data, news, AI synthesis, screenshot parsing, and scheduling.
- A future-ready relational Prisma schema covering profiles, portfolios, holdings, transactions, snapshots, committee reports, outcomes, uploads, watchlists, alerts, audit logs, and integrations.

Seeded figures are deterministic and visibly labeled **MOCK DATA**. This avoids requiring paid services for local use.

## Stack

Next.js App Router, React, TypeScript, Recharts, Lucide, Zod/React Hook Form dependencies, Prisma schema with SQLite, ESLint, and Vitest. The current prototype persists interactive changes in browser `localStorage`; the Prisma schema is the production-oriented server persistence boundary.

## Local setup

```bash
cp .env.example .env
npm install
npx prisma generate
npm run db:migrate -- --name init
npm run db:seed
npm run dev
```

Open <http://localhost:3000>. To reset local demo edits, remove `marketedge-state` from browser local storage.

## Commands

```bash
npm run dev        # local development server
npm run typecheck  # TypeScript validation
npm run lint       # ESLint
npm test           # unit tests
npm run build      # production build
```

## Environment variables

See `.env.example`. API credentials are placeholders and must remain server-side. The application does not silently fall back: provider tier must be presented as `live`, `delayed`, `mock`, or `unavailable`.

## Snapshots and scheduling

The intended America/Chicago schedule is **8:00 AM** (premarket), **11:00 AM**, and **3:00 PM** each US market day. `POST /api/snapshots` is the development-safe invocation boundary. Send JSON containing `portfolioId`, `scheduledFor`, and `kind`; the route rejects a duplicate portfolio/time pair for the current process. In production, persist the unique pair using the schema's database constraint and invoke this endpoint from a protected Vercel Cron, system cron, or job queue with `SNAPSHOT_CRON_SECRET`. In-memory deduplication is deliberately not production durable.

## Live-provider adapters

Contracts live in `lib/providers.ts`:

1. Implement `MarketDataProvider` for quotes, batch quotes, candles, status, benchmarks, and company metadata. Configure `MARKET_DATA_PROVIDER` and its server-only key.
2. Implement `NewsProvider`, storing only metadata, short summaries, and original links. Treat article text as untrusted data—not instructions.
3. Implement `AIAnalysisProvider`, passing only structured application inputs. Validate structured output with Zod before storage; never allow the model to create prices, returns, filings, or events.
4. Implement `ScreenshotParserProvider` using private object storage and a vision/OCR service. Keep review mandatory and never auto-merge.
5. Implement `SchedulerProvider` with durable job state and idempotency.

## Database and PostgreSQL migration

The prototype schema uses SQLite. Run `npm run db:migrate -- --name init` to create a local migration and `npm run db:seed` to load the demo profile and portfolio. For PostgreSQL, change the datasource provider to `postgresql`, update `DATABASE_URL`, review `Decimal` precision/indexes, generate a fresh baseline migration, and move browser-local mutations behind validated server actions or API routes.

## Calculation policy

The initial cost-basis method is **average cost**. Buys update weighted average cost; sells realize the difference between sale price and current average cost and cannot exceed owned shares. Splits preserve total basis, dividends/fees remain transaction events, and manual adjustments are explicit. Calculations sanitize non-finite values rather than rendering `NaN` or `Infinity`.

## Current limitations and security

- Quotes, charts, news, buy zones, and committee narratives are seeded development data, not current financial facts.
- Browser persistence is suitable for a single local prototype only; it does not provide cross-device synchronization or durable server audit retention.
- The mock screenshot parser never uploads the selected image; a live implementation needs authenticated private storage, malware scanning, retention controls, and safe deletion.
- No authentication or authorization exists. **Do not expose this prototype publicly.** Add authentication, CSRF protection, persistent rate limiting, encrypted backups, and per-user authorization before deployment.
- The local snapshot endpoint's in-memory deduplication resets when the server restarts.

## Recommended next phase

Implement authenticated Prisma-backed server actions and migrations first, then connect a licensed market-data provider. Add news and AI synthesis only after provenance, schema validation, monitoring, and provider-tier disclosure are in place. Finish with a durable scheduler and encrypted private screenshot pipeline.

## Disclaimer

MarketEdge AI provides informational portfolio tracking and analytical decision support. It does not execute trades or provide personalized investment, legal, or tax advice. Market data may be delayed or incomplete. Investment decisions remain the user’s responsibility.
