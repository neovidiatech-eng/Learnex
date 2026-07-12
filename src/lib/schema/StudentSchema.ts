import {z} from "zod";


export const StudentSchema = z.object({
    Fname: z.string().min(1, "First Name is required"),
    Lname: z.string().min(1, "Last Name is required"),
    email: z.string().email("Invalid Email"),
    phone: z.string().min(10, "Phone number is required"),
    country: z.string().min(1, "Country is required"),
    status: z.enum(['Active', 'Inactive', 'Pending']),
    joined: z.string().min(1, "Joined date is required"),
    courses: z.number().min(0, "Courses count is required"),
    notes: z.string().optional()
});

export type StudentFormValue = z.infer<typeof StudentSchema>;