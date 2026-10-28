import { X, ArrowUpDown, Loader2 } from "lucide-react";
import { useTranslation } from "react-i18next";
import { useReorderBanner } from "../../../features/admin/hooks/useBanners";
import type { Banners } from "../../../types/banners";
import { useState, useEffect } from "react";

export interface OrderModalProps {
    isOpen: boolean;
    onClose: () => void;
    banner: Banners | null;
}

export default function OrderModal({ isOpen, banner, onClose }: OrderModalProps) {
    const { t, i18n } = useTranslation();
    const isRtl = i18n.dir() === 'rtl' || i18n.language?.startsWith('ar');

    const { mutate: reorderBanner, isPending: isReordering } = useReorderBanner();
    const [order, setOrder] = useState<number>(1);

    useEffect(() => {
        if (banner && typeof banner.order === "number") {
            setOrder(banner.order);
        } else {
            setOrder(1);
        }
    }, [banner]);

    if (!isOpen || !banner) return null;

    const handleReorder = (e: React.FormEvent) => {
        e.preventDefault();
        if (!banner?.id) return;
        reorderBanner(
            { id: banner.id, order: Number(order) },
            {
                onSuccess: () => {
                    onClose();
                },
            }
        );
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4" dir={isRtl ? 'rtl' : 'ltr'}>
            {/* Backdrop */}
            <div
                className="fixed inset-0 bg-[#0f293e]/60 backdrop-blur-sm transition-opacity"
                onClick={onClose}
            />

            {/* Modal Card */}
            <div className="relative z-50 bg-white rounded-2xl w-full max-w-sm p-6 shadow-2xl flex flex-col gap-4 animate-in fade-in zoom-in-95 duration-200">
                <div className="flex items-center justify-between pb-3 border-b border-gray-100">
                    <div className="flex items-center gap-2">
                        <ArrowUpDown className="w-5 h-5 text-[#163f5f]" />
                        <h2 className="text-base font-bold text-[#163f5f]">
                            {t('modals.banners.reorderTitle', 'Reorder Banner')}
                        </h2>
                    </div>
                    <button
                        type="button"
                        onClick={onClose}
                        className="p-1 rounded-lg text-gray-400 hover:text-gray-600 transition-colors cursor-pointer"
                    >
                        <X className="w-5 h-5" />
                    </button>
                </div>

                <form onSubmit={handleReorder} className="flex flex-col gap-4">
                    <div className="flex flex-col gap-1.5">
                        <label className="text-xs font-semibold text-gray-700">
                            {t('modals.banners.newOrderNumber', 'New Order Number')}
                        </label>
                        <input
                            type="text"
                            inputMode="numeric"
                            pattern="[0-9]*"
                            value={order === 0 ? "" : order}
                            onChange={(e) => {
                                const val = e.target.value.replace(/[^0-9]/g, '');
                                setOrder(val ? Number(val) : 0);
                            }}
                            className="w-full border border-gray-200 rounded-xl px-3.5 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#163f5f]/15 focus:border-[#163f5f]"
                            placeholder={t('modals.banners.orderPlaceholder', 'Enter order number')}
                            autoFocus
                        />
                    </div>

                    <div className="flex items-center justify-end gap-3 pt-2">
                        <button
                            type="button"
                            onClick={onClose}
                            className="px-4 py-2 rounded-xl text-xs font-semibold text-gray-600 hover:bg-gray-100 transition-colors cursor-pointer"
                        >
                            {t('common.cancel', 'Cancel')}
                        </button>
                        <button
                            type="submit"
                            disabled={isReordering}
                            className="inline-flex items-center gap-2 px-5 py-2 rounded-xl text-xs font-semibold bg-[#163f5f] hover:bg-[#11314a] text-white transition-all shadow-sm cursor-pointer disabled:opacity-50"
                        >
                            {isReordering ? (
                                <>
                                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                                    <span>{t('modals.banners.savingOrder', 'Saving...')}</span>
                                </>
                            ) : (
                                <span>{t('modals.banners.saveOrder', 'Save Order')}</span>
                            )}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}