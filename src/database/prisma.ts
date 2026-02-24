import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '@/database/generated/prisma/client';
import { env } from '@/lib/env';

const adapter = new PrismaPg({ connectionString: env.DATABASE_URL });

console.log('PRISMA => ',env.DATABASE_URL);

export const db = new PrismaClient({ adapter });
