FROM node:20-alpine AS base

# Enable corepack for pnpm support
RUN corepack enable && corepack prepare pnpm@latest --activate

# Install dependencies only when needed
FROM base AS deps
# Check https://github.com/nodejs/docker-node/tree/b4117f9333da4138b03a546ec926ef50a31506c3#nodealpine to understand why libc6-compat might be needed.
RUN apk add --no-cache libc6-compat
WORKDIR /app

# Copy workspace configuration and lockfile
COPY pnpm-lock.yaml pnpm-workspace.yaml package.json ./

# Copy packages directory
COPY packages ./packages

# Copy Next.js application
COPY nextjs ./nextjs

# Install dependencies for the workspace
RUN pnpm install --frozen-lockfile

# Rebuild the source code only when needed
FROM base AS builder
WORKDIR /app

# Copy everything from deps (including installed node_modules)
COPY --from=deps /app/node_modules ./node_modules
COPY --from=deps /app/packages ./packages
COPY --from=deps /app/nextjs ./nextjs
COPY --from=deps /app/package.json ./package.json
COPY --from=deps /app/pnpm-lock.yaml ./pnpm-lock.yaml
COPY --from=deps /app/pnpm-workspace.yaml ./pnpm-workspace.yaml

# Run build from the root using filter
ENV NEXT_TELEMETRY_DISABLED 1
RUN pnpm --filter nextjs run build

# Production image, copy all the files and run next
FROM base AS runner
WORKDIR /app

ENV NODE_ENV production
ENV NEXT_TELEMETRY_DISABLED 1

RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nextjs

# Set the correct permission for prerender cache
# Re-creating .next directory structure in runner might be needed if copying doesn't create it
# But standard copy should work. mkdir .next is for the app directory context.
# Since we copy standalone, the structure changes.
# Standalone output puts nextjs in .next/standalone/nextjs usually? 
# Let's adjust paths based on standalone output standard.

# Standalone build produces: .next/standalone/ (which contains node_modules and server.js)
# and .next/static/ (which needs to be copied separately)

# The standalone folder structure mimics the repo. So it will be .next/standalone/nextjs/server.js if run from root?
# No, nextjs build inside /app/nextjs usually outputs to /app/nextjs/.next

COPY --from=builder --chown=nextjs:nodejs /app/nextjs/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/nextjs/.next/static ./nextjs/.next/static
COPY --from=builder --chown=nextjs:nodejs /app/nextjs/public ./nextjs/public

USER nextjs

EXPOSE 3000

ENV PORT 3000
ENV HOSTNAME "0.0.0.0"

# Adjust CMD path if standalone structure includes 'nextjs' folder
CMD ["node", "nextjs/server.js"]