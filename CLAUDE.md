# Order Management Dashboard

Next.js 14 dashboard for viewing and managing customer orders. Built with TypeScript, Tailwind CSS, and shadcn/ui components.

## Dev Commands

```bash
npm run dev          # Start dev server (port 3000)
npm run build        # Production build
npm run lint         # ESLint
```

## Unit Tests (Vitest + React Testing Library)

```bash
npm test             # Run all unit tests
npm run test:watch   # Watch mode
npm run test:coverage # With coverage report
```

## E2E Tests (Playwright)

```bash
npm run test:e2e     # Run E2E tests (auto-starts dev server)
npm run test:e2e:ui  # Playwright UI mode
```

## Docker

```bash
docker compose up --build   # Start all services
docker compose down         # Stop all services
```

### Services

| Service  | Port | Description               |
|----------|------|---------------------------|
| app      | 3000 | Next.js production server |
| grafana  | 3001 | Log visualization UI      |
| loki     | 3100 | Log storage backend       |
| promtail | -    | Log collector (internal)  |

### Viewing Logs in Grafana

1. Open http://localhost:3001 (no login required)
2. Go to Explore (compass icon)
3. Query: `{container=~".*app.*"}`
4. Or use the pre-built "App Logs" dashboard

## Project Structure

```
src/
  app/                    # Next.js App Router pages
    api/health/route.ts   # Health check endpoint
    orders/[id]/page.tsx  # Order detail page
    page.tsx              # Order list (home)
  components/             # React components
    ui/                   # shadcn/ui base components
  data/orders.ts          # 50 seeded mock orders
  lib/
    logger.ts             # Pino logger
    utils.ts              # Utility functions (cn, formatCurrency, formatDate)
  middleware.ts            # HTTP request logging
  types/order.ts          # TypeScript interfaces
e2e/                      # Playwright E2E tests
docker/                   # Loki, Promtail, Grafana configs
```

## Path Alias

`@/*` maps to `./src/*` (configured in tsconfig.json and vitest.config.ts).
