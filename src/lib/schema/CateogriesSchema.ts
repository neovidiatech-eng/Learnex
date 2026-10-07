import { z } from 'zod';

export const CategoriesSchema = z.object({
    name: z.string().min(1, "Category name is required"),
    slug: z.string().optional().nullable(),
    description: z.string().min(1, "Category description is required"),
    coursesCount: z.union([z.number(), z.nan()]).optional().nullable(),
    locale: z.string().optional().nullable(),
    image: z.union([z.instanceof(File), z.string()]).optional().nullable(),
});

export type CategoryForm = z.infer<typeof CategoriesSchema>