import { existsSync, copyFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { PrismaClient } from '@prisma/client';

const globalForPrisma = globalThis as unknown as { prisma?: PrismaClient };

function sqliteUrl(filePath: string) {
  return `file:${filePath.replace(/\\/g, '/')}`;
}

function configureDatabaseUrl() {
  const currentUrl = process.env.DATABASE_URL;
  const isBundledSqliteUrl = !currentUrl || currentUrl === 'file:./dev.db' || currentUrl === 'file:./prisma/dev.db';

  if (!isBundledSqliteUrl) return;

  const bundledDb = path.join(process.cwd(), 'prisma', 'dev.db');

  if (process.env.VERCEL) {
    const runtimeDb = path.join(tmpdir(), 'motuoche-dev.db');
    if (!existsSync(runtimeDb) && existsSync(bundledDb)) {
      copyFileSync(bundledDb, runtimeDb);
    }
    process.env.DATABASE_URL = sqliteUrl(runtimeDb);
    return;
  }

  process.env.DATABASE_URL = sqliteUrl(bundledDb);
}

configureDatabaseUrl();

export const prisma = globalForPrisma.prisma ?? new PrismaClient();

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma;
