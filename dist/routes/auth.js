"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const auth_1 = require("../schemas/auth");
const prisma_1 = __importDefault(require("../prisma"));
const router = express_1.default.Router();
router.post("/register", async (req, res) => {
    try {
        const validatedData = auth_1.registerSchema.parse(req.body);
        const { email, password, name } = validatedData;
        const existingUser = await prisma_1.default.user.findUnique({
            where: { email },
        });
        if (existingUser) {
            return res.status(400).json({
                error: "En användare med denna e-postadress finns redan",
            });
        }
        const saltRounds = 12;
        const hashedPassword = await bcryptjs_1.default.hash(password, saltRounds);
        const user = await prisma_1.default.user.create({
            data: {
                email,
                password: hashedPassword,
                name: name || null,
            },
            select: {
                id: true,
                email: true,
                name: true,
                createdAt: true,
            },
        });
        const token = jsonwebtoken_1.default.sign({ userId: user.id, email: user.email }, process.env.JWT_SECRET, { expiresIn: "7d" });
        return res.status(201).json({
            message: "Användare skapad framgångsrikt",
            user,
            token,
        });
    }
    catch (error) {
        if (error instanceof Error && error.name === "ZodError") {
            return res.status(400).json({
                error: "Valideringsfel",
                details: error.message,
            });
        }
        console.error("Registration error:", error);
        return res.status(500).json({
            error: "Internt serverfel vid registrering",
        });
    }
});
router.post("/login", async (req, res) => {
    try {
        const validatedData = auth_1.loginSchema.parse(req.body);
        const { email, password } = validatedData;
        const user = await prisma_1.default.user.findUnique({
            where: { email },
        });
        if (!user) {
            return res.status(401).json({
                error: "Ogiltiga inloggningsuppgifter",
            });
        }
        const isValidPassword = await bcryptjs_1.default.compare(password, user.password);
        if (!isValidPassword) {
            return res.status(401).json({
                error: "Ogiltiga inloggningsuppgifter",
            });
        }
        const token = jsonwebtoken_1.default.sign({ userId: user.id, email: user.email }, process.env.JWT_SECRET, { expiresIn: "7d" });
        return res.json({
            message: "Inloggning framgångsrik",
            user: {
                id: user.id,
                email: user.email,
                name: user.name,
                createdAt: user.createdAt,
            },
            token,
        });
    }
    catch (error) {
        if (error instanceof Error && error.name === "ZodError") {
            return res.status(400).json({
                error: "Valideringsfel",
                details: error.message,
            });
        }
        console.error("Login error:", error);
        return res.status(500).json({
            error: "Internt serverfel vid inloggning",
        });
    }
});
router.get("/profile", async (req, res) => {
    try {
        const userId = req.userId;
        const user = await prisma_1.default.user.findUnique({
            where: { id: userId },
            select: {
                id: true,
                email: true,
                name: true,
                createdAt: true,
                updatedAt: true,
            },
        });
        if (!user) {
            return res.status(404).json({
                error: "Användare inte hittad",
            });
        }
        return res.json({
            user,
        });
    }
    catch (error) {
        console.error("Profile error:", error);
        return res.status(500).json({
            error: "Internt serverfel vid hämtning av profil",
        });
    }
});
exports.default = router;
//# sourceMappingURL=auth.js.map