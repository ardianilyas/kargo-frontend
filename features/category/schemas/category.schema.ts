import z from "zod";

export const createCategorySchema = z.object({
  name: z.string().min(1, { error: "Name is required" }).min(3, { error: "Name must be at least 3 characters long" }),
  description: z.string().min(1, { error: "Description is required" })
});

export type CreateCategoryInput = z.infer<typeof createCategorySchema>;
