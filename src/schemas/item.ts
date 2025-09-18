import { z } from "zod";

// Valideringsschema för att skapa ett item
export const createItemSchema = z.object({
  title: z
    .string()
    .min(1, "Titel krävs")
    .max(200, "Titel får inte vara längre än 200 tecken"),
  description: z
    .string()
    .max(1000, "Beskrivning får inte vara längre än 1000 tecken")
    .optional(),
  completed: z.boolean().optional().default(false),
});

// Valideringsschema för att uppdatera ett item
export const updateItemSchema = z.object({
  title: z
    .string()
    .min(1, "Titel krävs")
    .max(200, "Titel får inte vara längre än 200 tecken")
    .optional(),
  description: z
    .string()
    .max(1000, "Beskrivning får inte vara längre än 1000 tecken")
    .optional(),
  completed: z.boolean().optional(),
});

// Valideringsschema för query parametrar
export const getItemsQuerySchema = z.object({
  completed: z
    .string()
    .optional()
    .transform((val) => {
      if (val === "true") return true;
      if (val === "false") return false;
      return undefined;
    }),
  search: z.string().optional(),
  page: z
    .string()
    .optional()
    .transform((val) => {
      const num = parseInt(val || "1");
      return isNaN(num) ? 1 : Math.max(1, num);
    }),
  limit: z
    .string()
    .optional()
    .transform((val) => {
      const num = parseInt(val || "10");
      return isNaN(num) ? 10 : Math.max(1, Math.min(100, num));
    }),
});

// TypeScript typer
export type CreateItemInput = z.infer<typeof createItemSchema>;
export type UpdateItemInput = z.infer<typeof updateItemSchema>;
export type GetItemsQuery = z.infer<typeof getItemsQuerySchema>;
