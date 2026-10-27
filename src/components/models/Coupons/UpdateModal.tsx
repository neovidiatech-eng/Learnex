import { useEffect, useState } from "react";
import { X, Ticket, Calendar, Percent, Users, DollarSign, Tag, Loader2, Edit3 } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CouponsSchema, type CouponFormData } from "../../../lib/schema/CouponsSchema";
import { useUpdateCoupon } from "../../../features/admin/hooks/useCoupons";
import type { Coupon } from "../../../types/coupons";
import { useTranslation } from "react-i18next";

interface UpdateModalProps {
    isOpen: boolean;
    onClose: () => void;
    coupon: Coupon | null;
}

const formatDateForInput = (dateString?: string) => {
    if (!dateString) return "";
    try {
        return new Date(dateString).toISOString().split("T")[0];
    } catch {
        return "";
    }
};

export default function UpdateModal({ isOpen, onClose, coupon }: UpdateModalProps) {
    const { t } = useTranslation();
    const [serverError, setServerError] = useState<string | null>(null);
    const { mutate: updateCoupon, isPending } = useUpdateCoupon(coupon?.id);

    const {
        register,
        handleSubmit,
        reset,
        watch,
        formState: { errors },
    } = useForm<CouponFormData>({
        resolver: zodResolver(CouponsSchema),
        defaultValues: {
            name: "",
            code: "",
            discountType: "PERCENTAGE",
            discountValue: "",
            startDate: "",
            expirationDate: "",
            usageLimit: "",
            maxUsesPerUser: "1",
        },
    });

    useEffect(() => {
        if (isOpen && coupon) {
            setServerError(null);
            reset({
                name: coupon.name || "",
                code: coupon.code || "",
                discountType:
                    coupon.discountType === "AMOUNT" ? "AMOUNT" : "PERCENTAGE",
                discountValue: String(coupon.discountValue || ""),
                startDate: formatDateForInput(coupon.startDate),
                expirationDate: formatDateForInput(coupon.expirationDate),
                usageLimit:
                    coupon.usageLimit !== undefined && coupon.usageLimit !== null
                        ? String(coupon.usageLimit)
                        : "",
                maxUsesPerUser:
                    coupon.maxUsesPerUser !== undefined && coupon.maxUsesPerUser !== null
                        ? String(coupon.maxUsesPerUser)
                        : "1",
            });
        }
    }, [isOpen, coupon, reset]);

    const discountType = watch("discountType");

    const handleClose = () => {
        reset();
        setServerError(null);
        onClose();
    };

    const onSubmit = (data: CouponFormData) => {
        if (!coupon?.id) return;
        setServerError(null);

        const payload = {
            name: data.name,
            code: data.code.toUpperCase(),
            discountType: data.discountType,
            discountValue: String(data.discountValue),
            startDate: new Date(data.startDate).toISOString(),
            expirationDate: new Date(data.expirationDate).toISOString(),
            usageLimit: data.usageLimit ? Number(data.usageLimit) : undefined,
            maxUsesPerUser: data.maxUsesPerUser ? Number(data.maxUsesPerUser) : 1,
        };

        updateCoupon(
            { id: coupon.id, data: payload },
            {
                onSuccess: () => {
                    handleClose();
                },
                onError: (err: any) => {
                    const msg =
                        err?.response?.data?.message ||
                        err?.response?.data?.error ||
                        t("common.failed", "Failed to update coupon. Please check your data.");
                    setServerError(msg);
                },
            }
        );
    };

    if (!isOpen || !coupon) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <div
                className="fixed inset-0 bg-[#0f293e]/60 backdrop-blur-sm transition-opacity"
                onClick={handleClose}
            />

            {/* Modal Box */}
            <div className="relative z-50 bg-white rounded-2xl shadow-2xl w-full max-w-xl max-h-[90vh] flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-200 border border-slate-100">
                {/* Header */}
                <div className="flex items-center justify-between px-6 py-5 border-b border-slate-100 shrink-0">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                            <Edit3 className="w-5 h-5" />
                        </div>
                        <div>
                            <h2 className="text-lg font-bold text-slate-900">{t("modals.coupons.editTitle", "Edit Coupon")}</h2>
                            <p className="text-xs font-medium text-slate-500">
                                {t("modals.coupons.editDesc", "Update coupon configuration, rules, and validity dates")}
                            </p>
                        </div>
                    </div>
                    <button
                        type="button"
                        onClick={handleClose}
                        className="text-slate-400 hover:text-red-500 transition-colors p-2 rounded-lg hover:bg-slate-100 cursor-pointer"
                    >
                        <X className="w-5 h-5" />
                    </button>
                </div>

                {/* Form Body */}
                <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col flex-1 min-h-0">
                    <div className="flex-1 overflow-y-auto p-6 space-y-4 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] scrollbar-none">
                        {serverError && (
                            <div className="p-3 bg-red-50 border border-red-200 rounded-xl text-xs text-red-600 font-medium">
                                {serverError}
                            </div>
                        )}

                        {/* Name & Code */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                                    {t("modals.coupons.couponName", "Coupon Name")} <span className="text-red-500">*</span>
                                </label>
                                <div className="relative">
                                    <Tag className="w-4 h-4 text-slate-400 absolute start-3 top-1/2 -translate-y-1/2" />
                                    <input
                                        type="text"
                                        placeholder={t("modals.coupons.couponNamePlaceholder", "e.g. Summer Sale 20%")}
                                        {...register("name")}
                                        className="w-full h-10 ps-9 pe-3 text-xs bg-slate-50/70 border border-slate-200 rounded-xl focus:bg-white focus:border-primary outline-none transition-colors"
                                    />
                                </div>
                                {errors.name && (
                                    <p className="text-[11px] text-red-500 mt-1">{errors.name.message}</p>
                                )}
                            </div>

                            <div>
                                <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                                    {t("modals.coupons.couponCode", "Coupon Code")} <span className="text-red-500">*</span>
                                </label>
                                <div className="relative">
                                    <Ticket className="w-4 h-4 text-slate-400 absolute start-3 top-1/2 -translate-y-1/2" />
                                    <input
                                        type="text"
                                        placeholder={t("modals.coupons.couponCodePlaceholder", "e.g. SUMMER20")}
                                        {...register("code")}
                                        className="w-full h-10 ps-9 pe-3 text-xs font-mono uppercase bg-slate-50/70 border border-slate-200 rounded-xl focus:bg-white focus:border-primary outline-none transition-colors"
                                    />
                                </div>
                                {errors.code && (
                                    <p className="text-[11px] text-red-500 mt-1">{errors.code.message}</p>
                                )}
                            </div>
                        </div>

                        {/* Discount Type & Value */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                                    {t("modals.coupons.discountType", "Discount Type")} <span className="text-red-500">*</span>
                                </label>
                                <select
                                    {...register("discountType")}
                                    className="w-full h-10 px-3 text-xs bg-slate-50/70 border border-slate-200 rounded-xl focus:bg-white focus:border-primary outline-none transition-colors cursor-pointer"
                                >
                                    <option value="PERCENTAGE">{t("modals.coupons.percentage", "Percentage (%)")}</option>
                                    <option value="AMOUNT">{t("modals.coupons.fixed", "Fixed Amount ($)")}</option>
                                </select>
                                {errors.discountType && (
                                    <p className="text-[11px] text-red-500 mt-1">{errors.discountType.message}</p>
                                )}
                            </div>

                            <div>
                                <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                                    {t("modals.coupons.discount", "Discount Value")} <span className="text-red-500">*</span>
                                </label>
                                <div className="relative">
                                    {discountType === "PERCENTAGE" ? (
                                        <Percent className="w-4 h-4 text-slate-400 absolute start-3 top-1/2 -translate-y-1/2" />
                                    ) : (
                                        <DollarSign className="w-4 h-4 text-slate-400 absolute start-3 top-1/2 -translate-y-1/2" />
                                    )}
                                    <input
                                        type="number"
                                        step="any"
                                        placeholder={discountType === "PERCENTAGE" ? "20" : "50"}
                                        {...register("discountValue")}
                                        className="w-full h-10 ps-9 pe-3 text-xs bg-slate-50/70 border border-slate-200 rounded-xl focus:bg-white focus:border-primary outline-none transition-colors"
                                    />
                                </div>
                                {errors.discountValue && (
                                    <p className="text-[11px] text-red-500 mt-1">
                                        {errors.discountValue.message}
                                    </p>
                                )}
                            </div>
                        </div>

                        {/* Dates */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                                    {t("modals.coupons.startDate", "Start Date")} <span className="text-red-500">*</span>
                                </label>
                                <div className="relative">
                                    <Calendar className="w-4 h-4 text-slate-400 absolute start-3 top-1/2 -translate-y-1/2" />
                                    <input
                                        type="date"
                                        {...register("startDate")}
                                        className="w-full h-10 ps-9 pe-3 text-xs bg-slate-50/70 border border-slate-200 rounded-xl focus:bg-white focus:border-primary outline-none transition-colors cursor-pointer"
                                    />
                                </div>
                                {errors.startDate && (
                                    <p className="text-[11px] text-red-500 mt-1">{errors.startDate.message}</p>
                                )}
                            </div>

                            <div>
                                <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                                    {t("modals.coupons.expirationDate", "Expiration Date")} <span className="text-red-500">*</span>
                                </label>
                                <div className="relative">
                                    <Calendar className="w-4 h-4 text-slate-400 absolute start-3 top-1/2 -translate-y-1/2" />
                                    <input
                                        type="date"
                                        {...register("expirationDate")}
                                        className="w-full h-10 ps-9 pe-3 text-xs bg-slate-50/70 border border-slate-200 rounded-xl focus:bg-white focus:border-primary outline-none transition-colors cursor-pointer"
                                    />
                                </div>
                                {errors.expirationDate && (
                                    <p className="text-[11px] text-red-500 mt-1">
                                        {errors.expirationDate.message}
                                    </p>
                                )}
                            </div>
                        </div>

                        {/* Usage Limit & Max per user */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                                    {t("modals.coupons.usageLimit", "Usage Limit")} <span className="text-slate-400 text-[10px]">{t("modals.coupons.optional", "(Optional)")}</span>
                                </label>
                                <div className="relative">
                                    <Users className="w-4 h-4 text-slate-400 absolute start-3 top-1/2 -translate-y-1/2" />
                                    <input
                                        type="number"
                                        placeholder="e.g. 500"
                                        {...register("usageLimit")}
                                        className="w-full h-10 ps-9 pe-3 text-xs bg-slate-50/70 border border-slate-200 rounded-xl focus:bg-white focus:border-primary outline-none transition-colors"
                                    />
                                </div>
                                {errors.usageLimit && (
                                    <p className="text-[11px] text-red-500 mt-1">{errors.usageLimit.message}</p>
                                )}
                            </div>

                            <div>
                                <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                                    {t("modals.coupons.maxUsesPerUser", "Max Uses Per User")}
                                </label>
                                <div className="relative">
                                    <Users className="w-4 h-4 text-slate-400 absolute start-3 top-1/2 -translate-y-1/2" />
                                    <input
                                        type="number"
                                        placeholder="1"
                                        {...register("maxUsesPerUser")}
                                        className="w-full h-10 ps-9 pe-3 text-xs bg-slate-50/70 border border-slate-200 rounded-xl focus:bg-white focus:border-primary outline-none transition-colors"
                                    />
                                </div>
                                {errors.maxUsesPerUser && (
                                    <p className="text-[11px] text-red-500 mt-1">
                                        {errors.maxUsesPerUser.message}
                                    </p>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Footer */}
                    <div className="flex items-center justify-end gap-3 px-6 py-4 bg-slate-50/70 border-t border-slate-100 shrink-0">
                        <button
                            type="button"
                            onClick={handleClose}
                            className="px-4 py-2 border border-slate-200 hover:bg-slate-100 text-slate-600 text-xs font-semibold rounded-lg transition-colors cursor-pointer"
                        >
                            {t("common.cancel", "Cancel")}
                        </button>
                        <button
                            type="submit"
                            disabled={isPending}
                            className="inline-flex items-center gap-2 px-5 py-2 bg-primary hover:bg-primary/90 text-white text-xs font-semibold rounded-lg transition-colors cursor-pointer disabled:opacity-60 shadow-sm"
                        >
                            {isPending ? (
                                <>
                                    <Loader2 className="w-4 h-4 animate-spin" />
                                    <span>{t("modals.coupons.updating", "Updating...")}</span>
                                </>
                            ) : (
                                <span>{t("modals.coupons.updateCoupon", "Update Coupon")}</span>
                            )}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
