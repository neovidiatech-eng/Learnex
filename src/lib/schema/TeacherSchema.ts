import { z } from "zod";

export const TeacherSchema = z.object({
    fullName: z.string().min(3, "Full Name must be at least 3 characters"),
    email: z.string().email("Invalid Email"),
    password: z.string().min(6, "Password is required"),
    phone: z.string().min(10, "Phone number is required"),
    subject: z.string().optional(),
    experienceYears: z.number().min(0, "Experience is required"),
    status: z.enum(['ACTIVE', 'PENDING_VERIFICATION', 'PENDING_REVIEW','SUSPENDED','BLOCKED']),
    bio: z.string().optional(),
    linkedinUrl: z.string().url("Invalid URL").optional().or(z.literal('')),
    country: z.string().min(1, "Country is required"),
    courseIds: z.array(z.string()).optional()
});

export type TeacherFormValue = z.infer<typeof TeacherSchema>;