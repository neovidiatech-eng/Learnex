import type { Banners } from "../../../types/banners";
import { useGetBannerById, useUpdateStatus } from "../../../features/admin/hooks/useBanners";
import {
    X,
    Loader2,
    Calendar,
    MousePointerClick,
    ExternalLink,
    Clock,
    Copy,
    Check,
    Eye,
    ChevronRight,
    ChevronLeft,
    Image as ImageIcon
} from "lucide-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";

interface ViewBannerModalProps {
    isOpen: boolean;
    onClose: () => void;
    bannerId?: string;
    banner?: Banners | null;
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

export default function ViewBannerModal({ isOpen, onClose, bannerId, banner }: ViewBannerModalProps) {
    const { t, i18n } = useTranslation();
    const isRtl = i18n.dir() === 'rtl' || i18n.language?.startsWith('ar');

    const id = bannerId || banner?.id || "";
    const [serverError, setServerError] = useState<string | null>(null);
    const [copiedTarget, setCopiedTarget] = useState(false);

    const { data: fetchedBanner, isLoading, isError } = useGetBannerById(id,isOpen && Boolean(id));
    const { mutate: updateStatus, isPending: isUpdatingStatus } = useUpdateStatus();
    const bannerData = fetchedBanner || banner;

    if (isError && !serverError) {
        setServerError(t("modals.banners.fetchError", "Failed to fetch banner details"));
    }

    const handleClose = () => {
        onClose();
        setServerError(null);
        setCopiedTarget(false);
    };

    const handleCopy = () => {
        if (bannerData?.targetId) {
            navigator.clipboard.writeText(bannerData.targetId);
            setCopiedTarget(true);
            setTimeout(() => setCopiedTarget(false), 2000);
        }
    };

    if (!isOpen) return null;

    const enTrans = bannerData?.translations?.find((tr) => tr.locale === "en") || bannerData?.translations?.[0];
    const arTrans = bannerData?.translations?.find((tr) => tr.locale === "ar");
    const bannerImgUrl = getBannerImageUrl(bannerData);

    const enTitle = enTrans?.title || t('banners.card.untitled', 'Untitled Banner');
    const enSubtitle = enTrans?.subtitle || '';
    const enButtonText = enTrans?.buttonText || '';

    const arTitle = arTrans?.title || 'بدون عنوان';
    const arSubtitle = arTrans?.subtitle || '';
    const arButtonText = arTrans?.buttonText || '';

    const previewTitle = isRtl ? (arTitle || enTitle) : (enTitle || arTitle);
    const previewSubtitle = isRtl ? (arSubtitle || enSubtitle) : (enSubtitle || arSubtitle);
    const previewButtonText = isRtl ? (arButtonText || enButtonText) : (enButtonText || arButtonText);

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4" dir={isRtl ? 'rtl' : 'ltr'}>
            {/* Backdrop with blur */}
            <div
                className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm transition-opacity"
                onClick={handleClose}
            />

            {/* Modal Dialog Card */}
            <div className="relative z-50 bg-white rounded-3xl w-full max-w-3xl max-h-[92vh] overflow-hidden shadow-2xl border border-slate-100 flex flex-col animate-in fade-in zoom-in-95 duration-200">
                {/* Header */}
                <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 bg-white shrink-0">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-2xl bg-primary/10 text-primary flex items-center justify-center shadow-sm">
                            <Eye className="w-5 h-5 text-primary" />
                        </div>
                        <div>
                            <div className="flex items-center gap-2">
                                <h2 className="text-base font-bold text-slate-800">
                                    {t("modals.banners.viewTitle", "Banner Preview & Details")}
                                </h2>
                                <button
                                    type="button"
                                    disabled={isUpdatingStatus || !bannerData?.id}
                                    onClick={() => {
                                        if (bannerData?.id) {
                                            updateStatus({ id: bannerData.id, isActive: !bannerData.isActive });
                                        }
                                    }}
                                    title={bannerData?.isActive ? t("banners.card.deactivate", "Click to deactivate") : t("banners.card.activate", "Click to activate")}
                                    className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-bold cursor-pointer transition-all hover:opacity-85 disabled:opacity-50 ${
                                        bannerData?.isActive
                                            ? 'bg-emerald-50 text-emerald-700 border border-emerald-200/60'
                                            : 'bg-rose-50 text-rose-700 border border-rose-200/60'
                                    }`}
                                >
                                    <span className={`w-1.5 h-1.5 rounded-full ${bannerData?.isActive ? 'bg-emerald-500 animate-pulse' : 'bg-rose-500'}`} />
                                    {bannerData?.isActive ? t("common.active", "Active") : t("common.inactive", "Inactive")}
                                </button>
                            </div>
                            <p className="text-xs text-slate-400 font-medium mt-0.5">
                                {t("modals.banners.viewDesc", "Inspect localized text, visual preview, and target routing")}
                            </p>
                        </div>
                    </div>

                    <button
                        type="button"
                        onClick={handleClose}
                        className="w-9 h-9 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100 flex items-center justify-center transition-colors cursor-pointer"
                    >
                        <X className="w-5 h-5" />
                    </button>
                </div>

                {/* Server Error Alert */}
                {serverError && (
                    <div className="mx-6 mt-4 p-3.5 bg-red-50 border border-red-200 rounded-2xl text-xs text-red-600 font-medium shrink-0">
                        {serverError}
                    </div>
                )}

                {/* Loading State */}
                {isLoading && !bannerData ? (
                    <div className="flex flex-col items-center justify-center py-20 gap-3">
                        <Loader2 className="w-8 h-8 animate-spin text-[#ea580c]" />
                        <span className="text-xs font-medium text-slate-400">
                            {t("modals.banners.loadingDetails", "Loading banner details...")}
                        </span>
                    </div>
                ) : (
                    /* Scrollable Content Body */
                    <div className="overflow-y-auto scrollbar-hide scrollbar-none [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden p-6 flex flex-col gap-6">
                        
                        {/* Banner Preview Display */}
                        <div className="flex flex-col gap-2">
                            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                                {t("modals.banners.appearancePreview", "Appearance Preview")}
                            </span>
                            <div className="relative w-full min-h-50 sm:min-h-55 rounded-2xl overflow-hidden shadow-md flex items-center group">
                                {bannerImgUrl ? (
                                    <img
                                        src={bannerImgUrl}
                                        alt={previewTitle}
                                        className="absolute inset-0 w-full h-full object-cover"
                                    />
                                ) : (
                                    <div className="absolute inset-0 bg-linear-to-br from-primary via-[#1b4e75] to-[#0f2c42] flex items-center justify-center">
                                        <div className="flex items-center gap-2 text-white/40 text-xs">
                                            <ImageIcon className="w-4 h-4" />
                                            <span>{t("modals.banners.noImage", "No background image uploaded")}</span>
                                        </div>
                                    </div>
                                )}

                                {/* Overlay */}
                                <div className={`absolute inset-0 ${isRtl
                                    ? 'bg-linear-to-l from-black/85 via-black/55 to-black/25'
                                    : 'bg-linear-to-r from-black/85 via-black/55 to-black/25'
                                }`} />

                                {/* Badge on preview */}
                                <div className={`absolute top-3 ${isRtl ? 'left-3' : 'right-3'} z-20 flex items-center gap-1.5`}>
                                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-black/50 text-white/95 backdrop-blur-md border border-white/10 shadow-sm">
                                        {t(`banners.actionTypes.${bannerData?.actionType || 'NONE'}`, bannerData?.actionType || 'NONE')}
                                    </span>
                                </div>

                                {/* Content */}
                                <div className="relative z-10 p-6 sm:p-8 max-w-lg flex flex-col items-start gap-1.5">
                                    <h3 className="text-lg sm:text-2xl font-black text-white tracking-wide leading-tight drop-shadow">
                                        {previewTitle}
                                    </h3>
                                    {previewSubtitle && (
                                        <p className="text-xs sm:text-sm text-slate-200 font-medium leading-relaxed drop-shadow line-clamp-2">
                                            {previewSubtitle}
                                        </p>
                                    )}
                                    {previewButtonText && (
                                        <div className="mt-2 inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-linear-to-r from-[#ea580c] to-[#f97316] text-white text-xs font-bold shadow-md shadow-orange-500/20">
                                            <span>{previewButtonText}</span>
                                            {isRtl ? <ChevronLeft className="w-3.5 h-3.5" /> : <ChevronRight className="w-3.5 h-3.5" />}
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>

                        {/* Localized Content Cards: English & Arabic Side-by-Side */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            
                            {/* English Information Card */}
                            <div className="flex flex-col gap-3.5 p-5 bg-linear-to-b from-slate-50 to-[#f8fafc] rounded-2xl border border-slate-200/70 shadow-sm" dir="ltr">
                                <div className="flex items-center justify-between pb-2.5 border-b border-slate-200/60">
                                    <div className="flex items-center gap-2">
                                        <span className="w-6 h-6 rounded-lg bg-indigo-100 text-indigo-700 text-[11px] font-black flex items-center justify-center">
                                            EN
                                        </span>
                                        <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider">
                                            {t("modals.banners.englishContent", "English Content")}
                                        </h4>
                                    </div>
                                </div>

                                <div className="flex flex-col gap-1">
                                    <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
                                        {t("modals.banners.bannerTitle", "Banner Title")}
                                    </span>
                                    <div className="p-3 bg-white rounded-xl border border-slate-200/80 text-sm font-bold text-slate-800 shadow-2xs">
                                        {enTitle}
                                    </div>
                                </div>

                                <div className="flex flex-col gap-1">
                                    <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
                                        {t("modals.banners.bannerSubtitle", "Banner Subtitle")}
                                    </span>
                                    <div className="p-3 bg-white rounded-xl border border-slate-200/80 text-xs text-slate-600 leading-relaxed min-h-13 shadow-2xs">
                                        {enSubtitle || <span className="text-slate-300 italic">{t("modals.banners.noSubtitle", "No subtitle provided")}</span>}
                                    </div>
                                </div>

                                <div className="flex flex-col gap-1">
                                    <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
                                        {t("modals.banners.buttonText", "Button Text")}
                                    </span>
                                    <div className="p-3 bg-white rounded-xl border border-slate-200/80 flex items-center justify-between shadow-2xs">
                                        <span className="text-xs font-semibold text-slate-700">
                                            {enButtonText || <span className="text-slate-300 italic">{t("modals.banners.noButtonText", "No button text")}</span>}
                                        </span>
                                    </div>
                                </div>
                            </div>

                            {/* Arabic Information Card */}
                            <div className="flex flex-col gap-3.5 p-5 bg-linear-to-b from-slate-50 to-[#f8fafc] rounded-2xl border border-slate-200/70 shadow-sm" dir="rtl">
                                <div className="flex items-center justify-between pb-2.5 border-b border-slate-200/60">
                                    <div className="flex items-center gap-2">
                                        <span className="w-6 h-6 rounded-lg bg-emerald-100 text-emerald-700 text-[11px] font-black flex items-center justify-center">
                                            AR
                                        </span>
                                        <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider">
                                            {t("modals.banners.arabicContent", "البيانات باللغة العربية")}
                                        </h4>
                                    </div>
                                </div>

                                <div className="flex flex-col gap-1">
                                    <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
                                        {t("modals.banners.bannerTitle", "عنوان البانر")}
                                    </span>
                                    <div className="p-3 bg-white rounded-xl border border-slate-200/80 text-sm font-bold text-slate-800 shadow-2xs">
                                        {arTitle}
                                    </div>
                                </div>

                                <div className="flex flex-col gap-1">
                                    <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
                                        {t("modals.banners.bannerSubtitle", "وصف البانر")}
                                    </span>
                                    <div className="p-3 bg-white rounded-xl border border-slate-200/80 text-xs text-slate-600 leading-relaxed min-h-13 shadow-2xs">
                                        {arSubtitle || <span className="text-slate-300 italic">{t("modals.banners.noSubtitle", "لم يتم إدخال وصف")}</span>}
                                    </div>
                                </div>

                                <div className="flex flex-col gap-1">
                                    <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
                                        {t("modals.banners.buttonText", "نص زر الإجراء")}
                                    </span>
                                    <div className="p-3 bg-white rounded-xl border border-slate-200/80 flex items-center justify-between shadow-2xs">
                                        <span className="text-xs font-semibold text-slate-700">
                                            {arButtonText || <span className="text-slate-300 italic">{t("modals.banners.noButtonText", "لم يتم إدخال نص الزر")}</span>}
                                        </span>
                                    </div>
                                </div>
                            </div>

                        </div>

                        {/* Configuration & Routing Info Grid */}
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                            
                            {/* Action Type */}
                            <div className="flex items-center gap-3 p-3.5 rounded-2xl bg-slate-50 border border-slate-200/60 shadow-2xs">
                                <div className="w-10 h-10 rounded-xl bg-orange-100 text-[#ea580c] flex items-center justify-center shrink-0">
                                    <MousePointerClick className="w-5 h-5" />
                                </div>
                                <div className="flex flex-col min-w-0">
                                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                                        {t("banners.actionType", "Action Type")}
                                    </span>
                                    <span className="text-xs font-bold text-slate-800 truncate">
                                        {t(`banners.actionTypes.${bannerData?.actionType || 'NONE'}`, bannerData?.actionType || 'NONE')}
                                    </span>
                                </div>
                            </div>

                            {/* Target Destination */}
                            <div className="flex items-center justify-between gap-2 p-3.5 rounded-2xl bg-slate-50 border border-slate-200/60 shadow-2xs sm:col-span-2">
                                <div className="flex items-center gap-3 min-w-0">
                                    <div className="w-10 h-10 rounded-xl bg-sky-100 text-sky-700 flex items-center justify-center shrink-0">
                                        <ExternalLink className="w-5 h-5" />
                                    </div>
                                    <div className="flex flex-col min-w-0">
                                        <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                                            {t("modals.banners.targetIdentifier", "Target Identifier")}
                                        </span>
                                        <span className="text-xs font-semibold text-slate-700 truncate" title={bannerData?.targetId || 'None'}>
                                            {bannerData?.targetId || <span className="text-slate-400 italic">{t("modals.banners.noTarget", "No target specified")}</span>}
                                        </span>
                                    </div>
                                </div>
                                {bannerData?.targetId && (
                                    <button
                                        type="button"
                                        onClick={handleCopy}
                                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white hover:bg-slate-100 text-slate-600 border border-slate-200 text-xs font-semibold transition-colors cursor-pointer shrink-0"
                                        title={t("modals.banners.copyTargetId", "Copy Target ID")}
                                    >
                                        {copiedTarget ? (
                                            <>
                                                <Check className="w-3.5 h-3.5 text-emerald-600" />
                                                <span className="text-emerald-600 font-bold">{t("modals.banners.copied", "Copied")}</span>
                                            </>
                                        ) : (
                                            <>
                                                <Copy className="w-3.5 h-3.5" />
                                                <span>{t("modals.banners.copy", "Copy")}</span>
                                            </>
                                        )}
                                    </button>
                                )}
                            </div>

                        </div>

                        {/* Metadata: Dates */}
                        {(bannerData?.createdAt || bannerData?.updatedAt) && (
                            <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 bg-slate-50/70 rounded-2xl border border-slate-200/50 text-[11px] text-slate-500">
                                {bannerData?.createdAt && (
                                    <div className="flex items-center gap-2">
                                        <Calendar className="w-3.5 h-3.5 text-slate-400" />
                                        <span>{t("modals.banners.created", "Created:")} <strong className="text-slate-700 font-semibold">{new Date(bannerData.createdAt).toLocaleDateString(isRtl ? 'ar-EG' : 'en-US')}</strong></span>
                                    </div>
                                )}
                                {bannerData?.updatedAt && (
                                    <div className="flex items-center gap-2">
                                        <Clock className="w-3.5 h-3.5 text-slate-400" />
                                        <span>{t("modals.banners.updated", "Updated:")} <strong className="text-slate-700 font-semibold">{new Date(bannerData.updatedAt).toLocaleDateString(isRtl ? 'ar-EG' : 'en-US')}</strong></span>
                                    </div>
                                )}
                            </div>
                        )}

                    </div>
                )}

                {/* Footer Action */}
                <div className="flex items-center justify-end px-6 py-4 border-t border-slate-100 bg-white shrink-0">
                    <button
                        type="button"
                        onClick={handleClose}
                        className="px-6 py-2.5 rounded-xl text-xs font-bold bg-primary hover:bg-[#11314a] text-white transition-all shadow-sm hover:shadow cursor-pointer"
                    >
                        {t("common.close", "Close")}
                    </button>
                </div>
            </div>
        </div>
    );
}
