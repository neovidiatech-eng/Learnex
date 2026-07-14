import { Check, CheckCircle, ChevronDown, CreditCard, DollarSign, EyeIcon, Search, X, XCircle } from "lucide-react"
import { Table } from "../../../../../components/ui/Table";
import type { RequestCardProps } from "../../../components/RequestCard"
import { createColumnHelper } from "@tanstack/react-table";
import RequestCard from "../../../components/RequestCard";
import { useState } from "react";
import ViewModal from "../../../../../components/models/Requests/ViewModal";

const withdrawalRequests: RequestCardProps[] = [
    {
        title: "Pending Amount",
        number: "$4,060",
        icon: CreditCard,
        upOrDown: true,
        numberOfUpDown: "Awaiting approval",
    },
    {
        title: "Approved This Month",
        number: "14",
        icon: CheckCircle,
        ishiddenArrow: true
    },
    {
        title: "Rejected",
        number: "3",
        icon: XCircle,
        ishiddenArrow: true
    },
    {
        title: "Total Processed",
        number: "$0",
        icon: DollarSign,
        ishiddenArrow: true
    }
]

type WithdrawalRequest = {
    id: string;
    teacher: string;
    amount: string;
    method: string;
    account: string;
    date: string;
    description: string;
    status: 'Pending' | 'Approved' | 'Rejected';
}

const mockData: WithdrawalRequest[] = [
    { id: "REQ-0001", teacher: "Dr. Emily Carter", amount: "$1,850", method: "Bank Transfer", account: "xxxx-xxxx-1234", date: "Apr 10, 2024", status: "Pending", description: "-" },
    { id: "REQ-0002", teacher: "Prof. Marcus Lee", amount: "$920", method: "PayPal", account: "marcus@paypal.com", date: "Apr 9, 2024", status: "Approved", description: "-" },
    { id: "REQ-0003", teacher: "Dr. Sophia Patel", amount: "$2,340", method: "Bank Transfer", account: "xxxx-xxxx-5678", date: "Apr 8, 2024", status: "Approved", description: "-" },
    { id: "REQ-0004", teacher: "Prof. James Turner", amount: "$560", method: "Stripe", account: "acct_1Hxyz", date: "Apr 7, 2024", status: "Rejected", description: "-" },
    { id: "REQ-0005", teacher: "Dr. Amelia Scott", amount: "$3,200", method: "Bank Transfer", account: "xxxx-xxxx-9012", date: "Apr 6, 2024", status: "Approved", description: "-" },
    { id: "REQ-0006", teacher: "Prof. David Kim", amount: "$780", method: "PayPal", account: "david@paypal.com", date: "Apr 5, 2024", status: "Pending", description: "-" },
    { id: "REQ-0007", teacher: "Prof. David Kim", amount: "$780", method: "PayPal", account: "david@paypal.com", date: "Apr 5, 2024", status: "Pending", description: "-" },
]

const getInitials = (name: string) => {
    return name.split(' ').filter(n => !n.includes('.')).map(n => n[0]).join('').toUpperCase().slice(0, 2)
}

const getStatusColor = (status: string) => {
    switch (status) {
        case 'Approved': return 'bg-[#f4f7fa] text-[#1aa06d] border border-[#1aa06d]/20'
        case 'Rejected': return 'bg-[#f4f7fa] text-[#e53935] border border-[#e53935]/20'
        case 'Pending': return 'bg-[#fff8e6] text-[#f2a71b] border border-[#f2a71b]/20 shadow-[0_2px_10px_rgba(242,167,27,0.1)]'
        default: return 'bg-gray-100 text-gray-800 border border-gray-200'
    }
}

const columnHelper = createColumnHelper<WithdrawalRequest>();


