import { Check, CheckCircle, ChevronDown, CreditCard, DollarSign, EyeIcon, Search, X, XCircle, Loader2 } from "lucide-react";
import { Table } from "../../../../../components/ui/Table";
import type { RequestCardProps } from "../../../components/RequestCard";
import { createColumnHelper } from "@tanstack/react-table";
import RequestCard from "../../../components/RequestCard";
import { useEffect, useMemo, useState } from "react";
import ViewModal, { type RequestData } from "../../../../../components/models/Requests/ViewModal";
import ApproveModal from "../../../../../components/models/Requests/ApproveModal";
import RejectModal from "../../../../../components/models/Requests/RejectModal";
import { useRequests, useStatsRequests, useApproveRequest, useRejectRequest } from "../../../hooks/useRequests";
import type { RequestItem } from "../../../../../types/requests";

const getInitials = (name: string) => {
    return name.split(' ').filter(n => !n.includes('.')).map(n => n[0]).join('').toUpperCase().slice(0, 2);
};

const getStatusColor = (status?: string) => {
    switch (status?.toUpperCase()) {
        case 'APPROVED': return 'bg-[#f4f7fa] text-[#1aa06d] border border-[#1aa06d]/20';
        case 'REJECTED': return 'bg-[#f4f7fa] text-[#e53935] border border-[#e53935]/20';
        case 'PENDING': return 'bg-[#fff8e6] text-[#f2a71b] border border-[#f2a71b]/20 shadow-[0_2px_10px_rgba(242,167,27,0.1)]';
        default: return 'bg-gray-100 text-gray-800 border border-gray-200';
    }
};

import { useTranslation } from "react-i18next";

const columnHelper = createColumnHelper<RequestItem>();

