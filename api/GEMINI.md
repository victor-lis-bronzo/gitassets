# Gemini Project Context: Git Assets API

This document provides a comprehensive overview of the `@gitassets/api` package, the backend RESTful API service for the Git Assets platform.

## Project Overview

**@gitassets/api** is a **Fastify**-based application that serves as the HTTP interface for Git Assets. It is responsible for handling client requests, validation, authentication, and routing, while delegating core business logic and database interactions to the `@gitassets/core` workspace.

### Key Characteristics

-   **Framework:** Fastify (v5)
-   **Language:** TypeScript
-   **Architecture:** Monorepo package (`api` depends on `core`, `database`, `packages`).
-   **Validation:** Zod (via `fastify-type-provider-zod`).
-   **Documentation:** Swagger/OpenAPI auto-generated (available at `/` in development).

## Architecture & Data Flow

1.  **Request Handling:**
    -   Requests enter via `src/app.ts`.
    -   Global middlewares (CORS, Request Logging) are applied.
    -   Routes are registered from `src/routes`.

2.  **Routing & Validation:**
    -   Routes are defined in `src/routes` (e.g., `_guest`, `credit-packages`).
    -   **Validation:** Request params, querystrings, and bodies are validated using **Zod** schemas. Shared schemas are imported from `@gitassets/packages`.
    -   **Authentication:** Protected routes use the `authenticate` middleware (`src/middlewares/authenticate.ts`) which populates `request.user`.

3.  **Business Logic:**
    -   **Strict Separation:** This package primarily orchestrates HTTP flow. It **does not** contain direct database logic.
    -   **Services:** Routes import and call services from `@gitassets/core` (e.g., `CreditPackageService`, `PaymentService`).
    -   **Integrations:** External integrations (like Mercado Pago) are also abstracted in `core` or `lib` (though `src/lib/mercado-pago` exists here, usage patterns favor `core` services).

## Directory Structure

```text
src/
├── app.ts              # Application entry point, plugin registration
├── @types/             # TypeScript type augmentations (Fastify, etc.)
├── config/             # Environment variable validation (env.ts)
├── errors/             # Custom error classes (BadRequest, NotFound, etc.)
├── lib/                # Local utilities/integrations
├── middlewares/        # HTTP Middlewares (authenticate, print-request-data)
└── routes/             # Route controllers
    ├── _guest/         # Public routes (Auth, Webhooks)
    └── credit-packages/# Protected routes
```

## Environment Variables

The application is configured via environment variables, validated in `src/config/env.ts`.

| Variable | Description |
| :--- | :--- |
| `DATABASE_URL` | PostgreSQL connection string |
| `JWT_SECRET` | Secret for signing JWTs |
| `NODEJS_PORT` | Port to listen on (default: 3435) |
| `NODE_ENV` | `development`, `production`, or `test` |
| `CORS_ORIGIN` | Allowed CORS origin |
| `MERCADO_PAGO_*` | Mercado Pago credentials and webhook config |
| `RESEND_*` | Resend API key and email settings |

## Development & Usage

### Prerequisites
-   Node.js & pnpm
-   Running infrastructure (PostgreSQL) via Docker.
-   Dependencies installed in the monorepo root.

### Commands

| Command | Description |
| :--- | :--- |
| `pnpm dev` | Starts the development server with watch mode (`tsx watch`). |
| `pnpm build` | Builds the project using `tsup` to `dist/`. |
| `pnpm start` | Runs the production build (`node dist/app.js`). |
| `pnpm docker-compose` | Starts required infrastructure (e.g., PostgreSQL). |

### Development Flow

> [!IMPORTANT]
> **MANDATORY RULE:** All types involving the database (`@database/**`) MUST be imported from `@packages/**` via the `@gitassets/packages` package.
> - Database types must ONLY be imported; **NEVER** recreate or redefine them locally.
> - **NEVER** import types directly from the generated Prisma Client in the `database` package from any other package.

1.  **Add Route:** Create a new file in `src/routes/<feature>/<action>.ts`.
2.  **Define Schema:** Use Zod to define input/output schemas (prefer importing shared schemas from `@gitassets/packages`).
3.  **Implement Logic:** Call services from `@gitassets/core`. Do not write raw Prisma/SQL queries in this package.
4.  **Register:** Register the new route in the feature's index file and ensure the feature is registered in `app.ts`.

## Key Files
-   **`src/app.ts`**: The "main" file. Check here to see how the app is wired together.
-   **`package.json`**: Dependencies and scripts. Note workspace dependencies (`workspace:*`).
-   **`src/config/env.ts`**: The single source of truth for configuration.
