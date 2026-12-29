# Next.js Dashboard — Learning Project

A hands-on learning project following the official **Next.js App Router course**: building an invoicing dashboard with server components, data fetching from Postgres, and Tailwind-styled UI components. Kept as a record of learning the framework's data and routing patterns — it is based on the course starter, not an original product.

> Course: https://nextjs.org/learn

[Project guide and source map](./project.md)

## Implementation notes

The data module contains separate reads for aggregates, recent invoices and paginated results. Check the same search term in the count and row queries before diagnosing pagination. The seed route writes data and belongs in a disposable course database.

[Inspect data.ts](./app/lib/data.ts)

## What's in here

- **Data layer** (`app/lib/data.ts`) — typed Postgres queries for revenue, latest invoices, card aggregates, filtered/paginated invoices and customers, using the `postgres` client.
- **UI components** (`app/ui/`) — dashboard cards, revenue chart, sidenav, invoice table/forms, search, pagination, skeletons and login form.
- **Route handlers** — a `/seed` route that creates and populates the course tables, and a `/query` route for inspecting data.
- **Auth dependencies** — NextAuth (beta) and bcrypt are installed as part of the course setup.

## Architecture

![nextjs-dashboard — Architecture](docs/diagrams/readme-1.png)

[Open full-size diagram](docs/diagrams/readme-1.png) · [Mermaid source](docs/diagrams/readme-1.mmd)

## Workflow and verification

![nextjs-dashboard — Workflow and verification](docs/diagrams/readme-2.png)

[Open full-size diagram](docs/diagrams/readme-2.png) · [Mermaid source](docs/diagrams/readme-2.mmd)

**Suggested check** — Use an isolated Postgres database and check row counts after seeding. Compare the query route with the typed helpers before connecting new dashboard components.

## Tech stack

Next.js (App Router) · React · TypeScript · Tailwind CSS 3 · Postgres (`postgres` client) · NextAuth · Zod

## Getting started

```bash
npm install
# set POSTGRES_URL in .env.local (see .env.example)
npm run dev        # http://localhost:3000
```

Visit `/seed` once to create and populate the demo tables.

## Status

Learning exercise based on the Next.js course starter template, with small experiments on top. For production-style work, see the portfolio, KartZ storefront and StreaX repos instead.
