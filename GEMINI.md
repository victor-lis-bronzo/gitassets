# Gemini Project Context: Git Assets

This document provides a comprehensive overview of the Git Assets project, a platform for selling and displaying dynamic SVG assets for GitHub profiles. It is structured as a monorepo using TurboRepo.

## Project Overview

**Git Assets** transforms GitHub profiles with premium, dynamic SVG cards.
- **Goal:** Provide developers with high-quality, lightweight, and customizable assets to professionalize their `README.md`.
- **Monorepo Strategy:** The project uses **TurboRepo** to manage multiple packages and applications in a single repository.

### Architecture & Modules

The project is divided into the following workspaces:

- **`web`** (`@gitassets/web`): The frontend application built with **Next.js 16 (App Router)** and **React 19**. It handles the marketplace, user dashboard, and checkout flows. Styled with Tailwind CSS.
- **`api`** (`@gitassets/api`): The RESTful API built with **Fastify**. It handles user management, payment processing (Mercado Pago), and asset delivery.
    - Follows a **Service/Route** pattern.
    - Uses **Zod** for validation.
- **`core`** (`@gitassets/core`): Contains the core business logic, services, and shared utilities. This separates the logic from the HTTP layer (API).
    - Database interactions happen here via Prisma services.
- **`database`** (`@gitassets/database`): Manages the **PostgreSQL** database schema, migrations, and the **Prisma Client**.
- **`packages`** (`@gitassets/packages`): Shared libraries, primarily **Zod schemas** and TypeScript types used by both frontend and backend to ensure type safety across the network boundary.

### Main Technologies

- **Runtime:** Node.js
- **Package Manager:** pnpm
- **Monorepo Tool:** TurboRepo
- **Frontend:** Next.js 16, React 19, Tailwind CSS, Lucide React
- **Backend:** Fastify
- **Database:** PostgreSQL, Prisma ORM
- **Infrastructure:** Docker, Nginx (for proxy/production)

## Building and Running

### Prerequisites
- Node.js (>= 18)
- pnpm (`npm install -g pnpm`)
- Docker & Docker Compose

### Setup

1.  **Environment Variables:**
    Copy the `.env.example` to `.env` in the root directory and populate it.
    ```bash
    cp .env.example .env
    ```
    The root `pnpm run setup:env` script copies this root `.env` to the respective sub-packages (`web`, `api`, `database`).

2.  **Install Dependencies:**
    ```bash
    pnpm install
    ```

3.  **Start Infrastructure (Database):**
    ```bash
    pnpm run docker:up
    ```
    This starts PostgreSQL and any other required services defined in `docker-compose.yaml`.

4.  **Database Setup:**
    Initialize the database using the scripts in the `database` workspace.
    ```bash
    # Run migrations
    pnpm --filter @gitassets/database migrate
    # Seed data (if available)
    pnpm --filter @gitassets/database seed
    ```

### Running Development Server

To start all applications (frontend, backend, etc.) in development mode:

```bash
pnpm run turbo:dev
```
- **Web:** http://localhost:3000
- **API:** http://localhost:3001 (or as configured)

### Build

To build the entire project for production:

```bash
pnpm run turbo:build
```

## Development Conventions

> [!IMPORTANT]
> **MANDATORY RULE:** All types involving the database (`@database/**`) MUST be imported from `@packages/**` via the `@gitassets/packages` package.
> - Database types must ONLY be imported; **NEVER** recreate or redefine them locally.
> - **NEVER** import types directly from the generated Prisma Client in the `database` package from any other package (api, web, core, etc).

### Backend & Core (`api` / `core`)
- **Service-Route Pattern:** Routes (`api/src/routes`) handle HTTP request/response, validation, and authorization. Services (`core/src/services`) contain the actual business rules and database calls.
- **Schemas:**
    - Use **Zod** for all validation.
    - Schemas should be strictly organized. Global/Shared schemas reside in `@gitassets/packages` or `src/schemas/_global`.
    - Mutation schemas (Create/Update) should be in dedicated files (e.g., `src/schemas/user/create/index.ts`).
- **Database:**
    - All DB access is through **Prisma**.
    - Do not write raw SQL unless absolutely necessary.
    - Update `database/prisma/models/*.prisma` for schema changes, then run `pnpm --filter @gitassets/database generate` (or `migrate` dev).

### Frontend (`web`)
- **Next.js App Router:** Use the `app/` directory structure.
- **Styling:** Tailwind CSS.
- **State Management:** React Query (`@tanstack/react-query`) for server state.
- **Forms:** `react-hook-form` integrated with `zod` resolvers.

### Commits
- Follow conventional commit messages (e.g., `feat: add user login`, `fix: resolve payment bug`).

## Key File Locations

- **Root:**
    - `docker-compose.yaml`: Infrastructure definition.
    - `turbo.json`: TurboRepo configuration.
- **`web/`**: Frontend source.
- **`api/`**: API source.
- **`core/`**: Shared logic.
- **`database/`**: Prisma schema and migrations.
- **`packages/`**: Shared schemas/types.
