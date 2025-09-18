"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.seedDatabase = main;
const dotenv_1 = __importDefault(require("dotenv"));
const prisma_1 = __importDefault(require("../prisma"));
const items_1 = require("./items");
dotenv_1.default.config();
async function main() {
    try {
        console.log("🌱 Startar seeding process...");
        await prisma_1.default.$connect();
        console.log("✅ Ansluten till databas");
        await (0, items_1.seedItemsForAllUsers)();
        console.log("🎉 Seeding process slutförd!");
    }
    catch (error) {
        console.error("❌ Fel under seeding:", error);
        process.exit(1);
    }
    finally {
        await prisma_1.default.$disconnect();
    }
}
if (require.main === module) {
    main();
}
//# sourceMappingURL=index.js.map