# Gemini Project Context: GitCards Backend

This document provides a comprehensive overview of the GitCards backend project, intended to be used as a context for AI-powered development assistance.

## Project Overview

This is a Fastify-based backend for the "GitCards" application. It uses a modern TypeScript stack and follows a standard Node.js project structure.

### Main Technologies

- **Framework**: Fastify
- **Language**: TypeScript
- **Database ORM**: Prisma
- **Database**: PostgreSQL (managed via Docker)
- **API Documentation**: Swagger (OpenAPI)

### Architecture

The project is structured as a typical Node.js application with a strong focus on **Services and Routes**. This architecture promotes clear separation of concerns, with routes handling request parsing and response formatting, and services encapsulating business logic and data manipulation.
- All types must be strictly created and manipulated within `src/schemas`. This includes zod schemas for request validation and response shaping. Global types that are not module-specific must be placed in `src/schemas/_global`.
- All database interactions must be handled through services located in `src/services`.
- Schemas should be structured around mutations (CREATE, UPDATE, DELETE, etc.). Crucially, these schemas must be highly reusable, primarily defined as extensions of the main entity schema. 
- Schemas should be organized by "mutatons files", like `CreateUserSchema`, `UpdateUserSchema`, needs to be in their own files within the `src/schemas/user/create` and `src/schemas/user/update` directory.

- It uses `Prisma` for database access, with the schema defined in `prisma/models`.
- The application is divided into feature-based routes like `AuthRoutes` and `GuestRoutes`.
- It uses `zod` for validating request payloads.
- The application is containerized using Docker, with a `docker-compose.yaml` file for setting up the PostgreSQL database (assumed, as there is a docker-compose script in `package.json`).

## Building and Running

### Prerequisites

- Node.js and pnpm
- Docker

<!-- ### Setup

1.  Install dependencies for the Node.js application:

    ```bash
    pnpm install
    ```

2.  Create a `.env` file in the root directory with the following variables for the database connection:
    ```
    DATABASE_URL="postgresql://<user>:<password>@localhost:5432/<database>"
    ```
    Replace `<user>`, `<password>`, and `<database>` with your own values.

### Running the Application

1.  Start the PostgreSQL database using Docker:

    ```bash
    pnpm run docker-compose
    ```

2.  Run the Node.js application in development mode:
    ```bash
    pnpm run dev
    ``` -->

The application will be available at `http://localhost:3000`.
Swagger API documentation is available at `http://localhost:3000/`.

### Key Scripts

- `pnpm run dev`: Start the application in development mode with watch.
- `pnpm run build`: Build the application for production. 
- `pnpm run start`: Start the application in production mode.
- `pnpm run docker-compose`: Start the PostgreSQL database using Docker.
- `pnpm run generate`: Generate the Prisma client.
- `pnpm run migrate`: Create and apply a new database migration.
- `pnpm run studio`: Open the Prisma Studio to view and edit data.
- `pnpm run seed`: Seed the database with initial data.
Obs: Only the developer should run these commands; the AI does not need to execute them.

## Development Conventions

- **Coding Style**: The project uses Prettier for code formatting, but there is no explicit linting configuration found.
- **Commits**: No formal convention is established, but it is recommended to follow conventional commit standards.
- **API**: The API is documented using Swagger. DTOs are defined with `zod` and are used for request validation.
- **Database**: The database schema is managed with Prisma. It's important to note that the `UserCard` model is missing a relation to the `User` and `CardTemplate` models. This should be addressed to ensure data integrity.
