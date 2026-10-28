import { useState, useEffect, useRef } from 'react';
import { Search, Loader2 } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import AddButton from '../../../../components/ui/AddButton';
import { useGetInfiniteBanners, useDeleteBanner, useUpdateStatus } from '../../hooks/useBanners';
import { BannerCard } from './BannersCard';
import AddBannerModal from '../../../../components/models/Banners/AddBannerModal';
import ViewBannerModal from '../../../../components/models/Banners/ViewBannerModal';
import DeleteModal from '../../../../components/models/DeleteModal';
import OrderModal from '../../../../components/models/Banners/OrderModal';
import type { Banners } from '../../../../types/banners';

export default function BannersPage() {
    const { t, i18n } = useTranslation();
    const isRtl = i18n.dir() === 'rtl' || i18n.language?.startsWith('ar');
    const currentLang = i18n.language?.split('-')[0] || 'en';

    const limit = 5;
    const [searchTerm, setSearchTerm] = useState<string>('');
    const [debouncedSearch, setDebouncedSearch] = useState<string>('');
    const [statusFilter, setStatusFilter] = useState<'all' | 'active' | 'inactive'>('all');
    const [isAddModalOpen, setIsAddModalOpen] = useState(false);
    const [bannerToEdit, setBannerToEdit] = useState<Banners | null>(null);
    const [isViewModalOpen, setIsViewModalOpen] = useState(false);
    const [bannerToView, setBannerToView] = useState<Banners | null>(null);
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
    const [bannerToDelete, setBannerToDelete] = useState<Banners | null>(null);
    const [isOrderModalOpen, setIsOrderModalOpen] = useState(false);
    const [bannerToOrder, setBannerToOrder] = useState<Banners | null>(null);

    const { mutate: deleteBannerMutation } = useDeleteBanner();
    const { mutate: updateStatusMutation } = useUpdateStatus();

    const observerRef = useRef<HTMLDivElement | null>(null);

    useEffect(() => {
        const timer = setTimeout(() => {
            setDebouncedSearch(searchTerm);
        }, 400);
        return () => clearTimeout(timer);
    }, [searchTerm]);

    const {
        data,
        fetchNextPage,
        hasNextPage,
        isFetchingNextPage,
        isLoading,
    } = useGetInfiniteBanners({
        limit,
        search: debouncedSearch,
        locale: '',
        isActive: statusFilter === 'all' ? undefined : statusFilter === 'active',
    });

    const banners = data?.pages.flatMap((page) => page.data?.banners ?? []) ?? [];

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                if (entries[0].isIntersecting && hasNextPage && !isFetchingNextPage) {
                    fetchNextPage();
                }
            },
            { threshold: 0.1 }
        );

        const current = observerRef.current;
        if (current) {
            observer.observe(current);
        }

        return () => {
            if (current) {
                observer.unobserve(current);
            }
        };
    }, [hasNextPage, isFetchingNextPage, fetchNextPage]);

    return (
        <div className="flex flex-col gap-6 w-full animate-in fade-in duration-500">
            {/* Header: Title, Subtitle & Add Button */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                    <h1 className="text-2xl font-bold text-[#163f5f] tracking-tight">
                        {t('banners.title', 'Banners')}
                    </h1>
                    <p className="text-[#8b9ab0] text-[14px] font-medium m-0">
                        {t('banners.subtitle', 'Manage advertising, discount banners, and home hero sliders.')}
                    </p>
                </div>
                <AddButton onClick={() => {
                    setBannerToEdit(null);
                    setIsAddModalOpen(true);
                }}>
                    {t('banners.addBanner', 'Add New Banner')}
                </AddButton>
            </div>

            {/* Filter & Search Bar */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-3 rounded-2xl border border-gray-200/70 shadow-xs">
                {/* Search */}
                <div className="relative flex-1 max-w-md">
                    <Search className={`w-4 h-4 absolute top-1/2 -translate-y-1/2 text-slate-400 ${isRtl ? 'right-3' : 'left-3'}`} />
                    <input
                        type="text"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        placeholder={t('banners.searchPlaceholder', 'Search banners by title or target...')}
                        className={`w-full ${isRtl ? 'pr-9 pl-4' : 'pl-9 pr-4'} py-2 bg-[#f4f7fa] border border-gray-200/80 rounded-xl text-xs text-[#163f5f] placeholder-[#8b9ab0] focus:outline-none focus:ring-2 focus:ring-[#163f5f]/15 focus:border-[#163f5f] transition-all`}
                    />
                </div>

                {/* Status Filter Tabs */}
                <div className="flex items-center gap-1.5 p-1 bg-[#f4f7fa] border border-gray-200/60 rounded-xl w-fit">
                    {(['all', 'active', 'inactive'] as const).map((status) => (
                        <button
                            key={status}
                            type="button"
                            onClick={() => setStatusFilter(status)}
                            className={`px-3.5 py-1.5 rounded-lg text-xs font-bold capitalize transition-all cursor-pointer ${statusFilter === status
                                ? 'bg-white text-[#163f5f] shadow-xs'
                                : 'text-[#8b9ab0] hover:text-[#163f5f]'
                                }`}
                        >
                            {status === 'all'
                                ? t('common.all', 'All')
                                : status === 'active'
                                    ? t('common.active', 'Active')
                                    : t('common.inactive', 'Inactive')}
                        </button>
                    ))}
                </div>
            </div>

            {/* Banners Cards List (One Card per Row) with Infinite Scroll */}
            <div className="flex flex-col gap-4">
                {isLoading ? (
                    <div className="flex flex-col items-center justify-center py-16 gap-3">
                        <Loader2 className="w-8 h-8 animate-spin text-[#ea580c]" />
                        <span className="text-xs text-[#8b9ab0]">{t('banners.loadingBanners', 'Loading banners...')}</span>
                    </div>
                ) : banners.length > 0 ? (
                    <>
                        {banners.map((banner) => (
                            <BannerCard
                                key={banner.id}
                                banner={banner}
                                onView={(b) => {
                                    setBannerToView(b);
                                    setIsViewModalOpen(true);
                                }}
                                onEdit={(b) => {
                                    setBannerToEdit(b);
                                    setIsAddModalOpen(true);
                                }}
                                onDelete={(b) => {
                                    setBannerToDelete(b);
                                    setIsDeleteModalOpen(true);
                                }}
                                onToggleStatus={(b) => {
                                    updateStatusMutation({ id: b.id, isActive: !b.isActive });
                                }}
                                onOrder={(b) => {
                                    setBannerToOrder(b);
                                    setIsOrderModalOpen(true);
                                }}
                            />
                        ))}

                        {/* Sentinel element observed for auto-loading next page */}
                        <div ref={observerRef} className="h-6 w-full" />

                        {/* Loader when fetching next page */}
                        {isFetchingNextPage && (
                            <div className="flex items-center justify-center py-4 gap-2 text-xs font-medium text-[#8b9ab0]">
                                <Loader2 className="w-4 h-4 animate-spin text-[#ea580c]" />
                                <span>{t('banners.loadingMore', 'Loading more banners...')}</span>
                            </div>
                        )}

                        {/* End of list message */}
                        {!hasNextPage && banners.length > 5 && (
                            <p className="text-center text-xs text-[#8b9ab0] py-4">
                                {t('banners.endOfList', 'You have reached the end of all banners')}
                            </p>
                        )}
                    </>
                ) : (
                    <div className="text-center py-16 bg-white rounded-2xl border border-gray-200/60">
                        <p className="text-sm font-medium text-gray-500">{t('banners.noBanners', 'No banners found')}</p>
                    </div>
                )}
            </div>
            <AddBannerModal
                isOpen={isAddModalOpen}
                bannerToEdit={bannerToEdit}
                onClose={() => {
                    setIsAddModalOpen(false);
                    setBannerToEdit(null);
                }}
            />
            <ViewBannerModal
                isOpen={isViewModalOpen}
                banner={bannerToView}
                bannerId={bannerToView?.id}
                onClose={() => {
                    setIsViewModalOpen(false);
                    setBannerToView(null);
                }}
            />
            <DeleteModal
                isOpen={isDeleteModalOpen}
                onClose={() => {
                    setIsDeleteModalOpen(false);
                    setBannerToDelete(null);
                }}
                name={
                    bannerToDelete?.translations?.find((t) => t.locale === currentLang)?.title ||
                    bannerToDelete?.translations?.[0]?.title ||
                    t('banners.card.untitled', 'Banner')
                }
                onDelete={() => {
                    if (bannerToDelete?.id) {
                        deleteBannerMutation(bannerToDelete.id);
                    }
                    setIsDeleteModalOpen(false);
                    setBannerToDelete(null);
                }}
            />
            <OrderModal
                isOpen={isOrderModalOpen}
                banner={bannerToOrder}
                onClose={() => {
                    setIsOrderModalOpen(false);
                    setBannerToOrder(null);
                }}
            />
        </div>
    );
}
