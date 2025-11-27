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


### Rules

- Never change the existing database schema.
- Use `pnpm` as the package manager for better performance and disk space efficiency.
- Use `prisma.config.ts` for Prisma configuration.
- Use multiple files for prisma schema definitions for better organization.