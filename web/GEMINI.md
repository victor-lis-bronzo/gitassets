# Gemini Project Context: Git Assets Web (`@gitassets/web`)

This document provides specific context for the `web` workspace of the Git Assets monorepo.

## Project Overview

`@gitassets/web` is the frontend application for the Git Assets platform, built with **Next.js 16** (App Router). It serves as the user interface for the marketplace, user dashboard, and authentication.

### Tech Stack

- **Framework:** Next.js 16.1.4 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4, Next-themes (Dark mode default)
- **Authentication:** NextAuth.js v4
  - Provider: Credentials (JWT strategy)
  - Config: `src/app/api/auth/[...nextauth]/route.ts` & `auth.ts`
- **State Management:** React Query (package installed, `QueryClientProvider` pending setup or usage location specific).
- **UI Library:** Radix UI primitives, Lucide React icons.
- **HTTP Client:** Axios (custom instance with auth interceptors).

## Architecture & Structure

The project follows a modular and component-driven architecture.

### Key Directories

- **`src/app`**: Next.js App Router structure.
  - `api/`: Backend-for-Frontend routes (NextAuth, etc.).
  - `(public)/`: Route group for public pages.
- **`src/modules`**: Feature-based modules (e.g., `header`, `hero`).
  - Follows a pattern: `index.tsx` (exports), `_types/` (feature-specific types), `components/` (sub-components).
  - Example: `Header` is implemented as a Compound Component (`Header.Root`, `Header.Logo`, etc.).
- **`src/components/ui`**: Reusable atomic UI components (likely Shadcn/ui inspired), implementing Radix UI primitives.
- **`src/config`**: Configuration files.
  - `api/client.ts`: Client-side Axios instance with request/response interceptors for token management.
  - `api/server.ts`: Server-side API utilities (implied).
- **`src/lib`**: Shared utilities (e.g., `tailwind.cn.ts` for class merging).

## Building and Running

Commands are run via `pnpm` (likely from the root via Turbo, or directly in this directory).

- **Development:**
  ```bash
  pnpm dev
  # Runs: next dev --turbopack
  ```
- **Build:**
  ```bash
  pnpm build
  # Runs: next build --turbopack
  ```
- **Start Production:**
  ```bash
  pnpm start
  ```

## Development Conventions

> [!IMPORTANT]
> **MANDATORY RULE:** All types involving the database (`@database/**`) MUST be imported from `@packages/**` via the `@gitassets/packages` package.
> - Database types must ONLY be imported; **NEVER** recreate or redefine them locally.
> - **NEVER** import types directly from the generated Prisma Client in the `database` package from any other package.

- **Compound Components:** Used for complex UI modules (e.g., `<Header.Root>`).
- **Authentication:**
  - Protected routes and API calls use the NextAuth session.
  - The Axios client (`useAPI`) automatically injects the `Bearer` token from the session.
  - Handles `401 SESSION_INVALIDATED` by signing the user out.
- **Styling:** Tailwind CSS with `cn` utility for class merging.
- **Path Aliases:** `@/*` resolves to `src/*`.
