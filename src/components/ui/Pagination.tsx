import React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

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

export default function Pagination({ pagination, page, setPage, itemName = "categories", className }: PaginationProps) {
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

    return (
        <div className={`flex items-center justify-end gap-3 ${className !== undefined ? className : "mt-4 w-full"}`}>
            {/* Range & Total Text */}
            <p className="text-xs text-[#8b9ab0] font-medium">
                Showing <span className="font-semibold text-[#163f5f]">{startItem}–{endItem}</span> of{" "}
                <span className="font-semibold text-[#163f5f]">{totalItems}</span> {itemName}
            </p>

            {/* Controls: Prev Arrow - Page Square - Next Arrow */}
            <div className="flex items-center gap-1.5">
                <button
                    type="button"
                    onClick={() => setPage((prev) => Math.max(prev - 1, 1))}
                    disabled={!hasPrev}
                    aria-label="Previous page"
                    className="flex items-center justify-center w-8 h-8 rounded-lg text-[#163f5f] bg-white hover:bg-[#163f5f]/10 border border-slate-200/80 shadow-xs disabled:opacity-30 disabled:pointer-events-none transition-all duration-150 cursor-pointer"
                >
                    <ChevronLeft className="w-4 h-4" />
                </button>

                <div className="w-8 h-8 flex items-center justify-center text-xs font-bold rounded-lg bg-[#163f5f] text-white shadow-sm select-none">
                    {currentPage}
                </div>

                <button
                    type="button"
                    onClick={() => setPage((prev) => Math.min(prev + 1, totalPages))}
                    disabled={!hasNext}
                    aria-label="Next page"
                    className="flex items-center justify-center w-8 h-8 rounded-lg text-[#163f5f] bg-white hover:bg-[#163f5f]/10 border border-slate-200/80 shadow-xs disabled:opacity-30 disabled:pointer-events-none transition-all duration-150 cursor-pointer"
                >
                    <ChevronRight className="w-4 h-4" />
                </button>
            </div>
        </div>
    );
}
