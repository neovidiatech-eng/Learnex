import { useForm, Controller } from "react-hook-form";
import type { OfferFormValues } from "../../../lib/schema/OffersSchema";
import OfferSchema from "../../../lib/schema/OffersSchema";
import { zodResolver } from "@hookform/resolvers/zod";
import { Activity, Calendar, ChartNoAxesGantt, ListSortDescending, Percent, User, Users, X } from "lucide-react";
import { DatePicker } from 'antd';
import dayjs from 'dayjs';



interface AddModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export default function AddModal({ isOpen, onClose }: AddModalProps) {

    const {
        register,
        control,
        handleSubmit,
        formState: { errors }
    } = useForm<OfferFormValues>({
        resolver: zodResolver(OfferSchema),
        defaultValues: {
            name: "",
            target: "",
            offerType: "",
            offerDesc: "",
            startDate: "",
            endDate: "",
            status: "Active"
        }
    });
    const onSubmit = (data: OfferFormValues) => {
        console.log("Data is valid", data)
    }
    if (!isOpen) return null;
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
                            <User className="w-5 h-5" />
                        </div>
                        <div>
                            <h2 className="text-[16px] font-bold text-slate-900">Add New Offer</h2>
                            <p className="text-[13px] font-medium text-slate-500">Enter offer details below.</p>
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
                        <div className='flex flex-col sm:flex-row gap-5'>
                            <div className='w-full'>
                                <label className="flex items-center gap-1.5 text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5"><ChartNoAxesGantt className="w-3.5 h-3.5" />
                                    Title
                                    <span className="text-red-500">*</span>
                                </label>
                                <input type="text" className={`w-full rounded-xl border p-2.5 text-[13px] text-slate-800 font-medium outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all bg-white ${errors.name ? 'border-red-500' : 'border-slate-200'}`} placeholder="Enter title"
                                    {...register("name")}
                                />
                                {errors.name && <span className="text-xs text-red-500 mt-1 block">{errors.name.message}</span>}
                            </div>
                            <div className='w-full'>
                                <label className="flex items-center gap-1.5 text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5"><Users className="w-3.5 h-3.5" /> Target <span className="text-red-500">*</span></label>
                                <input type="text" className={`w-full rounded-xl border p-2.5 text-[13px] text-slate-800 font-medium outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all bg-white ${errors.target ? 'border-red-500' : 'border-slate-200'}`} placeholder="e.g. All Users"
                                    {...register("target")}
                                />
                                {errors.target && <span className="text-xs text-red-500 mt-1 block">{errors.target.message}</span>}
                            </div>
                        </div>
                        <div className="w-full">
                            <label className="flex items-center gap-1.5 text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5"><Percent className="w-3.5 h-3.5" /> Offer Type <span className="text-red-500">*</span></label>
                            <input type="text" className={`w-full rounded-xl border p-2.5 text-[13px] text-slate-800 font-medium outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all bg-white ${errors.offerType ? 'border-red-500' : 'border-slate-200'}`} placeholder="e.g. Fixed"
                                {...register("offerType")}
                            />
                            {errors.offerType && <span className="text-xs text-red-500 mt-1 block">{errors.offerType.message}</span>}
                        </div>
                        <div className='flex flex-col sm:flex-row gap-5'>

                            <div className="w-full">
                                <label className="flex items-center gap-1.5 text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5"><ListSortDescending className="w-3.5 h-3.5" /> Description <span className="text-red-500">*</span></label>
                                <textarea className={`w-full max-h-40 min-h-12 rounded-xl border p-2.5 text-[13px] text-slate-800 font-medium outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all bg-white ${errors.offerDesc ? 'border-red-500' : 'border-slate-200'}`} placeholder="e.g. 10% off on all courses"
                                    {...register("offerDesc")}
                                ></textarea>
                                {errors.offerDesc && <span className="text-xs text-red-500 mt-1 block">{errors.offerDesc.message}</span>}
                            </div>
                        </div>
                        <div className='flex flex-col sm:flex-row gap-5'>
                            <div className='flex flex-col w-full'>
                                <label className="flex items-center gap-1.5 text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5"><Calendar className="w-3.5 h-3.5" /> Start Date <span className="text-red-500">*</span></label>
                                <Controller
                                    name="startDate"
                                    control={control}
                                    render={({ field }) => (
                                        <DatePicker
                                            {...field}
                                            value={field.value ? dayjs(field.value) : null}
                                            onChange={(_, dateString) => field.onChange(dateString)}
                                            className={`w-full rounded-xl border p-2.5 text-[13px] text-slate-800 font-medium outline-none focus-within:border-primary focus-within:ring-1 focus-within:ring-primary transition-all bg-white cursor-pointer ${errors.startDate ? 'border-red-500' : 'border-slate-200'}`}
                                            format="YYYY-MM-DD"
                                        />
                                    )}
                                />
                                {errors.startDate && <span className="text-xs text-red-500 mt-1 block">{errors.startDate.message}</span>}
                            </div>
                            <div className='flex flex-col w-full'>
                                <label className="flex items-center gap-1.5 text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5"><Calendar className="w-3.5 h-3.5" /> End Date <span className="text-red-500">*</span></label>
                                <Controller
                                    name="endDate"
                                    control={control}
                                    render={({ field }) => (
                                        <DatePicker
                                            {...field}
                                            value={field.value ? dayjs(field.value) : null}
                                            onChange={(_, dateString) => field.onChange(dateString)}
                                            className={`w-full rounded-xl border p-2.5 text-[13px] text-slate-800 font-medium outline-none focus-within:border-primary focus-within:ring-1 focus-within:ring-primary transition-all bg-white cursor-pointer ${errors.endDate ? 'border-red-500' : 'border-slate-200'}`}
                                            format="YYYY-MM-DD"
                                        />
                                    )}
                                />
                                {errors.endDate && <span className="text-xs text-red-500 mt-1 block">{errors.endDate.message}</span>}
                            </div>
                            <div className='flex flex-col w-full'>
                                <label className="flex items-center gap-1.5 text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5"><Activity className="w-3.5 h-3.5" /> Status <span className="text-red-500">*</span></label>
                                <select className="w-full rounded-xl border p-2.5 text-[13px] text-slate-800 font-medium outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all bg-white border-slate-200"
                                    {...register("status")}>
                                    <option value="Active">Active</option>
                                    <option value="Inactive">Inactive</option>
                                    <option value="Scheduled">Scheduled</option>
                                </select>
                            </div>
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
                            className="px-6 py-2.5 text-[13px] font-bold text-white bg-primary hover:bg-[#1a4d74] rounded-xl transition-colors shadow-sm cursor-pointer"
                        >
                            Save Offer
                        </button>
                    </div>
                </form>
            </div>
        </div>
    )
}