export default function WithdrawRequests() {

    const [isViewOpen, setIsViewOpen] = useState(false)
    const [selectedData, setSelectedData] = useState<WithdrawalRequest | null>(null)

    const columns: any[] = [
        columnHelper.accessor('id', {
            header: 'Request ID',
            cell: (info) => (
                <div className="flex items-center gap-3">
                    <span className="text-[13px] font-medium text-[#1a1a2e]">{info.getValue()}</span>
                </div>
            )
        }),

        columnHelper.accessor('teacher', {
            header: 'TEACHER',
            cell: (info) => (
                <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-[#163f5f] text-white flex items-center justify-center text-xs font-semibold ">
                        {getInitials(info.getValue())}
                    </div>
                    <span className="text-[13px] font-medium text-[#1a1a2e]">{info.getValue()}</span>
                </div>
            )
        }),
        columnHelper.accessor('amount', {
            header: 'AMOUNT',
            cell: (info) => (
                <span className="text-[#1a1a2e] font-semibold text-[13px]">{info.getValue()}</span>
            )
        }),
        columnHelper.accessor('method', {
            header: 'METHOD',
            cell: (info) => (
                <span className="text-[#4a6680] text-[13px]" >{info.getValue()}</span>
            )
        }),
        columnHelper.accessor('account', {
            header: 'WALLET / ACCOUNT',
            cell: (info) => (
                <span className="text-[#4a6680] text-[13px]" >{info.getValue()}</span>
            )
        }),
        columnHelper.accessor('date', {
            header: "REQUEST DATE",
            cell: (info) => (
                <span className="text-[#4a6680] text-[13px]">{info.getValue()}</span>
            )
        }),
        columnHelper.accessor('status', {
            header: "STATUS",
            cell: (info) => (
                <span className={`px-3 py-1.5 rounded-full text-[11px] font-medium ${getStatusColor(info.getValue())}`} >{info.getValue()}</span>
            )
        }),
        columnHelper.display({
            id: 'actions',
            header: 'ACTIONS',
            cell: (info) => (
                <div className="flex items-center gap-3 text-[#b0c0d0]">
                    <button className="hover:text-[#163f5f] transition-colors hover:cursor-pointer" aria-label="View"
                        onClick={() => {

                            setIsViewOpen(true);
                            setSelectedData(info.row.original)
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
                {withdrawalRequests.map((request, index) => (
                    <RequestCard key={index} {...request} />
                ))}
            </div>

            {/* Table Container */}
            <div className="flex flex-col bg-white rounded-xl border border-[#163f5f]/10 shadow-[0_4px_20px_rgba(22,63,95,0.03)]  mt-4">

                {/* Toolbar */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between p-4 gap-4 border-b border-[#163f5f]/10">
                    <div className="relative w-full sm:max-w-200">
                        <Search className='w-4 h-4 text-[#8b9ab0] absolute left-3 top-1/2 -translate-y-1/2 ' />
                        <input
                            type="text"
                            placeholder="Search withdrawals..."
                            className="w-full h-10 bg-[#f8fafc] border border-[#163f5f]/10 rounded-lg outline-none text-[13px] text-[#1a1a2e] pl-9 pr-4 focus:border-[#163f5f]/30 focus:bg-white transition-colors"
                        />
                    </div>

                    <div className="flex items-center gap-3 w-full sm:w-auto">
                        <div className="relative w-full sm:w-36">
                            <select className="w-full h-10 appearance-none bg-white border border-[#163f5f]/10 rounded-lg outline-none text-[13px] text-[#4a6680] pl-4 pr-8 focus:border-[#163f5f]/30 transition-colors hover:cursor-pointer">
                                <option>All Status</option>
                                <option>Pending</option>
                                <option>Approved</option>
                                <option>Rejected</option>
                            </select>
                            <ChevronDown className="w-4 h-4 text-[#8b9ab0] absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                        </div>
                        <div className="relative w-full sm:w-36">
                            <select className="w-full h-10 appearance-none bg-white border border-[#163f5f]/10 rounded-lg outline-none text-[13px] text-[#4a6680] pl-4 pr-8 focus:border-[#163f5f]/30 transition-colors hover:cursor-pointer">
                                <option>All Methods</option>
                                <option>Bank Transfer</option>
                                <option>PayPal</option>
                                <option>Stripe</option>
                            </select>
                            <ChevronDown className="w-4 h-4 text-[#8b9ab0] absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                        </div>
                    </div>
                </div>

                {/* Table */}
                <Table data={mockData} columns={columns} pagination={true} pageSize={6} />
                {/* View Modal */}
                <ViewModal isOpen={isViewOpen} onClose={() => setIsViewOpen(false)} requestedData={selectedData} />
            </div>
        </div>
    )
}
