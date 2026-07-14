import { CheckCircle, Clock, File, XCircle, Search, ChevronDown, EyeIcon, Check, X } from "lucide-react"
import type { RequestCardProps } from "../../../components/RequestCard"
import RequestCard from "../../../components/RequestCard"
import { createColumnHelper } from "@tanstack/react-table";
import { Table } from "../../../../../components/ui/Table";
import { useState } from "react";
import ViewModal from "../../../../../components/models/Requests/ViewModal";

const studentRequests: RequestCardProps[] = [
    {
        title: "Total",
        number: "8",
        icon: File,
        ishiddenArrow: true
    },
    {
        title: "Pending",
        number: "4",
        icon: Clock,
        upOrDown: true,
        numberOfUpDown: "Needs action",
    },
    {
        title: "Approved",
        number: "3",
        icon: CheckCircle,
        upOrDown: false,
        numberOfUpDown: "This month",

    },
    {
        title: "Rejected",
        number: "2",
        icon: XCircle,
        ishiddenArrow: true
    }
]

type Request = {
    id: string;
    student: string;
    type: string;
    priority: 'High' | 'Medium' | 'Low';
    status: 'Pending' | 'Approved' | 'Rejected';
    created: string;
    assignedTo: string;
}

const mockData: Request[] = [
    { id: "REQ-0001", student: "Sarah Johnson", type: "Course Enrollment", priority: "High", status: "Pending", created: "-", assignedTo: "-" },
    { id: "REQ-0090", student: "James Wilson", type: "Refund Request", priority: "High", status: "Pending", created: "-", assignedTo: "-" },
    { id: "REQ-0089", student: "Emma Rodriguez", type: "Certificate Request", priority: "Medium", status: "Approved", created: "-", assignedTo: "-" },
    { id: "REQ-0088", student: "Liam Thompson", type: "Support Request", priority: "Low", status: "Approved", created: "-", assignedTo: "-" },
    { id: "REQ-0087", student: "Olivia Martinez", type: "Schedule Change", priority: "Medium", status: "Rejected", created: "-", assignedTo: "-" },
    { id: "REQ-0086", student: "Noah Davis", type: "Account Verification", priority: "High", status: "Pending", created: "-", assignedTo: "-" },
    { id: "REQ-0088", student: "Liam Thompson", type: "Support Request", priority: "Low", status: "Approved", created: "-", assignedTo: "-" },
    { id: "REQ-0087", student: "Olivia Martinez", type: "Schedule Change", priority: "Medium", status: "Rejected", created: "-", assignedTo: "-" },
    { id: "REQ-0086", student: "Noah Davis", type: "Account Verification", priority: "High", status: "Pending", created: "-", assignedTo: "-" },
]

const getInitials = (name: string) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase()
}

const getStatusColor = (status: string) => {
    switch (status) {
        case 'Approved': return 'bg-[#f4f7fa] text-[#1aa06d] border border-[#1aa06d]/20'
        case 'Rejected': return 'bg-[#f4f7fa] text-[#8b9ab0] border border-[#8b9ab0]/20'
        case 'Pending': return 'bg-[#fff8e6] text-[#f2a71b] border border-[#f2a71b]/20 shadow-[0_2px_10px_rgba(242,167,27,0.1)]'
        default: return 'bg-gray-100 text-gray-800 border border-gray-200'
    }
}

const getPriorityColor = (priority: string) => {
    switch (priority) {
        case 'High': return 'bg-[#ffebee] text-[#e53935] border border-[#e53935]/20'
        case 'Medium': return 'bg-[#fff8e6] text-[#f2a71b] border border-[#f2a71b]/20'
        case 'Low': return 'bg-[#f4f7fa] text-[#8b9ab0] border border-[#8b9ab0]/20'
        default: return 'bg-gray-100 text-gray-800'
    }
}

const columnHelper = createColumnHelper<Request>();



