import { PrismaClient } from "@prisma/client";

/**
 * Next.js hot reload can re-evaluate modules on every change: cache the client
 * on `globalThis` in development so we never open a new pool per reload.
 */
const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

export const prisma: PrismaClient = globalForPrisma.prisma ?? new PrismaClient();

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}
