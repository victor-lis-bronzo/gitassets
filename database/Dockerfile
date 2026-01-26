# Use Node.js base image
FROM node:20-slim

# Enable corepack for pnpm
RUN corepack enable && corepack prepare pnpm@latest --activate

# Install OpenSSL (required for Prisma)
RUN apt-get update -y && apt-get install -y openssl ca-certificates && rm -rf /var/lib/apt/lists/*

# Set working directory
WORKDIR /app

# Copy root workspace configuration
COPY pnpm-lock.yaml pnpm-workspace.yaml package.json ./

# Copy the database package
COPY database ./database

# Install dependencies for the database package
RUN pnpm install --filter @gitcards/database...

# Set working directory to the database package
WORKDIR /app/database

# Generate Prisma Client
RUN pnpm run generate

# Default command (can be overridden in docker-compose)
# By default, this container will run migrations and then exit
CMD ["npx", "prisma", "migrate", "deploy"]
