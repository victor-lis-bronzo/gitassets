# Gemini Project Context: Git Assets Core (@gitassets/core)

This directory contains the **Core Business Logic and Shared Infrastructure** for the Git Assets platform. It is a shared library workspace (`@gitassets/core`) used by the API and potential future backend services.

## Project Overview

The `core` package centralizes the domain logic, ensuring that business rules are consistent and reusable. It abstracts external services (like payment gateways and email providers) and database interactions.

### Main Technologies

- **Runtime:** Node.js
- **Language:** TypeScript
- **Build Tool:** tsup (for bundling)
- **Validation:** Zod
- **Database Access:** Prisma (via `@gitassets/database`)
- **Authentication:** `jsonwebtoken` (JWT), `bcrypt`
- **External Services:**
    - **Mercado Pago:** Payment processing (`src/services/mercado-pago.ts`, `src/lib/mercado-pago`)
    - **Resend:** Email delivery (`src/services/resend.ts`)
- **Framework Utils:** Fastify types/utilities (specifically for error handling)

## Architecture

This package is designed as a library, not a standalone server. It exports services, configurations, and utilities to be consumed by the `@gitassets/api` workspace.

### Key Components

1.  **Services (`src/services/`)**:
    - Contains the bulk of the business logic.
    - Implemented typically as static classes (e.g., `AuthService`, `PaymentService`).
    - Handles interactions with the database and external APIs.
    - **Example:** `AuthService` handles `signIn`, `signInWithCode`, and `generateToken`.

2.  **Configuration (`src/config/env.ts`)**:
    - Centralized environment variable validation using **Zod**.
    - Loads `.env` variables and ensures all required keys (Database URL, API Keys, Secrets) are present.
    - **Note:** This configuration is used by the consumer applications to ensure the runtime environment is valid.

3.  **Error Handling (`src/errors/`)**:
    - Defines custom error classes (e.g., `InvalidCredentials`, `InsufficientCreditsError`).
    - Exports a centralized **Fastify Error Handler** (`error-handler.ts`) that standardizes API error responses (formatting Zod errors, handling custom exceptions).

4.  **Utilities (`src/utils/`)**:
    - Shared helper functions (e.g., `get-html.ts`, `is-json.ts`).

## Building and Running

Since this is a library, "running" typically means building it or watching for changes during development.

### Scripts

- **Build:**
    ```bash
    pnpm build
    ```
    Uses `tsup` to bundle the code into the `dist/` directory.

- **Development (Watch Mode):**
    ```bash
    pnpm dev
    ```
    Runs `tsup --watch` to automatically rebuild on changes.

## Development Conventions

> [!IMPORTANT]
> **MANDATORY RULE:** All types involving the database (`@database/**`) MUST be imported from `@packages/**` via the `@gitassets/packages` package.
> - Database types must ONLY be imported; **NEVER** recreate or redefine them locally.
> - **NEVER** import types directly from the generated Prisma Client in the `database` package from any other package.

- **Services:** All business logic should reside in `src/services`. Do not put business rules in the API routes.
- **Environment Variables:** If you add a new environment variable, you **must** update `src/config/env.ts` to validate it.
- **Error Handling:** Throw custom errors from `src/errors` within services. Do not send HTTP responses directly from services. Let the `error-handler` in the API layer manage the response.
- **Imports:** Use the defined aliases (e.g., `@config/*`, `@errors/*`) as configured in `tsconfig.json` and `package.json`.
