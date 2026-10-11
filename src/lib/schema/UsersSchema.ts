import { z } from 'zod';

export const UsersSchema = z.object({
    fullName: z.string().min(3, 'Name must be at least 3 characters'),
    email: z.string().email('Email is invalid'),
    password: z.string().min(6, 'Password must be at least 6 characters').optional().or(z.literal('')),
    phone: z.string().min(6, 'Phone is required'),
    country: z.string().min(2, 'Country is required'),
    roleId: z.string().min(1, 'Role is required'),
    status: z.enum(["PENDING_VERIFICATION", "PENDING_REVIEW", "ACTIVE", "SUSPENDED", "BLOCKED"]),
});

export type UsersFormValues = z.infer<typeof UsersSchema>;