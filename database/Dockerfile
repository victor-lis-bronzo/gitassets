FROM gitassets-base AS runner

WORKDIR /app/database

CMD ["pnpm", "prisma", "migrate", "deploy"]