import z from "zod";

export const createProductSchema = z.object({
  name: z.string({ error: "Product name is required" }).min(1, { error: "Product name length must be at least 1 character long" }),
  description: z.string({ error: "Product description is required" }),
  categoryId: z.uuidv7({ error: "Category is required" }),
  unitId: z.uuidv7({ error: "Unit is required" }),
});

export type CreateProductInput = z.infer<typeof createProductSchema>;
