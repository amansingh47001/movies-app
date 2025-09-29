import { z } from "zod";

// Login Schema
export const loginValidationSchema = z.object({
  email: z
    .string()
    .min(2, { message: "Email must be at least 2 characters" })
    .max(320, { message: "Email must be at most 320 characters" })
    .email({ message: "Enter a valid email" }),
  password: z
    .string()
    .min(8, { message: "Password must be at least 8 characters" })
    .max(32, { message: "Password must be at most 32 characters" }),
});

// Types inferred from schemas
export type LoginInput = z.infer<typeof loginValidationSchema>;