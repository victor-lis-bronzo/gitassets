# Use uma imagem base do Node.js
FROM node:20-slim

# Instale o pnpm
RUN npm install -g pnpm

# Defina o diretório de trabalho raiz
WORKDIR /app

# Copie os pacotes compartilhados (acessados via ../packages)
COPY packages ./packages

# Copie a aplicação nodejs
COPY nodejs ./nodejs

# Mude para o diretório da aplicação para instalar e buildar
WORKDIR /app/nodejs

# Instale as dependências
RUN pnpm install --frozen-lockfile

# Gere o Prisma Client
RUN pnpm run generate

# Build da aplicação
RUN pnpm run build

# Exponha a porta da aplicação
EXPOSE 3435

# Comando para iniciar a aplicação
CMD ["pnpm", "start"]