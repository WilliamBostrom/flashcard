"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.clearItemsForUser = exports.seedItemsForAllUsers = exports.seedItemsForUser = void 0;
const prisma_1 = __importDefault(require("../prisma"));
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
const seedItemsForUser = async (userId) => {
    try {
        const existingItems = await prisma_1.default.item.count({
            where: { userId },
        });
        if (existingItems > 0) {
            console.log(`Användare ${userId} har redan items, hoppar över seeding`);
            return;
        }
        const items = await Promise.all(sampleItems.map((item) => prisma_1.default.item.create({
            data: {
                ...item,
                userId,
            },
        })));
        console.log(`Skapade ${items.length} exempelitems för användare ${userId}`);
        return items;
    }
    catch (error) {
        console.error("Error seeding items:", error);
        throw error;
    }
};
exports.seedItemsForUser = seedItemsForUser;
const seedItemsForAllUsers = async () => {
    try {
        const users = await prisma_1.default.user.findMany({
            select: { id: true, email: true },
        });
        if (users.length === 0) {
            console.log("Inga användare hittades, skapa användare först");
            return;
        }
        for (const user of users) {
            await (0, exports.seedItemsForUser)(user.id);
        }
        console.log(`Seeded items för ${users.length} användare`);
    }
    catch (error) {
        console.error("Error seeding items for all users:", error);
        throw error;
    }
};
exports.seedItemsForAllUsers = seedItemsForAllUsers;
const clearItemsForUser = async (userId) => {
    try {
        const deletedItems = await prisma_1.default.item.deleteMany({
            where: { userId },
        });
        console.log(`Tog bort ${deletedItems.count} items för användare ${userId}`);
        return deletedItems;
    }
    catch (error) {
        console.error("Error clearing items:", error);
        throw error;
    }
};
exports.clearItemsForUser = clearItemsForUser;
//# sourceMappingURL=items.js.map