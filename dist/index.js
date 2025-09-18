"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const dotenv_1 = __importDefault(require("dotenv"));
const client_1 = require("@prisma/client");
const auth_1 = __importDefault(require("./routes/auth"));
const items_1 = __importDefault(require("./routes/items"));
const auth_2 = require("./middleware/auth");
dotenv_1.default.config();
const app = (0, express_1.default)();
const PORT = process.env.PORT || 3000;
app.use((0, cors_1.default)({
    origin: process.env.FRONTEND_URL || "http://localhost:3000",
    credentials: true,
}));
app.use(express_1.default.json());
app.use(express_1.default.urlencoded({ extended: true }));
const prisma = new client_1.PrismaClient();
app.get("/health", (req, res) => {
    res.json({
        status: "OK",
        timestamp: new Date().toISOString(),
        uptime: process.uptime(),
    });
});
app.get("/api", (req, res) => {
    res.json({
        message: "Flashcard API är igång!",
        version: "1.0.0",
    });
});
app.use("/auth", auth_1.default);
app.use("/api/items", auth_2.authenticateToken, items_1.default);
app.get("/api/protected", auth_2.authenticateToken, (req, res) => {
    res.json({
        message: "Detta är en skyddad route",
        userId: req.userId,
    });
});
app.get("/api/flashcards", auth_2.authenticateToken, async (req, res) => {
    try {
        res.json({
            message: "Flashcards endpoint",
            userId: req.userId,
            data: [],
        });
    }
    catch (error) {
        console.error("Error fetching flashcards:", error);
        res.status(500).json({ error: "Internal server error" });
    }
});
app.use("*", (req, res) => {
    res.status(404).json({ error: "Route not found" });
});
app.use((err, req, res, next) => {
    console.error("Error:", err);
    res.status(500).json({ error: "Internal server error" });
});
const server = app.listen(PORT, () => {
    console.log(`🚀 Server körs på port ${PORT}`);
    console.log(`📊 Health check: http://localhost:${PORT}/health`);
    console.log(`🔗 API: http://localhost:${PORT}/api`);
});
process.on("SIGTERM", async () => {
    console.log("SIGTERM received, shutting down gracefully");
    await prisma.$disconnect();
    server.close(() => {
        console.log("Process terminated");
    });
});
process.on("SIGINT", async () => {
    console.log("SIGINT received, shutting down gracefully");
    await prisma.$disconnect();
    server.close(() => {
        console.log("Process terminated");
    });
});
exports.default = app;
//# sourceMappingURL=index.js.map