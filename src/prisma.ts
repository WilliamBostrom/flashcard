import { PrismaClient } from "@prisma/client";

// Global variabel för Prisma client (för development)
declare global {
  var __prisma: PrismaClient | undefined;
}

// Skapa Prisma client instans
const prisma =
  globalThis.__prisma ||
  new PrismaClient({
    log:
      process.env.NODE_ENV === "development"
        ? ["query", "error", "warn"]
        : ["error"],
  });

// I development, spara client i global variabel för att undvika flera instanser
if (process.env.NODE_ENV === "development") {
  globalThis.__prisma = prisma;
}

// Graceful shutdown
process.on("beforeExit", async () => {
  await prisma.$disconnect();
});

export default prisma;
