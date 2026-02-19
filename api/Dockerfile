# Use uma imagem base do Node.js
FROM node:20-slim

# Enable corepack for pnpm support
RUN corepack enable && corepack prepare pnpm@latest --activate

# Install OpenSSL (required for Prisma)
RUN apt-get update -y && apt-get install -y openssl ca-certificates && rm -rf /var/lib/apt/lists/*

# Defina o diretório de trabalho raiz
WORKDIR /app

# Copie os arquivos de dependência do workspace
COPY pnpm-lock.yaml pnpm-workspace.yaml package.json turbo.json .env ./

# Trazendo as dependências da database
COPY database ./database

# Trazendo as dependências dos packages
COPY packages ./packages

# Trazendo as dependências do core
COPY core ./core

# Copie a aplicação api
COPY api ./api

# Instale as dependências no nível do workspace
RUN pnpm install

# Define os .env
RUN cp .env api/.env && cp .env core/.env && cp .env database/.env && cp .env packages/.env

# Mude para o diretório da aplicação para buildar
WORKDIR /app

# Build da aplicação (o turbo já organiza a ordem correta)
RUN pnpm run build

# Exponha a porta da aplicação
EXPOSE 3435

# Entrando no diretório da aplicação para iniciar
WORKDIR /app/api

# Comando para iniciar a aplicação
CMD ["/bin/sh", "-c", "pnpm start"]