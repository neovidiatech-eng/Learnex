import type { OfferRow } from "../../../features/admin/pages/Offers/components/Offers";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import OfferSchema from "../../../lib/schema/OffersSchema"
import type { OfferFormValues } from "../../../lib/schema/OffersSchema"
// import { useState } from "react";
import { Activity, Calendar, ChartNoAxesGantt, DollarSign, Edit, ListSortDescending, Users, X } from "lucide-react";


interface EditModalProps {
    isOpen: boolean;
    onClose: () => void;
    offer: OfferRow | null;
}
export default function EditModal({ isOpen, onClose, offer }: EditModalProps) {

    const {
        register,
        handleSubmit,
        formState: { errors }
    } = useForm<OfferFormValues>({
        resolver: zodResolver(OfferSchema),
        values: {
            name: offer?.name || "",
            target: offer?.target || "",
            offerType: offer?.offerType || "",
            offerDesc: offer?.offerDesc || "",
            startDate: offer?.startDate || "",
            endDate: offer?.endDate || "",
            status: offer?.status || "Active",
        }

    })

    const onSubmit = (data: OfferFormValues) => {
        console.log("Data is valid", data)
    }


    if (!isOpen || !offer) return null;
    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center ">
            {/* Backdrop */}
            <div
                className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-40 transition-opacity"
                onClick={onClose}
            >
            </div>

            {/* Model Content */}
            <div className="relative z-50 bg-white rounded-2xl shadow-xl w-full max-w-2xl mx-4 max-h-[90vh] flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-200">
                <div className="flex items-start justify-between p-5 border-b border-slate-100 shrink-0">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                            <Edit className="w-5 h-5" />
                        </div>
                        <div>
                            <h2 className="text-[16px] font-bold text-slate-900">Edit Offer</h2>
                            <p className="text-[13px] font-medium text-slate-500">Update offer details below.</p>
                        </div>
                    </div>
                    <button
                        type="button"
                        onClick={onClose}
                        className="text-slate-400 hover:text-red-600 transition-colors p-1.5 rounded-lg hover:bg-slate-100 cursor-pointer"
                    >
                        <X className="w-5 h-5" />
                    </button>
                </div>

                <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col flex-1 min-h-0 overflow-hidden">
                    {/* Scrollable Fields Area */}
                    <div className="flex-1 overflow-y-auto p-6 space-y-5 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] scrollbar-none">

                        {/* Top Details Card */}
                        <div className="bg-[#EEF4F9] rounded-2xl p-6 flex flex-col sm:flex-row items-center sm:items-start gap-5">
                            <div className='flex flex-row items-start gap-2'>
                                <div className="flex flex-col items-start gap-1 ">
                                    <h3 className="text-lg font-bold text-[#1a1a2e]">{offer.name}</h3>
                                    <div className="flex flex-wrap items-center justify-center sm:justify-start gap-3">
                                        <span className="text-xs">{offer.startDate} - {offer.endDate}</span>
                                    </div>
                                </div>
                                <div className="flex flex-wrap items-center justify-center sm:justify-start gap-">
                                    <span className={`px-3 py-1 rounded-full text-xs font-semibold
                                        ${offer.status === 'Active' ? 'bg-[#e2f5ed] text-[#1aa06d]' :
                                            offer.status === 'Inactive' ? 'bg-[#f4f7fa] text-[#8b9ab0]' :
                                                'bg-[#fff8e6] text-[#f2a71b]'}`}
                                    >
                                        {offer.status}
                                    </span>
                                </div>
                            </div>
                        </div>
                        <div className='flex flex-row sm:flex-row gap-5'>
                            <div className='w-full'>
                                <label className="flex items-center gap-1.5 text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5"><ChartNoAxesGantt className="w-3.5 h-3.5" /> Title <span className="text-red-500">*</span></label>
                                <input type="text" className={`w-full rounded-xl border p-2.5 text-[13px] text-slate-800 font-medium outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all bg-white ${errors.name ? 'border-red-500' : 'border-slate-200'}`} placeholder="Enter first name"
                                    {...register("name")}
                                />
                                {errors.name && <span className="text-xs text-red-500 mt-1 block">{errors.name.message}</span>}
                            </div>
                            <div className='w-full'>
                                <label className="flex items-center gap-1.5 text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5"><Users className="w-3.5 h-3.5" /> Target <span className="text-red-500">*</span></label>
                                <input type="text" className={`w-full rounded-xl border p-2.5 text-[13px] text-slate-800 font-medium outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all bg-white ${errors.target ? 'border-red-500' : 'border-slate-200'}`} placeholder="offer@example.com"
                                    {...register("target")}
                                />

                                {errors.target && <span className="text-xs text-red-500 mt-1 block">{errors.target.message}</span>}
                            </div>
                        </div>

                        <div className='flex flex-col sm:flex-row gap-5'>
                            <div className="w-full">
                                <label className="flex items-center gap-1.5 text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5"><DollarSign className="w-3.5 h-3.5" /> Offer Type <span className="text-red-500">*</span></label>
                                <input type="text" className={`w-full rounded-xl border p-2.5 text-[13px] text-slate-800 font-medium outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all bg-white ${errors.offerType ? 'border-red-500' : 'border-slate-200'}`} placeholder="+1 (555) 000-0000"
                                    {...register("offerType")}
                                />
                                {errors.offerType && <span className="text-xs text-red-500 mt-1 block">{errors.offerType.message}</span>}
                            </div>
                            <div className='flex flex-col w-full'>
                                <label className="flex items-center gap-1.5 text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5"><Activity className="w-3.5 h-3.5" /> Status <span className="text-red-500">*</span></label>
                                <select className="w-full rounded-xl border p-2.5 text-[13px] text-slate-800 font-medium outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all bg-white border-slate-200"
                                    {...register("status")}>
                                    <option value="Active">Active</option>
                                    <option value="Inactive">Inactive</option>
                                    <option value="Scheduled">Scheduled</option>
                                    <option value="Expired">Expired</option>
                                </select>
                            </div>
                        </div>
                        <div className='flex flex-col sm:flex-row gap-5'>
                            <div className='flex flex-col w-full'>
                                <label className="flex items-center gap-1.5 text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5"><Calendar className="w-3.5 h-3.5" /> Start Date <span className="text-red-500">*</span></label>
                                <input type="text" className={`w-full rounded-xl border p-2.5 text-[13px] text-slate-800 font-medium outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all bg-white ${errors.startDate ? 'border-red-500' : 'border-slate-200'}`} placeholder="dd/mm/yyyy"
                                    {...register("startDate")}
                                />
                                {errors.startDate && <span className="text-xs text-red-500 mt-1 block">{errors.startDate.message}</span>}
                            </div>
                            <div className='flex flex-col w-full'>
                                <label className="flex items-center gap-1.5 text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5"><Calendar className="w-3.5 h-3.5" /> End Date <span className="text-red-500">*</span></label>
                                <input type="text" className={`w-full rounded-xl border p-2.5 text-[13px] text-slate-800 font-medium outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all bg-white ${errors.endDate ? 'border-red-500' : 'border-slate-200'}`} placeholder="dd/mm/yyyy"
                                    {...register("endDate")}
                                />
                                {errors.endDate && <span className="text-xs text-red-500 mt-1 block">{errors.endDate.message}</span>}
                            </div>
                        </div>
                        <div className="w-full">
                            <label className="flex items-center gap-1.5 text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5"><ListSortDescending className="w-3.5 h-3.5" /> Description <span className="text-red-500">*</span></label>
                            <textarea className={`w-full rounded-xl min-h-25 max-h-50 overflow-y-auto border p-2.5 text-[13px] text-slate-800 font-medium outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all bg-white ${errors.offerDesc ? 'border-red-500' : 'border-slate-200'}`} placeholder="Enter description"
                                {...register("offerDesc")}
                            />
                            {errors.offerDesc && <span className="text-xs text-red-500 mt-1 block">{errors.offerDesc.message}</span>}
                        </div>
                    </div>

                    {/* Fixed Footer Buttons */}
                    <div className="p-4 border-t border-slate-100 flex justify-end gap-3 bg-white mt-auto shrink-0">
                        <button
                            type="button"
                            onClick={onClose}
                            className="px-6 py-2.5 text-[13px] hover:text-red-600 font-bold text-slate-600 hover:bg-slate-50 rounded-xl transition-colors border border-slate-200 cursor-pointer"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            className="px-6 py-2.5 text-[13px]  font-bold text-white bg-primary hover:bg-[#1a4d74] rounded-xl transition-colors shadow-sm cursor-pointer"
                        >
                            Update Offer
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );


}