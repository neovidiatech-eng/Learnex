import z from "zod";
import type { TFunction } from "i18next";

export const getBannerSchema = (
    isEdit: boolean = false,
    t?: TFunction
) =>
    z.object({
        image: z.any().refine((val) => {
            if (isEdit) return true;
            if (!val) return false;
            if (typeof File !== "undefined" && val instanceof File) return val.size > 0;
            if (typeof FileList !== "undefined" && val instanceof FileList) return val.length > 0;
            return true;
        }, t ? t("banners.validation.imageRequired", "Banner image is required") : "Banner image is required"),
        isActive: z.boolean(),
        actionType: z.enum(["COURSES", "DISCOUNT_ON_COURSE", "CATEGORIES", "INSTRUCTORS", "EXTERNAL_URL", "NONE"]),
        targetId: z.string().optional(),
        order: z.number({
            message: t ? t("banners.validation.orderRequired", "Order is required") : "Order is required",
        }).min(1, t ? t("banners.validation.orderRequired", "Order is required") : "Order is required"),
        translations: z.object({
            en: z.object({
                title: z.string().min(1, t ? t("banners.validation.titleRequired", "Title is required") : "Title is required"),
                subtitle: z.string().min(1, t ? t("banners.validation.subtitleRequired", "Subtitle is required") : "Subtitle is required"),
                buttonText: z.string().min(1, t ? t("banners.validation.buttonTextRequired", "Button text is required") : "Button text is required"),
            }),
            ar: z.object({
                title: z.string().min(1, t ? t("banners.validation.arTitleRequired", "Arabic title is required") : "Arabic title is required"),
                subtitle: z.string().min(1, t ? t("banners.validation.arSubtitleRequired", "Arabic subtitle is required") : "Arabic subtitle is required"),
                buttonText: z.string().min(1, t ? t("banners.validation.arButtonTextRequired", "Arabic button text is required") : "Arabic button text is required"),
            })
        })
    }).superRefine((data, ctx) => {
        if (data.actionType === "DISCOUNT_ON_COURSE" && (!data.targetId || data.targetId.trim() === "")) {
            ctx.addIssue({
                code: z.ZodIssueCode.custom,
                message: t ? t("banners.validation.targetRequired", "Target is required for discount on courses") : "Target is required",
                path: ["targetId"],
            });
        }
    });

export const AddBannerSchema = getBannerSchema(false);
export const EditBannerSchema = getBannerSchema(true);
export type BannerFormData = z.infer<typeof AddBannerSchema>;
