import { z } from "zod";

const OfferSchema = z.object({
     name: z.string().min(3, "Offers name is required"),
     target: z.string().min(1, "Target is required"),
     offerType: z.string().min(3, "Type is required"),
     offerDesc: z.string().min(5, "Description is required"),
     startDate: z.string().min(5, "start Date is required"),
     endDate: z.string().min(5, "end Date is required"),
     status: z.enum(["Active", "Inactive", "Scheduled", "Expired"]),
})

export type OfferFormValues = z.infer<typeof OfferSchema>;
export default OfferSchema;