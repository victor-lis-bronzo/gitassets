# Use uma imagem base do Node.js
FROM node:20-slim

# Enable corepack for pnpm support
RUN corepack enable && corepack prepare pnpm@latest --activate

# Install OpenSSL (required for Prisma)
RUN apt-get update -y && apt-get install -y openssl ca-certificates && rm -rf /var/lib/apt/lists/*

# Defina o diretório de trabalho raiz
WORKDIR /app

# Copie os arquivos de dependência do workspace
COPY pnpm-lock.yaml pnpm-workspace.yaml package.json ./

# Copie os pacotes compartilhados
COPY packages ./packages

# Copie o pacote de banco de dados
COPY database ./database

# Copie a aplicação nodejs
COPY nodejs ./nodejs

# Instale as dependências no nível do workspace
RUN pnpm install

# Mude para o diretório da aplicação para buildar
WORKDIR /app/nodejs

# Gere o Prisma Client
RUN pnpm --filter @gitcards/database run generate

# Build da aplicação
RUN pnpm run build

# Exponha a porta da aplicação
EXPOSE 3435

# Comando para iniciar a aplicação
CMD ["/bin/sh", "-c", "npx prisma migrate deploy && pnpm start"]