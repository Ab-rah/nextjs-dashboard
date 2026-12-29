# nextjs-dashboard · Project guide

A hands-on learning project following the official **Next.js App Router course**: building an invoicing dashboard with server components, data fetching from Postgres, and Tailwind-styled UI components. Kept as a record of learning the framework's data and routing patterns — it is based on the course starter, not an original product.

[Open the README](./README.md)

## How the pieces fit together

The seed handler writes course fixtures. The query handler and typed data helpers read Postgres. UI components consume shaped results. Check which pages are actually mounted before assuming a component has a working navigation route.

## Workflow and verification

Open a course data route. Check the intended operation.

| Decision | Yes | No |
| --- | --- | --- |
| Creating fixtures? | Seed a disposable database | Inspect the query result |

### Suggested check

Use an isolated Postgres database and check row counts after seeding. Compare the query route with the typed helpers before connecting new dashboard components.

## Package scripts

Use the package directory shown for each script.

- [package.json](./package.json) — `build`, `dev`, `start`

## Configuration references

These names occur in source. Some have defaults or apply only to optional integrations. Keep secret values outside version control.

`POSTGRES_URL`

## Route declarations

Paths are local to the declaring module. Check router prefixes and deployment base paths before calling an endpoint.

| Source | Route |
| --- | --- |
| [app/page.tsx](./app/page.tsx) | `/` |
| [app/query/route.ts](./app/query/route.ts) | `/query` |
| [app/seed/route.ts](./app/seed/route.ts) | `/seed` |

## Source map

| Directory | Files |
| --- | --- |
| `app` | [layout.tsx](./app/layout.tsx) · [page.tsx](./app/page.tsx) |
| `app/query` | [route.ts](./app/query/route.ts) |
| `app/seed` | [route.ts](./app/seed/route.ts) |
| `app/ui` | [acme-logo.tsx](./app/ui/acme-logo.tsx) · [button.tsx](./app/ui/button.tsx) · [fonts.ts](./app/ui/fonts.ts) · [login-form.tsx](./app/ui/login-form.tsx) · [search.tsx](./app/ui/search.tsx) · [skeletons.tsx](./app/ui/skeletons.tsx) |
| `app/ui/customers` | [table.tsx](./app/ui/customers/table.tsx) |
| `app/ui/dashboard` | [cards.tsx](./app/ui/dashboard/cards.tsx) · [latest-invoices.tsx](./app/ui/dashboard/latest-invoices.tsx) · [nav-links.tsx](./app/ui/dashboard/nav-links.tsx) · [revenue-chart.tsx](./app/ui/dashboard/revenue-chart.tsx) · [sidenav.tsx](./app/ui/dashboard/sidenav.tsx) |
| `app/ui/invoices` | [breadcrumbs.tsx](./app/ui/invoices/breadcrumbs.tsx) · [buttons.tsx](./app/ui/invoices/buttons.tsx) · [create-form.tsx](./app/ui/invoices/create-form.tsx) · [edit-form.tsx](./app/ui/invoices/edit-form.tsx) · [pagination.tsx](./app/ui/invoices/pagination.tsx) · [status.tsx](./app/ui/invoices/status.tsx) |
| `app/ui/invoices` | [table.tsx](./app/ui/invoices/table.tsx) |
| `.` | [next.config.ts](./next.config.ts) · [package.json](./package.json) · [postcss.config.js](./postcss.config.js) · [tailwind.config.ts](./tailwind.config.ts) |
