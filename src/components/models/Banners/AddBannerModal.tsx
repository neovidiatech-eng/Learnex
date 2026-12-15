import React, { useState, useEffect, useMemo } from "react";
import { X, UploadCloud, Trash2, Loader2, Image as ImageIcon, Edit } from "lucide-react";
import { useForm, Controller } from "react-hook-form";
import { useTranslation } from "react-i18next";
import { getBannerSchema, type BannerFormData } from "../../../lib/schema/BannerSchema";
import { zodResolver } from "@hookform/resolvers/zod";
import { useCreateBanner, useUpdateBanner } from "../../../features/admin/hooks/useBanners";
import type { Banners } from "../../../types/banners";
import ToggleButton from "../../common/ToggleButton";
import { useCourses, useGetCourseById } from "../../../features/admin/hooks/useCourses";

interface AddBannerModalProps {
    isOpen: boolean;
    onClose: () => void;
    bannerToEdit?: Banners | null;
}

const getBannerImageUrl = (banner?: Banners | null) => {
    if (!banner?.imageUrl) return null;
    let url = banner.imageUrl.trim();

    if (url.includes('learnx.agro-plus.net')) {
        url = url.replace(/^https?:\/\/learnx\.agro-plus\.net\/?/, '');
    }

    if (url.startsWith('http://') || url.startsWith('https://')) {
        return url;
    }

    const cleanPath = url.replace(/^\/+/, '');
    if (cleanPath.startsWith('uploads/')) {
        return `https://learnx.agro-plus.net/${cleanPath}`;
    }
    return `https://learnx.agro-plus.net/uploads/banners/${cleanPath}`;
};

