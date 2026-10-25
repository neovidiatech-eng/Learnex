import { useState, useMemo, useEffect } from 'react';
import { Edit, EyeIcon, Search, Trash, Ticket } from 'lucide-react';
import { Table } from '../../../components/ui/Table';
import { createColumnHelper } from '@tanstack/react-table';
import { useTranslation } from 'react-i18next';
import AddButton from '../../../components/ui/AddButton';
import DeleteModal from '../../../components/models/DeleteModal';
import { useCoupons, useDeleteCoupon } from '../hooks/useCoupons';
import type { Coupon } from '../../../types/coupons';
import ViewModel from '../../../components/models/Coupons/ViewModal';
import AddModal from '../../../components/models/Coupons/AddModal';
import UpdateModal from '../../../components/models/Coupons/UpdateModal';

const columnHelper = createColumnHelper<Coupon>();

const getStatusColor = (status: string) => {
    switch (status?.toUpperCase()) {
        case 'ACTIVE':
            return 'bg-[#e2f5ed] text-[#1aa06d] border border-[#1aa06d]/20 shadow-[0_2px_10px_rgba(26,160,109,0.1)]';
        case 'SCHEDULED':
            return 'bg-[#e0f2fe] text-[#0284c7] border border-[#0284c7]/20 shadow-[0_2px_10px_rgba(2,132,199,0.1)]';
        case 'EXPIRED':
            return 'bg-[#fee2e2] text-[#ef4444] border border-[#ef4444]/20';
        case 'DISABLED':
        case 'INACTIVE':
            return 'bg-[#f4f7fa] text-[#8b9ab0] border border-[#8b9ab0]/20';
        default:
            return 'bg-gray-100 text-gray-800 border border-gray-200';
    }
};

const formatDate = (dateString?: string) => {
    if (!dateString) return '-';
    try {
        return new Date(dateString).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
        });
    } catch {
        return dateString;
    }
};

const TableSkeleton = () => (
    <div className="p-5 w-full">
        <div className="animate-pulse flex flex-col gap-6">
            <div className="flex gap-4 border-b border-slate-100 pb-4 mb-4">
                <div className="h-4 bg-slate-200 rounded w-1/4"></div>
                <div className="h-4 bg-slate-200 rounded w-1/5"></div>
                <div className="h-4 bg-slate-200 rounded w-1/6"></div>
                <div className="h-4 bg-slate-200 rounded w-1/6"></div>
            </div>
            {[...Array(5)].map((_, i) => (
                <div key={i} className="flex items-center justify-between py-2">
                    <div className="h-4 bg-slate-200 rounded w-1/4"></div>
                    <div className="h-4 bg-slate-200 rounded w-1/5"></div>
                    <div className="h-4 bg-slate-200 rounded w-1/6"></div>
                    <div className="h-6 bg-slate-200 rounded-full w-16"></div>
                </div>
            ))}
        </div>
    </div>
);

