import { z } from "zod";

// Login Schema
export const movieValidationSchema = z.object({
  title: z
    .string()
    .min(4, { message: "Title must be at least 4 characters" })
    .max(100, { message: "Title must be at most 100 characters" }),
  year: z
    .string()
    .min(4, { message: "Year must be at least 4 characters" })
    .max(4, { message: "Year must be at most 4 characters" }),
  poster: z
    .instanceof(File, { message: "Poster must be an image file" })
    .refine((file) => file.type.startsWith("image/"), {
      message: "Only image files are allowed",
    })
    .refine((file) => file.size <= 2 * 1024 * 1024, {
      message: "Image must be less than 2MB",
    }),
});

// Types inferred from schemas
export type MovieInput = z.infer<typeof movieValidationSchema>;
