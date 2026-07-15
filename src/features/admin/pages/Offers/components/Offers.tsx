import { createColumnHelper } from "@tanstack/react-table";
import { Edit, EyeIcon, Trash } from "lucide-react";
import { Table } from "../../../../../components/ui/Table";
import { Search, Tag, Percent, Clock, CheckCircle } from "lucide-react";
import OffersNotifCard, { type OffersNotifCardProps } from "./OffersNotifCard";
import { useState } from "react";
import ViewModal from "../../../../../components/models/Offers/ViewModel";
import EditModal from "../../../../../components/models/Offers/EditModal";
import DeleteModal from "../../../../../components/models/DeleteModal";

export type OffersData = {
    id: string;
    name: string;
    target: string;
    offerType: string;
    offerDesc: string;
    startDate: string;
    endDate: string;
    status: "Active" | "Inactive" | "Scheduled";
}

export const mockData = [
    { id: "1", name: "Course Discount", target: "All Users", offerType: "Amount", offerDesc: "10% off", startDate: "10/7/2026", endDate: "11/7/2026", status: "Active" },
    { id: "1", name: "Course Discount", target: "All Users", offerType: "Amount", offerDesc: "10% off", startDate: "10/7/2026", endDate: "11/7/2026", status: "Active" },
    { id: "1", name: "Course Discount", target: "All Users", offerType: "Amount", offerDesc: "10% off", startDate: "10/7/2026", endDate: "11/7/2026", status: "Active" },
    { id: "1", name: "Course Discount", target: "All Users", offerType: "Amount", offerDesc: "10% off", startDate: "10/7/2026", endDate: "11/7/2026", status: "Active" },
    { id: "1", name: "Course Discount", target: "All Users", offerType: "Amount", offerDesc: "10% off", startDate: "10/7/2026", endDate: "11/7/2026", status: "Active" },
    { id: "1", name: "Course Discount", target: "All Users", offerType: "Amount", offerDesc: "10% off", startDate: "10/7/2026", endDate: "11/7/2026", status: "Active" },
    { id: "1", name: "Course Discount", target: "All Users", offerType: "Amount", offerDesc: "10% off", startDate: "10/7/2026", endDate: "11/7/2026", status: "Active" },
    { id: "1", name: "Course Discount", target: "All Users", offerType: "Amount", offerDesc: "10% off", startDate: "10/7/2026", endDate: "11/7/2026", status: "Active" },
    { id: "1", name: "Course Discount", target: "All Users", offerType: "Amount", offerDesc: "10% off", startDate: "10/7/2026", endDate: "11/7/2026", status: "Active" },
    { id: "1", name: "Course Discount", target: "All Users", offerType: "Amount", offerDesc: "10% off", startDate: "10/7/2026", endDate: "11/7/2026", status: "Active" }

]

const columnHelper = createColumnHelper<OffersData>();

const getStatusColor = (status: string) => {
    switch (status) {
        case 'Active': return 'bg-[#e2f5ed] text-[#1aa06d] border border-[#1aa06d]/20 shadow-[0_2px_10px_rgba(26,160,109,0.1)]'
        case 'Inactive': return 'bg-[#f4f7fa] text-[#8b9ab0] border border-[#8b9ab0]/20'
        default: return 'bg-gray-100 text-gray-800 border border-gray-200'
    }
}


const offersCardData: OffersNotifCardProps[] = [
    {
        title: "Total Offers",
        number: "24",
        icon: Tag,
        ishiddenArrow: true
    },
    {
        title: "Active Offers",
        number: "18",
        icon: CheckCircle,
        upOrDown: true,
        numberOfUpDown: "+2 this week",
    },
    {
        title: "Expiring Soon",
        number: "4",
        icon: Clock,
        upOrDown: false,
        numberOfUpDown: "Needs attention",
    },
    {
        title: "Expired",
        number: "2",
        icon: Percent,
        ishiddenArrow: true
    }
]

