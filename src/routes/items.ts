import express from "express";
import {
  createItemSchema,
  updateItemSchema,
  getItemsQuerySchema,
  CreateItemInput,
  UpdateItemInput,
  GetItemsQuery,
} from "../schemas/item";
import prisma from "../prisma";

const router = express.Router();

// Hämta alla items för den inloggade användaren
router.get("/", async (req, res) => {
  try {
    const userId = req.userId!;
    const query = getItemsQuerySchema.parse(req.query);
    const { completed, search, page, limit } = query as GetItemsQuery;

    // Bygg where clause
    const where: any = {
      userId,
    };

    if (completed !== undefined) {
      where.completed = completed;
    }

    if (search) {
      where.OR = [
        { title: { contains: search, mode: "insensitive" } },
        { description: { contains: search, mode: "insensitive" } },
      ];
    }

    // Hämta totalt antal items för paginering
    const totalItems = await prisma.item.count({ where });

    // Hämta items med paginering
    const items = await prisma.item.findMany({
      where,
      orderBy: { createdAt: "desc" },
      skip: (page - 1) * limit,
      take: limit,
      select: {
        id: true,
        title: true,
        description: true,
        completed: true,
        createdAt: true,
        updatedAt: true,
      },
    });

    const totalPages = Math.ceil(totalItems / limit);

    return res.json({
      items,
      pagination: {
        page,
        limit,
        totalItems,
        totalPages,
        hasNext: page < totalPages,
        hasPrev: page > 1,
      },
    });
  } catch (error) {
    if (error instanceof Error && error.name === "ZodError") {
      return res.status(400).json({
        error: "Valideringsfel",
        details: error.message,
      });
    }

    console.error("Get items error:", error);
    return res.status(500).json({
      error: "Internt serverfel vid hämtning av items",
    });
  }
});

// Hämta ett specifikt item
router.get("/:id", async (req, res) => {
  try {
    const userId = req.userId!;
    const { id } = req.params;

    const item = await prisma.item.findFirst({
      where: {
        id,
        userId,
      },
      select: {
        id: true,
        title: true,
        description: true,
        completed: true,
        createdAt: true,
        updatedAt: true,
      },
    });

    if (!item) {
      return res.status(404).json({
        error: "Item inte hittat",
      });
    }

    return res.json({ item });
  } catch (error) {
    console.error("Get item error:", error);
    return res.status(500).json({
      error: "Internt serverfel vid hämtning av item",
    });
  }
});

// Skapa nytt item
router.post("/", async (req, res) => {
  try {
    const userId = req.userId!;
    const validatedData = createItemSchema.parse(req.body);
    const { title, description, completed } = validatedData as CreateItemInput;

    const item = await prisma.item.create({
      data: {
        title,
        description: description || null,
        completed: completed || false,
        userId,
      },
      select: {
        id: true,
        title: true,
        description: true,
        completed: true,
        createdAt: true,
        updatedAt: true,
      },
    });

    return res.status(201).json({
      message: "Item skapat framgångsrikt",
      item,
    });
  } catch (error) {
    if (error instanceof Error && error.name === "ZodError") {
      return res.status(400).json({
        error: "Valideringsfel",
        details: error.message,
      });
    }

    console.error("Create item error:", error);
    return res.status(500).json({
      error: "Internt serverfel vid skapande av item",
    });
  }
});

// Uppdatera item
router.put("/:id", async (req, res) => {
  try {
    const userId = req.userId!;
    const { id } = req.params;
    const validatedData = updateItemSchema.parse(req.body);
    const updateData = validatedData as UpdateItemInput;

    // Kontrollera att item finns och tillhör användaren
    const existingItem = await prisma.item.findFirst({
      where: {
        id,
        userId,
      },
    });

    if (!existingItem) {
      return res.status(404).json({
        error: "Item inte hittat",
      });
    }

    // Uppdatera item
    const item = await prisma.item.update({
      where: { id },
      data: updateData,
      select: {
        id: true,
        title: true,
        description: true,
        completed: true,
        createdAt: true,
        updatedAt: true,
      },
    });

    return res.json({
      message: "Item uppdaterat framgångsrikt",
      item,
    });
  } catch (error) {
    if (error instanceof Error && error.name === "ZodError") {
      return res.status(400).json({
        error: "Valideringsfel",
        details: error.message,
      });
    }

    console.error("Update item error:", error);
    return res.status(500).json({
      error: "Internt serverfel vid uppdatering av item",
    });
  }
});

// Ta bort item
router.delete("/:id", async (req, res) => {
  try {
    const userId = req.userId!;
    const { id } = req.params;

    // Kontrollera att item finns och tillhör användaren
    const existingItem = await prisma.item.findFirst({
      where: {
        id,
        userId,
      },
    });

    if (!existingItem) {
      return res.status(404).json({
        error: "Item inte hittat",
      });
    }

    // Ta bort item
    await prisma.item.delete({
      where: { id },
    });

    return res.json({
      message: "Item borttaget framgångsrikt",
    });
  } catch (error) {
    console.error("Delete item error:", error);
    return res.status(500).json({
      error: "Internt serverfel vid borttagning av item",
    });
  }
});

// Toggle completed status
router.patch("/:id/toggle", async (req, res) => {
  try {
    const userId = req.userId!;
    const { id } = req.params;

    // Kontrollera att item finns och tillhör användaren
    const existingItem = await prisma.item.findFirst({
      where: {
        id,
        userId,
      },
    });

    if (!existingItem) {
      return res.status(404).json({
        error: "Item inte hittat",
      });
    }

    // Toggle completed status
    const item = await prisma.item.update({
      where: { id },
      data: {
        completed: !existingItem.completed,
      },
      select: {
        id: true,
        title: true,
        description: true,
        completed: true,
        createdAt: true,
        updatedAt: true,
      },
    });

    return res.json({
      message: "Item status uppdaterat framgångsrikt",
      item,
    });
  } catch (error) {
    console.error("Toggle item error:", error);
    return res.status(500).json({
      error: "Internt serverfel vid uppdatering av item status",
    });
  }
});

export default router;
