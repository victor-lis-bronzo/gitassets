FROM gitcards-base AS runner

WORKDIR /app/database

CMD ["pnpm", "prisma", "migrate", "deploy"]