import { useState } from "react";
import {
    X,
    Ticket,
    Calendar,
    Percent,
    Users,
    Clock,
    Copy,
    Check,
    Tag,
    AlertCircle,
    CheckCircle2,
    ShieldAlert,
    Power,
    Loader2,
} from "lucide-react";
import { useCouponById, useToggleCouponStatus } from "../../../features/admin/hooks/useCoupons";
import type { Coupon } from "../../../types/coupons";
import { useTranslation } from "react-i18next";

interface ViewModalProps {
    coupon: Coupon | null;
    isOpen: boolean;
    onClose: () => void;
}

export default function ViewModal({ coupon, isOpen, onClose }: ViewModalProps) {
    const { t } = useTranslation();
    const [copied, setCopied] = useState(false);

    const { data: couponDetails, isLoading } = useCouponById(coupon?.id, isOpen && !!coupon?.id);
    const { mutate: toggleStatus, isPending: isToggling } = useToggleCouponStatus();

    if (!isOpen || !coupon) return null;

    // Unpack coupon safely in case backend wraps in { data: { coupon } } or returns directly
    const rawDetails: any = couponDetails;
    const data: Coupon =
        rawDetails?.data?.coupon ??
        rawDetails?.coupon ??
        rawDetails?.data ??
        rawDetails ??
        coupon;

    const handleCopy = () => {
        if (!data.code) return;
        navigator.clipboard.writeText(data.code);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    const getStatusBadge = (status?: string) => {
        switch (status?.toUpperCase()) {
            case "ACTIVE":
                return {
                    label: t("modals.coupons.statusActive", "Active"),
                    className: "bg-emerald-50 text-emerald-700 border-emerald-200/60",
                    icon: CheckCircle2,
                };
            case "SCHEDULED":
                return {
                    label: t("modals.coupons.statusScheduled", "Scheduled"),
                    className: "bg-sky-50 text-sky-700 border-sky-200/60",
                    icon: Clock,
                };
            case "EXPIRED":
                return {
                    label: t("modals.coupons.statusExpired", "Expired"),
                    className: "bg-rose-50 text-rose-700 border-rose-200/60",
                    icon: AlertCircle,
                };
            case "DISABLED":
            case "INACTIVE":
                return {
                    label: t("modals.coupons.statusDisabled", "Disabled"),
                    className: "bg-slate-100 text-slate-600 border-slate-200",
                    icon: ShieldAlert,
                };
            default:
                return {
                    label: status || "Unknown",
                    className: "bg-gray-100 text-gray-700 border-gray-200",
                    icon: Tag,
                };
        }
    };

    const formatDate = (dateString?: string) => {
        if (!dateString) return "—";
        try {
            const date = new Date(dateString);
            return date.toLocaleDateString(undefined, {
                year: "numeric",
                month: "short",
                day: "numeric",
                hour: "2-digit",
                minute: "2-digit",
            });
        } catch {
            return dateString;
        }
    };

    const statusInfo = getStatusBadge(data.status);
    const StatusIcon = statusInfo.icon;

    const discountDisplay =
        data.discountType === "PERCENTAGE" || String(data.discountType || "").toUpperCase().includes("PERCENT")
            ? `${data.discountValue}% OFF`
            : `$${data.discountValue} OFF`;

    const usagePercentage =
        data.usageLimit && Number(data.usageLimit) > 0
            ? Math.min(100, Math.round(((Number(data.usedCount) || 0) / Number(data.usageLimit)) * 100))
            : 0;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <div
                className="fixed inset-0 bg-[#0f293e]/60 backdrop-blur-sm transition-opacity"
                onClick={onClose}
            />

            {/* Modal Box */}
            <div className="relative z-50 bg-white rounded-2xl shadow-2xl w-full max-w-xl max-h-[90vh] flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-200 border border-slate-100">
                {/* Header */}
                <div className="flex items-center justify-between px-6 py-5 border-b border-slate-100 shrink-0">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                            <Ticket className="w-5 h-5" />
                        </div>
                        <div>
                            <h2 className="text-lg font-bold text-slate-900">{t("modals.coupons.viewTitle", "Coupon Details")}</h2>
                            <p className="text-xs font-medium text-slate-500">
                                {t("modals.coupons.viewDesc", "Inspect configuration, validity period, and live usage stats")}
                            </p>
                        </div>
                    </div>
                    <button
                        type="button"
                        onClick={onClose}
                        className="text-slate-400 hover:text-red-500 transition-colors p-2 rounded-lg hover:bg-slate-100 cursor-pointer"
                    >
                        <X className="w-5 h-5" />
                    </button>
                </div>

                {/* Content */}
                <div className="flex-1 overflow-y-auto p-6 space-y-6 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] scrollbar-none">
                    {isLoading && !data ? (
                        <div className="flex flex-col items-center justify-center py-12 gap-3 text-slate-400">
                            <div className="w-8 h-8 border-3 border-primary/20 border-t-primary rounded-full animate-spin" />
                            <span className="text-sm font-medium">{t("modals.coupons.loadingDetails", "Loading coupon details...")}</span>
                        </div>
                    ) : (
                        <>
                            {/* Top Hero Banner */}
                            <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-primary to-[#0f293e] p-6 text-white shadow-lg">
                                <div className="absolute -right-6 -bottom-6 w-32 h-32 bg-white/5 rounded-full blur-xl pointer-events-none" />
                                
                                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                                    <div>
                                        <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/10 backdrop-blur-md text-[11px] font-semibold tracking-wide text-white/90 uppercase mb-2">
                                            <Tag className="w-3 h-3" />
                                            {data.discountType === "PERCENTAGE" ? t("modals.coupons.percentageDiscount", "Percentage Discount") : t("modals.coupons.fixedDiscount", "Fixed Discount")}
                                        </div>
                                        <h3 className="text-xl font-bold tracking-tight text-white">
                                            {data.name}
                                        </h3>
                                    </div>

                                    <div className="text-start sm:text-end">
                                        <div className="text-2xl font-black text-emerald-400 tracking-tight">
                                            {discountDisplay}
                                        </div>
                                        <span className="text-xs text-slate-300">
                                            {data.discountType === "PERCENTAGE" ? t("modals.coupons.offTotalPrice", "Off total price") : t("modals.coupons.fixedReduction", "Fixed reduction")}
                                        </span>
                                    </div>
                                </div>

                                {/* Code pill with copy action */}
                                <div className="mt-5 pt-4 border-t border-white/10 flex items-center justify-between">
                                    <div className="flex items-center gap-2">
                                        <span className="text-xs text-slate-300 font-medium">{t("modals.coupons.couponCode", "Coupon Code")}:</span>
                                        <span className="font-mono font-bold tracking-wider text-[15px] bg-white/10 px-3 py-1 rounded-md text-amber-300 border border-white/10">
                                            {data.code}
                                        </span>
                                    </div>

                                    <button
                                        type="button"
                                        onClick={handleCopy}
                                        className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white text-slate-900 rounded-lg text-xs font-semibold hover:bg-slate-100 transition-colors cursor-pointer shadow-sm"
                                    >
                                        {copied ? (
                                            <>
                                                <Check className="w-3.5 h-3.5 text-emerald-600" />
                                                <span className="text-emerald-600">{t("modals.coupons.copied", "Copied!")}</span>
                                            </>
                                        ) : (
                                            <>
                                                <Copy className="w-3.5 h-3.5 text-slate-600" />
                                                <span>{t("modals.coupons.copyCode", "Copy Code")}</span>
                                            </>
                                        )}
                                    </button>
                                </div>
                            </div>

                            {/* Status & Quick Stats */}
                            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                                <div className="bg-[#f8fafc] border border-slate-100 rounded-xl p-3.5 flex flex-col gap-1">
                                    <span className="text-[11px] font-semibold uppercase text-slate-400 tracking-wider">
                                        {t("modals.users.status", "Status")}
                                    </span>
                                    <div className="flex items-center gap-1.5 mt-0.5">
                                        <span
                                            className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold border ${statusInfo.className}`}
                                        >
                                            <StatusIcon className="w-3 h-3" />
                                            {statusInfo.label}
                                        </span>
                                    </div>
                                </div>

                                <div className="bg-[#f8fafc] border border-slate-100 rounded-xl p-3.5 flex flex-col gap-1">
                                    <span className="text-[11px] font-semibold uppercase text-slate-400 tracking-wider">
                                        {t("modals.coupons.maxUsesPerUser", "Max Per User")}
                                    </span>
                                    <span className="text-sm font-bold text-slate-800 flex items-center gap-1 mt-0.5">
                                        <Users className="w-3.5 h-3.5 text-slate-400" />
                                        {data.maxUsesPerUser || 1} {data.maxUsesPerUser === 1 ? t("modals.coupons.time", "1 time") : t("modals.coupons.times", { count: data.maxUsesPerUser || 1, defaultValue: `${data.maxUsesPerUser} times` })}
                                    </span>
                                </div>

                                <div className="bg-[#f8fafc] border border-slate-100 rounded-xl p-3.5 flex flex-col justify-between col-span-2 sm:col-span-1">
                                    <div className="flex items-center justify-between">
                                        <span className="text-[11px] font-semibold uppercase text-slate-400 tracking-wider">
                                            {t("modals.users.status", "Active Status")}
                                        </span>
                                        <button
                                            type="button"
                                            disabled={isToggling}
                                            onClick={() => data.id && toggleStatus(data.id)}
                                            className={`relative inline-flex h-5 w-9 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none disabled:opacity-50 ${
                                                data.isActive ? "bg-emerald-500" : "bg-slate-300"
                                            }`}
                                        >
                                            <span
                                                className={`pointer-events-none inline-block h-4 w-4 transform rounded-full bg-white shadow-md ring-0 transition duration-200 ease-in-out ${
                                                    data.isActive ? "translate-x-4 rtl:-translate-x-4" : "translate-x-0"
                                                }`}
                                            />
                                        </button>
                                    </div>
                                    <span className="text-xs font-bold mt-1.5">
                                        {data.isActive ? (
                                            <span className="text-emerald-600 flex items-center gap-1">
                                                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                                                {t("status.active", "Enabled")}
                                            </span>
                                        ) : (
                                            <span className="text-slate-400 flex items-center gap-1">
                                                <span className="w-2 h-2 rounded-full bg-slate-300" />
                                                {t("modals.coupons.statusDisabled", "Disabled")}
                                            </span>
                                        )}
                                    </span>
                                </div>
                            </div>

                            {/* Usage Progress */}
                            <div className="bg-[#f8fafc] border border-slate-100 rounded-xl p-4 space-y-2">
                                <div className="flex items-center justify-between text-xs font-semibold">
                                    <span className="text-slate-500 flex items-center gap-1.5">
                                        <Percent className="w-3.5 h-3.5 text-slate-400" />
                                        {t("modals.coupons.usageLimitProgress", "Usage Limit & Progress")}
                                    </span>
                                    <span className="text-slate-700">
                                        <strong className="text-slate-900">{data.usedCount ?? 0}</strong> /{" "}
                                        {data.usageLimit ?? t("modals.coupons.unlimited", "Unlimited")} ({usagePercentage}%)
                                    </span>
                                </div>
                                <div className="w-full h-2.5 bg-slate-200/70 rounded-full overflow-hidden">
                                    <div
                                        className="h-full bg-primary rounded-full transition-all duration-500"
                                        style={{ width: `${usagePercentage}%` }}
                                    />
                                </div>
                            </div>

                            {/* Dates Timeline */}
                            <div className="border border-slate-100 rounded-xl p-4 bg-white space-y-3">
                                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                                    <Calendar className="w-3.5 h-3.5 text-slate-400" />
                                    {t("modals.coupons.validityPeriod", "Validity Period")}
                                </h4>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                                    <div className="flex flex-col gap-0.5">
                                        <span className="text-[11px] font-medium text-slate-400">{t("modals.coupons.startDate", "Start Date")}</span>
                                        <span className="text-xs font-semibold text-slate-800">
                                            {formatDate(data.startDate)}
                                        </span>
                                    </div>
                                    <div className="flex flex-col gap-0.5">
                                        <span className="text-[11px] font-medium text-slate-400">{t("modals.coupons.expirationDate", "Expiration Date")}</span>
                                        <span className="text-xs font-semibold text-slate-800">
                                            {formatDate(data.expirationDate)}
                                        </span>
                                    </div>
                                </div>
                            </div>

                            {/* Metadata */}
                            <div className="flex items-center justify-between text-[11px] text-slate-400 px-1 pt-1">
                                <span>{t("modals.coupons.created", "Created")}: {formatDate(data.createdAt)}</span>
                                <span>{t("modals.coupons.updated", "Updated")}: {formatDate(data.updatedAt)}</span>
                            </div>
                        </>
                    )}
                </div>

                {/* Footer */}
                <div className="flex items-center justify-between px-6 py-4 bg-slate-50/70 border-t border-slate-100 shrink-0">
                    <button
                        type="button"
                        disabled={isToggling}
                        onClick={() => data.id && toggleStatus(data.id)}
                        className={`inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-lg transition-colors cursor-pointer disabled:opacity-50 border ${
                            data.isActive
                                ? "bg-rose-50 hover:bg-rose-100 text-rose-700 border-rose-200"
                                : "bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border-emerald-200"
                        }`}
                    >
                        {isToggling ? (
                            <Loader2 className="w-3.5 h-3.5 animate-spin" />
                        ) : (
                            <Power className="w-3.5 h-3.5" />
                        )}
                        <span>{data.isActive ? t("modals.coupons.deactivateCoupon", "Deactivate Coupon") : t("modals.coupons.activateCoupon", "Activate Coupon")}</span>
                    </button>

                    <button
                        type="button"
                        onClick={onClose}
                        className="px-5 py-2 bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold rounded-lg transition-colors cursor-pointer shadow-sm"
                    >
                        {t("common.close", "Close")}
                    </button>
                </div>
            </div>
        </div>
    );
}
