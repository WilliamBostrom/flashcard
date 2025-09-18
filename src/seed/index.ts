import dotenv from "dotenv";
import prisma from "../prisma";
import { seedItemsForAllUsers } from "./items";

// Ladda miljövariabler
dotenv.config();

async function main() {
  try {
    console.log("🌱 Startar seeding process...");

    // Kontrollera databasanslutning
    await prisma.$connect();
    console.log("✅ Ansluten till databas");

    // Seed items för alla användare
    await seedItemsForAllUsers();

    console.log("🎉 Seeding process slutförd!");
  } catch (error) {
    console.error("❌ Fel under seeding:", error);
    process.exit(1);
  } finally {
    await prisma.$disconnect();
  }
}

// Kör seeding om detta script körs direkt
if (require.main === module) {
  main();
}

export { main as seedDatabase };
