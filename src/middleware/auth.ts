import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import { JWTPayload } from "../schemas/auth";

// Utöka Request interface för att inkludera userId
declare global {
  namespace Express {
    interface Request {
      userId?: string;
    }
  }
}

// JWT autentiseringsmiddleware
export const authenticateToken = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    // Hämta token från Authorization header
    const authHeader = req.headers.authorization;
    const token = authHeader && authHeader.split(" ")[1]; // Bearer TOKEN

    if (!token) {
      return res.status(401).json({
        error: "Åtkomst nekad - ingen token tillhandahållen",
      });
    }

    // Verifiera token
    const jwtSecret = process.env.JWT_SECRET;
    if (!jwtSecret) {
      console.error("JWT_SECRET är inte definierad i miljövariabler");
      return res.status(500).json({
        error: "Serverfel - JWT konfiguration saknas",
      });
    }

    const decoded = jwt.verify(token, jwtSecret) as JWTPayload;

    // Lägg till userId i request objektet
    req.userId = decoded.userId;

    return next();
  } catch (error) {
    if (error instanceof jwt.JsonWebTokenError) {
      return res.status(403).json({
        error: "Ogiltig token",
      });
    }

    if (error instanceof jwt.TokenExpiredError) {
      return res.status(401).json({
        error: "Token har gått ut",
      });
    }

    console.error("Auth middleware error:", error);
    return res.status(500).json({
      error: "Serverfel vid tokenverifiering",
    });
  }
};

// Valfri middleware för att kontrollera om användaren är inloggad (utan att kräva token)
export const optionalAuth = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const authHeader = req.headers.authorization;
    const token = authHeader && authHeader.split(" ")[1];

    if (token) {
      const jwtSecret = process.env.JWT_SECRET;
      if (jwtSecret) {
        const decoded = jwt.verify(token, jwtSecret) as JWTPayload;
        req.userId = decoded.userId;
      }
    }

    return next();
  } catch (error) {
    // Ignorera fel för optional auth
    return next();
  }
};
