import {z} from "zod";

const SendNotificationSchema = z.object({
    type: z.enum(["Push", "Email", "SMS"]),
    audience: z.enum(["All Users", "Students Only", "Teachers Only", "Subscribed Users"]),
    title: z.string().min(3, "Title is required"),
    message: z.string().min(10, "Message is required"),
    deepLink: z.string().url("Invalid Deep Link").or(z.literal("")).optional(),
    priority: z.enum(["low", "normal", "high", "critical"]),
});

const ScheduleNotificationSchema = z.object({
   sendDate: z.string().min(1, "Send date is required"),
   sendTime: z.string().min(1, "Send time is required"),
   timezone:z.enum(["UTC", "GMT", "EST","PST","IST"]),
   repeat:z.enum(["No repeat", "Daily", "Weekly", "Monthly"]),
   
});


export type SendNotificationFormValues = z.infer<typeof SendNotificationSchema>;
export type ScheduleNotificationFormValues = z.infer<typeof ScheduleNotificationSchema>;

export { SendNotificationSchema, ScheduleNotificationSchema };