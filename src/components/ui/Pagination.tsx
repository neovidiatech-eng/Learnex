import React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useTranslation } from "react-i18next";

export interface PaginationData {
    page?: number;
    totalPages?: number;
    totalItems?: number;
    hasNextPage?: boolean;
    limit?: number;
}

export interface PaginationProps {
    pagination?: PaginationData | null;
    page: number;
    setPage: React.Dispatch<React.SetStateAction<number>> | ((page: number | ((prev: number) => number)) => void);
    itemName?: string;
    className?: string;
}

export default function Pagination({ pagination, page, setPage, itemName, className }: PaginationProps) {
    const { t, i18n } = useTranslation();
    const isRtl = i18n.dir() === 'rtl' || i18n.language?.startsWith('ar');

    if (!pagination) {
        return null;
    }

    const totalPages = Math.max(pagination.totalPages || 1, 1);
    const currentPage = pagination.page ?? page;
    const totalItems = pagination.totalItems ?? 0;
    const limit = pagination.limit || 10;

    const startItem = totalItems === 0 ? 0 : (currentPage - 1) * limit + 1;
    const endItem = Math.min(currentPage * limit, totalItems);

    const hasPrev = currentPage > 1;
    const hasNext = pagination.hasNextPage !== undefined ? pagination.hasNextPage : currentPage < totalPages;

    const resolvedItemName = itemName || t('common.total');

    return (
        <div className={`flex items-center justify-end gap-3 ${className !== undefined ? className : "mt-4 w-full"}`}>
            {/* Range & Total Text */}
            <p className="text-xs text-[#8b9ab0] font-medium">
                {t('common.showing')} <span className="font-semibold text-primary">{startItem}–{endItem}</span> {t('common.of')}{" "}
                <span className="font-semibold text-primary">{totalItems}</span> {resolvedItemName}
            </p>

            {/* Controls */}
            <div className="flex items-center gap-1.5">
                <button
                    type="button"
                    onClick={() => setPage((prev) => Math.max(prev - 1, 1))}
                    disabled={!hasPrev}
                    aria-label={t('pagination.previous')}
                    title={t('pagination.previous')}
                    className="flex items-center justify-center w-8 h-8 rounded-lg text-primary bg-white hover:bg-primary/10 border border-slate-200/80 shadow-xs disabled:opacity-30 disabled:pointer-events-none transition-all duration-150 cursor-pointer"
                >
                    {isRtl ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
                </button>

                <div className="w-8 h-8 flex items-center justify-center text-xs font-bold rounded-lg bg-primary text-white shadow-sm select-none">
                    {currentPage}
                </div>

                <button
                    type="button"
                    onClick={() => setPage((prev) => Math.min(prev + 1, totalPages))}
                    disabled={!hasNext}
                    aria-label={t('pagination.next')}
                    title={t('pagination.next')}
                    className="flex items-center justify-center w-8 h-8 rounded-lg text-primary bg-white hover:bg-primary/10 border border-slate-200/80 shadow-xs disabled:opacity-30 disabled:pointer-events-none transition-all duration-150 cursor-pointer"
                >
                    {isRtl ? <ChevronLeft className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
                </button>
            </div>
        </div>
    );
}