export default function WithdrawRequests() {
    const { t, i18n } = useTranslation();
    const [page, setPage] = useState<number>(1);
    const [limit] = useState<number>(10);
    const [search, setSearch] = useState<string>("");
    const [debouncedSearch, setDebouncedSearch] = useState<string>("");
    const [statusFilter, setStatusFilter] = useState<string>("");

    const [isViewOpen, setIsViewOpen] = useState(false);
    const [selectedRequest, setSelectedRequest] = useState<RequestData | null>(null);
    const [selectedRequestId, setSelectedRequestId] = useState<string | null>(null);

    const [isApproveOpen, setIsApproveOpen] = useState(false);
    const [isRejectOpen, setIsRejectOpen] = useState(false);
    const [targetRequest, setTargetRequest] = useState<{ id: string; code: string; requesterName: string } | null>(null);

    const { mutate: approve, isPending: isApproving } = useApproveRequest();
    const { mutate: reject, isPending: isRejecting } = useRejectRequest();

    useEffect(() => {
        const timer = setTimeout(() => {
            setDebouncedSearch(search);
            setPage(1);
        }, 500);
        return () => clearTimeout(timer);
    }, [search]);

    const { data: responseData, isLoading } = useRequests({
        tab: "WITHDRAWAL",
        page,
        limit,
        search: debouncedSearch || undefined,
        status: statusFilter ? (statusFilter.toUpperCase() as any) : undefined,
    });

    const { data: statsResponse } = useStatsRequests("WITHDRAWAL");
    const stats = statsResponse?.data;

    const requests = useMemo(() => responseData?.data?.requests ?? [], [responseData]);
    const pagination = responseData?.data?.pagination;

    const pendingRequests = requests.filter(r => r.status?.toUpperCase() === 'PENDING');
    const approvedRequests = requests.filter(r => r.status?.toUpperCase() === 'APPROVED');
    const rejectedRequests = requests.filter(r => r.status?.toUpperCase() === 'REJECTED');

    const pendingCount = stats?.pending ?? stats?.pendingRequests ?? stats?.pendingReviews ?? pendingRequests.length;
    const approvedCount = stats?.approved ?? stats?.approvedRequests ?? approvedRequests.length;
    const rejectedCount = stats?.rejected ?? stats?.rejectedRequests ?? rejectedRequests.length;
    const totalCount = stats?.total ?? stats?.totalRequests ?? pagination?.totalItems ?? requests.length;

    const withdrawalCards: RequestCardProps[] = [
        {
            title: t("requests.pending"),
            number: pendingCount.toString(),
            icon: CreditCard,
            upOrDown: true,
            numberOfUpDown: t("requests.needsAction"),
        },
        {
            title: t("requests.approved"),
            number: approvedCount.toString(),
            icon: CheckCircle,
            ishiddenArrow: true
        },
        {
            title: t("requests.rejected"),
            number: rejectedCount.toString(),
            icon: XCircle,
            ishiddenArrow: true
        },
        {
            title: t("requests.total"),
            number: totalCount.toString(),
            icon: DollarSign,
            ishiddenArrow: true
        }
    ];

    const columns: any[] = [
        columnHelper.accessor((row) => row.code || row.id, {
            id: 'code',
            header: t("requests.colRequestId"),
            cell: (info) => (
                <span className="text-primary font-medium text-[13px]">{info.getValue()}</span>
            )
        }),
        columnHelper.accessor((row) => row.requester ? (row.requester.fullName || row.requester.email || '-') : (i18n.language.startsWith("ar") ? "حساب محذوف" : "Deleted Account"), {
            id: 'teacher',
            header: t("requests.colTeacher"),
            cell: (info) => {
                const isDeleted = !info.row.original.requester;
                const name = info.getValue() as string;
                return (
                    <div className="flex items-center gap-3">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-semibold ${isDeleted ? 'bg-slate-200 text-slate-500' : 'bg-primary text-white'}`}>
                            {isDeleted ? '?' : getInitials(name)}
                        </div>
                        <span className={`text-xs font-medium ${isDeleted ? 'text-slate-400 italic' : 'text-[#1a1a2e]'}`}>{name}</span>
                    </div>
                );
            }
        }),
        columnHelper.accessor((row) => (row.details as any)?.amount ? `$${(row.details as any).amount}` : '-', {
            id: 'amount',
            header: t("requests.colAmount"),
            cell: (info) => (
                <span className="font-semibold text-xs text-[#1a1a2e]">{info.getValue()}</span>
            )
        }),
        columnHelper.accessor((row) => (row.details as any)?.method || 'Bank Transfer', {
            id: 'method',
            header: t("requests.colMethod"),
            cell: (info) => (
                <span className="text-xs text-[#4a6680]">{info.getValue()}</span>
            )
        }),
        columnHelper.accessor((row) => (row.details as any)?.account || '-', {
            id: 'account',
            header: "ACCOUNT",
            cell: (info) => (
                <span className="text-xs text-[#4a6680] font-mono">{info.getValue()}</span>
            )
        }),
        columnHelper.accessor('createdAt', {
            header: t("requests.colDate"),
            cell: (info) => {
                const val = info.getValue();
                const locale = i18n.language.startsWith("ar") ? "ar-EG" : "en-US";
                return (
                    <span className="text-[#4a6680] text-xs">
                        {val ? new Date(val).toLocaleDateString(locale) : '-'}
                    </span>
                );
            }
        }),
        columnHelper.accessor('status', {
            header: t("requests.colStatus"),
            cell: (info) => (
                <span className={`px-2 py-1 rounded-md text-xs font-medium ${getStatusColor(info.getValue())}`}>
                    {info.getValue()}
                </span>
            )
        }),
        columnHelper.display({
            id: 'actions',
            header: t("requests.colActions"),
            cell: ({ row }) => {
                const isPending = row.original.status?.toUpperCase() === 'PENDING';
                return (
                    <div className="flex items-center gap-3 text-[#b0c0d0]">
                        <button
                            className="hover:text-primary transition-colors hover:cursor-pointer"
                            aria-label="View"
                            title={t("requests.viewDetails")}
                            onClick={() => {
                                setSelectedRequestId(row.original.id);
                                setSelectedRequest({
                                    id: row.original.code || row.original.id,
                                    teacher: row.original.requester?.fullName || (i18n.language.startsWith("ar") ? "حساب محذوف" : "Deleted Account"),
                                    amount: (row.original.details as any)?.amount ? `$${(row.original.details as any).amount}` : undefined,
                                    method: (row.original.details as any)?.method,
                                    account: (row.original.details as any)?.account,
                                    status: row.original.status,
                                    date: row.original.createdAt ? new Date(row.original.createdAt).toLocaleDateString(i18n.language.startsWith("ar") ? "ar-EG" : "en-US") : '-',
                                    description: (row.original.details as any)?.description || ''
                                });
                                setIsViewOpen(true);
                            }}
                        >
                            <EyeIcon className='w-4 h-4' />
                        </button>
                        {isPending ? (
                            <>
                                <button
                                    className="text-[#1aa06d] hover:text-[#147a53] hover:cursor-pointer transition-colors"
                                    title={t("requests.approveRequest")}
                                    aria-label="Approve"
                                    onClick={() => {
                                        setTargetRequest({
                                            id: row.original.id,
                                            code: row.original.code || row.original.id,
                                            requesterName: row.original.requester?.fullName || ''
                                        });
                                        setIsApproveOpen(true);
                                    }}
                                >
                                    <Check className='w-4 h-4' />
                                </button>
                                <button
                                    className="text-[#e53935] hover:text-[#b71c1c] hover:cursor-pointer transition-colors"
                                    title={t("requests.rejectRequest")}
                                    aria-label="Reject"
                                    onClick={() => {
                                        setTargetRequest({
                                            id: row.original.id,
                                            code: row.original.code || row.original.id,
                                            requesterName: row.original.requester?.fullName || ''
                                        });
                                        setIsRejectOpen(true);
                                    }}
                                >
                                    <X className='w-4 h-4' />
                                </button>
                            </>
                        ) : (
                            <span className={`px-2 py-0.5 rounded-md text-[11px] font-medium ${getStatusColor(row.original.status)}`}>
                                {row.original.status}
                            </span>
                        )}
                    </div>
                );
            }
        })
    ];

    return (
        <div className="flex flex-col gap-4">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4 mt-5 w-full">
                {withdrawalCards.map((request, index) => (
                    <RequestCard key={index} {...request} />
                ))}
            </div>

            {/* Table Container */}
            <div className="flex flex-col bg-white rounded-xl border border-primary/10 shadow-[0_4px_20px_rgba(22,63,95,0.03)] mt-4">
                {/* Toolbar */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between p-4 gap-4 border-b border-primary/10">
                    <div className="relative w-full sm:max-w-200">
                        <Search className='w-4 h-4 text-[#8b9ab0] absolute start-3 top-1/2 -translate-y-1/2' />
                        <input
                            type="text"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            placeholder={t("requests.searchWithdrawal")}
                            className="w-full h-10 bg-[#f8fafc] border border-primary/10 rounded-lg outline-none text-[13px] text-[#1a1a2e] ps-9 pe-4 focus:border-primary/30 focus:bg-white transition-colors"
                        />
                    </div>

                    <div className="flex items-center gap-3 w-full sm:w-auto">
                        <div className="relative w-full sm:w-36">
                            <select
                                value={statusFilter}
                                onChange={(e) => {
                                    setStatusFilter(e.target.value);
                                    setPage(1);
                                }}
                                className="w-full h-10 appearance-none bg-white border border-primary/10 rounded-lg outline-none text-[13px] text-[#4a6680] ps-4 pe-8 focus:border-primary/30 transition-colors hover:cursor-pointer"
                            >
                                <option value="">{t("reviews.allStatuses")}</option>
                                <option value="PENDING">{t("requests.statusPending")}</option>
                                <option value="APPROVED">{t("requests.statusApproved")}</option>
                                <option value="REJECTED">{t("requests.statusRejected")}</option>
                            </select>
                            <ChevronDown className="w-4 h-4 text-[#8b9ab0] absolute end-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                        </div>
                    </div>
                </div>

                {/* Table */}
                {isLoading ? (
                    <div className="flex items-center justify-center p-12 text-primary">
                        <Loader2 className="w-6 h-6 animate-spin me-2" />
                        <span className="text-sm font-medium">{t("common.loading")}</span>
                    </div>
                ) : (
                    <Table
                        data={requests}
                        columns={columns}
                        pagination={true}
                        manualPagination={true}
                        currentPage={page}
                        pageCount={pagination?.totalPages || 1}
                        totalItems={pagination?.totalItems ?? requests.length}
                        onPageChange={(newPage) => setPage(newPage)}
                        pageSize={limit}
                    />
                )}

                {/* View Modal */}
                <ViewModal
                    isOpen={isViewOpen}
                    requestId={selectedRequestId}
                    requestedData={selectedRequest}
                    onClose={() => {
                        setIsViewOpen(false);
                        setSelectedRequestId(null);
                        setSelectedRequest(null);
                    }}
                    onApprove={(id) => {
                        setTargetRequest({
                            id,
                            code: selectedRequest?.id || id,
                            requesterName: selectedRequest?.teacher || ''
                        });
                        setIsApproveOpen(true);
                    }}
                    onReject={(id) => {
                        setTargetRequest({
                            id,
                            code: selectedRequest?.id || id,
                            requesterName: selectedRequest?.teacher || ''
                        });
                        setIsRejectOpen(true);
                    }}
                />

                {/* Approve Modal */}
                <ApproveModal
                    isOpen={isApproveOpen}
                    requestCode={targetRequest?.code}
                    requesterName={targetRequest?.requesterName}
                    isLoading={isApproving}
                    onClose={() => {
                        setIsApproveOpen(false);
                        setTargetRequest(null);
                    }}
                    onConfirm={() => {
                        if (!targetRequest) return;
                        approve(targetRequest.id, {
                            onSuccess: () => {
                                setIsApproveOpen(false);
                                setTargetRequest(null);
                                if (isViewOpen) setIsViewOpen(false);
                            }
                        });
                    }}
                />

                {/* Reject Modal */}
                <RejectModal
                    isOpen={isRejectOpen}
                    requestCode={targetRequest?.code}
                    requesterName={targetRequest?.requesterName}
                    isLoading={isRejecting}
                    onClose={() => {
                        setIsRejectOpen(false);
                        setTargetRequest(null);
                    }}
                    onConfirm={(reason) => {
                        if (!targetRequest) return;
                        reject({ requestId: targetRequest.id, rejectionReason: reason }, {
                            onSuccess: () => {
                                setIsRejectOpen(false);
                                setTargetRequest(null);
                                if (isViewOpen) setIsViewOpen(false);
                            }
                        });
                    }}
                />
            </div>
        </div>
    );
}
