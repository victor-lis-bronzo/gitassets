# Use uma imagem base do Node.js
FROM node:20-slim

# Instale o pnpm
RUN npm install -g pnpm

# Defina o diretório de trabalho
WORKDIR /app

# Copie os arquivos de dependência
COPY package.json pnpm-lock.yaml ./

# Instale as dependências de produção
RUN pnpm install --prod

# Copie o restante dos arquivos da aplicação
COPY . .

# ARG DATABASE_URL
ENV DATABASE_URL="postgresql://build:build@localhost:5432/build_db"

# Gere o Prisma Client
RUN pnpm run generate

# Build da aplicação
RUN pnpm run build

# Exponha a porta da aplicação
EXPOSE 3435

# Comando para iniciar a aplicação
CMD ["pnpm", "start"]
