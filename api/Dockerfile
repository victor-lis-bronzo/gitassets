FROM node:20-alpine AS base

# 1. Prune: Separa apenas o necessário para a 'api'
FROM base AS pruner
RUN apk add --no-cache libc6-compat
WORKDIR /app
RUN npm install -g turbo
COPY . .
RUN turbo prune @gitcards/api --docker

# 2. Install & Build: Instala e compila
FROM base AS installer
RUN apk add --no-cache libc6-compat openssl
WORKDIR /app

# --- CORREÇÃO AQUI ---
# Define que estamos em ambiente de CI para evitar prompts interativos do pnpm
ENV CI=true
# ---------------------

# Copia os arquivos de definição
COPY --from=pruner /app/out/json/ .
COPY --from=pruner /app/out/pnpm-lock.yaml ./pnpm-lock.yaml

# Instala todas as dependências
RUN corepack enable && corepack prepare pnpm@latest --activate
# Se o lockfile ainda der problema, remova o --frozen-lockfile temporariamente
RUN pnpm install --frozen-lockfile

# Copia o código fonte
COPY --from=pruner /app/out/full/ .
COPY turbo.json turbo.json

# Gera o Prisma Client e faz o build
RUN pnpm turbo build --filter=@gitcards/api...

# Limpa dependências de desenvolvimento
# Agora com CI=true, este comando não vai mais pedir confirmação
RUN pnpm prune --prod

# 3. Runner: Imagem final de produção
FROM base AS runner
WORKDIR /app

RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 fastify

RUN apk add --no-cache openssl

COPY --from=installer --chown=fastify:nodejs /app .

USER fastify

WORKDIR /app/api

EXPOSE 3435
ENV PORT 3435

CMD ["node", "dist/app.js"]