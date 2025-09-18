"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.loginSchema = exports.registerSchema = void 0;
const zod_1 = require("zod");
exports.registerSchema = zod_1.z.object({
    email: zod_1.z.string().email("Ogiltig e-postadress").min(1, "E-postadress krävs"),
    password: zod_1.z
        .string()
        .min(6, "Lösenordet måste vara minst 6 tecken")
        .max(100, "Lösenordet får inte vara längre än 100 tecken"),
    name: zod_1.z
        .string()
        .min(1, "Namn krävs")
        .max(100, "Namnet får inte vara längre än 100 tecken")
        .optional(),
});
exports.loginSchema = zod_1.z.object({
    email: zod_1.z.string().email("Ogiltig e-postadress").min(1, "E-postadress krävs"),
    password: zod_1.z.string().min(1, "Lösenord krävs"),
});
//# sourceMappingURL=auth.js.map