import express from "express";
import {
  createFlashcardSchema,
  updateFlashcardSchema,
  CreateFlashcardInput,
  UpdateFlashcardInput,
} from "../schemas/flashcard";
import prisma from "../prisma";

const router = express.Router();

// Hämta alla flashcards för den inloggade användaren
router.get("/", async (req, res) => {
  try {
    const userId = req.userId!;

    const flashcards = await prisma.flashcard.findMany({
      where: { userId },
      orderBy: { createdAt: "desc" },
      select: {
        id: true,
        title: true,
        text: true,
        createdAt: true,
        updatedAt: true,
      },
    });

    return res.json({
      flashcards,
    });
  } catch (error) {
    console.error("Get flashcards error:", error);
    return res.status(500).json({
      error: "Internt serverfel vid hämtning av flashcards",
    });
  }
});

// Hämta ett specifikt flashcard
router.get("/:id", async (req, res) => {
  try {
    const userId = req.userId!;
    const { id } = req.params;

    const flashcard = await prisma.flashcard.findFirst({
      where: { id, userId },
      select: {
        id: true,
        title: true,
        text: true,
        createdAt: true,
        updatedAt: true,
      },
    });

    if (!flashcard) {
      return res.status(404).json({
        error: "Flashcard inte hittad",
      });
    }

    return res.json({ flashcard });
  } catch (error) {
    console.error("Get flashcard error:", error);
    return res.status(500).json({
      error: "Internt serverfel vid hämtning av flashcard",
    });
  }
});

// Skapa nytt flashcard
router.post("/", async (req, res) => {
  try {
    const userId = req.userId!;
    const validatedData = createFlashcardSchema.parse(req.body);
    const { title, text } = validatedData as CreateFlashcardInput;

    const flashcard = await prisma.flashcard.create({
      data: {
        title,
        text,
        userId,
      },
      select: {
        id: true,
        title: true,
        text: true,
        createdAt: true,
        updatedAt: true,
      },
    });

    return res.status(201).json({
      message: "Flashcard skapat framgångsrikt",
      flashcard,
    });
  } catch (error) {
    if (error instanceof Error && error.name === "ZodError") {
      return res.status(400).json({
        error: "Valideringsfel",
        details: error.message,
      });
    }

    console.error("Create flashcard error:", error);
    return res.status(500).json({
      error: "Internt serverfel vid skapande av flashcard",
    });
  }
});

// Uppdatera flashcard
router.put("/:id", async (req, res) => {
  try {
    const userId = req.userId!;
    const { id } = req.params;
    const validatedData = updateFlashcardSchema.parse(req.body);
    const updateData = validatedData as UpdateFlashcardInput;

    // Kontrollera att flashcard finns och tillhör användaren
    const existingFlashcard = await prisma.flashcard.findFirst({
      where: { id, userId },
    });

    if (!existingFlashcard) {
      return res.status(404).json({
        error: "Flashcard inte hittad",
      });
    }

    const flashcard = await prisma.flashcard.update({
      where: { id },
      data: updateData,
      select: {
        id: true,
        title: true,
        text: true,
        createdAt: true,
        updatedAt: true,
      },
    });

    return res.json({
      message: "Flashcard uppdaterat framgångsrikt",
      flashcard,
    });
  } catch (error) {
    if (error instanceof Error && error.name === "ZodError") {
      return res.status(400).json({
        error: "Valideringsfel",
        details: error.message,
      });
    }

    console.error("Update flashcard error:", error);
    return res.status(500).json({
      error: "Internt serverfel vid uppdatering av flashcard",
    });
  }
});

// Ta bort flashcard
router.delete("/:id", async (req, res) => {
  try {
    const userId = req.userId!;
    const { id } = req.params;

    // Kontrollera att flashcard finns och tillhör användaren
    const existingFlashcard = await prisma.flashcard.findFirst({
      where: { id, userId },
    });

    if (!existingFlashcard) {
      return res.status(404).json({
        error: "Flashcard inte hittad",
      });
    }

    await prisma.flashcard.delete({
      where: { id },
    });

    return res.json({
      message: "Flashcard borttaget framgångsrikt",
    });
  } catch (error) {
    console.error("Delete flashcard error:", error);
    return res.status(500).json({
      error: "Internt serverfel vid borttagning av flashcard",
    });
  }
});

export default router;
