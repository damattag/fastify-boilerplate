import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '@/database/generated/prisma/client';
import { envSchema } from '@/lib/env';

const env = envSchema.parse(process.env);
const adapter = new PrismaPg(
  { connectionString: env.DATABASE_URL },
  { schema: env.DATABASE_URL.split('schema=')[1] },
);

export const db = new PrismaClient({ adapter });