function Coupons() {
    const [isViewModelOpen, setIsViewModelOpen] = useState(false);
    const [isAddModalOpen, setIsAddModalOpen] = useState(false);
    const [isUpdateModalOpen, setIsUpdateModalOpen] = useState(false);
    const [page] = useState<number>(1);
    const [limit] = useState<number>(10);
    const [searchTerm, setSearchTerm] = useState<string>('');
    const [debouncedSearch, setDebouncedSearch] = useState<string>('');

    const [selectedCoupon, setSelectedCoupon] = useState<Coupon | null>(null);
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);

    useEffect(() => {
        const timer = setTimeout(() => {
            setDebouncedSearch(searchTerm);
        }, 500);
        return () => clearTimeout(timer);
    }, [searchTerm]);

    const { data: couponsData, isLoading } = useCoupons(page, limit, debouncedSearch);
    const { mutate: deleteCouponMutation } = useDeleteCoupon();

    const coupons = couponsData?.data?.coupons ?? [];
    const totalCount = couponsData?.data?.total ?? coupons.length;

    const { t, i18n } = useTranslation();
    const isRtl = i18n.dir() === 'rtl' || i18n.language?.startsWith('ar');

    const columns = useMemo(
        () => [
            columnHelper.accessor('name', {
                header: isRtl ? 'اسم الكوبون' : 'Name',
                cell: (info) => (
                    <span className="text-[13px] font-bold text-[#1a1a2e]">{info.getValue()}</span>
                ),
            }),

            columnHelper.accessor('code', {
                header: isRtl ? 'الكود' : 'Code',
                cell: (info) => (
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#f4f7fa] border border-primary/10 text-[12px] font-mono font-bold text-primary">
                        <Ticket className="w-3 h-3 text-primary/70" />
                        {info.getValue()}
                    </span>
                ),
            }),

            columnHelper.accessor('discountType', {
                header: isRtl ? 'نوع الخصم' : 'Discount Type',
                cell: (info) => (
                    <span className="text-[13px] font-medium text-[#4a5568]">
                        {info.getValue() === 'PERCENTAGE'
                            ? (isRtl ? 'نسبة مئوية (%)' : 'Percentage (%)')
                            : info.getValue() === 'FIXED'
                            ? (isRtl ? 'مبلغ ثابت' : 'Fixed Amount')
                            : info.getValue()}
                    </span>
                ),
            }),

            columnHelper.accessor('discountValue', {
                header: isRtl ? 'قيمة الخصم' : 'Discount Value',
                cell: (info) => {
                    const type = info.row.original.discountType;
                    const value = info.getValue();
                    return (
                        <span className="text-[13px] font-semibold text-[#1a1a2e]">
                            {type === 'PERCENTAGE' ? `${value}%` : `$${value}`}
                        </span>
                    );
                },
            }),

            columnHelper.accessor('status', {
                header: t('common.status'),
                cell: (info) => {
                    const status = info.getValue();
                    const statusLabels: Record<string, string> = {
                        ACTIVE: t('status.active'),
                        SCHEDULED: isRtl ? 'مجدول' : 'Scheduled',
                        EXPIRED: isRtl ? 'منتهي الصلاحية' : 'Expired',
                        DISABLED: isRtl ? 'معطل' : 'Disabled',
                        INACTIVE: t('status.inactive'),
                    };
                    return (
                        <div className="flex items-center">
                            <span
                                className={`px-3 py-1 rounded-full text-[11.5px] font-bold tracking-wide uppercase ${getStatusColor(
                                    status
                                )}`}
                            >
                                {statusLabels[status?.toUpperCase()] || status}
                            </span>
                        </div>
                    );
                },
            }),

            columnHelper.accessor('startDate', {
                header: isRtl ? 'تاريخ البدء' : 'Starting Day',
                cell: (info) => (
                    <span className="text-[13px] font-medium text-[#4a5568]">
                        {formatDate(info.getValue())}
                    </span>
                ),
            }),

            columnHelper.accessor('expirationDate', {
                header: isRtl ? 'تاريخ الانتهاء' : 'Expiration Date',
                cell: (info) => (
                    <span className="text-[13px] font-medium text-[#4a5568]">
                        {formatDate(info.getValue())}
                    </span>
                ),
            }),

            columnHelper.accessor('usageLimit', {
                header: isRtl ? 'حد الاستخدام' : 'Usage Limit',
                cell: (info) => (
                    <span className="text-[13px] font-medium text-[#4a5568]">
                        {info.getValue() ?? '-'}
                    </span>
                ),
            }),

            columnHelper.accessor('usedCount', {
                header: isRtl ? 'مرات الاستخدام' : 'Used Count',
                cell: (info) => (
                    <span className="text-[13px] font-medium text-[#4a5568]">
                        {info.getValue() ?? 0}
                    </span>
                ),
            }),

            columnHelper.display({
                id: 'actions',
                header: t('common.actions'),
                cell: (info) => (
                    <div className="flex items-center gap-3 text-[#b0c0d0]">
                        <button
                            className="hover:text-primary transition-colors cursor-pointer"
                            aria-label={t('common.view')}
                            title={t('common.view')}
                            onClick={() => {
                                setSelectedCoupon(info.row.original);
                                setIsViewModelOpen(true);
                            }}
                        >
                            <EyeIcon className="w-4 h-4" />
                        </button>
                        <button
                            className="hover:text-primary transition-colors cursor-pointer"
                            aria-label={t('common.edit')}
                            title={t('common.edit')}
                            onClick={() => {
                                setSelectedCoupon(info.row.original);
                                setIsUpdateModalOpen(true);
                            }}
                        >
                            <Edit className="w-4 h-4" />
                        </button>
                        <button
                            className="hover:text-red-500 transition-colors cursor-pointer"
                            aria-label={t('common.delete')}
                            title={t('common.delete')}
                            onClick={() => {
                                setSelectedCoupon(info.row.original);
                                setIsDeleteModalOpen(true);
                            }}
                        >
                            <Trash className="w-4 h-4" />
                        </button>
                    </div>
                ),
            }),
        ],
        [t, isRtl]
    );

    return (
        <div className="flex flex-col gap-6 max-w-350 w-full animate-in fade-in duration-500">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                    <h1 className="page-title">{t('coupons.title')}</h1>
                    <p className="text-[#8b9ab0] text-[14px] font-medium m-0">
                        {isRtl ? `تم العثور على ${totalCount} كوبون` : `${totalCount} coupons found`}
                    </p>
                </div>
                <AddButton onClick={() => setIsAddModalOpen(true)}>{t('coupons.addCoupon')}</AddButton>
            </div>

            {/* Table Container */}
            <div className="flex flex-col bg-white rounded-xl border border-primary/10 shadow-[0_4px_20px_rgba(22,63,95,0.03)] mt-2">
                {/* Toolbar */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between p-4 gap-4 border-b border-primary/10">
                    <div className="relative w-full sm:max-w-200">
                        <Search className={`w-4 h-4 text-[#8b9ab0] absolute top-1/2 -translate-y-1/2 ${isRtl ? 'right-3' : 'left-3'}`} />
                        <input
                            type="text"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            placeholder={isRtl ? 'البحث عن الكوبونات بالاسم أو الكود...' : 'Search coupons by name or code...'}
                            className={`w-full h-10 bg-[#f8fafc] border border-primary/10 rounded-lg outline-none text-[13px] text-[#1a1a2e] ${isRtl ? 'pr-9 pl-4' : 'pl-9 pr-4'} focus:border-primary/30 focus:bg-white transition-colors`}
                        />
                    </div>
                </div>

                {/* Table */}
                {isLoading ? (
                    <TableSkeleton />
                ) : (
                    <Table
                        data={coupons}
                        columns={columns as any}
                        pagination={true}
                        pageSize={limit}
                        className="border-none shadow-none rounded-none"
                    />
                )}
            </div>

            {/* Delete Confirmation Modal */}
            <DeleteModal
                isOpen={isDeleteModalOpen}
                onClose={() => {
                    setIsDeleteModalOpen(false);
                    setSelectedCoupon(null);
                }}
                name={selectedCoupon?.name || selectedCoupon?.code || ''}
                onDelete={() => {
                    if (selectedCoupon?.id) {
                        deleteCouponMutation(selectedCoupon.id);
                    }
                    setIsDeleteModalOpen(false);
                    setSelectedCoupon(null);
                }}
            />

            <ViewModel
                isOpen={isViewModelOpen}
                onClose={() => {
                    setIsViewModelOpen(false);
                    setSelectedCoupon(null);
                }}
                coupon={selectedCoupon}
            />

            <AddModal
                isOpen={isAddModalOpen}
                onClose={() => setIsAddModalOpen(false)}
            />

            <UpdateModal
                isOpen={isUpdateModalOpen}
                onClose={() => {
                    setIsUpdateModalOpen(false);
                    setSelectedCoupon(null);
                }}
                coupon={selectedCoupon}
            />

        </div>
    );
}

export default Coupons;