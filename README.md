![](https://gitassets.victorlisbronzo.me/api/card/cmjhew7bb00032ajvo8q4vzpw?v=1)

# Git Assets

Plataforma que permite a desenvolvedores adquirir e personalizar cards SVG dinâmicos para exibir no README do perfil do GitHub, com compra de créditos via Mercado Pago.

## Arquitetura

Monorepo gerenciado com **pnpm workspaces** + **Turborepo**, dividido em 5 pacotes:

- **`web`** (`@gitassets/web`) — Frontend em Next.js 16 (App Router) + React 19, Tailwind CSS v4, Radix UI, NextAuth.js (Credentials/JWT) para autenticação, React Query para estado de servidor.
- **`api`** (`@gitassets/api`) — API RESTful em Fastify 5 + TypeScript, com Swagger/OpenAPI, validação com Zod, autenticação via middleware JWT.
- **`core`** (`@gitassets/core`) — Regras de negócio desacopladas de HTTP: serviços de pagamento (Mercado Pago), envio de e-mails (Resend) e classes de erro padronizadas. Empacotado com tsup.
- **`database`** (`@gitassets/database`) — Camada de acesso a dados via Prisma ORM sobre PostgreSQL, com migrations e seed inicial.
- **`packages`** (`@gitassets/packages`) — Schemas Zod compartilhados entre `web` e `api`, organizados por domínio (auth, card-template, credit-package, payment, user).

Infraestrutura de deploy usa Docker Compose com Nginx como reverse proxy e Certbot para certificados TLS (ver `docker-compose.yaml` e `config/nginx/`).

## Pré-requisitos

- Node.js >= 18
- pnpm 10.28.2
- PostgreSQL (ou Docker, para subir via `docker-compose.yaml`)

## Variáveis de ambiente

Definidas em `.env.example`:

```
POSTGRES_DB
POSTGRES_USER
POSTGRES_PASSWORD
PGADMIN_DEFAULT_EMAIL
PGADMIN_DEFAULT_PASSWORD
PROFILE
NEXTAUTH_URL
NEXTAUTH_SECRET
API_URL
NEXT_PUBLIC_API_URL
CORS_ORIGIN
DATABASE_URL
NODEJS_PORT
JWT_SECRET
MERCADO_PAGO_ACCESS_TOKEN
MERCADO_PAGO_WEBHOOK_SECRET
MERCADO_PAGO_WEBHOOK_URL
RESEND_API_KEY
RESEND_EMAIL_FROM
```

## Instalação e execução

```bash
pnpm install

# copia .env para cada workspace (web, api, core, database, packages)
pnpm setup:env        # Linux/macOS
pnpm setup:env:win     # Windows

pnpm dev               # roda todos os workspaces em modo dev via Turborepo
pnpm build             # build de todos os workspaces
pnpm start             # inicia os workspaces em produção
pnpm lint              # lint em todos os workspaces
```

Para subir com Docker (Postgres + migrations + api + web + nginx):

```bash
pnpm docker:up
```
