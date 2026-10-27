import z from "zod";

export const getBannerSchema = (isEdit: boolean = false) =>
    z.object({
        image: z.any().refine((val) => {
            if (isEdit) return true;
            if (!val) return false;
            if (typeof File !== "undefined" && val instanceof File) return val.size > 0;
            if (typeof FileList !== "undefined" && val instanceof FileList) return val.length > 0;
            return true;
        }, "Banner image is required"),
        isActive: z.boolean(),
        actionType: z.enum(["COURSES", "DISCOUNT_ON_COURSES", "CATEGORIES", "INSTRUCTORS", "EXTERNAL_URL", "NONE"]),
        targetId: z.string().optional(),
        order: z.number().min(1, "Order is required"),
        translations: z.object({
            en: z.object({
                title: z.string().min(1, "Title is required"),
                subtitle: z.string().min(1, "Subtitle is required"),
                buttonText: z.string().min(1, "Button text is required"),
            }),
            ar: z.object({
                title: z.string().min(1, "Arabic title is required"),
                subtitle: z.string().min(1, "Arabic subtitle is required"),
                buttonText: z.string().min(1, "Arabic button text is required"),
            })
        })
    });

export const AddBannerSchema = getBannerSchema(false);
export const EditBannerSchema = getBannerSchema(true);
export type BannerFormData = z.infer<typeof AddBannerSchema>;
