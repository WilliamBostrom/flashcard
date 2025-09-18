const { PrismaClient } = require("@prisma/client");
const bcrypt = require("bcryptjs");

const prisma = new PrismaClient({
  datasources: {
    db: {
      url: "postgresql://flashcard_user:flashcard_password@localhost:5432/flashcard_db?schema=public",
    },
  },
});

async function createTestUser() {
  try {
    // Hasha lösenordet
    const hashedPassword = await bcrypt.hash("test1234", 12);

    // Skapa användare
    const user = await prisma.user.create({
      data: {
        email: "testuser@user.se",
        password: hashedPassword,
        name: "Test User",
      },
    });

    console.log("✅ Testanvändare skapad:", user);

    // Skapa några exempel-items
    const items = await prisma.item.createMany({
      data: [
        {
          title: "Lär dig TypeScript",
          description: "Gå igenom TypeScript grunderna",
          completed: false,
          userId: user.id,
        },
        {
          title: "Bygg en React app",
          description: "Skapa en enkel React applikation",
          completed: true,
          userId: user.id,
        },
        {
          title: "Lär dig Docker",
          description: "Förstå Docker containerization",
          completed: false,
          userId: user.id,
        },
      ],
    });

    console.log("✅ Exempel-items skapade:", items);
  } catch (error) {
    console.error("❌ Fel vid skapande av testanvändare:", error);
  } finally {
    await prisma.$disconnect();
  }
}

createTestUser();
