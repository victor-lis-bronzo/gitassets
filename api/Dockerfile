FROM node:20-alpine AS base

# 1. Prune: Separa apenas o necessário para a 'api'
FROM base AS pruner
RUN apk add --no-cache libc6-compat
WORKDIR /app
RUN npm install -g turbo
COPY . .
# O scope aqui deve ser o nome exato que está no package.json da API
RUN turbo prune @gitcards/api --docker

# 2. Install & Build: Instala e compila
FROM base AS installer
RUN apk add --no-cache libc6-compat openssl
WORKDIR /app

# Copia os arquivos de definição
COPY --from=pruner /app/out/json/ .
COPY --from=pruner /app/out/pnpm-lock.yaml ./pnpm-lock.yaml

# Instala todas as dependências (incluindo devDeps para o build)
RUN corepack enable && corepack prepare pnpm@latest --activate
RUN pnpm install --frozen-lockfile

# Copia o código fonte
COPY --from=pruner /app/out/full/ .
COPY turbo.json turbo.json

# Gera o Prisma Client (importante garantir que isso rode antes do build se não estiver no postinstall)
RUN pnpm turbo build --filter=@gitcards/api...

# Limpa dependências de desenvolvimento para deixar a imagem menor
RUN pnpm prune --prod

# 3. Runner: Imagem final de produção
FROM base AS runner
WORKDIR /app

# Cria usuário para segurança (não rodar como root)
RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 fastify

# Instala OpenSSL (Obrigatório para o Prisma Client no Alpine)
RUN apk add --no-cache openssl

# Copia tudo do installer já limpo e compilado
# Diferente do Next.js, aqui precisamos da estrutura do workspace para os symlinks funcionarem
COPY --from=installer --chown=fastify:nodejs /app .

USER fastify

# Define o diretório de trabalho para dentro do pacote da API
WORKDIR /app/api

EXPOSE 3435
ENV PORT 3435

# O comando deve apontar para o arquivo compilado pelo tsup
CMD ["node", "dist/app.js"]