export default function AddBannerModal({ isOpen, onClose, bannerToEdit }: AddBannerModalProps) {
    const { t, i18n } = useTranslation();
    const isRtl = i18n.dir() === 'rtl' || i18n.language?.startsWith('ar');

    const isEditMode = Boolean(bannerToEdit);
    const { mutate: createBanner, isPending: isCreating } = useCreateBanner();
    const { mutate: updateBanner, isPending: isUpdating } = useUpdateBanner();
    const { data: courses } = useCourses(1, 100, undefined, { enabled: isOpen });
    const isDiscountBanner =
        (bannerToEdit?.actionType as string) === "DISCOUNT_ON_COURSES" ||
        (bannerToEdit?.actionType as string) === "DISCOUNT_ON_COURSE";
    const { data: targetCourseData } = useGetCourseById(
        isOpen && isEditMode && isDiscountBanner ? bannerToEdit?.targetId : undefined
    );
    const isPending = isCreating || isUpdating;

    const [serverError, setServerError] = useState<string | null>(null);
    const [imagePreview, setImagePreview] = useState<string | null>(null);

    const schema = useMemo(() => getBannerSchema(isEditMode, t), [isEditMode, t]);

    const currentLang = i18n.language?.startsWith("ar") ? "ar" : (i18n.language?.startsWith("fr") ? "fr" : "en");

    const discountCourses = useMemo(() => {
        const list = [...(courses?.data?.courses || [])];
        const targetCourse = targetCourseData?.data?.course;
        if (targetCourse && !list.some((c) => c.id === targetCourse.id)) {
            list.unshift(targetCourse);
        }
        return list.map((x) => {
            const matchingTrans =
                x.translations?.find((tr) => tr.locale === currentLang) ||
                x.translations?.find((tr) => tr.title) ||
                x.translations?.[0];
            return {
                value: x.id,
                label: matchingTrans?.title || (x as any).title || x.id,
            };
        });
    }, [courses, targetCourseData, currentLang]);

    const {
        register,
        control,
        handleSubmit,
        reset,
        setValue,
        watch,
        formState: { errors }
    } = useForm<BannerFormData>({
        resolver: zodResolver(schema),
        defaultValues: {
            image: undefined,
            isActive: false,
            actionType: "NONE",
            targetId: "",
            order: 1,
            translations: {
                en: {
                    title: "",
                    subtitle: "",
                    buttonText: "",
                },
                ar: {
                    title: "",
                    subtitle: "",
                    buttonText: "",
                }
            }
        }
    });

    const actionType = watch("actionType");
    const isActive = watch("isActive");

    useEffect(() => {
        if (isOpen && bannerToEdit) {
            const enTrans = bannerToEdit.translations?.find((tr) => tr.locale === "en");
            const arTrans = bannerToEdit.translations?.find((tr) => tr.locale === "ar");
            const normalizedActionType =
                (bannerToEdit.actionType as string) === "DISCOUNT_ON_COURSES"
                    ? "DISCOUNT_ON_COURSE"
                    : bannerToEdit.actionType || "NONE";

            reset({
                image: undefined,
                isActive: bannerToEdit.isActive ?? true,
                actionType: normalizedActionType as BannerFormData["actionType"],
                targetId: bannerToEdit.targetId || "",
                order: bannerToEdit.order ?? 1,
                translations: {
                    en: {
                        title: enTrans?.title || "",
                        subtitle: enTrans?.subtitle || "",
                        buttonText: enTrans?.buttonText || "",
                    },
                    ar: {
                        title: arTrans?.title || "",
                        subtitle: arTrans?.subtitle || "",
                        buttonText: arTrans?.buttonText || "",
                    }
                }
            });
            setImagePreview(getBannerImageUrl(bannerToEdit));
            setServerError(null);
        } else if (isOpen && !bannerToEdit) {
            reset({
                image: undefined,
                isActive: false,
                actionType: "NONE",
                targetId: "",
                order: 1,
                translations: {
                    en: { title: "", subtitle: "", buttonText: "" },
                    ar: { title: "", subtitle: "", buttonText: "" }
                }
            });
            setImagePreview(null);
            setServerError(null);
        }
    }, [isOpen, bannerToEdit, reset]);

    useEffect(() => {
        if (
            isOpen &&
            bannerToEdit &&
            isDiscountBanner &&
            bannerToEdit.targetId &&
            discountCourses.some((c) => c.value === bannerToEdit.targetId)
        ) {
            setValue("targetId", bannerToEdit.targetId, { shouldDirty: false });
        }
    }, [isOpen, bannerToEdit, isDiscountBanner, discountCourses, setValue]);

    const handleClose = () => {
        if (isPending) return;
        reset();
        if (imagePreview && imagePreview.startsWith("blob:")) {
            URL.revokeObjectURL(imagePreview);
        }
        setImagePreview(null);
        setServerError(null);
        onClose();
    };

    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            setValue("image", file, { shouldValidate: true });
            const url = URL.createObjectURL(file);
            setImagePreview(url);
        }
    };

    const removeImage = () => {
        setValue("image", undefined as any, { shouldValidate: true });
        if (imagePreview && imagePreview.startsWith("blob:")) {
            URL.revokeObjectURL(imagePreview);
        }
        setImagePreview(null);
    };

    const onSubmit = (data: BannerFormData) => {
        setServerError(null);
        const formData = new FormData();

        const imageFile = data.image instanceof File ? data.image : data.image?.[0];
        if (imageFile instanceof File) {
            formData.append("image", imageFile);
        }

        formData.append("actionType", data.actionType);
        formData.append("isActive", String(data.isActive));
        if (data.actionType === "DISCOUNT_ON_COURSE" && data.targetId) {
            formData.append("targetId", data.targetId);
        }
        formData.append("order", data.order.toString());

        const translations = [
            {
                locale: "en",
                title: data.translations.en.title,
                subtitle: data.translations.en.subtitle,
                buttonText: data.translations.en.buttonText,
            },
            {
                locale: "ar",
                title: data.translations.ar.title,
                subtitle: data.translations.ar.subtitle,
                buttonText: data.translations.ar.buttonText,
            },
        ];
        formData.append("translations", JSON.stringify(translations));

        if (isEditMode && bannerToEdit) {
            updateBanner(
                { id: bannerToEdit.id, data: formData },
                {
                    onSuccess: () => {
                        handleClose();
                    },
                    onError: (err: any) => {
                        const msg =
                            err?.response?.data?.message ||
                            err?.response?.data?.error ||
                            t("modals.banners.updateError", "Failed to update banner. Please check your data.");
                        setServerError(msg);
                    },
                }
            );
        } else {
            createBanner(formData, {
                onSuccess: () => {
                    handleClose();
                },
                onError: (err: any) => {
                    const msg =
                        err?.response?.data?.message ||
                        err?.response?.data?.error ||
                        t("modals.banners.createError", "Failed to create banner. Please check your data.");
                    setServerError(msg);
                },
            });
        }
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4" dir={isRtl ? 'rtl' : 'ltr'}>
            {/* Backdrop */}
            <div
                className="fixed inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
                onClick={handleClose}
            />

            {/* Modal Content */}
            <div className="relative z-50 bg-white rounded-2xl w-full max-w-3xl max-h-[90vh] overflow-hidden p-6 shadow-2xl border border-gray-100 flex flex-col gap-4 animate-in fade-in zoom-in-95 duration-200">
                {/* Header */}
                <div className="flex items-center justify-between pb-3 border-b border-gray-100 shrink-0">
                    <div className="flex items-center gap-2.5">
                        <div className="w-9 h-9 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                            {isEditMode ? <Edit className="w-5 h-5" /> : <ImageIcon className="w-5 h-5" />}
                        </div>
                        <div>
                            <h2 className="text-lg font-bold text-primary">
                                {isEditMode ? t("modals.banners.editTitle", "Edit Banner") : t("modals.banners.addTitle", "Add New Banner")}
                            </h2>
                            <p className="text-xs text-gray-400">
                                {isEditMode ? t("modals.banners.editDesc", "Update banner details and settings") : t("modals.banners.addDesc", "Create and publish an advertising banner")}
                            </p>
                        </div>
                    </div>
                    <button
                        type="button"
                        onClick={handleClose}
                        disabled={isPending}
                        className="p-1 rounded-lg text-gray-400 hover:text-red-500 hover:bg-red-50 transition-colors cursor-pointer disabled:opacity-50"
                    >
                        <X className="w-5 h-5" />
                    </button>
                </div>

                {/* Server Error Alert */}
                {serverError && (
                    <div className="p-3 bg-red-50 border border-red-200 rounded-xl text-xs text-red-600 font-medium shrink-0">
                        {serverError}
                    </div>
                )}

                {/* Form Body */}
                <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-5 overflow-y-auto scrollbar-hide pe-1">
                    {/* Image Upload Area with Preview */}
                    <div className="flex flex-col gap-1.5">
                        <label className="text-xs font-semibold text-gray-700">
                            {t("modals.banners.bannerImage", "Banner Image")} {!isEditMode && <span className="text-red-500">*</span>}
                        </label>
                        {imagePreview ? (
                            <div className="relative rounded-xl overflow-hidden border border-slate-200 h-44 w-full bg-slate-50 group">
                                <img
                                    src={imagePreview}
                                    alt="Banner preview"
                                    className="w-full h-full object-cover"
                                />
                                <div className="absolute inset-0 bg-slate-900/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3">
                                    <label className="px-3 py-1.5 bg-white text-primary text-xs font-semibold rounded-lg shadow-sm hover:bg-slate-50 cursor-pointer transition-colors">
                                        {t("modals.banners.changeImage", "Change Image")}
                                        <input
                                            type="file"
                                            accept="image/*"
                                            onChange={handleImageChange}
                                            className="hidden"
                                        />
                                    </label>
                                    <button
                                        type="button"
                                        onClick={removeImage}
                                        className="p-1.5 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors cursor-pointer"
                                        title={t("modals.banners.removeImage", "Remove image")}
                                    >
                                        <Trash2 className="w-4 h-4" />
                                    </button>
                                </div>
                            </div>
                        ) : (
                            <label className={`relative border-2 border-dashed rounded-xl p-5 flex flex-col items-center justify-center text-center transition-all cursor-pointer group bg-slate-50/60 hover:bg-slate-50 hover:border-primary/40 ${errors.image ? 'border-red-400 bg-red-50/20' : 'border-slate-200'}`}>
                                <input
                                    type="file"
                                    accept="image/*"
                                    onChange={handleImageChange}
                                    className="hidden"
                                />
                                <div className="w-10 h-10 rounded-xl bg-primary/10 group-hover:bg-primary/15 text-primary flex items-center justify-center mb-2 transition-colors">
                                    <UploadCloud className="w-5 h-5" />
                                </div>
                                <p className="text-xs font-semibold text-slate-700">
                                    <span className="text-primary group-hover:underline">
                                        {t("modals.banners.clickToUpload", "Click to upload banner image")}
                                    </span>{" "}
                                    {t("modals.banners.orDragAndDrop", "or drag & drop")}
                                </p>
                                <p className="text-[11px] text-slate-400 mt-0.5">
                                    {t("modals.banners.imageFormats", "PNG, JPG, WEBP recommended")}
                                </p>
                            </label>
                        )}
                        {errors.image && (
                            <span className="text-xs text-red-500 font-medium mt-0.5">{errors.image.message as string}</span>
                        )}
                    </div>

                    {/* Translations: English & Arabic Columns */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-4 bg-[#f8fafc] rounded-2xl border border-slate-100">
                        {/* English Fields */}
                        <div className="flex flex-col gap-3">
                            <h3 className="text-xs font-bold uppercase tracking-wider text-primary text-start">
                                {t("modals.banners.englishDetails", "English Details")}
                            </h3>

                            <div className="flex flex-col gap-1">
                                <label className="text-xs font-medium text-gray-600 text-start">
                                    {t("modals.banners.bannerTitle", "Banner Title")} <span className="text-red-500">*</span>
                                </label>
                                <input
                                    type="text"
                                    dir="auto"
                                    placeholder={t("modals.banners.bannerTitlePlaceholderEn", "e.g. Autumn Sale")}
                                    className={`w-full bg-white border rounded-xl px-3.5 py-2 text-sm focus:outline-none focus:ring-2 transition-all ${errors.translations?.en?.title
                                            ? 'border-red-400 focus:ring-red-400/20'
                                            : 'border-gray-200 focus:ring-primary/15 focus:border-primary'
                                        }`}
                                    {...register('translations.en.title')}
                                />
                                {errors.translations?.en?.title && (
                                    <span className="text-xs text-red-500 text-start">{errors.translations.en.title.message}</span>
                                )}
                            </div>

                            <div className="flex flex-col gap-1">
                                <label className="text-xs font-medium text-gray-600 text-start">
                                    {t("modals.banners.bannerSubtitle", "Banner Subtitle")} <span className="text-red-500">*</span>
                                </label>
                                <input
                                    type="text"
                                    dir="auto"
                                    placeholder={t("modals.banners.bannerSubtitlePlaceholderEn", "e.g. Up to 50% off")}
                                    className={`w-full bg-white border rounded-xl px-3.5 py-2 text-sm focus:outline-none focus:ring-2 transition-all ${errors.translations?.en?.subtitle
                                            ? 'border-red-400 focus:ring-red-400/20'
                                            : 'border-gray-200 focus:ring-primary/15 focus:border-primary'
                                        }`}
                                    {...register('translations.en.subtitle')}
                                />
                                {errors.translations?.en?.subtitle && (
                                    <span className="text-xs text-red-500 text-start">{errors.translations.en.subtitle.message}</span>
                                )}
                            </div>

                            <div className="flex flex-col gap-1">
                                <label className="text-xs font-medium text-gray-600 text-start">
                                    {t("modals.banners.buttonText", "Button Text")} <span className="text-red-500">*</span>
                                </label>
                                <input
                                    type="text"
                                    dir="auto"
                                    placeholder={t("modals.banners.buttonTextPlaceholderEn", "e.g. Join Now")}
                                    className={`w-full bg-white border rounded-xl px-3.5 py-2 text-sm focus:outline-none focus:ring-2 transition-all ${errors.translations?.en?.buttonText
                                            ? 'border-red-400 focus:ring-red-400/20'
                                            : 'border-gray-200 focus:ring-primary/15 focus:border-primary'
                                        }`}
                                    {...register('translations.en.buttonText')}
                                />
                                {errors.translations?.en?.buttonText && (
                                    <span className="text-xs text-red-500 text-start">{errors.translations.en.buttonText.message}</span>
                                )}
                            </div>
                        </div>

                        {/* Arabic Fields */}
                        <div className="flex flex-col gap-3">
                            <h3 className="text-xs font-bold uppercase tracking-wider text-primary text-start">
                                {t("modals.banners.arabicDetails", "البيانات بالعربية")}
                            </h3>

                            <div className="flex flex-col gap-1">
                                <label className="text-xs font-medium text-gray-600 text-start">
                                    {t("modals.banners.bannerTitle", "عنوان البانر")} <span className="text-red-500">*</span>
                                </label>
                                <input
                                    type="text"
                                    dir="rtl"
                                    placeholder={t("modals.banners.bannerTitlePlaceholderAr", "مثال: خصم الخريف")}
                                    className={`w-full bg-white border rounded-xl px-3.5 py-2 text-sm focus:outline-none focus:ring-2 transition-all ${errors.translations?.ar?.title
                                            ? 'border-red-400 focus:ring-red-400/20'
                                            : 'border-gray-200 focus:ring-primary/15 focus:border-primary'
                                        }`}
                                    {...register('translations.ar.title')}
                                />
                                {errors.translations?.ar?.title && (
                                    <span className="text-xs text-red-500 text-start">{errors.translations.ar.title.message}</span>
                                )}
                            </div>

                            <div className="flex flex-col gap-1">
                                <label className="text-xs font-medium text-gray-600 text-start">
                                    {t("modals.banners.bannerSubtitle", "وصف البانر")} <span className="text-red-500">*</span>
                                </label>
                                <input
                                    type="text"
                                    dir="rtl"
                                    placeholder={t("modals.banners.bannerSubtitlePlaceholderAr", "مثال: خصومات تصل إلى 50%")}
                                    className={`w-full bg-white border rounded-xl px-3.5 py-2 text-sm focus:outline-none focus:ring-2 transition-all ${errors.translations?.ar?.subtitle
                                            ? 'border-red-400 focus:ring-red-400/20'
                                            : 'border-gray-200 focus:ring-primary/15 focus:border-primary'
                                        }`}
                                    {...register('translations.ar.subtitle')}
                                />
                                {errors.translations?.ar?.subtitle && (
                                    <span className="text-xs text-red-500 text-start">{errors.translations.ar.subtitle.message}</span>
                                )}
                            </div>

                            <div className="flex flex-col gap-1">
                                <label className="text-xs font-medium text-gray-600 text-start">
                                    {t("modals.banners.buttonText", "نص زر البانر")} <span className="text-red-500">*</span>
                                </label>
                                <input
                                    type="text"
                                    dir="rtl"
                                    placeholder={t("modals.banners.buttonTextPlaceholderAr", "مثال: اشترك الآن")}
                                    className={`w-full bg-white border rounded-xl px-3.5 py-2 text-sm focus:outline-none focus:ring-2 transition-all ${errors.translations?.ar?.buttonText
                                            ? 'border-red-400 focus:ring-red-400/20'
                                            : 'border-gray-200 focus:ring-primary/15 focus:border-primary'
                                        }`}
                                    {...register('translations.ar.buttonText')}
                                />
                                {errors.translations?.ar?.buttonText && (
                                    <span className="text-xs text-red-500 text-start">{errors.translations.ar.buttonText.message}</span>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Target and Action Type */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4" dir={isRtl ? 'rtl' : 'ltr'}>
                        <div className="flex flex-col gap-1.5">
                            <label className="text-xs font-semibold text-gray-700 text-start">
                                {t("banners.actionType", "Action Type")}
                            </label>
                            <select
                                className="w-full border border-gray-200 rounded-xl px-3.5 py-2 text-sm text-start focus:outline-none focus:ring-2 focus:ring-primary/15 focus:border-primary transition-all bg-white cursor-pointer"
                                {...register('actionType')}
                            >
                                <option value="NONE">{t("banners.actionTypes.NONE", "NONE")}</option>
                                <option value="COURSES">{t("banners.actionTypes.COURSES", "COURSES")}</option>
                                <option value="DISCOUNT_ON_COURSE">{t("banners.actionTypes.DISCOUNT_ON_COURSES", "DISCOUNT ON COURSES")}</option>
                                <option value="CATEGORIES">{t("banners.actionTypes.CATEGORIES", "CATEGORIES")}</option>
                                <option value="INSTRUCTORS">{t("banners.actionTypes.INSTRUCTORS", "INSTRUCTORS")}</option>
                                <option value="EXTERNAL_URL">{t("banners.actionTypes.EXTERNAL_URL", "EXTERNAL URL")}</option>
                            </select>
                            {errors.actionType && (
                                <span className="text-xs text-red-500 text-start">{errors.actionType.message}</span>
                            )}
                        </div>

                        <div className="flex flex-col gap-1.5">
                            {actionType === "DISCOUNT_ON_COURSE" && (
                                <>
                                    <label className="text-xs font-semibold text-gray-700 text-start">
                                        {t("banners.bannerTarget", "Banner Target")}
                                        <span className="text-red-500"> *</span>
                                    </label>

                                    <Controller
                                        name="targetId"
                                        control={control}
                                        render={({ field }) => (
                                            <select
                                                value={field.value || ""}
                                                onChange={(e) => field.onChange(e.target.value)}
                                                onBlur={field.onBlur}
                                                className={`w-full border rounded-xl px-3.5 py-2 text-sm text-start focus:outline-none focus:ring-2 transition-all bg-white cursor-pointer ${
                                                    errors.targetId
                                                        ? "border-red-400 focus:ring-red-400/20"
                                                        : "border-gray-200 focus:ring-primary/15 focus:border-primary"
                                                }`}
                                            >
                                                <option value="">
                                                    {t("modals.banners.selectCourse", "Select a course")}
                                                </option>
                                                {discountCourses.map((course) => (
                                                    <option key={course.value} value={course.value}>
                                                        {course.label}
                                                    </option>
                                                ))}
                                            </select>
                                        )}
                                    />

                                    {errors.targetId && (
                                        <span className="text-xs text-red-500 text-start">
                                            {errors.targetId.message}
                                        </span>
                                    )}
                                </>
                            )}
                        </div>
                    </div>

                    {/* Active Status Checkbox and Order */}
                    <div className="grid grid-cols-2 gap-4">
                        <div className="flex items-center gap-2 pt-1">
                            <ToggleButton
                                checked={Boolean(isActive)}
                                disabled={isPending}
                                onChange={(checked) =>
                                    setValue("isActive", checked, { shouldValidate: true, shouldDirty: true })
                                }
                            />
                            <label
                                onClick={() => {
                                    if (!isPending) {
                                        setValue("isActive", !isActive, { shouldValidate: true, shouldDirty: true });
                                    }
                                }}
                                className="text-xs font-semibold text-gray-700 cursor-pointer select-none"
                            >
                                {t("modals.banners.bannerIsActive", "Banner Is Active")}
                            </label>
                        </div>
                        <div className="flex flex-col gap-1.5">
                            <label htmlFor="order" className="block text-xs font-semibold text-gray-700 mb-1">
                                {t("banners.order", "Order")}
                            </label>
                            <input
                                type="number"
                                id="order"
                                min={1}
                                className={`w-full px-3 py-2 rounded-xl text-xs border transition-all ${errors.order
                                        ? 'border-red-400 focus:ring-red-400/20 focus:border-red-400'
                                        : 'border-gray-200 focus:ring-primary/15 focus:border-primary'}`}
                                {...register('order', { valueAsNumber: true })}
                            />
                            {errors.order && (
                                <span className="text-xs text-red-500">{errors.order.message}</span>
                            )}
                        </div>
                    </div>

                    {/* Footer Buttons */}
                    <div className="flex items-center justify-end gap-3 pt-4 border-t border-gray-100 shrink-0">
                        <button
                            type="button"
                            disabled={isPending}
                            onClick={handleClose}
                            className="px-4 py-2 rounded-xl text-xs font-semibold text-gray-600 hover:bg-gray-100 transition-colors cursor-pointer disabled:opacity-50"
                        >
                            {t("common.cancel", "Cancel")}
                        </button>
                        <button
                            type="submit"
                            disabled={isPending}
                            className="inline-flex items-center gap-2 px-6 py-2 rounded-xl text-xs font-semibold bg-primary hover:bg-[#11314a] text-white transition-all shadow-sm cursor-pointer disabled:opacity-50"
                        >
                            {isPending ? (
                                <>
                                    <Loader2 className="w-4 h-4 animate-spin" />
                                    <span>{isEditMode ? t("modals.banners.updating", "Updating Banner...") : t("modals.banners.creating", "Adding Banner...")}</span>
                                </>
                            ) : (
                                <span>{isEditMode ? t("modals.banners.saveChanges", "Save Changes") : t("modals.banners.addBanner", "Add Banner")}</span>
                            )}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
