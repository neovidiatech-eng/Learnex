import { z } from "zod";

export const StudentSchema = z.object({
  firstName: z.string().min(1, "First Name is required"),

  lastName: z.string().min(1, "Last Name is required"),

  email: z.string().email("Invalid Email"),

  password: z
    .string()
    .min(8, "Password must be at least 8 characters"),

  phone: z
    .string()
    .min(10, "Phone number must be at least 10 characters"),

  country: z.string().min(1, "Country is required"),

  dateOfBirth: z.string().min(1, "Date of birth is required"),

  status: z.enum(["PENDING_VERIFICATION", "PENDING_REVIEW", "ACTIVE", "SUSPENDED", "BLOCKED"]),

  notes: z.string().optional(),

  courseIds: z
    .array(z.string())
    .min(1, "At least one course is required"),
});

export type StudentFormValue = z.infer<typeof StudentSchema>;