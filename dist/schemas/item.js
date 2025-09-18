"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getItemsQuerySchema = exports.updateItemSchema = exports.createItemSchema = void 0;
const zod_1 = require("zod");
exports.createItemSchema = zod_1.z.object({
    title: zod_1.z
        .string()
        .min(1, "Titel krävs")
        .max(200, "Titel får inte vara längre än 200 tecken"),
    description: zod_1.z
        .string()
        .max(1000, "Beskrivning får inte vara längre än 1000 tecken")
        .optional(),
    completed: zod_1.z.boolean().optional().default(false),
});
exports.updateItemSchema = zod_1.z.object({
    title: zod_1.z
        .string()
        .min(1, "Titel krävs")
        .max(200, "Titel får inte vara längre än 200 tecken")
        .optional(),
    description: zod_1.z
        .string()
        .max(1000, "Beskrivning får inte vara längre än 1000 tecken")
        .optional(),
    completed: zod_1.z.boolean().optional(),
});
exports.getItemsQuerySchema = zod_1.z.object({
    completed: zod_1.z
        .string()
        .optional()
        .transform((val) => {
        if (val === "true")
            return true;
        if (val === "false")
            return false;
        return undefined;
    }),
    search: zod_1.z.string().optional(),
    page: zod_1.z
        .string()
        .optional()
        .transform((val) => {
        const num = parseInt(val || "1");
        return isNaN(num) ? 1 : Math.max(1, num);
    }),
    limit: zod_1.z
        .string()
        .optional()
        .transform((val) => {
        const num = parseInt(val || "10");
        return isNaN(num) ? 10 : Math.max(1, Math.min(100, num));
    }),
});
//# sourceMappingURL=item.js.map