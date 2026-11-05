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
import { useTranslation } from "react-i18next";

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
    switch (status?.toUpperCase()) {
        case 'ACTIVE': return 'bg-[#e2f5ed] text-[#1aa06d] border border-[#1aa06d]/20 shadow-[0_2px_10px_rgba(26,160,109,0.1)]';
        case 'INACTIVE': return 'bg-[#f4f7fa] text-[#8b9ab0] border border-[#8b9ab0]/20';
        case 'SCHEDULED': return 'bg-[#fff8e6] text-[#f2a71b] border border-[#f2a71b]/20';
        case 'EXPIRED': return 'bg-red-50 text-red-600 border border-red-200';
        default: return 'bg-gray-100 text-gray-800 border border-gray-200';
    }
}

export default function Offers() {
    const { t, i18n } = useTranslation();
    const [isViewOpen, setIsViewOpen] = useState(false);
    const [selectedOffer, setSelectedOffer] = useState<Offer | OfferRow | null>(null);
    const [selectedOfferId, setSelectedOfferId] = useState<string | null>(null);
    const [isEditOpen, setIsEditOpen] = useState(false);
    const [isDeleteOpen, setIsDeleteOpen] = useState(false);
    const [page] = useState("1");
    const [limit] = useState("10");

    const locale = i18n.language.startsWith("ar") ? "ar" : "en";
    const dateLocale = i18n.language.startsWith("ar") ? "ar-EG" : "en-US";

    const { data: offersResponse, isLoading } = useOffers(page, limit, locale);
    const { data: offerByIdResponse, isLoading: isOfferLoading } = useOfferById(selectedOfferId ?? "");
    const { mutate: deleteOffer } = useDeleteOffer();

    const tableData: OfferRow[] = (offersResponse?.data?.offers ?? []).map((offer: Offer) => ({
        id: offer.id,
        name: offer.translations?.find((tr) => tr.locale === locale)?.name ?? offer.translations?.[0]?.name ?? "-",
        target: offer.target,
        offerType: offer.offerType,
        offerDesc: offer.discount,
        startDate: new Date(offer.startDate).toLocaleDateString(dateLocale),
        endDate: new Date(offer.endDate).toLocaleDateString(dateLocale),
        status: (offer.status.charAt(0).toUpperCase() + offer.status.slice(1).toLowerCase()) as OfferRow["status"],
    }));

    const assignSign = (value: string) => {
        if (value === "PERCENTAGE") return "%";
        if (value === "FIXED") return "$";
        return "";
    };

    const columns: any[] = [
        columnHelper.accessor("name", {
            header: t("offers.colName"),
            cell: (info) => (
                <span className="text-[13px] font-bold text-[#1a1a2e]">{info.getValue()}</span>
            )
        }),
        columnHelper.accessor("target", {
            header: t("offers.colTarget"),
            cell: (info) => (
                <span className="text-[13px] font-medium text-[#4a5568]">{info.getValue()}</span>
            )
        }),
        columnHelper.accessor("offerType", {
            header: t("offers.colOfferType"),
            cell: (info) => (
                <span className="text-[13px] font-medium text-[#4a5568]">{info.getValue()}</span>
            )
        }),
        columnHelper.accessor("offerDesc", {
            header: t("offers.colOfferDiscount"),
            cell: (info) => (
                <span className="text-[13px] font-medium text-[#4a5568]">{info.getValue()} {assignSign(info.row.original.offerType)}</span>
            )
        }),
        columnHelper.accessor("startDate", {
            header: t("offers.colStartDate"),
            cell: (info) => (
                <span className="text-[13px] font-medium text-[#4a5568]">{info.getValue()}</span>
            )
        }),
        columnHelper.accessor("endDate", {
            header: t("offers.colEndDate"),
            cell: (info) => (
                <span className="text-[13px] font-medium text-[#4a5568]">{info.getValue()}</span>
            )
        }),
        columnHelper.accessor("status", {
            header: t("offers.colStatus"),
            cell: (info) => (
                <div className="flex items-center">
                    <span className={`px-3 py-1 rounded-full text-[11.5px] font-bold tracking-wide uppercase ${getStatusColor(info.getValue())}`}>
                        {info.getValue()}
                    </span>
                </div>)
        }),
        columnHelper.display({
            id: 'actions',
            header: t("offers.colActions"),
            cell: (info) => (
                <div className="flex items-center gap-3 text-[#b0c0d0]">
                    <button className="hover:text-primary transition-colors cursor-pointer" aria-label="View"
                        onClick={() => {
                            setSelectedOfferId(info.row.original.id);
                            const fullOffer = offersResponse?.data?.offers?.find((o: Offer) => o.id === info.row.original.id);
                            setSelectedOffer(fullOffer ?? info.row.original);
                            setIsViewOpen(true);
                        }}
                    >
                        <EyeIcon className='w-4 h-4' />
                    </button>
                    <button className="hover:text-primary transition-colors cursor-pointer" aria-label="Edit"
                        onClick={() => {
                            setSelectedOfferId(info.row.original.id);
                            const fullOffer = offersResponse?.data?.offers?.find((o: Offer) => o.id === info.row.original.id);
                            setSelectedOffer(fullOffer ?? info.row.original);
                            setIsEditOpen(true);
                        }}
                    >
                        <Edit className='w-4 h-4' />
                    </button>
                    <button className="hover:text-red-500 cursor-pointer transition-colors" aria-label="Delete"
                        onClick={() => {
                            setIsDeleteOpen(true);
                            setSelectedOffer(info.row.original);
                        }}
                    >
                        <Trash className='w-4 h-4' />
                    </button>
                </div>
            ),
        }),
    ];

    const stats = offersResponse?.data?.stats;
    const totalOffers = stats?.totalOffers ?? offersResponse?.data?.totalOffers ?? (offersResponse?.data?.offers?.length ?? 0);
    const activeOffers = stats?.activeOffers ?? offersResponse?.data?.activeOffers ?? 0;
    const activeThisWeek = stats?.activeThisWeek ?? 0;
    const expiringSoon = stats?.expiringSoon ?? offersResponse?.data?.expiringSoon ?? 0;
    const expired = stats?.expired ?? stats?.expiredOffers ?? offersResponse?.data?.expired ?? 0;

    const cardsData: OffersNotifCardProps[] = [
        {
            title: t("offers.totalOffers"),
            number: String(totalOffers),
            icon: Tag,
            ishiddenArrow: true
        },
        {
            title: t("offers.activeOffers"),
            number: String(activeOffers),
            icon: CheckCircle,
            upOrDown: true,
            numberOfUpDown: t("offers.thisWeek", { count: activeThisWeek }),
        },
        {
            title: t("offers.expiringSoon"),
            number: String(expiringSoon),
            icon: Clock,
            upOrDown: false,
            numberOfUpDown: expiringSoon > 0 ? t("offers.needsAttention") : t("offers.allOnTrack"),
        },
        {
            title: t("offers.expired"),
            number: String(expired),
            icon: Percent,
            ishiddenArrow: true
        }
    ];

    return (
        <div className="flex flex-col gap-4">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4 mt-5 w-full">
                {cardsData.map((card, index) => (
                    <OffersNotifCard key={index} {...card} />
                ))}
            </div>
            {/* Table Container */}
            <div className="flex flex-col bg-white rounded-xl border border-primary/10 shadow-[0_4px_20px_rgba(22,63,95,0.03)] mt-4">
                {/* Toolbar */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between p-4 gap-4 border-b border-primary/10">
                    <div className="relative w-full sm:max-w-200">
                        <Search className='w-4 h-4 text-[#8b9ab0] absolute inset-s-3 top-1/2 -translate-y-1/2' />
                        <input
                            type="text"
                            placeholder={t("offers.searchOffers")}
                            className="w-full h-10 bg-[#f8fafc] border border-primary/10 rounded-lg outline-none text-[13px] text-[#1a1a2e] ps-9 pe-4 focus:border-primary/30 focus:bg-white transition-colors"
                        />
                    </div>
                </div>
                {/* Table */}
                <Table data={isLoading ? [] : tableData} columns={columns} pagination={true} pageSize={8} />
                <ViewModal
                    isOpen={isViewOpen}
                    onClose={() => {
                        setIsViewOpen(false);
                        setSelectedOfferId(null);
                        setSelectedOffer(null);
                    }}
                    offers={
                        offerByIdResponse?.data?.offer ??
                        ((offersResponse?.data?.offers?.find((o: Offer) => o.id === selectedOfferId) || (selectedOffer as any)?.translations ? selectedOffer : null) as Offer | null)
                    }
                    isLoading={isOfferLoading && !offersResponse?.data?.offers?.some((o: Offer) => o.id === selectedOfferId)}
                />
                <EditModal
                    isOpen={isEditOpen}
                    onClose={() => {
                        setIsEditOpen(false);
                        setSelectedOffer(null);
                        setSelectedOfferId(null);
                    }}
                    offer={offerByIdResponse?.data?.offer ?? selectedOffer}
                />
                <DeleteModal
                    isOpen={isDeleteOpen}
                    onClose={() => { setIsDeleteOpen(false) }}
                    name={(selectedOffer as any)?.name ?? (selectedOffer as any)?.translations?.[0]?.name ?? ''}
                    onDelete={() => {
                        if (selectedOffer?.id) deleteOffer(selectedOffer.id);
                    }}
                />
            </div>

        </div>
    )
}