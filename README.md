# HisabPro Frontend

React + TypeScript + Vite frontend for the HisabPro inventory and sales system.
Visual reference: Google Stitch export (Dashboard screen).

## Setup

```bash
npm install
npm run dev        # http://localhost:5173
```

## Environment

| Variable | Default | Purpose |
|---|---|---|
| `VITE_API_BASE_URL` | `/api` | Backend base URL (Axios) |
| `VITE_USE_MOCKS` | `true` (any value other than `false`) | Use local mock services instead of the API |

Copy `.env.example` to `.env` to override.

## Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Start the dev server |
| `npm run build` | Type-check and build for production |
| `npx vitest run` | Run unit and component tests |

## Structure

```
src/
  components/   common (Card, Button, KpiCard, ...), layout (Sidebar, Topbar), charts
  constants/    navigation, date ranges
  features/     dashboard (done); other modules are placeholders
  hooks/        TanStack Query hooks
  layouts/      AppLayout (shell)
  lib/          Axios client
  routes/       route table
  services/     API services; services/mock holds demo data
  types/        shared TypeScript types
  utils/        formatting (PKR), CSV export
```

## Status

| Module | Status |
|---|---|
| App shell (sidebar, top bar, search, notifications, responsive drawer) | Done |
| Dashboard | Done (mock data, date range filter, charts, CSV export) |
| Login, Products, Categories, Inventory, Stock adjustments, Suppliers, Purchases, Purchase details/payments, Sales, POS, Customers, Expenses, Reports, AI Assistant, Users, Roles, Settings, Notifications page, Profile | Not started (route shows a "not built yet" page) |

PRD.md was not provided, so requirement IDs are not mapped yet.