export default function Offers() {

    const [isViewOpen, setIsViewOpen] = useState(false);
    const [selectedOffer, setSelectedOffer] = useState<OffersData | null>(null);
    const [isEditOpen, setIsEditOpen] = useState(false);
    const [isDeleteOpen, setIsDeleteOpen] = useState(false);

    const columns: any[] = [
        columnHelper.accessor("name", {
            header: "Name",
            cell: (info) => (
                <span className="text-[13px] font-bold text-[#1a1a2e]">{info.getValue()}</span>
            )
        }),
        columnHelper.accessor("target", {
            header: "Target",
            cell: (info) => (
                <span className="text-[13px] font-medium text-[#4a5568]">{info.getValue()}</span>
            )
        }),
        columnHelper.accessor("offerType", {
            header: "Offer Type",
            cell: (info) => (
                <span className="text-[13px] font-medium text-[#4a5568]">{info.getValue()}</span>
            )
        }),
        columnHelper.accessor("offerDesc", {
            header: "Offer Description",
            cell: (info) => (
                <span className="text-[13px] font-medium text-[#4a5568]">{info.getValue()}</span>
            )
        }),
        columnHelper.accessor("startDate", {
            header: "Start Date",
            cell: (info) => (
                <span className="text-[13px] font-medium text-[#4a5568]">{info.getValue()}</span>
            )
        }),
        columnHelper.accessor("endDate", {
            header: "End Date",
            cell: (info) => (
                <span className="text-[13px] font-medium text-[#4a5568]">{info.getValue()}</span>
            )
        }),
        columnHelper.accessor("status", {
            header: "Status",
            cell: (info) => (
                <div className="flex items-center">
                    <span className={`px-3 py-1 rounded-full text-[11.5px] font-bold tracking-wide uppercase ${getStatusColor(info.getValue())}`}>
                        {info.getValue()}
                    </span>
                </div>)
        }),
        columnHelper.display({
            id: 'actions',
            header: 'ACTIONS',
            cell: (info) => (
                <div className="flex items-center gap-3 text-[#b0c0d0]">
                    <button className="hover:text-[#163f5f] transition-colors" aria-label="View"
                        onClick={() => {
                            setIsViewOpen(true)
                            setSelectedOffer(info.row.original)

                        }}
                    >
                        <EyeIcon className='w-4 h-4' />
                    </button>
                    <button className="hover:text-[#163f5f] transition-colors cursor-pointer" aria-label="Edit"
                        onClick={() => {
                            setIsEditOpen(true);
                            setSelectedOffer(info.row.original)
                        }}
                    >
                        <Edit className='w-4 h-4' />
                    </button>
                    <button className="hover:text-red-500 cursor-pointer transition-colors" aria-label="Delete"
                        onClick={() => {
                            setIsDeleteOpen(true);
                            setSelectedOffer(info.row.original)
                        }}
                    >
                        <Trash className='w-4 h-4' />
                    </button>
                </div>
            ),
        }),

    ]

    return (
        <div className="flex flex-col gap-4">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4 mt-5 w-full">
                {offersCardData.map((card, index) => (
                    <OffersNotifCard key={index} {...card} />
                ))}
            </div>
            {/* Table Container */}
            <div className="flex flex-col bg-white rounded-xl border border-[#163f5f]/10 shadow-[0_4px_20px_rgba(22,63,95,0.03)] mt-4">
                {/* Toolbar */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between p-4 gap-4 border-b border-[#163f5f]/10">
                    <div className="relative w-full sm:max-w-200">
                        <Search className='w-4 h-4 text-[#8b9ab0] absolute left-3 top-1/2 -translate-y-1/2 ' />
                        <input
                            type="text"
                            placeholder="Search offers..."
                            className="w-full h-10 bg-[#f8fafc] border border-[#163f5f]/10 rounded-lg outline-none text-[13px] text-[#1a1a2e] pl-9 pr-4 focus:border-[#163f5f]/30 focus:bg-white transition-colors"
                        />
                    </div>
                </div>
                {/* Table */}
                <Table data={mockData} columns={columns} pagination={true} pageSize={8} />
                <ViewModal isOpen={isViewOpen} onClose={() => { setIsViewOpen(false) }} offers={selectedOffer} />
                <EditModal isOpen={isEditOpen} onClose={() => { setIsEditOpen(false) }} offer={selectedOffer} />
                <DeleteModal isOpen={isDeleteOpen} onClose={() => { setIsDeleteOpen(false) }} name={selectedOffer?.name || ''} />
            </div>

        </div>
    )
}