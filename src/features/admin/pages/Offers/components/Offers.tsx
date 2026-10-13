import { createColumnHelper } from "@tanstack/react-table";
import { Edit, EyeIcon, Trash } from "lucide-react";
import { Table } from "../../../../../components/ui/Table";
import { Search, Tag, Percent, Clock, CheckCircle } from "lucide-react";
import OffersNotifCard, { type OffersNotifCardProps } from "./OffersNotifCard";
import { useState } from "react";
import ViewModal from "../../../../../components/models/Offers/ViewModel";
import EditModal from "../../../../../components/models/Offers/EditModal";
import DeleteModal from "../../../../../components/models/DeleteModal";
import { useOffers, useOfferById, useDeleteOffer } from "../../../hooks/useOffers";
import type { Offer } from "../../../../../types/offers";

export type OfferRow = {
    id: string;
    name: string;
    target: string;
    offerType: string;
    offerDesc: string;
    startDate: string;
    endDate: string;
    status: "Active" | "Inactive" | "Scheduled" | "Expired";
}

const columnHelper = createColumnHelper<OfferRow>();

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
    const [selectedOffer, setSelectedOffer] = useState<OfferRow | null>(null);
    const [selectedOfferId, setSelectedOfferId] = useState<string | null>(null);
    const [isEditOpen, setIsEditOpen] = useState(false);
    const [isDeleteOpen, setIsDeleteOpen] = useState(false);
    const [page] = useState("1");
    const [limit] = useState("10");

    const { data: offersResponse, isLoading } = useOffers(page, limit, "en")
    const { data: offerByIdResponse, isLoading: isOfferLoading } = useOfferById(selectedOfferId ?? "")
    const { mutate: deleteOffer } = useDeleteOffer()

    const tableData: OfferRow[] = (offersResponse?.data?.offers ?? []).map((offer: Offer) => ({
        id: offer.id,
        name: offer.translations?.find((t) => t.locale === "en")?.name ?? offer.translations?.[0]?.name ?? "-",
        target: offer.target,
        offerType: offer.offerType,
        offerDesc: offer.discount,
        startDate: new Date(offer.startDate).toLocaleDateString(),
        endDate: new Date(offer.endDate).toLocaleDateString(),
        status: (offer.status.charAt(0).toUpperCase() + offer.status.slice(1).toLowerCase()) as OfferRow["status"],
    }))


    const assignSign = (value: string) => {
        if (value === "PERCENTAGE") return "%"
        if (value === "FIXED") return "$"
        return ""
    }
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
            header: "Offer Dicount",
            cell: (info) => (
                <span className="text-[13px] font-medium text-[#4a5568]">{info.getValue()} {assignSign(info.row.original.offerType)}</span>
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
                    <button className="hover:text-primary transition-colors" aria-label="View"
                        onClick={() => {
                            setIsViewOpen(true)
                            setSelectedOfferId(info.row.original.id)
                            setSelectedOffer(info.row.original)
                        }}
                    >
                        <EyeIcon className='w-4 h-4' />
                    </button>
                    <button className="hover:text-primary transition-colors cursor-pointer" aria-label="Edit"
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
            <div className="flex flex-col bg-white rounded-xl border border-primary/10 shadow-[0_4px_20px_rgba(22,63,95,0.03)] mt-4">
                {/* Toolbar */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between p-4 gap-4 border-b border-primary/10">
                    <div className="relative w-full sm:max-w-200">
                        <Search className='w-4 h-4 text-[#8b9ab0] absolute left-3 top-1/2 -translate-y-1/2 ' />
                        <input
                            type="text"
                            placeholder="Search offers..."
                            className="w-full h-10 bg-[#f8fafc] border border-primary/10 rounded-lg outline-none text-[13px] text-[#1a1a2e] pl-9 pr-4 focus:border-primary/30 focus:bg-white transition-colors"
                        />
                    </div>
                </div>
                {/* Table */}
                <Table data={isLoading ? [] : tableData} columns={columns} pagination={true} pageSize={8} />
                <ViewModal
                    isOpen={isViewOpen}
                    onClose={() => { setIsViewOpen(false); setSelectedOfferId(null); }}
                    offers={offerByIdResponse?.data?.offer ?? null}
                    isLoading={isOfferLoading}
                />
                <EditModal isOpen={isEditOpen} onClose={() => { setIsEditOpen(false) }} offer={selectedOffer} />
                <DeleteModal
                    isOpen={isDeleteOpen}
                    onClose={() => { setIsDeleteOpen(false) }}
                    name={selectedOffer?.name ?? ''}
                    onDelete={() => {
                        if (selectedOffer?.id) deleteOffer(selectedOffer.id);
                    }}
                />
            </div>

        </div>
    )
}