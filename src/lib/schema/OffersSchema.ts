import { z } from "zod";

const OfferSchema = z.object({
     name: z.string().min(3, "Offers name is required"),
     courseId: z.string().optional(),
     target: z.string().min(1, "Target is required"),
     offerType: z.string().min(3, "Type is required"),
     discount: z.number().min(1, "Discount must be greater than 0"),
     offerDesc: z.string().min(5, "Description is required"),
     startDate: z.string().min(5, "start Date is required"),
     endDate: z.string().min(5, "end Date is required"),
     status: z.enum(["ACTIVE", "INACTIVE", "SCHEDULED", "EXPIRED", "Active", "Inactive", "Scheduled", "Expired"]),
     studentIds: z.array(z.string()).optional(),
     teacherIds: z.array(z.string()).optional(),
}).superRefine((data, ctx) => {
    if (data.target === "SPECIFIC_STUDENTS" && (!data.studentIds || data.studentIds.length === 0)) {
        ctx.addIssue({
            code: z.ZodIssueCode.custom,
            message: "Please select at least one student",
            path: ["studentIds"],
        });
    }
    if (data.target === "SPECIFIC_TEACHERS" && (!data.teacherIds || data.teacherIds.length === 0)) {
        ctx.addIssue({
            code: z.ZodIssueCode.custom,
            message: "Please select at least one teacher",
            path: ["teacherIds"],
        });
    }
});

export type OfferFormValues = z.infer<typeof OfferSchema>;
export default OfferSchema;