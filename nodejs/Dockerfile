# Use uma imagem base do Node.js
FROM node:20-slim

# Enable corepack for pnpm support
RUN corepack enable && corepack prepare pnpm@latest --activate

# Defina o diretório de trabalho raiz
WORKDIR /app

# Copie os arquivos de dependência do workspace
COPY pnpm-lock.yaml pnpm-workspace.yaml package.json ./

# Copie os pacotes compartilhados
COPY packages ./packages

# Copie a aplicação nodejs
COPY nodejs ./nodejs

# Instale as dependências no nível do workspace
RUN pnpm install --frozen-lockfile

# Mude para o diretório da aplicação para buildar
WORKDIR /app/nodejs

# Gere o Prisma Client
RUN pnpm run generate

# Gere o migrate
RUN pnpm run migrate deploy

# Rodar um seed
RUN pnpm run seed

# Build da aplicação
RUN pnpm run build

# Exponha a porta da aplicação
EXPOSE 3435

# Comando para iniciar a aplicação
CMD ["pnpm", "start"]