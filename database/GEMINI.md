# @gitassets/database

This directory contains the database configuration, schema definitions, and client generation logic for the Git Assets project. It encapsulates all database access via Prisma ORM and exports a type-safe client for use by other services (like `@gitassets/api`).

## Overview

*   **Database Engine:** PostgreSQL
*   **ORM:** Prisma (v7.3.0)
*   **Schema Strategy:** Multi-file schema located in `prisma/models/`.
*   **Client Generation:** Generates a custom client to `prisma/generated/`.

## Directory Structure

*   `prisma/models/`: Contains the individual Prisma schema files (e.g., `user.prisma`, `payment.prisma`). The main configuration is handled via `prisma.config.ts`.
*   `prisma/migrations/`: Database migration history.
*   `prisma/seed.ts`: Script to populate the database with initial data (Admin user, Card Templates, Credit Packages).
*   `prisma/generated/`: The destination for the generated Prisma Client.
*   `src/config/`: Configuration utilities.
*   `index.ts`: The entry point that exports the initialized Prisma Client.

## Key Files

*   **`package.json`**: Defines scripts and dependencies.
*   **`prisma.config.ts`**: Prisma configuration file, specifying the schema location (`prisma/models`) and datasource.
*   **`tsup.config.ts`**: Configuration for building the package (transpiling TypeScript to JS/ESM).
*   **`Dockerfile`**: Defines the container for running database migrations in production/staging environments.

## Scripts & Usage

These commands should be run from the `database` directory or via `pnpm --filter @gitassets/database <command>` from the root.

| Command | Description |
| :--- | :--- |
| `pnpm run generate` | Generates the Prisma Client based on the schema in `prisma/models`. |
| `pnpm run migrate` | Applies pending migrations to the database. |
| `pnpm run seed` | Seeds the database with initial data defined in `prisma/seed.ts`. |
| `pnpm run studio` | Opens Prisma Studio (web UI) to inspect and edit data. |
| `pnpm run build` | Builds the package using `tsup` (outputs to `dist/`). |
| `pnpm run dev` | Runs the build in watch mode. |

## Development Workflow

> [!IMPORTANT]
> **MANDATORY RULE:** All types involving the database (`@database/**`) MUST be imported from `@packages/**` via the `@gitassets/packages` package.
> - Database types must ONLY be imported; **NEVER** recreate or redefine them locally.
> - **NEVER** import types directly from the generated Prisma Client in the `database` package from any other package.

1.  **Modify Schema:** Edit or create `.prisma` files in `prisma/models/`.
2.  **Generate Client:** Run `pnpm run generate` to update the type definitions.
3.  **Create Migration:** Run `pnpm run migrate` (this usually runs `prisma migrate dev` under the hood) to create a SQL migration file.
4.  **Seed Data:** If you reset the DB, run `pnpm run seed` to restore essential data.

## Environment Variables

This package relies on environment variables, typically loaded from the root `.env` file via `dotenv`.

*   `DATABASE_URL`: Connection string for the PostgreSQL database.
