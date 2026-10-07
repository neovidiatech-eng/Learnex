import { z } from "zod";

export const TeacherSchema = z.object({
    firstName: z.string().min(1, "First Name is required"),
    lastName: z.string().min(1, "Last Name is required"),
    email: z.string().email("Invalid Email"),
    password: z.string().min(6, "Password is required"),
    phone: z.string().min(10, "Phone number is required"),
    subject: z.string().min(1, "Subject is required"),
    experienceYears: z.number().min(0, "Experience is required"),
    status: z.enum(['ACTIVE', 'INACTIVE', 'PENDING']),
    bio: z.string().optional(),
    linkedinUrl: z.string().url("Invalid URL").optional().or(z.literal('')),
    country: z.string().min(1, "Country is required"),
    courseIds: z.array(z.string()).optional()
});

export type TeacherFormValue = z.infer<typeof TeacherSchema>;