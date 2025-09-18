import prisma from "../prisma";

// Exempeldata för items
const sampleItems = [
  {
    title: "Lära sig TypeScript",
    description: "Gå igenom TypeScript dokumentation och praktiska exempel",
    completed: false,
  },
  {
    title: "Bygga React app",
    description: "Skapa en modern React applikation med hooks och context",
    completed: true,
  },
  {
    title: "Implementera autentisering",
    description: "Lägg till JWT-baserad autentisering i backend",
    completed: true,
  },
  {
    title: "Skriva enhetstester",
    description: "Skriv omfattande tester för alla API endpoints",
    completed: false,
  },
  {
    title: "Optimera databasfrågor",
    description: "Förbättra prestanda genom att optimera Prisma queries",
    completed: false,
  },
  {
    title: "Dokumentera API",
    description: "Skapa komplett API dokumentation med Swagger",
    completed: false,
  },
  {
    title: "Deploy till produktion",
    description: "Sätta upp CI/CD pipeline och deploya till cloud",
    completed: false,
  },
  {
    title: "Implementera caching",
    description: "Lägg till Redis för att cacha ofta använda data",
    completed: false,
  },
  {
    title: "Säkerhetsaudit",
    description: "Genomför säkerhetsgenomgång av hela applikationen",
    completed: false,
  },
  {
    title: "Performance monitoring",
    description: "Implementera monitoring och logging för produktion",
    completed: false,
  },
];

// Funktion för att seeda items för en specifik användare
export const seedItemsForUser = async (userId: string) => {
  try {
    // Kontrollera om användaren redan har items
    const existingItems = await prisma.item.count({
      where: { userId },
    });

    if (existingItems > 0) {
      console.log(`Användare ${userId} har redan items, hoppar över seeding`);
      return;
    }

    // Skapa items för användaren
    const items = await Promise.all(
      sampleItems.map((item) =>
        prisma.item.create({
          data: {
            ...item,
            userId,
          },
        })
      )
    );

    console.log(`Skapade ${items.length} exempelitems för användare ${userId}`);
    return items;
  } catch (error) {
    console.error("Error seeding items:", error);
    throw error;
  }
};

// Funktion för att seeda items för alla användare
export const seedItemsForAllUsers = async () => {
  try {
    const users = await prisma.user.findMany({
      select: { id: true, email: true },
    });

    if (users.length === 0) {
      console.log("Inga användare hittades, skapa användare först");
      return;
    }

    for (const user of users) {
      await seedItemsForUser(user.id);
    }

    console.log(`Seeded items för ${users.length} användare`);
  } catch (error) {
    console.error("Error seeding items for all users:", error);
    throw error;
  }
};

// Funktion för att rensa alla items för en användare
export const clearItemsForUser = async (userId: string) => {
  try {
    const deletedItems = await prisma.item.deleteMany({
      where: { userId },
    });

    console.log(`Tog bort ${deletedItems.count} items för användare ${userId}`);
    return deletedItems;
  } catch (error) {
    console.error("Error clearing items:", error);
    throw error;
  }
};
