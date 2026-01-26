import "dotenv/config";
import { Pool } from 'pg';
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from "./prisma/generated/client";

export * from "./prisma/generated/client";

const connectionString = `${process.env.DATABASE_URL}`;
const pool = new Pool({ connectionString });

const adapter = new PrismaPg(pool);

const prismaClient = new PrismaClient({ adapter });

declare global {
  var prisma: undefined | PrismaClient;
}

const prisma = globalThis.prisma ?? prismaClient;

export default prisma;

if (process.env.NODE_ENV !== "production") globalThis.prisma = prisma;