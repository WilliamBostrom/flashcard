import { z } from "zod";

// Schema för att skapa ett nytt flashcard
export const createFlashcardSchema = z.object({
  title: z
    .string()
    .min(1, "Titel är obligatorisk")
    .max(200, "Titel får inte vara längre än 200 tecken"),
  text: z
    .string()
    .min(1, "Text är obligatorisk")
    .max(1000, "Text får inte vara längre än 1000 tecken"),
});

// Schema för att uppdatera ett flashcard
export const updateFlashcardSchema = z.object({
  title: z
    .string()
    .min(1, "Titel är obligatorisk")
    .max(200, "Titel får inte vara längre än 200 tecken")
    .optional(),
  text: z
    .string()
    .min(1, "Text är obligatorisk")
    .max(1000, "Text får inte vara längre än 1000 tecken")
    .optional(),
});

// TypeScript typer
export type CreateFlashcardInput = z.infer<typeof createFlashcardSchema>;
export type UpdateFlashcardInput = z.infer<typeof updateFlashcardSchema>;
