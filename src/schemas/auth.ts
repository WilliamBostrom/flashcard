import { z } from "zod";

// Valideringsschema för registrering
export const registerSchema = z.object({
  email: z.string().email("Ogiltig e-postadress").min(1, "E-postadress krävs"),
  password: z
    .string()
    .min(6, "Lösenordet måste vara minst 6 tecken")
    .max(100, "Lösenordet får inte vara längre än 100 tecken"),
  name: z
    .string()
    .min(1, "Namn krävs")
    .max(100, "Namnet får inte vara längre än 100 tecken")
    .optional(),
});

// Valideringsschema för inloggning
export const loginSchema = z.object({
  email: z.string().email("Ogiltig e-postadress").min(1, "E-postadress krävs"),
  password: z.string().min(1, "Lösenord krävs"),
});

// TypeScript typer
export type RegisterInput = z.infer<typeof registerSchema>;
export type LoginInput = z.infer<typeof loginSchema>;

// JWT payload typ
export interface JWTPayload {
  userId: string;
  email: string;
  iat?: number;
  exp?: number;
}
