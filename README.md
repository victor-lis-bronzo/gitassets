# Git Assets

A platform where developers pick a visual template, edit it and embed the result in their GitHub profile README. Each card is an SVG served by the platform, so an edit appears wherever the card is embedded. Some templates cost credits, which are bought through Mercado Pago.

> [!NOTE]
> The hosted version is offline. The code still runs locally, as described [below](#running-it-locally).

![Home page of Git Assets, with an example profile card](docs/home.png)

![Editing a card: changing a field, saving and opening the generated SVG](docs/demo.gif)

The interface is in Portuguese.

## Where the idea came from

I always liked to customize my GitHub profile, but the existing options were mostly limited APIs driven by long lists of URL parameters. I wanted something simpler and more visual: choose a component, edit it in a form with a live preview, and copy the link.

## Architecture

A monorepo with pnpm workspaces and Turborepo:

| Package | Role |
| --- | --- |
| `web` | Next.js 16 (App Router) and React 19: pages, Server Actions, NextAuth |
| `api` | Fastify 5: the Mercado Pago webhook and the REST routes |
| `core` | Business rules, without any HTTP framework: payments, emails, credits |
| `database` | Prisma schema, migrations and client for PostgreSQL |
| `packages` | Zod schemas and types shared by `web` and `api` |

```mermaid
flowchart LR
    B[Browser] --> W["web (Next.js)"]
    M[Mercado Pago] -- webhook --> A["api (Fastify)"]
    W -- Server Actions --> C[core]
    A --> C
    C --> D[database] --> P[(PostgreSQL)]
```

### Decisions

- **Server Actions call `core` directly.** In the first version every read and write went from the browser to the API over HTTP, which left Next.js doing the work of a plain React app. Now the server side of `web` imports the business rules and skips that internal HTTP call.
- **The API stays separate.** Next.js could also receive the payment webhook. A separate Fastify service keeps it isolated from the web app.
- **`core` does not depend on a framework.** Both `web` and `api` use the same rules, and they can be tested without starting a server.
- **One source of types.** The Zod schemas in `packages` validate data at runtime and generate the TypeScript types for both sides.

## Running it locally

You need Node.js 22, pnpm 10 and Docker (for PostgreSQL).

```bash
cp .env.example .env
pnpm install
pnpm setup:env                                  # copies .env to each package

docker compose up -d db                         # PostgreSQL on port 5435
pnpm --filter @gitassets/database exec prisma migrate deploy
pnpm build
pnpm --filter @gitassets/database seed          # optional: sample users, templates and credit packs

pnpm dev
```

The site opens at `http://localhost:3000` and the API at `http://localhost:3435`, with Swagger on its home page.

The example values are enough to start. Payments need your own Mercado Pago credentials, including the webhook secret, and emails need a Resend key. The public address used in links, emails and card URLs comes from `NEXT_PUBLIC_BASE_URL`.

`pnpm docker:up` starts everything behind Nginx, but that configuration expects TLS certificates in `config/certbot`, so it is meant for a server.

## Tests

```bash
pnpm test
```

Tests that need a database only run when `TEST_DATABASE_URL` points to an empty PostgreSQL database with the migrations applied. CI runs all of them on every pull request.

## License

[MIT](LICENSE)
