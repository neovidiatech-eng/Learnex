import { z } from "zod";

export const RolesSchema = z.object({
    name: z.string()
        .min(3, "Name must be at least 3 characters long")
        .max(100, "Name must be less than 100 characters long")
        .trim(),
    description: z.string().max(500, "Description must be less than 500 characters").optional(),
    color: z.string().min(1, "Please select a color"),
    permissions: z.array(z.string()).min(1, "Please select at least one permission"),
});

export type RolesFormValues = z.infer<typeof RolesSchema>;
