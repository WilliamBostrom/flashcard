"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const item_1 = require("../schemas/item");
const prisma_1 = __importDefault(require("../prisma"));
const router = express_1.default.Router();
router.get("/", async (req, res) => {
    try {
        const userId = req.userId;
        const query = item_1.getItemsQuerySchema.parse(req.query);
        const { completed, search, page, limit } = query;
        const where = {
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
        const totalItems = await prisma_1.default.item.count({ where });
        const items = await prisma_1.default.item.findMany({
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
    }
    catch (error) {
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
router.get("/:id", async (req, res) => {
    try {
        const userId = req.userId;
        const { id } = req.params;
        const item = await prisma_1.default.item.findFirst({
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
    }
    catch (error) {
        console.error("Get item error:", error);
        return res.status(500).json({
            error: "Internt serverfel vid hämtning av item",
        });
    }
});
router.post("/", async (req, res) => {
    try {
        const userId = req.userId;
        const validatedData = item_1.createItemSchema.parse(req.body);
        const { title, description, completed } = validatedData;
        const item = await prisma_1.default.item.create({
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
    }
    catch (error) {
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
router.put("/:id", async (req, res) => {
    try {
        const userId = req.userId;
        const { id } = req.params;
        const validatedData = item_1.updateItemSchema.parse(req.body);
        const updateData = validatedData;
        const existingItem = await prisma_1.default.item.findFirst({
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
        const item = await prisma_1.default.item.update({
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
    }
    catch (error) {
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
router.delete("/:id", async (req, res) => {
    try {
        const userId = req.userId;
        const { id } = req.params;
        const existingItem = await prisma_1.default.item.findFirst({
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
        await prisma_1.default.item.delete({
            where: { id },
        });
        return res.json({
            message: "Item borttaget framgångsrikt",
        });
    }
    catch (error) {
        console.error("Delete item error:", error);
        return res.status(500).json({
            error: "Internt serverfel vid borttagning av item",
        });
    }
});
router.patch("/:id/toggle", async (req, res) => {
    try {
        const userId = req.userId;
        const { id } = req.params;
        const existingItem = await prisma_1.default.item.findFirst({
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
        const item = await prisma_1.default.item.update({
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
    }
    catch (error) {
        console.error("Toggle item error:", error);
        return res.status(500).json({
            error: "Internt serverfel vid uppdatering av item status",
        });
    }
});
exports.default = router;
//# sourceMappingURL=items.js.map