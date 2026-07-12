import z from "zod";

export const sessionSchema = z.object({
    sessionType: z.enum(['Single', 'Batch']),
    
    // Basic Info
    studentId: z.string().optional(),
    teacherId: z.string().optional(),
    courseId: z.string().optional(),
    description: z.string().optional(),
    language: z.string().optional(),
    notificationTime: z.string().optional(),

    // Schedule
    startDate: z.any().optional(),
    endDate: z.any().optional(),
    date: z.any().optional(),
    startTime: z.any().optional(),
    endTime: z.any().optional(),
    selectedDays: z.array(z.string()).optional(),

    // Links & Media
    meetingLink: z.string().optional(),
    platform: z.string().optional(),
    videoUrl: z.string().optional(),
    slidesUrl: z.string().optional(),
    notes: z.string().optional(),
});

export type SessionFormValues = z.infer<typeof sessionSchema>;