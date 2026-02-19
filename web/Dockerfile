FROM node:20-alpine AS base

# Enable corepack for pnpm support
RUN corepack enable && corepack prepare pnpm@latest --activate

WORKDIR /app

# Copie os arquivos de dependência do workspace
COPY pnpm-lock.yaml pnpm-workspace.yaml package.json turbo.json .env ./

# Trazendo as dependências da database
COPY database ./database

# Trazendo as dependências dos packages
COPY packages ./packages

# Trazendo as dependências do core
COPY core ./core

# Copie a aplicação web
COPY web ./web

# Instale as dependências no nível do workspace
RUN pnpm install

# Define os .env
RUN cp .env web/.env && cp .env core/.env && cp .env database/.env && cp .env packages/.env

# Build da aplicação (o turbo já organiza a ordem correta)
RUN pnpm run build

# Exponha a porta da aplicação
EXPOSE 3000

# Entrando no diretório da aplicação para iniciar
WORKDIR /app/web

# Comando para iniciar a aplicação
CMD ["/bin/sh", "-c", "pnpm start"]