const { PrismaClient } = require("@prisma/client");
const bcrypt = require("bcryptjs");

const prisma = new PrismaClient({
  datasources: {
    db: {
      url: "postgresql://flashcard_user:flashcard_password@localhost:5432/flashcard_db?schema=public",
    },
  },
});

async function createFlashcards() {
  try {
    // Hitta testanvändaren
    const user = await prisma.user.findUnique({
      where: { email: "testuser@user.se" },
    });

    if (!user) {
      console.log(
        "❌ Testanvändare inte hittad. Kör create-test-user.js först."
      );
      return;
    }

    // Skapa exempel-flashcards
    const flashcards = await prisma.flashcard.createMany({
      data: [
        {
          title: "Vad är TypeScript?",
          text: "TypeScript är ett programmeringsspråk som bygger på JavaScript och lägger till statisk typkontroll och andra funktioner för att göra kod mer robust och underhållbar.",
          userId: user.id,
        },
        {
          title: "Vad är React?",
          text: "React är ett JavaScript-bibliotek för att bygga användargränssnitt, särskilt för webbapplikationer. Det använder komponenter och virtuell DOM.",
          userId: user.id,
        },
        {
          title: "Vad är Docker?",
          text: "Docker är en plattform för containerisering som låter dig paketera applikationer och deras beroenden i lätta, portabla containrar.",
          userId: user.id,
        },
        {
          title: "Vad är Prisma?",
          text: "Prisma är en modern ORM (Object-Relational Mapping) för Node.js och TypeScript som förenklar databashantering med typ-säker databasåtkomst.",
          userId: user.id,
        },
        {
          title: "Vad är SvelteKit?",
          text: "SvelteKit är ett ramverk för att bygga webbapplikationer med Svelte. Det inkluderar routing, server-side rendering och optimeringar för prestanda.",
          userId: user.id,
        },
      ],
    });

    console.log("✅ Exempel-flashcards skapade:", flashcards);
  } catch (error) {
    console.error("❌ Fel vid skapande av flashcards:", error);
  } finally {
    await prisma.$disconnect();
  }
}

createFlashcards();
