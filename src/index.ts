import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { PrismaClient } from "@prisma/client";
import authRoutes from "./routes/auth";
import itemsRoutes from "./routes/items";
import flashcardsRoutes from "./routes/flashcards";
import { authenticateToken } from "./middleware/auth";

// Ladda miljövariabler
dotenv.config();

// Skapa Express app
const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(
  cors({
    origin: process.env.FRONTEND_URL || "http://localhost:3000",
    credentials: true,
  })
);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Prisma client
const prisma = new PrismaClient();

// Health check endpoint
app.get("/health", (req, res) => {
  res.json({
    status: "OK",
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
  });
});

// API routes
app.get("/api", (req, res) => {
  res.json({
    message: "Flashcard API är igång!",
    version: "1.0.0",
  });
});

// Auth routes
app.use("/auth", authRoutes);

// Items routes (kräver autentisering)
app.use("/api/items", authenticateToken, itemsRoutes);

// Flashcards routes (kräver autentisering)
app.use("/api/flashcards", authenticateToken, flashcardsRoutes);

// Skyddad route exempel
app.get("/api/protected", authenticateToken, (req, res) => {
  res.json({
    message: "Detta är en skyddad route",
    userId: req.userId,
  });
});

// Exempel route för flashcards (kräver autentisering)
app.get("/api/flashcards", authenticateToken, async (req, res) => {
  try {
    // Här skulle du hämta flashcards från databasen för den inloggade användaren
    // const flashcards = await prisma.flashcard.findMany({
    //   where: { deck: { userId: req.userId } }
    // });
    res.json({
      message: "Flashcards endpoint",
      userId: req.userId,
      data: [], // Placeholder för nu
    });
  } catch (error) {
    console.error("Error fetching flashcards:", error);
    res.status(500).json({ error: "Internal server error" });
  }
});

// 404 handler
app.use("*", (req, res) => {
  res.status(404).json({ error: "Route not found" });
});

// Error handler
app.use(
  (
    err: Error,
    req: express.Request,
    res: express.Response,
    next: express.NextFunction
  ) => {
    console.error("Error:", err);
    res.status(500).json({ error: "Internal server error" });
  }
);

// Starta servern
const server = app.listen(PORT, () => {
  console.log(`🚀 Server körs på port ${PORT}`);
  console.log(`📊 Health check: http://localhost:${PORT}/health`);
  console.log(`🔗 API: http://localhost:${PORT}/api`);
});

// Graceful shutdown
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

export default app;
