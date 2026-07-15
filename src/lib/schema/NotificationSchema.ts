import {z} from "zod";

export const NotificationSchema = z.object({
    title: z.string().min(3, "Title must be at least 3 characters long"),
    desc: z.string().min(1, "Description is required"),
    target: z.string().min(1, "Target is required"),
    status: z.string().optional(),
})
export type NotificationFormValues = z.infer<typeof NotificationSchema>;

