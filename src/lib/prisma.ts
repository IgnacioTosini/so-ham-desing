import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '@/generated/prisma/client';

const connectionUrl = new URL(process.env.DATABASE_URL!);
const sslMode = connectionUrl.searchParams.get('sslmode');
if (sslMode && ['prefer', 'require', 'verify-ca'].includes(sslMode)) {
    connectionUrl.searchParams.set('sslmode', 'verify-full');
}

const adapter = new PrismaPg({
    connectionString: connectionUrl.toString(),
});

const globalForPrisma = globalThis as unknown as {
    prisma: PrismaClient | undefined;
};

const cachedPrisma = globalForPrisma.prisma;
const hasAccessoryCategoryDelegate = cachedPrisma
    && typeof (cachedPrisma as unknown as {
        accessoryCategory?: { findMany?: unknown };
    }).accessoryCategory?.findMany === 'function';

export const prisma =
    (hasAccessoryCategoryDelegate ? cachedPrisma : undefined) ??
    new PrismaClient({
        adapter,
        log: ['error', 'warn'],
    });

if (process.env.NODE_ENV !== 'production') {
    globalForPrisma.prisma = prisma;
}
