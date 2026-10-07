import { z } from 'zod';

export const CategoriesSchema = z.object({
    name: z.string().min(1, "Category name is required"),
    description: z.string().min(1, "Category description is required"),
    coursesCount: z.number().min(1, "Courses number is required"),
    studentsCount: z.number().min(1, "Students number is required"),
    locale: z.string().min(2, "Category locale is required"),
    image: z.instanceof(File).optional()

})

export type CategoryForm = z.infer<typeof CategoriesSchema>