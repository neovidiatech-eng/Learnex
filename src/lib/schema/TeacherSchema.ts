import { z } from "zod";

export const TeacherSchema = z.object({
    Fname: z.string().min(1, "First Name is required"),
    Lname: z.string().min(1, "Last Name is required"),
    email: z.string().email("Invalid Email"),
    phone: z.string().min(10, "Phone number is required"),
    country: z.string().min(1, "Country is required"),
    coursesCount: z.string().min(0, "Courses is required"),
    joined: z.string().min(1, "Joined Date is required"),
    subject: z.string().min(1, "Subject is required"),
    experience: z.number().min(0, "Experience is required"),
    status: z.enum(['Active', 'Inactive', 'Pending']),
    bio: z.string().optional(),
    linkedin: z.string().url("Invalid URL").optional().or(z.literal(''))
});

export type TeacherFormValue = z.infer<typeof TeacherSchema>;