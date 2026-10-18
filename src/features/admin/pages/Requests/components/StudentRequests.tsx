import { CheckCircle, Clock, File, XCircle, Search, ChevronDown, EyeIcon, Check, X, Loader2 } from "lucide-react";
import type { RequestCardProps } from "../../../components/RequestCard";
import RequestCard from "../../../components/RequestCard";
import { createColumnHelper } from "@tanstack/react-table";
import { Table } from "../../../../../components/ui/Table";
import { useEffect, useMemo, useState } from "react";
import ViewModal, { type RequestData } from "../../../../../components/models/Requests/ViewModal";
import { useRequests, useStatsRequests } from "../../../hooks/useRequests";
import type { RequestItem, RequestPriority } from "../../../../../types/requests";

const getInitials = (name: string) => {
    return name.split(' ').filter(Boolean).map(n => n[0]).join('').toUpperCase().slice(0, 2);
};

const getStatusColor = (status?: string) => {
    switch (status?.toUpperCase()) {
        case 'APPROVED': return 'bg-[#f4f7fa] text-[#1aa06d] border border-[#1aa06d]/20';
        case 'REJECTED': return 'bg-[#f4f7fa] text-[#8b9ab0] border border-[#8b9ab0]/20';
        case 'PENDING': return 'bg-[#fff8e6] text-[#f2a71b] border border-[#f2a71b]/20 shadow-[0_2px_10px_rgba(242,167,27,0.1)]';
        default: return 'bg-gray-100 text-gray-800 border border-gray-200';
    }
};

const getPriorityColor = (priority?: string) => {
    switch (priority?.toUpperCase()) {
        case 'HIGH':
        case 'URGENT': return 'bg-[#ffebee] text-[#e53935] border border-[#e53935]/20';
        case 'MEDIUM': return 'bg-[#fff8e6] text-[#f2a71b] border border-[#f2a71b]/20';
        case 'LOW': return 'bg-[#f4f7fa] text-[#8b9ab0] border border-[#8b9ab0]/20';
        default: return 'bg-gray-100 text-gray-800';
    }
};

const columnHelper = createColumnHelper<RequestItem>();

