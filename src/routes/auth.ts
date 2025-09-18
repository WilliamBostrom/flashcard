import express from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import {
  registerSchema,
  loginSchema,
  RegisterInput,
  LoginInput,
} from "../schemas/auth";
import prisma from "../prisma";

const router = express.Router();

// Registrering
router.post("/register", async (req, res) => {
  try {
    // Validera input
    const validatedData = registerSchema.parse(req.body);
    const { email, password, name } = validatedData as RegisterInput;

    // Kontrollera om användaren redan finns
    const existingUser = await prisma.user.findUnique({
      where: { email },
    });

    if (existingUser) {
      return res.status(400).json({
        error: "En användare med denna e-postadress finns redan",
      });
    }

    // Hasha lösenordet
    const saltRounds = 12;
    const hashedPassword = await bcrypt.hash(password, saltRounds);

    // Skapa användare
    const user = await prisma.user.create({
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

    // Generera JWT token
    const token = jwt.sign(
      { userId: user.id, email: user.email },
      process.env.JWT_SECRET!,
      { expiresIn: "7d" }
    );

    return res.status(201).json({
      message: "Användare skapad framgångsrikt",
      user,
      token,
    });
  } catch (error) {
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

// Inloggning
router.post("/login", async (req, res) => {
  try {
    // Validera input
    const validatedData = loginSchema.parse(req.body);
    const { email, password } = validatedData as LoginInput;

    // Hitta användare
    const user = await prisma.user.findUnique({
      where: { email },
    });

    if (!user) {
      return res.status(401).json({
        error: "Ogiltiga inloggningsuppgifter",
      });
    }

    // Kontrollera lösenord
    const isValidPassword = await bcrypt.compare(password, user.password);

    if (!isValidPassword) {
      return res.status(401).json({
        error: "Ogiltiga inloggningsuppgifter",
      });
    }

    // Generera JWT token
    const token = jwt.sign(
      { userId: user.id, email: user.email },
      process.env.JWT_SECRET!,
      { expiresIn: "7d" }
    );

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
  } catch (error) {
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

// Profil endpoint (kräver autentisering)
router.get("/profile", async (req, res) => {
  try {
    // Hämta användarinfo från token (kommer från auth middleware)
    const userId = (req as any).userId;

    const user = await prisma.user.findUnique({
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
  } catch (error) {
    console.error("Profile error:", error);
    return res.status(500).json({
      error: "Internt serverfel vid hämtning av profil",
    });
  }
});

export default router;
