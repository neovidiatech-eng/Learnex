import { z } from "zod";

export const CouponsSchema = z
  .object({
    name: z.string().min(2, "Name must be at least 2 characters").trim(),
    code: z.string().min(3, "Code must be at least 3 characters").trim(),
    discountType: z.enum(["PERCENTAGE", "AMOUNT"], {
      message: "Please select a discount type",
    }),
    discountValue: z
      .string()
      .min(1, "Discount value is required")
      .refine((val) => {
        const num = Number(val);
        return !isNaN(num) && num > 0;
      }, "Discount value must be greater than 0"),
    startDate: z.string().min(1, "Start date is required"),
    expirationDate: z.string().min(1, "Expiration date is required"),
    usageLimit: z.string().optional(),
    maxUsesPerUser: z.string().optional(),
  })
  .refine(
    (data) => {
      if (data.discountType === "PERCENTAGE") {
        return Number(data.discountValue) <= 100;
      }
      return true;
    },
    {
      message: "Percentage discount cannot exceed 100%",
      path: ["discountValue"],
    }
  )
  .refine(
    (data) => {
      if (data.startDate && data.expirationDate) {
        return new Date(data.expirationDate) >= new Date(data.startDate);
      }
      return true;
    },
    {
      message: "Expiration date must be after or equal to start date",
      path: ["expirationDate"],
    }
  );

export type CouponFormData = z.infer<typeof CouponsSchema>;