export default function StudentRequests() {
    const [page, setPage] = useState<number>(1);
    const [limit] = useState<number>(10);
    const [search, setSearch] = useState<string>("");
    const [debouncedSearch, setDebouncedSearch] = useState<string>("");
    const [selectedType, setSelectedType] = useState<string>("");
    const [selectedPriority, setSelectedPriority] = useState<string>("");

    const [isViewOpen, setIsViewOpen] = useState(false);
    const [selectedRequest, setSelectedRequest] = useState<RequestData | null>(null);

    useEffect(() => {
        const timer = setTimeout(() => {
            setDebouncedSearch(search);
            setPage(1);
        }, 500);
        return () => clearTimeout(timer);
    }, [search]);

    const { data: responseData, isLoading } = useRequests({
        tab: "STUDENT",
        page,
        limit,
        search: debouncedSearch || undefined,
        type: selectedType || undefined,
        priority: (selectedPriority as RequestPriority) || undefined,
    });

    const { data: statsResponse } = useStatsRequests("STUDENT");
    const stats = statsResponse?.data;

    const requests = useMemo(() => responseData?.data?.requests ?? [], [responseData]);
    const pagination = responseData?.data?.pagination;

    const totalCount = stats?.total ?? stats?.totalRequests ?? pagination?.totalItems ?? requests.length;
    const pendingCount = stats?.pending ?? stats?.pendingRequests ?? stats?.pendingReviews ?? requests.filter(r => r.status?.toUpperCase() === 'PENDING').length;
    const approvedCount = stats?.approved ?? stats?.approvedRequests ?? requests.filter(r => r.status?.toUpperCase() === 'APPROVED').length;
    const rejectedCount = stats?.rejected ?? stats?.rejectedRequests ?? requests.filter(r => r.status?.toUpperCase() === 'REJECTED').length;

    const studentCards: RequestCardProps[] = [
        {
            title: "Total",
            number: totalCount.toString(),
            icon: File,
            ishiddenArrow: true
        },
        {
            title: "Pending",
            number: pendingCount.toString(),
            icon: Clock,
            upOrDown: true,
            numberOfUpDown: "Needs action",
        },
        {
            title: "Approved",
            number: approvedCount.toString(),
            icon: CheckCircle,
            upOrDown: false,
            numberOfUpDown: "This month",
        },
        {
            title: "Rejected",
            number: rejectedCount.toString(),
            icon: XCircle,
            ishiddenArrow: true
        }
    ];

    const columns: any[] = [
        columnHelper.accessor((row) => row.code || row.id, {
            id: 'code',
            header: 'REQUEST ID',
            cell: (info) => (
                <span className="text-primary font-medium text-[13px]">{info.getValue()}</span>
            )
        }),
        columnHelper.accessor((row) => row.requester?.fullName || row.requester?.email || '-', {
            id: 'student',
            header: 'STUDENT',
            cell: (info) => {
                const name = info.getValue() as string;
                const photo = info.row.original.requester?.profilePhoto;
                return (
                    <div className="flex items-center gap-3">
                        {photo ? (
                            <img src={photo} alt={name} className="w-8 h-8 rounded-full object-cover" />
                        ) : (
                            <div className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center text-xs font-semibold">
                                {getInitials(name)}
                            </div>
                        )}
                        <span className="font-medium text-xs text-[#1a1a2e]">{name}</span>
                    </div>
                );
            }
        }),
        columnHelper.accessor('type', {
            header: 'TYPE',
            cell: (info) => (
                <span className="text-[#4a6680] text-xs">{info.getValue()?.replace(/_/g, ' ')}</span>
            )
        }),
        columnHelper.accessor('priority', {
            header: 'PRIORITY',
            cell: (info) => (
                <span className={`px-2 py-1 rounded-md text-xs font-medium ${getPriorityColor(info.getValue())}`}>
                    {info.getValue()}
                </span>
            )
        }),
        columnHelper.accessor('status', {
            header: "STATUS",
            cell: (info) => (
                <span className={`px-2 py-1 rounded-md text-xs font-medium ${getStatusColor(info.getValue())}`}>
                    {info.getValue()}
                </span>
            )
        }),
        columnHelper.accessor('createdAt', {
            header: "CREATED",
            cell: (info) => (
                <span className="text-[#4a6680] text-xs">
                    {info.getValue() ? new Date(info.getValue()).toLocaleDateString() : '-'}
                </span>
            )
        }),
        columnHelper.accessor((row) => row.requesterRole || '-', {
            id: 'assignedTo',
            header: "ROLE",
            cell: (info) => (
                <span className="text-[#4a6680] text-xs">{info.getValue()}</span>
            )
        }),
        columnHelper.display({
            id: 'actions',
            header: 'ACTIONS',
            cell: ({ row }) => (
                <div className="flex items-center gap-3 text-[#b0c0d0]">
                    <button
                        className="hover:text-primary transition-colors hover:cursor-pointer"
                        aria-label="View"
                        onClick={() => {
                            setSelectedRequest({
                                id: row.original.code || row.original.id,
                                student: row.original.requester?.fullName,
                                type: row.original.type?.replace(/_/g, ' '),
                                priority: row.original.priority,
                                status: row.original.status,
                                created: row.original.createdAt ? new Date(row.original.createdAt).toLocaleDateString() : '-',
                                description: (row.original.details as any)?.description || ''
                            });
                            setIsViewOpen(true);
                        }}
                    >
                        <EyeIcon className='w-4 h-4' />
                    </button>
                    <button className="hover:text-[#1aa06d] transition-colors hover:cursor-pointer" aria-label="Approve">
                        <Check className='w-4 h-4' />
                    </button>
                    <button className="hover:text-[#e53935] transition-colors hover:cursor-pointer" aria-label="Reject">
                        <X className='w-4 h-4' />
                    </button>
                </div>
            )
        })
    ];

    return (
        <div className="flex flex-col gap-4">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4 mt-5 w-full">
                {studentCards.map((request, index) => (
                    <RequestCard key={index} {...request} />
                ))}
            </div>

            {/* Table Container */}
            <div className="flex flex-col bg-white rounded-xl border border-primary/10 shadow-[0_4px_20px_rgba(22,63,95,0.03)] mt-4">
                {/* Toolbar */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between p-4 gap-4 border-b border-primary/10">
                    <div className="relative w-full sm:max-w-200">
                        <Search className='w-4 h-4 text-[#8b9ab0] absolute left-3 top-1/2 -translate-y-1/2' />
                        <input
                            type="text"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            placeholder="Search requests..."
                            className="w-full h-10 bg-[#f8fafc] border border-primary/10 rounded-lg outline-none text-[13px] text-[#1a1a2e] pl-9 pr-4 focus:border-primary/30 focus:bg-white transition-colors"
                        />
                    </div>

                    <div className="flex items-center gap-3 w-full sm:w-auto">
                        <div className="relative w-full sm:w-44">
                            <select
                                value={selectedType}
                                onChange={(e) => {
                                    setSelectedType(e.target.value);
                                    setPage(1);
                                }}
                                className="w-full h-10 appearance-none bg-white border border-primary/10 rounded-lg outline-none text-[13px] text-[#4a6680] pl-4 pr-8 focus:border-primary/30 transition-colors hover:cursor-pointer"
                            >
                                <option value="">All Types</option>
                                <option value="COURSE_ENROLLMENT">Course Enrollment</option>
                                <option value="REFUND_REQUEST">Refund Request</option>
                                <option value="CERTIFICATE_REQUEST">Certificate Request</option>
                                <option value="SUPPORT_REQUEST">Support Request</option>
                                <option value="SCHEDULE_CHANGE">Schedule Change</option>
                            </select>
                            <ChevronDown className="w-4 h-4 text-[#8b9ab0] absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                        </div>
                        <div className="relative w-full sm:w-36">
                            <select
                                value={selectedPriority}
                                onChange={(e) => {
                                    setSelectedPriority(e.target.value);
                                    setPage(1);
                                }}
                                className="w-full h-10 appearance-none bg-white border border-primary/10 rounded-lg outline-none text-[13px] text-[#4a6680] pl-4 pr-8 focus:border-primary/30 transition-colors hover:cursor-pointer"
                            >
                                <option value="">All Priority</option>
                                <option value="HIGH">High</option>
                                <option value="MEDIUM">Medium</option>
                                <option value="LOW">Low</option>
                            </select>
                            <ChevronDown className="w-4 h-4 text-[#8b9ab0] absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                        </div>
                    </div>
                </div>

                {/* Table */}
                {isLoading ? (
                    <div className="flex items-center justify-center p-12 text-primary">
                        <Loader2 className="w-6 h-6 animate-spin mr-2" />
                        <span className="text-sm font-medium">Loading requests...</span>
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
                <ViewModal isOpen={isViewOpen} requestedData={selectedRequest} onClose={() => setIsViewOpen(false)} />
            </div>
        </div>
    );
}
