# Next.js Dashboard — Learning Project

A hands-on learning project following the official **Next.js App Router course**: building an invoicing dashboard with server components, data fetching from Postgres, and Tailwind-styled UI components. Kept as a record of learning the framework's data and routing patterns — it is based on the course starter, not an original product.

> Course: https://nextjs.org/learn

[Project guide and source map](./project.md)

## What's in here

- **Data layer** (`app/lib/data.ts`) — typed Postgres queries for revenue, latest invoices, card aggregates, filtered/paginated invoices and customers, using the `postgres` client.
- **UI components** (`app/ui/`) — dashboard cards, revenue chart, sidenav, invoice table/forms, search, pagination, skeletons and login form.
- **Route handlers** — a `/seed` route that creates and populates the course tables, and a `/query` route for inspecting data.
- **Auth dependencies** — NextAuth (beta) and bcrypt are installed as part of the course setup.

## Architecture

```mermaid
flowchart LR
    B[Browser] --> NX[Next.js App Router]
    NX --> DL[app/lib/data.ts<br/>typed SQL queries]
    DL --> PG[(Postgres)]
    NX --> UI[app/ui components]
```

## Workflow and verification

```mermaid
flowchart TD
    A(["Open a course data route"]) --> B["Check the intended operation"]
    B --> C{"Creating fixtures?"}
    C -->|Yes| D["Seed a disposable database"]
    C -->|No| E["Inspect the query result"]
    style A fill:#164e63,color:#fff,stroke:#0891b2
    style C fill:#fef3c7,color:#78350f,stroke:#b45309
```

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
