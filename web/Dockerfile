FROM node:20-alpine AS base

# 1. Prune: Separa apenas o necessário para o 'web'
FROM base AS pruner
RUN apk add --no-cache libc6-compat
WORKDIR /app
RUN npm install -g turbo
COPY . .
# A flag --docker gera uma pasta 'out' com os package.jsons isolados
RUN turbo prune @gitcards/web --docker

# 2. Install: Instala dependências usando os arquivos podados
FROM base AS installer
RUN apk add --no-cache libc6-compat
WORKDIR /app

# --- CORREÇÃO AQUI ---
# Define que estamos em ambiente de CI para evitar prompts interativos do pnpm
ENV CI=true
# ---------------------

# Copia apenas os arquivos de definição (package.json, lockfiles) gerados pelo prune
COPY --from=pruner /app/out/json/ .
COPY --from=pruner /app/out/pnpm-lock.yaml ./pnpm-lock.yaml

# Instala dependências
RUN corepack enable && corepack prepare pnpm@latest --activate
RUN pnpm install --frozen-lockfile

# 3. Build: Copia o código fonte e compila
COPY --from=pruner /app/out/full/ .
COPY turbo.json turbo.json

# Aqui o Turbo é esperto: ele só compila o que o 'web' precisa
RUN pnpm turbo build --filter=@gitcards/web...

# 4. Runner: Imagem final leve
FROM base AS runner
WORKDIR /app
ENV NODE_ENV production

RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nextjs

# Copia o standalone gerado pelo Next.js
COPY --from=installer --chown=nextjs:nodejs /app/web/.next/standalone ./
COPY --from=installer --chown=nextjs:nodejs /app/web/.next/static ./web/.next/static
COPY --from=installer --chown=nextjs:nodejs /app/web/public ./web/public

USER nextjs
EXPOSE 3000
ENV PORT 3000
CMD ["node", "web/server.js"]