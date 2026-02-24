import { execSync } from 'node:child_process';
import { randomUUID } from 'node:crypto';
import 'dotenv/config';

function generateUniqueDatabaseURL(schemaId: string) {
  if (!process.env.DATABASE_URL) {
    throw new Error('DATABASE_URL is not set');
  }

  process.env.DATABASE_URL = process.env.DATABASE_URL.replace(
    'db',
    'localhost',
  );

  const url = new URL(process.env.DATABASE_URL);
  url.searchParams.set('schema', schemaId);
  return url.toString();
}

export default async function setup() {
  const schemaId = randomUUID();
  const databaseURL = generateUniqueDatabaseURL(schemaId);
  process.env.DATABASE_URL = databaseURL;

  execSync('npx prisma migrate deploy', { stdio: 'inherit' });

  return async () => {
    const { PrismaPg } = await import('@prisma/adapter-pg');
    const { PrismaClient } = await import('@/database/generated/prisma/client');

    const adapter = new PrismaPg({
      connectionString: process.env.DATABASE_URL!,
    });
    const prisma = new PrismaClient({ adapter });

    try {
      await prisma.$executeRawUnsafe(
        `DROP SCHEMA IF EXISTS "${schemaId}" CASCADE`,
      );
    } finally {
      await prisma.$disconnect();
    }
  };
}
