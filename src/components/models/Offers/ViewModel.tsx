import { Calendar, Users, X, Activity, XCircle, Clock, Tag, Percent, Power, Loader2 } from "lucide-react";
import { useState, useEffect } from "react";
import { message } from "antd";
import { useTranslation } from "react-i18next";
import type { Offer } from "../../../types/offers";
import { useUpdateStatus } from "../../../features/admin/hooks/useOffers";

interface ViewModalProps {
    isOpen: boolean;
    onClose: () => void;
    offers: Offer | null;
    isLoading: boolean;
}

export default function ViewModal({ isOpen, onClose, offers, isLoading }: ViewModalProps) {
    const { t, i18n } = useTranslation();
    const isRtl = i18n.language === 'ar';
    const { mutate: updateStatus, isPending } = useUpdateStatus();
    const [currentStatus, setCurrentStatus] = useState<string>(offers?.status || 'INACTIVE');

    useEffect(() => {
        if (offers?.status) {
            setCurrentStatus(offers.status);
        }
    }, [offers?.status]);

    if (!isOpen) return null;

    const getStatusIconInfo = (status: string) => {
        switch (status?.toLowerCase()) {
            case 'active':
                return { Icon: Activity, bg: 'bg-emerald-50', text: 'text-emerald-500', label: t('offers.statusActive', 'Active') };
            case 'inactive':
                return { Icon: XCircle, bg: 'bg-red-50', text: 'text-red-500', label: t('offers.statusInactive', 'Inactive') };
            case 'scheduled':
                return { Icon: Clock, bg: 'bg-orange-50', text: 'text-orange-500', label: t('offers.statusScheduled', 'Scheduled') };
            case 'expired':
                return { Icon: XCircle, bg: 'bg-gray-100', text: 'text-gray-400', label: t('offers.statusExpired', 'Expired') };
            default:
                return { Icon: Activity, bg: 'bg-[#F4F7FA]', text: 'text-[#8b9ab0]', label: status || '—' };
        }
    };

    const getStatusBadge = (status: string) => {
        switch (status?.toLowerCase()) {
            case 'active': return 'bg-[#e2f5ed] text-[#1aa06d] border border-[#1aa06d]/20';
            case 'inactive': return 'bg-[#f4f7fa] text-[#8b9ab0] border border-[#8b9ab0]/20';
            case 'scheduled': return 'bg-[#fff8e6] text-[#f2a71b] border border-[#f2a71b]/20';
            case 'expired': return 'bg-red-50 text-red-600 border border-red-200';
            default: return 'bg-gray-100 text-gray-600 border border-gray-200';
        }
    };

    const formatDiscount = (offerType: string, discount: string) => {
        if (offerType === 'PERCENTAGE') return `${discount}%`;
        if (offerType === 'FIXED') return `$${discount}`;
        return discount;
    };

    const formatDate = (dateStr: string) => {
        try {
            return new Date(dateStr).toLocaleDateString(isRtl ? 'ar-EG' : 'en-US', {
                year: 'numeric', month: 'short', day: 'numeric'
            });
        } catch {
            return dateStr;
        }
    };

    const name = offers?.translations?.find((tr) => tr.locale === (isRtl ? 'ar' : 'en'))?.name
        ?? offers?.translations?.[0]?.name
        ?? '—';

    const description = offers?.translations?.find((tr) => tr.locale === (isRtl ? 'ar' : 'en'))?.offerDesc
        ?? offers?.translations?.[0]?.offerDesc
        ?? '—';

    const activeStatus = currentStatus || offers?.status || 'INACTIVE';
    const isActive = activeStatus.toUpperCase() === 'ACTIVE';
    const { Icon, bg, text, label } = getStatusIconInfo(activeStatus);

    const handleToggle = () => {
        if (!offers?.id || isPending) return;
        const newStatus = isActive ? 'INACTIVE' : 'ACTIVE';
        setCurrentStatus(newStatus);

        updateStatus(
            { offerId: offers.id, payload: { status: newStatus } },
            {
                onSuccess: () => {
                    message.success(t('common.success', 'Operation completed successfully'));
                },
                onError: (error: any) => {
                    setCurrentStatus(offers?.status || (isActive ? 'ACTIVE' : 'INACTIVE'));
                    const errorMsg = error?.response?.data?.message || error?.message || t('common.error', 'Something went wrong');
                    message.error(errorMsg);
                }
            }
        );
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <div
                className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-40 transition-opacity"
                onClick={onClose}
            />

            {/* Modal Content */}
            <div className="relative z-50 bg-white rounded-2xl shadow-xl w-full max-w-2xl mx-4 max-h-[90vh] flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-200">
                {/* Header */}
                <div className="flex items-start justify-between p-5 border-b border-slate-100 shrink-0">
                    <div className="flex items-center gap-3">
                        <div>
                            <h2 className="text-[16px] font-bold text-slate-900">{t('offers.viewTitle', 'Offer Details')}</h2>
                            <p className="text-[13px] font-medium text-slate-500">{t('offers.viewSubtitle', 'View offer information below.')}</p>
                        </div>
                    </div>
                    <button
                        type="button"
                        onClick={onClose}
                        className="text-slate-400 hover:text-red-600 transition-colors p-1.5 rounded-lg hover:bg-slate-100 cursor-pointer"
                    >
                        <X className="w-5 h-5" />
                    </button>
                </div>

                <div className="flex flex-col flex-1 min-h-0 overflow-hidden">
                    <div className="flex-1 overflow-y-auto p-6 space-y-5 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] scrollbar-none">

                        {isLoading && !offers ? (
                            /* Loading Skeleton */
                            <div className="space-y-4 animate-pulse">
                                <div className="bg-[#EEF4F9] rounded-2xl p-6 h-24" />
                                <div className="grid grid-cols-2 gap-4">
                                    {[...Array(4)].map((_, i) => (
                                        <div key={i} className="bg-gray-100 rounded-2xl h-20" />
                                    ))}
                                    <div className="col-span-2 bg-gray-100 rounded-2xl h-20" />
                                </div>
                            </div>
                        ) : offers ? (
                            <>
                                {/* Top Details Card */}
                                <div className="bg-[#EEF4F9] rounded-2xl p-6 flex flex-col sm:flex-row items-start justify-between gap-4">
                                    <div className="flex flex-col gap-1">
                                        <h3 className="text-lg font-bold text-[#1a1a2e]">{name}</h3>
                                        <span className="text-xs text-[#8b9ab0]">
                                            {formatDate(offers.startDate)} — {formatDate(offers.endDate)}
                                        </span>
                                    </div>
                                    <span className={`px-3 py-1 rounded-full text-xs font-semibold shrink-0 transition-colors ${getStatusBadge(activeStatus)}`}>
                                        {label}
                                    </span>
                                </div>

                                {/* Stats Grid */}
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    {/* Start Date */}
                                    <div className="bg-white border border-gray-100 rounded-2xl p-4 flex items-center gap-4 shadow-sm">
                                        <div className="w-10 h-10 rounded-full bg-sky-50 flex items-center justify-center text-sky-500 shrink-0">
                                            <Calendar className="w-5 h-5" />
                                        </div>
                                        <div>
                                            <p className="text-[11px] font-semibold text-[#8b9ab0] uppercase tracking-wider mb-0.5">{t('offers.startDate', 'Start Date')}</p>
                                            <p className="text-[14px] font-bold text-[#1a1a2e]">{formatDate(offers.startDate)}</p>
                                        </div>
                                    </div>

                                    {/* End Date */}
                                    <div className="bg-white border border-gray-100 rounded-2xl p-4 flex items-center gap-4 shadow-sm">
                                        <div className="w-10 h-10 rounded-full bg-sky-50 flex items-center justify-center shrink-0">
                                            <Calendar className="w-5 h-5 text-red-400" />
                                        </div>
                                        <div>
                                            <p className="text-[11px] font-semibold text-[#8b9ab0] uppercase tracking-wider mb-0.5">{t('offers.endDate', 'End Date')}</p>
                                            <p className="text-[14px] font-bold text-[#1a1a2e]">{formatDate(offers.endDate)}</p>
                                        </div>
                                    </div>

                                    {/* Target */}
                                    <div className="bg-white border border-gray-100 rounded-2xl p-4 flex items-center gap-4 shadow-sm">
                                        <div className="w-10 h-10 rounded-full bg-indigo-50 flex items-center justify-center text-indigo-500 shrink-0">
                                            <Users className="w-5 h-5" />
                                        </div>
                                        <div>
                                            <p className="text-[11px] font-semibold text-[#8b9ab0] uppercase tracking-wider mb-0.5">{t('offers.target', 'Target')}</p>
                                            <p className="text-[14px] font-bold text-[#1a1a2e]">{offers.target}</p>
                                        </div>
                                    </div>

                                    {/* Status with Toggle */}
                                    <div className="bg-white border border-gray-100 rounded-2xl p-4 flex items-center gap-4 shadow-sm">
                                        <div className={`w-10 h-10 rounded-full ${bg} flex items-center justify-center ${text} shrink-0 transition-colors`}>
                                            <Icon className="w-5 h-5" />
                                        </div>
                                        <div className="flex-1">
                                            <p className="text-[11px] font-semibold text-[#8b9ab0] uppercase tracking-wider mb-0.5">{t('common.status', 'Status')}</p>
                                            <div className="flex items-center gap-2">
                                                <p className="text-[14px] font-bold text-[#1a1a2e]">{label}</p>
                                                <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold ${getStatusBadge(activeStatus)}`}>
                                                    {isActive ? t('offers.statusActive', 'Active') : t('offers.statusInactive', 'Inactive')}
                                                </span>
                                            </div>
                                        </div>
                                        {/* Toggle Switch */}
                                        <button
                                            type="button"
                                            role="switch"
                                            aria-checked={isActive}
                                            onClick={handleToggle}
                                            disabled={!offers?.id || isPending}
                                            title={isActive ? t('offers.clickToDeactivate', 'Click to deactivate') : t('offers.clickToActivate', 'Click to activate')}
                                            className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors duration-300 focus:outline-none cursor-pointer ${
                                                isActive ? 'bg-emerald-500' : 'bg-slate-300'
                                            } ${isPending ? 'opacity-70 cursor-wait' : ''}`}
                                        >
                                            <span
                                                className={`flex items-center justify-center h-4 w-4 rounded-full bg-white shadow-sm transition-transform duration-300 ${
                                                    isActive ? (isRtl ? '-translate-x-6' : 'translate-x-6') : (isRtl ? '-translate-x-1' : 'translate-x-1')
                                                }`}
                                            >
                                                {isPending && <Loader2 className="w-2.5 h-2.5 text-slate-500 animate-spin" />}
                                            </span>
                                        </button>
                                    </div>

                                    {/* Offer Type */}
                                    <div className="bg-white border border-gray-100 rounded-2xl p-4 flex items-center gap-4 shadow-sm">
                                        <div className="w-10 h-10 rounded-full bg-purple-50 flex items-center justify-center text-purple-500 shrink-0">
                                            <Tag className="w-5 h-5" />
                                        </div>
                                        <div>
                                            <p className="text-[11px] font-semibold text-[#8b9ab0] uppercase tracking-wider mb-0.5">{t('offers.offerType', 'Offer Type')}</p>
                                            <p className="text-[14px] font-bold text-[#1a1a2e] capitalize">{offers.offerType?.toLowerCase() ?? '—'}</p>
                                        </div>
                                    </div>

                                    {/* Discount */}
                                    <div className="bg-white border border-gray-100 rounded-2xl p-4 flex items-center gap-4 shadow-sm">
                                        <div className="w-10 h-10 rounded-full bg-emerald-50 flex items-center justify-center text-emerald-500 shrink-0">
                                            <Percent className="w-5 h-5" />
                                        </div>
                                        <div>
                                            <p className="text-[11px] font-semibold text-[#8b9ab0] uppercase tracking-wider mb-0.5">{t('offers.discount', 'Discount')}</p>
                                            <p className="text-[14px] font-bold text-[#1a1a2e]">{formatDiscount(offers.offerType ?? '', offers.discount ?? '—')}</p>
                                        </div>
                                    </div>

                                    {/* Description */}
                                    {description !== '—' && (
                                        <div className="col-span-2 bg-white border border-gray-100 rounded-2xl p-4 shadow-sm">
                                            <p className="text-[11px] font-semibold text-[#8b9ab0] uppercase tracking-wider mb-1.5">{t('common.description', 'Description')}</p>
                                            <p className="text-[14px] text-[#1a1a2e] leading-relaxed">{description}</p>
                                        </div>
                                    )}
                                </div>
                            </>
                        ) : (
                            <p className="text-center text-[#8b9ab0] py-8">{t('offers.noOfferData', 'No offer data available.')}</p>
                        )}
                    </div>

                    {/* Footer */}
                    <div className="p-4 border-t border-slate-100 flex items-center justify-between bg-white mt-auto shrink-0">
                        {offers && (
                            <button
                                type="button"
                                disabled={!offers?.id || isPending}
                                onClick={handleToggle}
                                className={`inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-xl transition-colors cursor-pointer disabled:opacity-50 border ${
                                    isActive
                                        ? "bg-rose-50 hover:bg-rose-100 text-rose-700 border-rose-200"
                                        : "bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border-emerald-200"
                                }`}
                            >
                                {isPending ? (
                                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                                ) : (
                                    <Power className="w-3.5 h-3.5" />
                                )}
                                <span>{isActive ? t('offers.deactivateOffer', 'Deactivate Offer') : t('offers.activateOffer', 'Activate Offer')}</span>
                            </button>
                        )}

                        <button
                            type="button"
                            onClick={onClose}
                            className="px-6 py-2.5 text-[13px] hover:text-red-600 font-bold text-slate-600 hover:bg-slate-50 rounded-xl transition-colors border border-slate-200 cursor-pointer ms-auto"
                        >
                            {t('common.close', 'Close')}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}