import { z } from "zod";

const SendNotificationSchema = z.object({
    type: z.enum(["SYSTEM", "PROMOTION"]),
    receiverType: z.enum(["USER", "ADMIN", "SYSTEM"]),
    receiverId: z.string().min(1, "Receiver ID is required"),
    title: z.string().min(3, "Title must be at least 3 characters"),
    message: z.string().min(5, "Message must be at least 5 characters"),
    link: z.string().optional(),
    priority: z.enum(["LOW", "MEDIUM", "HIGH"]),
    locale: z.enum(["en", "ar"]),
});

const ScheduleNotificationSchema = z.object({
   sendDate: z.string().min(1, "Send date is required"),
   sendTime: z.string().min(1, "Send time is required"),
   timezone: z.enum(["UTC", "GMT", "EST", "PST", "IST"]),
   repeat: z.enum(["No repeat", "Daily", "Weekly", "Monthly"]),
});

export type SendNotificationFormValues = z.infer<typeof SendNotificationSchema>;
export type ScheduleNotificationFormValues = z.infer<typeof ScheduleNotificationSchema>;

export { SendNotificationSchema, ScheduleNotificationSchema };