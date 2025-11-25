# Gemini Project Context: GitCards Backend

This document provides a comprehensive overview of the GitCards backend project, intended to be used as a context for AI-powered development assistance.

## Project Overview

This is a NestJS-based backend for the "GitCards" application. It uses a modern TypeScript stack and follows the standard NestJS project structure.

### Main Technologies

- **Framework**: NestJS (v11) with Fastify
- **Language**: TypeScript
- **Database ORM**: Prisma (v7)
- **Database**: PostgreSQL (managed via Docker)
- **API Documentation**: Swagger (OpenAPI)

### Architecture

The project is structured as a typical NestJS application with modules, controllers, and services.

- It uses `Prisma` for database access, with the service encapsulated in a `PrismaModule`.
- The application is divided into feature modules like `AuthModule` and `UsersModule`.
- It uses Data Transfer Objects (DTOs) for validating request payloads.
- The database schemas are defined in `nestjs/prisma/models`.
- The application is containerized using Docker, with a `docker-compose.yaml` file for setting up the PostgreSQL database.

## Building and Running

### Prerequisites

- Node.js and npm (or pnpm/yarn)
- Docker

### Setup

1.  Install dependencies for the NestJS application:

    ```bash
    cd nestjs
    pnpm install
    ```

2.  Create a `.env` file in the `nestjs` directory with the following variables for the database connection:
    ```
    DATABASE_URL="postgresql://<user>:<password>@localhost:5000/<database>"
    ```
    Replace `<user>`, `<password>`, and `<database>` with the values from your `docker-compose.yaml` environment variables.

### Running the Application

1.  Start the PostgreSQL database using Docker:

    ```bash
    docker-compose up -d
    ```

2.  Run the NestJS application in development mode:
    ```bash
    cd nestjs
    pnpm run start:dev
    ```

The application will be available at `http://localhost:3000`.
Swagger API documentation is available at `http://localhost:3000/swagger`.

### Key Scripts

All scripts should be run from the `nestjs` directory.

- `npm run build`: Build the application for production.
- `npm run start`: Start the application in production mode.
- `npm run start:dev`: Start the application in development mode with watch.
- `npm run lint`: Lint the codebase.
- `npm run format`: Format the codebase with Prettier.
- `npm test`: Run unit tests.
- `npm run test:e2e`: Run end-to-end tests.

### Prisma Commands

- `npx prisma generate`: Generate the Prisma client.
- `npx prisma migrate dev`: Create and apply a new database migration.
- `npx prisma studio`: Open the Prisma Studio to view and edit data.

## Development Conventions

- **Coding Style**: The project uses ESLint and Prettier for code linting and formatting.
- **Commits**: No formal convention is established, but it is recommended to follow conventional commit standards.
- **Testing**: Unit and end-to-end tests are written using Jest.
- **API**: The API is documented using Swagger. DTOs are used for request validation.