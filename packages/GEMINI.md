# @gitassets/packages

## Project Overview

**@gitassets/packages** is a shared internal library within the Git Assets monorepo. It serves as the central repository for **Zod schemas** and **TypeScript types** used across the application's workspaces (Frontend, Backend, and Core).

By centralizing these definitions, the project ensures end-to-end type safety and consistent validation logic between the API and the client.

### Key Technologies
- **TypeScript:** For static type checking.
- **Zod:** For runtime schema validation and type inference.
- **tsup:** For efficient bundling and type definition generation.

## Directory Structure

The `src/schemas` directory is organized by domain entity:

- **`auth/`**: Schemas related to authentication (login, signup, verification).
- **`auth-code/`**: Management of authentication codes.
- **`card-template/`**: Definitions for the dynamic SVG card templates.
- **`credit-package/`**: Schemas for purchasing credits.
- **`mercado-pago/`**: Integration schemas for the payment gateway.
- **`payment/`**: General payment transaction schemas.
- **`user/`**: User profile and account management schemas.
- **`user-card/`**: Schemas for user-customized cards.

## Building and Development

This package uses **tsup** to bundle code into both ESM and CJS formats and to generate TypeScript declaration files (`.d.ts`).

### Scripts

- **Build:** Compiles the package for production.
  ```bash
  pnpm build
  ```
- **Development:** Runs the build in watch mode, recompiling on file changes.
  ```bash
  pnpm dev
  ```

## Usage

This package is consumed by other workspaces in the monorepo (e.g., `@gitassets/api`, `@gitassets/web`).

### Example Import

```typescript
import { UserProfileResponseSchema } from "@gitassets/packages";

// Use for validation or type inference
type UserProfile = z.infer<typeof UserProfileResponseSchema>;
```

## Conventions

> [!IMPORTANT]
> **MANDATORY RULE:** All types involving the database (`@database/**`) MUST be imported from `@packages/**` via the `@gitassets/packages` package.
> - Database types must ONLY be imported; **NEVER** recreate or redefine them locally.
> - **NEVER** import types directly from the generated Prisma Client in the `database` package from any other package.

1.  **Exports:** All schemas must be exported from `src/index.ts` to be accessible to other packages.
2.  **Granularity:** Complex domains are split into specific sub-files (e.g., `create.ts`, `update.ts`, `base.ts`) and re-exported via `index.ts`.
3.  **Zod First:** Define the Zod schema first, then infer the TypeScript type from it.
