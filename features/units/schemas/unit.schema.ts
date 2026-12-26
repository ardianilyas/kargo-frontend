import z from "zod";

export const createUnitSchema = z.object({
  name: z.string().trim().min(1, "Unit name is required").max(50, "Unit name must be at most 50 characters"),
  abbreviation: z.string().trim().min(1, "Abbreviation is required").max(10, "Abbreviation must be at most 10 characters")
});

export type CreateUnitInput = z.infer<typeof createUnitSchema>;