export default function StudentRequests() {


    const [isViewOpen, setIsViewOpen] = useState(false);
    const [selectedRequest, setSelectedRequest] = useState<Request | null>(null);

    const columns: any[] = [
        columnHelper.accessor('id', {
            header: 'REQUEST ID',
            cell: (info) => (
                <span className="text-[#163f5f] font-medium text-[13px]">{info.getValue()}</span>
            )
        }),
        columnHelper.accessor('student', {
            header: 'STUDENT',
            cell: (info) => (
                <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-[#163f5f] text-white flex items-center justify-center text-xs font-semibold ">
                        {getInitials(info.getValue())}
                    </div>
                    <span className="font-medium text-xs text-[#1a1a2e]">{info.getValue()}</span>
                </div>
            )
        }),
        columnHelper.accessor('type', {
            header: 'TYPE',
            cell: (info) => (
                <span className="text-[#4a6680] text-xs" >{info.getValue()}</span>
            )
        }),
        columnHelper.accessor('priority', {
            header: 'PRIORITY',
            cell: (info) => (
                <span className={`px-2 py-1 rounded-md text-xs font-medium ${getPriorityColor(info.getValue())}`} >{info.getValue()}</span>
            )
        }),
        columnHelper.accessor('status', {
            header: "STATUS",
            cell: (info) => (
                <span className={`px-2 py-1 rounded-md text-xs font-medium ${getStatusColor(info.getValue())}`} >{info.getValue()}</span>
            )
        }),
        columnHelper.accessor('created', {
            header: "CREATED",
            cell: (info) => (
                <span className="text-[#4a6680]">{info.getValue()}</span>
            )
        }),
        columnHelper.accessor('assignedTo', {
            header: "ASSIGNED TO",
            cell: (info) => (
                <span className="text-[#4a6680]">{info.getValue()}</span>
            )
        }),
        columnHelper.display({
            id: 'actions',
            header: 'ACTIONS',
            cell: (request) => (
                <div className="flex items-center gap-3 text-[#b0c0d0]">
                    <button className="hover:text-[#163f5f] transition-colors hover:cursor-pointer" aria-label="View"
                        onClick={() => {
                            setIsViewOpen(true);
                            setSelectedRequest(request.row.original)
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
    ]

    return (
        <div className="flex flex-col gap-4 ">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4 mt-5 w-full">
                {studentRequests.map((request, index) => (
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
                            placeholder="Search requests..."
                            className="w-full h-10 bg-[#f8fafc] border border-[#163f5f]/10 rounded-lg outline-none text-[13px] text-[#1a1a2e] pl-9 pr-4 focus:border-[#163f5f]/30 focus:bg-white transition-colors"
                        />
                    </div>

                    <div className="flex items-center gap-3 w-full sm:w-auto">
                        <div className="relative w-full sm:w-36">
                            <select className="w-full h-10 appearance-none bg-white border border-[#163f5f]/10 rounded-lg outline-none text-[13px] text-[#4a6680] pl-4 pr-8 focus:border-[#163f5f]/30 transition-colors hover:cursor-pointer">
                                <option>All Types</option>
                                <option>Course Enrollment</option>
                                <option>Refund Request</option>
                            </select>
                            <ChevronDown className="w-4 h-4 text-[#8b9ab0] absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                        </div>
                        <div className="relative w-full sm:w-36">
                            <select className="w-full h-10 appearance-none bg-white border border-[#163f5f]/10 rounded-lg outline-none text-[13px] text-[#4a6680] pl-4 pr-8 focus:border-[#163f5f]/30 transition-colors hover:cursor-pointer">
                                <option>All Priority</option>
                                <option>High</option>
                                <option>Medium</option>
                                <option>Low</option>
                            </select>
                            <ChevronDown className="w-4 h-4 text-[#8b9ab0] absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                        </div>
                    </div>
                </div>

                {/* Table */}
                <Table data={mockData} columns={columns} pagination={true} pageSize={6} />
                {/*View Modal*/ }
                <ViewModal isOpen={isViewOpen} onClose={() => setIsViewOpen(false)} requestedData={selectedRequest} />
            </div>
        </div>
    )   
}
