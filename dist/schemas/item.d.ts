import { z } from "zod";
export declare const createItemSchema: z.ZodObject<{
    title: z.ZodString;
    description: z.ZodOptional<z.ZodString>;
    completed: z.ZodDefault<z.ZodOptional<z.ZodBoolean>>;
}, "strip", z.ZodTypeAny, {
    title: string;
    completed: boolean;
    description?: string | undefined;
}, {
    title: string;
    description?: string | undefined;
    completed?: boolean | undefined;
}>;
export declare const updateItemSchema: z.ZodObject<{
    title: z.ZodOptional<z.ZodString>;
    description: z.ZodOptional<z.ZodString>;
    completed: z.ZodOptional<z.ZodBoolean>;
}, "strip", z.ZodTypeAny, {
    title?: string | undefined;
    description?: string | undefined;
    completed?: boolean | undefined;
}, {
    title?: string | undefined;
    description?: string | undefined;
    completed?: boolean | undefined;
}>;
export declare const getItemsQuerySchema: z.ZodObject<{
    completed: z.ZodEffects<z.ZodOptional<z.ZodString>, boolean | undefined, string | undefined>;
    search: z.ZodOptional<z.ZodString>;
    page: z.ZodEffects<z.ZodOptional<z.ZodString>, number, string | undefined>;
    limit: z.ZodEffects<z.ZodOptional<z.ZodString>, number, string | undefined>;
}, "strip", z.ZodTypeAny, {
    page: number;
    limit: number;
    search?: string | undefined;
    completed?: boolean | undefined;
}, {
    search?: string | undefined;
    completed?: string | undefined;
    page?: string | undefined;
    limit?: string | undefined;
}>;
export type CreateItemInput = z.infer<typeof createItemSchema>;
export type UpdateItemInput = z.infer<typeof updateItemSchema>;
export type GetItemsQuery = z.infer<typeof getItemsQuerySchema>;
//# sourceMappingURL=item.d.ts.map