FROM node:20-alpine AS base
RUN corepack enable && corepack prepare pnpm@latest --activate

# --- 1. Etapa de Dependências ---
FROM base AS deps
RUN apk add --no-cache libc6-compat
WORKDIR /app

# Copia os arquivos de definição do workspace
COPY pnpm-lock.yaml pnpm-workspace.yaml package.json ./

# Copia os package.json dos filhos para o pnpm saber o que instalar
COPY packages/package.json ./packages/package.json
COPY nextjs/package.json ./nextjs/package.json
COPY nodejs/package.json ./nodejs/package.json
COPY database/package.json ./database/package.json

# Agora, com o pnpm-workspace.yaml corrigido, ele vai ler essas pastas e instalar o 'next'
RUN pnpm install

# --- 2. Etapa de Build ---
FROM base AS builder
WORKDIR /app

# A. Copia TUDO o que foi instalado na etapa anterior
COPY --from=deps /app/node_modules ./node_modules

# O "pulo do gato": Agora que o workspace.yaml está certo, essas pastas existem
# e PRECISAM ser copiadas para que o comando 'next' seja encontrado localmente
COPY --from=deps /app/packages/node_modules ./packages/node_modules
COPY --from=deps /app/nextjs/node_modules ./nextjs/node_modules
COPY --from=deps /app/nodejs/node_modules ./nodejs/node_modules
COPY --from=deps /app/database/node_modules ./database/node_modules

COPY --from=deps /app/package.json ./package.json
COPY --from=deps /app/pnpm-lock.yaml ./pnpm-lock.yaml
COPY --from=deps /app/pnpm-workspace.yaml ./pnpm-workspace.yaml

# B. Copia o código fonte
COPY packages ./packages
COPY nextjs ./nextjs
COPY nodejs ./nodejs
COPY database ./database

# C. Builda o projeto
ENV NEXT_TELEMETRY_DISABLED 1
RUN STANDALONE_BUILD=true pnpm --filter nextjs run build

# --- 3. Etapa de Produção ---
FROM base AS runner
WORKDIR /app

ENV NODE_ENV production
ENV NEXT_TELEMETRY_DISABLED 1

RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nextjs

RUN mkdir .next

COPY --from=builder --chown=nextjs:nodejs /app/nextjs/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/nextjs/.next/static ./nextjs/.next/static
COPY --from=builder --chown=nextjs:nodejs /app/nextjs/public ./nextjs/public

USER nextjs

EXPOSE 3000
ENV PORT 3000
ENV HOSTNAME "0.0.0.0"

CMD ["node", "nextjs/server.js"]