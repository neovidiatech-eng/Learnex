import { z } from 'zod';

export const CategoriesSchema = z.object({
    title: z.string().min(1, "Category name is required"),
    coursesNum: z.number().min(1, "Courses number is required"),
    studentsNum: z.number().min(1, "Students number is required"),
    description: z.string().optional(),
    bgColor: z.string().optional(),
    iconColor: z.string().optional(),

})

export type CategoryForm = z.infer<typeof CategoriesSchema>