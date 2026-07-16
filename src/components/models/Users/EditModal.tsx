import type { Users } from "../../../features/admin/pages/Users";
import { zodResolver } from "@hookform/resolvers/zod"
import type { UsersFormValues } from "../../../lib/schema/UsersSchema"
import { UsersSchema } from "../../../lib/schema/UsersSchema";
import { useForm, Controller } from "react-hook-form";
import { X, Mail, ShieldUser, Activity, User, Clock, Hash } from "lucide-react";
import { DatePicker } from 'antd';
import dayjs from 'dayjs';

interface ViewModalProps {
    isOpen: boolean;
    onClose: () => void;
    staff: Users | null;
}

export default function ViewModal({ isOpen, onClose, staff }: ViewModalProps) {
    const formatDateForInput = (dateStr?: string) => {
        if (!dateStr) return "";
        const date = new Date(dateStr);
        if (isNaN(date.getTime())) return "";
        return date.toISOString().split('T')[0];
    };

    const {
        register,
        control,
        handleSubmit,
        formState: { errors }
    } = useForm<UsersFormValues>({
        resolver: zodResolver(UsersSchema),
        values: {
            name: staff?.name || "",
            email: staff?.email || "",
            role: staff?.role || "Admin",
            status: staff?.status || "Active",
            joined: formatDateForInput(staff?.joined),
            id: staff?.id || "",
        }
    })

    const onSubmit = (data: UsersFormValues) => {
        console.log("Data is valid", data);
    }


    if (!isOpen || !staff) return null;

    return (<div className="fixed inset-0 z-50 flex items-center justify-center ">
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
                        <h2 className="text-[16px] font-bold text-slate-900">Add New Staff Member</h2>
                        <p className="text-[13px] font-medium text-slate-500">Enter staff member details below.</p>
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
                        <div className="w-full">
                            <label className="flex items-center gap-1.5 text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5"><Hash className="w-3.5 h-3.5" /> ID <span className="text-red-500">*</span></label>
                            <input type="text" className={`w-full rounded-xl border p-2.5 text-[13px] text-slate-800 font-medium outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all bg-white ${errors.id ? 'border-red-500' : 'border-slate-200'}`} placeholder="Enter ID"
                                {...register("id")}
                            />
                            {errors.id && <span className="text-xs text-red-500 mt-1 block">{errors.id.message}</span>}
                        </div>
                        <div className='w-full'>
                            <label className="flex items-center gap-1.5 text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5"><User className="w-3.5 h-3.5" />  Name <span className="text-red-500">*</span></label>
                            <input type="text" className={`w-full rounded-xl border p-2.5 text-[13px] text-slate-800 font-medium outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all bg-white ${errors.name ? 'border-red-500' : 'border-slate-200'}`} placeholder="Enter name"
                                {...register("name")}
                            />
                            {errors.name && <span className="text-xs text-red-500 mt-1 block">{errors.name.message}</span>}
                        </div>
                    </div>

                    <div className='flex flex-col sm:flex-row gap-5'>
                        <div className="w-full">
                            <label className="flex items-center gap-1.5 text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5"><Mail className="w-3.5 h-3.5" /> Email Address <span className="text-red-500">*</span></label>
                            <input type="text" className={`w-full rounded-xl border p-2.5 text-[13px] text-slate-800 font-medium outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all bg-white ${errors.email ? 'border-red-500' : 'border-slate-200'}`} placeholder="member@example.com"
                                {...register("email")}
                            />
                            {errors.email && <span className="text-xs text-red-500 mt-1 block">{errors.email.message}</span>}
                        </div>
                        <div className="w-full">
                            <label className="flex items-center gap-1.5 text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5"><Clock className="w-3.5 h-3.5" /> Joining Date <span className="text-red-500">*</span></label>
                            <Controller
                                name="joined"
                                control={control}
                                render={({ field }) => (
                                    <DatePicker
                                        {...field}
                                        value={field.value ? dayjs(field.value) : null}
                                        onChange={(_, dateString) => field.onChange(dateString)}
                                        className={`w-full rounded-xl border p-2.5 text-[13px] text-slate-800 font-medium outline-none focus-within:border-primary focus-within:ring-1 focus-within:ring-primary transition-all bg-white cursor-pointer ${errors.joined ? 'border-red-500' : 'border-slate-200'}`}
                                        format="YYYY-MM-DD"
                                    />
                                )}
                            />
                            {errors.joined && <span className="text-xs text-red-500 mt-1 block">{errors.joined.message}</span>}
                        </div>
                    </div>

                    <div className='flex flex-col sm:flex-row gap-5'>
                        <div className="w-full">
                            <label className="flex items-center gap-1.5 text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5"><ShieldUser className="w-4 h-4" /> Role <span className="text-red-500">*</span></label>
                            <select className={`w-full rounded-xl border p-2.5 text-[13px] text-slate-800 font-medium outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all bg-white ${errors.role ? 'border-red-500' : 'border-slate-200'}`}
                                {...register("role")}>
                                <option value="Admin">Admin</option>
                                <option value="Student">Student</option>
                                <option value="Teacher">Teacher</option>
                            </select>
                            {errors.role && <span className="text-xs text-red-500 mt-1 block">{errors.role.message}</span>}
                        </div>
                        <div className='flex flex-col w-full'>
                            <label className="flex items-center gap-1.5 text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5"><Activity className="w-3.5 h-3.5" /> Status <span className="text-red-500">*</span></label>
                            <select className="w-full rounded-xl border p-2.5 text-[13px] text-slate-800 font-medium outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all bg-white border-slate-200"
                                {...register("status")}>
                                <option value="Active">Active</option>
                                <option value="Inactive">Inactive</option>
                                <option value="Pending">Pending</option>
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
                        Save Satff Member
                    </button>
                </div>
            </form>
        </div >
    </div >)
}